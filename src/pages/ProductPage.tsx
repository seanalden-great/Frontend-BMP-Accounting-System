// // src/pages/ProductPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
// } from "lucide-react";

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
// };

// type Category = { id: number; name: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function ProductPage() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Modal Tambah/Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [sku, setSku] = useState("");
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState("");
//   const [unit, setUnit] = useState("Pcs");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchProducts = useCallback(async (q: string) => {
//     setLoading(true);
//     try {
//       const qs = q.trim() ? `?search=${encodeURIComponent(q.trim())}` : "";
//       const res = await fetch(`${API_BASE}/products${qs}`, { headers: authHeaders() });
//       const json = await res.json();
//       setProducts(json.data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetch(`${API_BASE}/categories`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((j) => setCategories(j.data || []));
//   }, []);

//   // Debounce Live Search (350ms)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       fetchProducts(search);
//     }, 350);
//     return () => clearTimeout(timer);
//   }, [search, fetchProducts]);

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setSku("");
//     setName("");
//     setCategory("");
//     setUnit("Pcs");
//   };

//   const openEditModal = (p: Product) => {
//     setModalMode("edit");
//     setEditingId(p.id);
//     setSku(p.sku);
//     setName(p.name);
//     setCategory(p.category || "");
//     setUnit(p.unit || "Pcs");
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit ? `${API_BASE}/products/${editingId}` : `${API_BASE}/products`;
//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           sku: sku.trim().toUpperCase(),
//           name: name.trim(),
//           category,
//           unit: unit.trim() || "Pcs",
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || "Gagal menyimpan produk");
//       alert(json.message);
//       setModalMode(null);
//       await fetchProducts(search);
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Terjadi kesalahan");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (p: Product) => {
//     if (!window.confirm(`Yakin ingin menghapus produk "${p.name}" secara permanen?`)) return;
//     const res = await fetch(`${API_BASE}/products/${p.id}`, {
//       method: "DELETE",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal menghapus produk");
//     alert(json.message);
//     await fetchProducts(search);
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     let reportName =
//       type === "pajak" ? "DAFTAR MASTER PRODUK (PAJAK)" : "DAFTAR MASTER PRODUK (INTERNAL)";
//     if (search.trim()) reportName += ` (Pencarian: ${search.trim().toUpperCase()})`;

//     const rowsHtml = products
//       .map(
//         (p, idx) => `<tr>
//         <td style="text-align:center;padding:6px;">${idx + 1}</td>
//         <td style="text-align:center;font-weight:bold;padding:6px;">${p.sku}</td>
//         <td style="font-weight:bold;padding:6px;">${p.name}</td>
//         <td style="text-align:center;padding:6px;">${p.category || "-"}</td>
//         <td style="text-align:center;padding:6px;">${p.unit || "-"}</td>
//         <td style="text-align:right;padding:6px;">${formatRp(p.hpp)}</td>
//         <td style="text-align:center;font-weight:bold;padding:6px;">${p.stock ?? 0}</td>
//       </tr>`
//       )
//       .join("");

//     return `<!DOCTYPE html>
// <html lang="id" ${!forPrint ? 'xmlns:x="urn:schemas-microsoft-com:office:excel"' : ""}>
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Produk</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 11px; }
//     .header { text-align: center; margin-bottom: 20px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body ${forPrint ? 'onload="window.print()"' : ""}>
//   ${forPrint ? '<button class="no-print" onclick="window.print()" style="padding:8px 14px;margin-bottom:16px;cursor:pointer;">🖨️ Cetak Dokumen</button>' : ""}
//   <div class="header">
//     <div style="font-size:18px;font-weight:bold;">PT. MEKATATA PERKASA MAKMUR</div>
//     <div style="font-size:14px;font-weight:bold;margin-top:4px;">${reportName}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:40px;">No.</th>
//         <th style="width:90px;">SKU</th>
//         <th>Nama Produk</th>
//         <th style="width:110px;">Kategori</th>
//         <th style="width:65px;">Satuan</th>
//         <th style="width:110px;">HPP Berjalan</th>
//         <th style="width:80px;">Total Stok</th>
//       </tr>
//     </thead>
//     <tbody>${rowsHtml || '<tr><td colspan="7" style="text-align:center;">Tidak ada data produk ditemukan.</td></tr>'}</tbody>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Produk_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(buildExportHtml(type, true));
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600" /> Daftar Produk
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola data master barang dan jasa Anda</p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           {/* Dropdown Ekspor */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-500 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
//               >
//                 Cetak PDF / Layar
//               </button>
//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-600 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center justify-center gap-2"
//           >
//             <Tag className="w-4 h-4 text-purple-600" /> Kelola Kategori
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Tambah Master Produk
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, atau kategori barang di sini..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//             />
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={() => setSearch("")}
//               title="Bersihkan Pencarian"
//               className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL PRODUK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-24">SKU</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Nama Produk</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Kategori</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Satuan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Harga Beli Akhir</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">HPP Berjalan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Harga Jual Acuan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Stok</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data produk...
//                   </td>
//                 </tr>
//               ) : products.length > 0 ? (
//                 products.map((p) => (
//                   <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-mono font-medium text-blue-600">{p.sku}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{p.name}</td>
//                     <td className="p-4 text-sm">
//                       <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
//                         {p.category || "-"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-center text-slate-600 font-semibold">
//                       {p.unit || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 text-right font-medium">
//                       {formatRp(p.buy_price)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-orange-600 text-right">
//                       {formatRp(p.hpp)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-600 text-right">
//                       {formatRp(p.sell_price)}
//                     </td>
//                     <td className="p-4 text-sm text-center">
//                       <span
//                         className={`font-bold text-lg ${
//                           p.stock <= 0 ? "text-red-500" : "text-emerald-600"
//                         }`}
//                       >
//                         {p.stock ?? 0}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <Link
//                           to={`/produk/${p.id}`}
//                           title="Lihat Riwayat Kartu Stok & Detail"
//                           className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </Link>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(p)}
//                           title="Edit Master Produk"
//                           className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(p)}
//                           title="Hapus Produk"
//                           className="text-red-500 hover:bg-red-100 p-2 rounded-lg"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center text-slate-500">
//                     {search
//                       ? `Produk dengan kata kunci "${search}" tidak ditemukan.`
//                       : "Belum ada data Master Produk."}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM PRODUK */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit" ? "Edit Master Produk" : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={sku}
//                   onChange={(e) => setSku(e.target.value)}
//                   placeholder="Misal: BRG-001"
//                   className="w-full border border-slate-300 bg-slate-50 rounded-lg p-2.5 text-sm font-mono uppercase"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium text-slate-700 bg-white"
//                   >
//                     <option value="">Pilih Kategori...</option>
//                     {categories.map((c) => (
//                       <option key={c.id} value={c.name}>
//                         {c.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={unit}
//                     onChange={(e) => setUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium"
//                   />
//                 </div>
//               </div>
//               <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan Harga Beli diatur
//                   otomatis melalui modul Pembelian, Penjualan, dan Penyesuaian.
//                 </p>
//               </div>
//               <div className="flex justify-end gap-3 pt-3 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> {saving ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type ProductWarehouseStock = {
//   id: number;
//   warehouse_id: number;
//   warehouse_name: string;
//   quantity: number;
// };

// type WarehouseHeader = {
//   id: number;
//   name: string;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
//   total_stock?: number;
//   stocks?: ProductWarehouseStock[];
// };

// type Category = { id: number; name: string };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ProductPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [products, setProducts] = useState<Product[]>([]);
//   const [warehouses, setWarehouses] = useState<WarehouseHeader[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [searching, setSearching] = useState(false);

//   const searchInputRef = useRef<HTMLInputElement>(null);

//   // Modal Tambah/Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [sku, setSku] = useState("");
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState("");
//   const [unit, setUnit] = useState("Pcs");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchProducts = useCallback(
//     async (q: string, isInitial = false) => {
//       if (isInitial) {
//         setLoading(true);
//       } else {
//         setSearching(true);
//       }

//       try {
//         const qs = q.trim() ? `?search=${encodeURIComponent(q.trim())}` : "";
//         const res = await fetch(`${API_BASE}/products${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data produk.");
//         }
//         setProducts(json.data || []);
//         if (Array.isArray(json.warehouses)) {
//           setWarehouses(json.warehouses);
//         }
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text:
//             err instanceof Error ? err.message : "Gagal memuat data produk.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//         setSearching(false);
//       }
//     },
//     [authHeaders]
//   );

//   useEffect(() => {
//     fetch(`${API_BASE}/categories`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((j) => setCategories(j.data || []))
//       .catch((err) => console.error("Failed loading categories:", err));
//   }, [authHeaders]);

//   // Debounce Live Search (350ms, sama seperti Blade)
//   const isFirstLoad = useRef(true);
//   useEffect(() => {
//     if (isFirstLoad.current) {
//       isFirstLoad.current = false;
//       fetchProducts("", true);
//       return;
//     }

//     const timer = setTimeout(() => {
//       fetchProducts(search, false);
//     }, 350);
//     return () => clearTimeout(timer);
//   }, [search, fetchProducts]);

//   const resetSearch = () => {
//     setSearch("");
//     searchInputRef.current?.focus();
//   };

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setSku("");
//     setName("");
//     setCategory("");
//     setUnit("Pcs");
//   };

//   const openEditModal = (p: Product) => {
//     setModalMode("edit");
//     setEditingId(p.id);
//     setSku(p.sku);
//     setName(p.name);
//     setCategory(p.category || "");
//     setUnit(p.unit || "Pcs");
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);

//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses data master produk Anda.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/products/${editingId}`
//         : `${API_BASE}/products`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           sku: sku.trim().toUpperCase(),
//           name: name.trim(),
//           category,
//           unit: unit.trim() || "Pcs",
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan produk.");
//       }

//       setModalMode(null);
//       await fetchProducts(search, false);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Master Produk berhasil disimpan.",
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
//         timer: 4500,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (p: Product) => {
//     const result = await Swal.fire({
//       title: "Hapus Produk?",
//       html: `Anda yakin ingin menghapus produk <b>"${escapeHtml(
//         p.name
//       )}"</b> secara permanen?<br><br><span class="text-sm text-red-500">Tindakan ini tidak dapat dibatalkan!</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Hapus!",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: "Menghapus Data...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/products/${p.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(
//           json.error ||
//             "Gagal menghapus produk. Mungkin produk ini sudah dipakai di transaksi atau masih memiliki sisa stok di Gudang."
//         );
//       }

//       await fetchProducts(search, false);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Produk berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal menghapus produk.",
//         timer: 4500,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF (MATRIKS DINAMIS PER GUDANG) ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     let reportName =
//       type === "pajak"
//         ? "DAFTAR MASTER PRODUK (PAJAK)"
//         : "DAFTAR MASTER PRODUK (INTERNAL)";
//     if (search.trim()) {
//       reportName += ` (Pencarian: ${search.trim().toUpperCase()})`;
//     }

//     // Urutkan nama produk A-Z seperti Laravel export()
//     const sortedProducts = [...products].sort((a, b) =>
//       a.name.localeCompare(b.name, "id")
//     );
//     const colspan = 7 + warehouses.length;

//     const whHeadersHtml = warehouses
//       .map(
//         (wh) =>
//           `<th style="padding:${forPrint ? "6px" : "8px"};text-align:center;width:${
//             forPrint ? "80px" : "100px"
//           };">${escapeHtml(wh.name)}</th>`
//       )
//       .join("");

//     const rowsHtml = sortedProducts
//       .map((p, idx) => {
//         const totalStock = p.total_stock ?? 0;
//         const whCellsHtml = warehouses
//           .map((wh) => {
//             const matched = p.stocks?.find((s) => s.warehouse_id === wh.id);
//             const qty = matched ? matched.quantity : 0;
//             return `<td class="center" style="padding:${
//               forPrint ? "6px" : "8px"
//             };text-align:center;">${qty}</td>`;
//           })
//           .join("");

//         return `<tr>
//           <td class="center" style="padding:${forPrint ? "6px" : "8px"};text-align:center;">${
//           idx + 1
//         }</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;font-weight:bold;">${escapeHtml(p.sku)}</td>
//           <td style="padding:${
//             forPrint ? "6px" : "8px"
//           };font-weight:bold;">${escapeHtml(p.name)}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;">${escapeHtml(p.category || "-")}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;">${escapeHtml(p.unit || "-")}</td>
//           <td class="right" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:right;">${formatRp(p.hpp)}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;font-weight:bold;">${totalStock}</td>
//           ${whCellsHtml}
//         </tr>`;
//       })
//       .join("");

//     if (!forPrint) {
//       // HTML-to-Excel Spoofing persis seperti ProductController::export() Laravel
//       return `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family: Arial, sans-serif;">
//     <tr><th colspan="${colspan}" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="${colspan}" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//         reportName
//       )}</th></tr>
//     <tr><td colspan="${colspan}"></td></tr>
//   </table>
//   <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
//     <thead style="background-color: #e2e8f0;">
//       <tr>
//         <th style="padding:8px;text-align:center;width:50px;">No.</th>
//         <th style="padding:8px;text-align:center;width:100px;">SKU</th>
//         <th style="padding:8px;text-align:center;width:250px;">Nama Produk</th>
//         <th style="padding:8px;text-align:center;width:150px;">Kategori</th>
//         <th style="padding:8px;text-align:center;width:80px;">Satuan</th>
//         <th style="padding:8px;text-align:center;width:120px;">HPP Berjalan</th>
//         <th style="padding:8px;text-align:center;width:100px;">Total Stok</th>
//         ${whHeadersHtml}
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         `<tr><td colspan="${colspan}" style="padding:8px;text-align:center;">Tidak ada data produk ditemukan.</td></tr>`
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;
//     }

//     // Print HTML (persis seperti export_print.blade.php)
//     return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Produk</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 11px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 25px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px;margin-bottom:20px;cursor:pointer;">🖨️ Cetak Dokumen</button>
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${escapeHtml(reportName)}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:40px;">No.</th>
//         <th style="width:90px;">SKU</th>
//         <th style="width:170px;">Nama Produk</th>
//         <th style="width:100px;">Kategori</th>
//         <th style="width:60px;">Satuan</th>
//         <th style="width:100px;">HPP Berjalan</th>
//         <th style="width:70px;">Total Stok</th>
//         ${whHeadersHtml}
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         `<tr><td colspan="${colspan}" class="center">Tidak ada data produk ditemukan.</td></tr>`
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], {
//       type: "application/vnd.ms-excel;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Produk_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(buildExportHtml(type, true));
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600" /> Daftar Produk
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola data master barang dan jasa Anda
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto mt-4 sm:mt-0">
//           {/* Dropdown Ekspor */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Produk") && (
//             <>
//               <Link
//                 to="/categories"
//                 className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <Tag className="w-4 h-4 text-purple-600" /> Kelola Kategori
//               </Link>

//               <button
//                 type="button"
//                 onClick={openCreateModal}
//                 className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <Plus className="w-4 h-4" /> Tambah Master Produk
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* FITUR PENCARIAN (LIVE SEARCH) */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               ref={searchInputRef}
//               type="text"
//               autoComplete="off"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, atau kategori barang di sini..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all"
//             />
//             {searching && (
//               <div className="absolute right-4 top-1/2 -translate-y-1/2">
//                 <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
//               </div>
//             )}
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={resetSearch}
//               title="Bersihkan Pencarian"
//               className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold transition-colors w-full sm:w-auto flex items-center justify-center"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-24">
//                   SKU
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Nama Produk
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Kategori
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Satuan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Harga Beli Akhir
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   HPP Berjalan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Harga Jual Acuan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Stok (All Gudang)
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody
//               className={`transition-opacity duration-200 ease-in-out ${
//                 searching ? "opacity-40" : "opacity-100"
//               }`}
//             >
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data produk...
//                   </td>
//                 </tr>
//               ) : products.length > 0 ? (
//                 products.map((p) => {
//                   const totalStock = p.total_stock ?? 0;
//                   return (
//                     <tr
//                       key={p.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600">
//                         {p.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         {p.name}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
//                           {p.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 font-semibold">
//                         {p.unit || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 text-right font-medium">
//                         {formatRp(p.buy_price)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-600 text-right">
//                         {formatRp(p.hpp)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-indigo-600 text-right">
//                         {formatRp(p.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             totalStock <= 0 ? "text-red-500" : "text-emerald-600"
//                           }`}
//                         >
//                           {totalStock}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <Link
//                             to={`/produk/${p.id}`}
//                             title="Lihat Riwayat Kartu Stok & Detail"
//                             className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-indigo-200"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>

//                           {canAction("U", "Produk") && (
//                             <button
//                               type="button"
//                               onClick={() => openEditModal(p)}
//                               title="Edit Master Produk"
//                               className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                             >
//                               <Edit className="w-4 h-4" />
//                             </button>
//                           )}

//                           {canAction("D", "Produk") && (
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(p)}
//                               title="Hapus Produk"
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
//                     <p className="text-slate-500 font-medium">
//                       {search ? (
//                         <>
//                           Produk dengan kata kunci &quot;<b>{search}</b>&quot;
//                           tidak ditemukan.
//                         </>
//                       ) : (
//                         "Belum ada data Master Produk."
//                       )}
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM PRODUK */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? "Edit Master Produk"
//                   : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={sku}
//                   onChange={(e) => setSku(e.target.value)}
//                   placeholder="Misal: BRG-001"
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={150}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="w-full border border-slate-300 bg-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-700"
//                   >
//                     <option value="" disabled>
//                       Pilih Kategori...
//                     </option>
//                     {categories.map((c) => (
//                       <option key={c.id} value={c.name}>
//                         {c.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={20}
//                     value={unit}
//                     onChange={(e) => setUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 flex items-start gap-2 mt-4">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan
//                   Harga Beli diatur otomatis melalui modul Pembelian, Penjualan,
//                   dan Penyesuaian.
//                 </p>
//               </div>

//               <div className="mt-8 flex justify-end gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ProductPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type ProductWarehouseStock = {
//   id: number;
//   warehouse_id: number;
//   warehouse_name: string;
//   quantity: number;
// };

// type WarehouseHeader = {
//   id: number;
//   name: string;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
//   total_stock?: number;
//   stocks?: ProductWarehouseStock[];
// };

// type Category = { id: number; name: string };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ProductPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [products, setProducts] = useState<Product[]>([]);
//   const [warehouses, setWarehouses] = useState<WarehouseHeader[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [searching, setSearching] = useState(false);

//   const searchInputRef = useRef<HTMLInputElement>(null);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [sku, setSku] = useState("");
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState("");
//   const [unit, setUnit] = useState("Pcs");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchProducts = useCallback(
//     async (q: string, isInitial = false) => {
//       if (isInitial) {
//         setLoading(true);
//       } else {
//         setSearching(true);
//       }

//       try {
//         const qs = q.trim() ? `?search=${encodeURIComponent(q.trim())}` : "";
//         const res = await fetch(`${API_BASE}/products${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data produk.");
//         }
//         setProducts(json.data || []);
//         if (Array.isArray(json.warehouses)) {
//           setWarehouses(json.warehouses);
//         }
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: t("expense.swalErrorTitle"),
//           text:
//             err instanceof Error ? err.message : "Gagal memuat data produk.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//         setSearching(false);
//       }
//     },
//     [authHeaders, t]
//   );

//   useEffect(() => {
//     fetch(`${API_BASE}/categories`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((j) => setCategories(j.data || []))
//       .catch((err) => console.error("Failed loading categories:", err));
//   }, [authHeaders]);

//   const isFirstLoad = useRef(true);
//   useEffect(() => {
//     if (isFirstLoad.current) {
//       isFirstLoad.current = false;
//       fetchProducts("", true);
//       return;
//     }

//     const timer = setTimeout(() => {
//       fetchProducts(search, false);
//     }, 350);
//     return () => clearTimeout(timer);
//   }, [search, fetchProducts]);

//   const resetSearch = () => {
//     setSearch("");
//     searchInputRef.current?.focus();
//   };

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setSku("");
//     setName("");
//     setCategory("");
//     setUnit("Pcs");
//   };

//   const openEditModal = (p: Product) => {
//     setModalMode("edit");
//     setEditingId(p.id);
//     setSku(p.sku);
//     setName(p.name);
//     setCategory(p.category || "");
//     setUnit(p.unit || "Pcs");
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);

//     Swal.fire({
//       title: t("product.swalSavingTitle"),
//       text: t("product.swalSavingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/products/${editingId}`
//         : `${API_BASE}/products`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           sku: sku.trim().toUpperCase(),
//           name: name.trim(),
//           category,
//           unit: unit.trim() || "Pcs",
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan produk.");
//       }

//       setModalMode(null);
//       await fetchProducts(search, false);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Master Produk berhasil disimpan.",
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
//         timer: 4500,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (p: Product) => {
//     const result = await Swal.fire({
//       title: t("product.swalDeleteTitle"),
//       html: `${escapeHtml(
//         t("product.swalDeleteBody", { name: p.name })
//       )}<br><br><span class="text-sm text-red-500">${escapeHtml(
//         t("product.swalDeleteWarn")
//       )}</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t("expense.swalDeleteConfirm"),
//       cancelButtonText: t("expense.cancel"),
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: t("expense.swalDeletingTitle"),
//       text: t("expense.swalDeletingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/products/${p.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(
//           json.error ||
//             "Gagal menghapus produk. Mungkin produk ini sudah dipakai di transaksi atau masih memiliki sisa stok di Gudang."
//         );
//       }

//       await fetchProducts(search, false);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Produk berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal menghapus produk.",
//         timer: 4500,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     let reportName =
//       type === "pajak"
//         ? "DAFTAR MASTER PRODUK (PAJAK)"
//         : "DAFTAR MASTER PRODUK (INTERNAL)";
//     if (search.trim()) {
//       reportName += ` (Pencarian: ${search.trim().toUpperCase()})`;
//     }

//     const sortedProducts = [...products].sort((a, b) =>
//       a.name.localeCompare(b.name, "id")
//     );
//     const colspan = 7 + warehouses.length;

//     const whHeadersHtml = warehouses
//       .map(
//         (wh) =>
//           `<th style="padding:${forPrint ? "6px" : "8px"};text-align:center;width:${
//             forPrint ? "80px" : "100px"
//           };">${escapeHtml(wh.name)}</th>`
//       )
//       .join("");

//     const rowsHtml = sortedProducts
//       .map((p, idx) => {
//         const totalStock = p.total_stock ?? 0;
//         const whCellsHtml = warehouses
//           .map((wh) => {
//             const matched = p.stocks?.find((s) => s.warehouse_id === wh.id);
//             const qty = matched ? matched.quantity : 0;
//             return `<td class="center" style="padding:${
//               forPrint ? "6px" : "8px"
//             };text-align:center;">${qty}</td>`;
//           })
//           .join("");

//         return `<tr>
//           <td class="center" style="padding:${forPrint ? "6px" : "8px"};text-align:center;">${
//           idx + 1
//         }</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;font-weight:bold;">${escapeHtml(p.sku)}</td>
//           <td style="padding:${
//             forPrint ? "6px" : "8px"
//           };font-weight:bold;">${escapeHtml(p.name)}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;">${escapeHtml(p.category || "-")}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;">${escapeHtml(p.unit || "-")}</td>
//           <td class="right" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:right;">${formatRp(p.hpp)}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;font-weight:bold;">${totalStock}</td>
//           ${whCellsHtml}
//         </tr>`;
//       })
//       .join("");

//     if (!forPrint) {
//       return `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family: Arial, sans-serif;">
//     <tr><th colspan="${colspan}" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="${colspan}" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//         reportName
//       )}</th></tr>
//     <tr><td colspan="${colspan}"></td></tr>
//   </table>
//   <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
//     <thead style="background-color: #e2e8f0;">
//       <tr>
//         <th style="padding:8px;text-align:center;width:50px;">No.</th>
//         <th style="padding:8px;text-align:center;width:100px;">SKU</th>
//         <th style="padding:8px;text-align:center;width:250px;">Nama Produk</th>
//         <th style="padding:8px;text-align:center;width:150px;">Kategori</th>
//         <th style="padding:8px;text-align:center;width:80px;">Satuan</th>
//         <th style="padding:8px;text-align:center;width:120px;">HPP Berjalan</th>
//         <th style="padding:8px;text-align:center;width:100px;">Total Stok</th>
//         ${whHeadersHtml}
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         `<tr><td colspan="${colspan}" style="padding:8px;text-align:center;">Tidak ada data produk ditemukan.</td></tr>`
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;
//     }

//     return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Produk</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 11px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 25px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px;margin-bottom:20px;cursor:pointer;">🖨️ Cetak Dokumen</button>
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${escapeHtml(reportName)}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:40px;">No.</th>
//         <th style="width:90px;">SKU</th>
//         <th style="width:170px;">Nama Produk</th>
//         <th style="width:100px;">Kategori</th>
//         <th style="width:60px;">Satuan</th>
//         <th style="width:100px;">HPP Berjalan</th>
//         <th style="width:70px;">Total Stok</th>
//         ${whHeadersHtml}
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         `<tr><td colspan="${colspan}" class="center">Tidak ada data produk ditemukan.</td></tr>`
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], {
//       type: "application/vnd.ms-excel;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Produk_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(buildExportHtml(type, true));
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600" /> {t("product.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("product.subtitle")}</p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto mt-4 sm:mt-0">
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> {t("product.exportBtn")}
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 {t("expense.internalReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("product.downloadXls")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 {t("expense.printPdf")}
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 {t("expense.taxReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("product.downloadXls")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("expense.printPdf")}
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Produk") && (
//             <>
//               <Link
//                 to="/categories"
//                 className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <Tag className="w-4 h-4 text-purple-600" />{" "}
//                 {t("product.manageCategory")}
//               </Link>

//               <button
//                 type="button"
//                 onClick={openCreateModal}
//                 className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <Plus className="w-4 h-4" /> {t("product.addProductBtn")}
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* FITUR PENCARIAN (LIVE SEARCH) */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               ref={searchInputRef}
//               type="text"
//               autoComplete="off"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("product.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all"
//             />
//             {searching && (
//               <div className="absolute right-4 top-1/2 -translate-y-1/2">
//                 <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
//               </div>
//             )}
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={resetSearch}
//               title={t("product.clearSearch")}
//               className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold transition-colors w-full sm:w-auto flex items-center justify-center"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-24">
//                   {t("product.colSku")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("product.colName")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("product.colCategory")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   {t("product.colUnit")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("product.colBuyPrice")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("product.colHpp")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("product.colSellPrice")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   {t("product.colStock")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   {t("product.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody
//               className={`transition-opacity duration-200 ease-in-out ${
//                 searching ? "opacity-40" : "opacity-100"
//               }`}
//             >
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("product.loading")}
//                   </td>
//                 </tr>
//               ) : products.length > 0 ? (
//                 products.map((p) => {
//                   const totalStock = p.total_stock ?? 0;
//                   return (
//                     <tr
//                       key={p.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600">
//                         {p.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         {p.name}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
//                           {p.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 font-semibold">
//                         {p.unit || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 text-right font-medium">
//                         {formatRp(p.buy_price)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-600 text-right">
//                         {formatRp(p.hpp)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-indigo-600 text-right">
//                         {formatRp(p.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             totalStock <= 0 ? "text-red-500" : "text-emerald-600"
//                           }`}
//                         >
//                           {totalStock}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <Link
//                             to={`/produk/${p.id}`}
//                             title={t("product.viewDetail")}
//                             className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-indigo-200"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>

//                           {canAction("U", "Produk") && (
//                             <button
//                               type="button"
//                               onClick={() => openEditModal(p)}
//                               title={t("product.editTitle")}
//                               className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                             >
//                               <Edit className="w-4 h-4" />
//                             </button>
//                           )}

//                           {canAction("D", "Produk") && (
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(p)}
//                               title={t("product.deleteTitle")}
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
//                     <p className="text-slate-500 font-medium">
//                       {search
//                         ? t("product.notFoundSearch", { search })
//                         : t("product.empty")}
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM PRODUK */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? t("product.modalEditTitle")
//                   : t("product.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("product.skuLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={sku}
//                   onChange={(e) => setSku(e.target.value)}
//                   placeholder={t("product.skuPlaceholder")}
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("product.colName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={150}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder={t("product.namePlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("product.colCategory")}
//                   </label>
//                   <select
//                     required
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="w-full border border-slate-300 bg-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-700"
//                   >
//                     <option value="" disabled>
//                       {t("product.selectCategory")}
//                     </option>
//                     {categories.map((c) => (
//                       <option key={c.id} value={c.name}>
//                         {c.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("product.unitLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={20}
//                     value={unit}
//                     onChange={(e) => setUnit(e.target.value)}
//                     placeholder={t("product.unitPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 flex items-start gap-2 mt-4">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>{t("product.erpInfoTitle")}</strong>{" "}
//                   {t("product.erpInfoDesc")}
//                 </p>
//               </div>

//               <div className="mt-8 flex justify-end gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? t("expense.saving") : t("product.saveMaster")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/products/ProductsPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
//   Loader2,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";

// type CategoryOption = {
//   id: number;
//   name: string;
// };

// type ProductRow = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   buy_price: number;
//   hpp: number;
//   sell_price: number;
//   total_stock: number;
//   min_stock: number;
//   image?: string | null;
//   image_url?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   warehouses: { id: number; name: string }[];
//   products: {
//     id: number;
//     sku: string;
//     name: string;
//     category?: string | null;
//     unit?: string | null;
//     hpp: number;
//     total_stock: number;
//     warehouse_stocks: Record<number, number>;
//   }[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function ProductsPage() {
//   const { user } = useAuth();
//   const isGudang = user?.role === "Gudang";

//   const [products, setProducts] = useState<ProductRow[]>([]);
//   const [categories, setCategories] = useState<CategoryOption[]>([]);
//   const [nextSku, setNextSku] = useState("BRG001");

//   // Search & Loading
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [searching, setSearching] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create / Edit Modal
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formSku, setFormSku] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formCategory, setFormCategory] = useState("");
//   const [formUnit, setFormUnit] = useState("Pcs");
//   const [formMinStock, setFormMinStock] = useState(0);
//   const [formImage, setFormImage] = useState<File | null>(null);

//   // Print Preview Overlay (pengganti export_print.blade.php)
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchProducts = useCallback(
//     async (keyword: string, isInitial = false) => {
//       if (isInitial) setLoading(true);
//       else setSearching(true);

//       try {
//         const res = await api.get("/products", {
//           params: keyword.trim() ? { search: keyword.trim() } : {},
//         });
//         const d = res.data?.data;
//         setProducts(d?.products ?? []);
//         setCategories(d?.categories ?? []);
//         if (d?.nextSku) setNextSku(d.nextSku);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data produk."),
//         });
//       } finally {
//         setLoading(false);
//         setSearching(false);
//       }
//     },
//     []
//   );

//   // Initial load + Debounced live search (350ms)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       fetchProducts(search, products.length === 0 && search === "");
//     }, 350);
//     return () => clearTimeout(timer);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [search]);

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormSku(nextSku);
//     setFormName("");
//     setFormCategory("");
//     setFormUnit("Pcs");
//     setFormMinStock(0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const openEditModal = (p: ProductRow) => {
//     setEditingId(p.id);
//     setFormSku(p.sku);
//     setFormName(p.name);
//     setFormCategory(p.category || "");
//     setFormUnit(p.unit || "Pcs");
//     setFormMinStock(p.min_stock ?? 0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const fd = new FormData();
//       fd.append("sku", formSku.trim().toUpperCase());
//       fd.append("name", formName.trim());
//       fd.append("category", formCategory);
//       fd.append("unit", formUnit.trim());
//       fd.append("min_stock", String(formMinStock || 0));
//       if (formImage) {
//         fd.append("image", formImage);
//       }

//       let res;
//       if (editingId) {
//         fd.append("_method", "PUT");
//         res = await api.post(`/products/${editingId}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         res = await api.post("/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Master Produk berhasil disimpan.",
//       });
//       setShowModal(false);
//       await fetchProducts(search, false);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan master produk."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (p: ProductRow) => {
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus produk "${p.name}" secara permanen?`
//       )
//     )
//       return;

//     try {
//       const res = await api.delete(`/products/${p.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Produk berhasil dihapus.",
//       });
//       await fetchProducts(search, false);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus produk."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Produk_${type}.xls`;
//         a.click();
//       } else {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "json" },
//         });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data produk."),
//       });
//     }
//   };

//   const totalColCount = isGudang ? 7 : 9;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative">
//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center print:hidden ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <span>{feedback.msg}</span>
//           <button onClick={() => setFeedback(null)}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             Daftar Produk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data master barang dan jasa Anda
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold border-b dark:border-slate-700"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm"
//           >
//             <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
//             Kelola Kategori
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm"
//           >
//             <Plus className="w-4 h-4" /> Tambah Master Produk
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, atau kategori barang di sini..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//             />
//             {searching && (
//               <Loader2 className="w-4 h-4 text-blue-500 animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
//             )}
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={() => setSearch("")}
//               className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold flex items-center justify-center w-full sm:w-auto"
//               title="Bersihkan Pencarian"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold w-24">SKU</th>
//                 <th className="p-4 font-semibold">Nama Produk</th>
//                 <th className="p-4 font-semibold">Kategori</th>
//                 <th className="p-4 font-semibold text-center">Satuan</th>
//                 {!isGudang && (
//                   <th className="p-4 font-semibold text-right">
//                     Harga Beli Akhir
//                   </th>
//                 )}
//                 {!isGudang && (
//                   <th className="p-4 font-semibold text-right">HPP Berjalan</th>
//                 )}
//                 <th className="p-4 font-semibold text-right">
//                   Harga Jual Acuan
//                 </th>
//                 <th className="p-4 font-semibold text-center">
//                   Stok (All Gudang)
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody
//               className={`transition-opacity duration-200 ${
//                 searching ? "opacity-50" : "opacity-100"
//               }`}
//             >
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : products.length === 0 ? (
//                 <tr>
//                   <td colSpan={totalColCount} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
//                     <p className="text-slate-500 font-medium">
//                       {search
//                         ? `Produk dengan kata kunci "${search}" tidak ditemukan.`
//                         : "Belum ada data Master Produk."}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 products.map((product) => {
//                   const totalStock = product.total_stock ?? 0;
//                   const isLowStock =
//                     totalStock <= 0 ||
//                     (product.min_stock > 0 && totalStock < product.min_stock);

//                   return (
//                     <tr
//                       key={product.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
//                         {product.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           {product.image_url && (
//                             <img
//                               src={product.image_url}
//                               alt={product.name}
//                               className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
//                             />
//                           )}
//                           <span>{product.name}</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                           {product.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
//                         {product.unit || "-"}
//                       </td>
//                       {!isGudang && (
//                         <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
//                           {formatRp(product.buy_price)}
//                         </td>
//                       )}
//                       {!isGudang && (
//                         <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
//                           {formatRp(product.hpp)}
//                         </td>
//                       )}
//                       <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
//                         {formatRp(product.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             isLowStock
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-emerald-600 dark:text-emerald-400"
//                           }`}
//                         >
//                           {totalStock}
//                         </span>
//                         {product.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] ${
//                               isLowStock
//                                 ? "text-red-500 font-bold"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             Min: {product.min_stock}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <Link
//                             to={`/produk/${product.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg"
//                             title="Lihat Riwayat Kartu Stok & Detail"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(product)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg"
//                             title="Edit Master Produk"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(product)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg"
//                             title="Hapus Produk"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL TAMBAH / EDIT PRODUK */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Master Produk" : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formSku}
//                   onChange={(e) => setFormSku(e.target.value)}
//                   placeholder="Misal: BRG001"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 rounded-lg p-2.5 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Stok Minimum
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formMinStock}
//                     onChange={(e) => setFormMinStock(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-bold"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Foto Barang (Max 2MB)
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={formCategory}
//                     onChange={(e) => setFormCategory(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                   >
//                     <option value="" disabled>
//                       Pilih Kategori...
//                     </option>
//                     {categories.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formUnit}
//                     onChange={(e) => setFormUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan
//                   Harga Beli diatur otomatis melalui modul Pembelian, Penjualan,
//                   dan Penyesuaian.
//                 </p>
//               </div>

//               <div className="flex justify-end gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR PRODUK & MATRIKS GUDANG (Pengganti export_print.blade.php) */}
//       {printData && (
//         <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0">
//           <div className="bg-white w-full max-w-5xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">{printData.reportName}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak Dokumen
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-6 text-black text-[11px] font-sans overflow-x-auto">
//               <div className="text-center mb-5">
//                 <div className="text-lg font-bold">
//                   PT. BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-sm font-bold mt-1">
//                   {printData.reportName}
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-800">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center w-10">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       SKU
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Nama Produk
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Kategori
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Satuan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       HPP Berjalan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Total Stok
//                     </th>
//                     {printData.warehouses.map((wh) => (
//                       <th
//                         key={wh.id}
//                         className="border border-slate-800 p-1.5 text-center"
//                       >
//                         {wh.name}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.products.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7 + printData.warehouses.length}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data produk ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.products.map((p, idx) => (
//                       <tr key={p.id}>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center font-bold">
//                           {p.sku}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 font-bold">
//                           {p.name}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {p.category || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {p.unit || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-right">
//                           {formatRp(p.hpp)}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center font-bold">
//                           {p.total_stock}
//                         </td>
//                         {printData.warehouses.map((wh) => (
//                           <td
//                             key={wh.id}
//                             className="border border-slate-800 p-1.5 text-center"
//                           >
//                             {p.warehouse_stocks[wh.id] ?? 0}
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
//   Loader2,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type CategoryOption = {
//   id: number;
//   name: string;
// };

// type ProductRow = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   buy_price: number;
//   hpp: number;
//   sell_price: number;
//   total_stock: number;
//   min_stock: number;
//   image?: string | null;
//   image_url?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   warehouses: { id: number; name: string }[];
//   products: {
//     id: number;
//     sku: string;
//     name: string;
//     category?: string | null;
//     unit?: string | null;
//     hpp: number;
//     total_stock: number;
//     warehouse_stocks: Record<number, number>;
//   }[];
// };

// type ProductListCache = {
//   products: ProductRow[];
//   categories: CategoryOption[];
//   nextSku: string;
// };

// const CACHE_PREFIX = "bmp_products_list_v1_";
// const buildCacheKey = (keyword: string) =>
//   `${CACHE_PREFIX}${keyword.trim().toLowerCase() || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function ProductsPage() {
//   const { user } = useAuth();
//   const isGudang = user?.role === "Gudang";

//   const initialCacheRef = useRef<ProductListCache | null>(
//     readSwrCache<ProductListCache>(buildCacheKey(""))
//   );
//   const isFirstRenderRef = useRef(true);

//   const [products, setProducts] = useState<ProductRow[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [categories, setCategories] = useState<CategoryOption[]>(
//     () => initialCacheRef.current?.categories ?? []
//   );
//   const [nextSku, setNextSku] = useState(
//     () => initialCacheRef.current?.nextSku ?? "BRG001"
//   );

//   // Search & Loading
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [searching, setSearching] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create / Edit Modal
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formSku, setFormSku] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formCategory, setFormCategory] = useState("");
//   const [formUnit, setFormUnit] = useState("Pcs");
//   const [formMinStock, setFormMinStock] = useState(0);
//   const [formImage, setFormImage] = useState<File | null>(null);

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchProducts = useCallback(
//     async (keyword: string, forceRefresh = false) => {
//       const key = buildCacheKey(keyword);
//       const cached = !forceRefresh
//         ? readSwrCache<ProductListCache>(key)
//         : null;

//       if (cached) {
//         setProducts(cached.products);
//         setCategories(cached.categories);
//         setNextSku(cached.nextSku);
//         setLoading(false);
//       } else if (!forceRefresh && keyword.trim() !== "") {
//         setSearching(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (keyword.trim()) params.search = keyword.trim();
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/products", { params });
//         const d = res.data?.data;
//         const fresh: ProductListCache = {
//           products: d?.products ?? [],
//           categories: d?.categories ?? [],
//           nextSku: d?.nextSku ?? "BRG001",
//         };

//         setProducts(fresh.products);
//         setCategories(fresh.categories);
//         setNextSku(fresh.nextSku);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data produk."),
//         });
//       } finally {
//         setLoading(false);
//         setSearching(false);
//       }
//     },
//     []
//   );

//   // Initial load langsung 0ms (tanpa tunggu debounce), debounce 250ms hanya saat mengetik search
//   useEffect(() => {
//     if (isFirstRenderRef.current) {
//       isFirstRenderRef.current = false;
//       fetchProducts("", false);
//       return;
//     }

//     const timer = setTimeout(() => {
//       fetchProducts(search, false);
//     }, 250);
//     return () => clearTimeout(timer);
//   }, [search, fetchProducts]);

//   // Sinkronisasi global jika stok/produk berubah dari modul lain (SO/PO/Opname)
//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchProducts(search, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [search, fetchProducts]);

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormSku(nextSku);
//     setFormName("");
//     setFormCategory("");
//     setFormUnit("Pcs");
//     setFormMinStock(0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const openEditModal = (p: ProductRow) => {
//     setEditingId(p.id);
//     setFormSku(p.sku);
//     setFormName(p.name);
//     setFormCategory(p.category || "");
//     setFormUnit(p.unit || "Pcs");
//     setFormMinStock(p.min_stock ?? 0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const fd = new FormData();
//       fd.append("sku", formSku.trim().toUpperCase());
//       fd.append("name", formName.trim());
//       fd.append("category", formCategory);
//       fd.append("unit", formUnit.trim());
//       fd.append("min_stock", String(formMinStock || 0));
//       if (formImage) {
//         fd.append("image", formImage);
//       }

//       let res;
//       if (editingId) {
//         fd.append("_method", "PUT");
//         res = await api.post(`/products/${editingId}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         res = await api.post("/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Master Produk berhasil disimpan.",
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchProducts(search, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan master produk."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDelete = async (p: ProductRow) => {
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus produk "${p.name}" secara permanen?`
//       )
//     )
//       return;

//     const prevProducts = products;
//     const nextProducts = products.filter((item) => item.id !== p.id);
//     const currentKey = buildCacheKey(search);

//     setProducts(nextProducts);
//     writeSwrCache(currentKey, { products: nextProducts, categories, nextSku });

//     try {
//       const res = await api.delete(`/products/${p.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Produk berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(`bmp_product_detail_v1_${p.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       writeSwrCache(currentKey, { products: nextProducts, categories, nextSku });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       // Rollback jika gagal
//       setProducts(prevProducts);
//       writeSwrCache(currentKey, { products: prevProducts, categories, nextSku });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus produk."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Produk_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "json" },
//         });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data produk."),
//       });
//     }
//   };

//   const totalColCount = isGudang ? 7 : 9;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             Daftar Produk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data master barang dan jasa Anda
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
//             Kelola Kategori
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Tambah Master Produk
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, atau kategori barang di sini..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
//             />
//             {searching && (
//               <Loader2 className="w-4 h-4 text-blue-500 animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
//             )}
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={() => setSearch("")}
//               className="bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/40 px-4 py-2.5 rounded-lg font-bold flex items-center justify-center w-full sm:w-auto transition-colors"
//               title="Bersihkan Pencarian"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold w-24">SKU</th>
//                 <th className="p-4 font-semibold">Nama Produk</th>
//                 <th className="p-4 font-semibold">Kategori</th>
//                 <th className="p-4 font-semibold text-center">Satuan</th>
//                 {!isGudang && (
//                   <th className="p-4 font-semibold text-right">
//                     Harga Beli Akhir
//                   </th>
//                 )}
//                 {!isGudang && (
//                   <th className="p-4 font-semibold text-right">HPP Berjalan</th>
//                 )}
//                 <th className="p-4 font-semibold text-right">
//                   Harga Jual Acuan
//                 </th>
//                 <th className="p-4 font-semibold text-center">
//                   Stok (All Gudang)
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody
//               className={`transition-opacity duration-150 ${
//                 searching ? "opacity-50" : "opacity-100"
//               }`}
//             >
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : products.length === 0 ? (
//                 <tr>
//                   <td colSpan={totalColCount} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     <p className="text-slate-500 dark:text-slate-400 font-medium">
//                       {search
//                         ? `Produk dengan kata kunci "${search}" tidak ditemukan.`
//                         : "Belum ada data Master Produk."}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 products.map((product) => {
//                   const totalStock = product.total_stock ?? 0;
//                   const isLowStock =
//                     totalStock <= 0 ||
//                     (product.min_stock > 0 && totalStock < product.min_stock);

//                   return (
//                     <tr
//                       key={product.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
//                         {product.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           {product.image_url && (
//                             <img
//                               src={product.image_url}
//                               alt={product.name}
//                               loading="lazy"
//                               className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
//                             />
//                           )}
//                           <span>{product.name}</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                           {product.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
//                         {product.unit || "-"}
//                       </td>
//                       {!isGudang && (
//                         <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
//                           {formatRp(product.buy_price)}
//                         </td>
//                       )}
//                       {!isGudang && (
//                         <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
//                           {formatRp(product.hpp)}
//                         </td>
//                       )}
//                       <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
//                         {formatRp(product.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             isLowStock
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-emerald-600 dark:text-emerald-400"
//                           }`}
//                         >
//                           {totalStock.toLocaleString("id-ID")}
//                         </span>
//                         {product.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] ${
//                               isLowStock
//                                 ? "text-red-500 font-bold"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             Min: {product.min_stock}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <Link
//                             to={`/produk/${product.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title="Lihat Riwayat Kartu Stok & Detail"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(product)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Edit Master Produk"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(product)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus Produk"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL TAMBAH / EDIT PRODUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Master Produk" : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formSku}
//                   onChange={(e) => setFormSku(e.target.value)}
//                   placeholder="Misal: BRG001"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Stok Minimum
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formMinStock}
//                     onChange={(e) =>
//                       setFormMinStock(Number(e.target.value) || 0)
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Foto Barang (Max 2MB)
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={formCategory}
//                     onChange={(e) => setFormCategory(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       Pilih Kategori...
//                     </option>
//                     {categories.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formUnit}
//                     onChange={(e) => setFormUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan
//                   Harga Beli diatur otomatis melalui modul Pembelian, Penjualan,
//                   dan Penyesuaian.
//                 </p>
//               </div>

//               <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR PRODUK & MATRIKS GUDANG */}
//       {printData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setPrintData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-5xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">{printData.reportName}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak Dokumen
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-6 text-black text-[11px] font-sans overflow-x-auto">
//               <div className="text-center mb-5">
//                 <div className="text-lg font-bold">
//                   PT. BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-sm font-bold mt-1">
//                   {printData.reportName}
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-800">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center w-10">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       SKU
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Nama Produk
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Kategori
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Satuan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       HPP Berjalan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Total Stok
//                     </th>
//                     {printData.warehouses.map((wh) => (
//                       <th
//                         key={wh.id}
//                         className="border border-slate-800 p-1.5 text-center"
//                       >
//                         {wh.name}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.products.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7 + printData.warehouses.length}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data produk ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.products.map((p, idx) => (
//                       <tr key={p.id}>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center font-bold">
//                           {p.sku}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 font-bold">
//                           {p.name}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {p.category || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {p.unit || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-right">
//                           {formatRp(p.hpp)}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center font-bold">
//                           {p.total_stock.toLocaleString("id-ID")}
//                         </td>
//                         {printData.warehouses.map((wh) => (
//                           <td
//                             key={wh.id}
//                             className="border border-slate-800 p-1.5 text-center"
//                           >
//                             {(p.warehouse_stocks[wh.id] ?? 0).toLocaleString(
//                               "id-ID"
//                             )}
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
//   ArrowUpDown,
//   ArrowUp,
//   ArrowDown,
//   Filter,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type CategoryOption = {
//   id: number;
//   name: string;
// };

// type ProductRow = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   buy_price: number;
//   hpp: number;
//   sell_price: number;
//   total_stock: number;
//   min_stock: number;
//   image?: string | null;
//   image_url?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   warehouses: { id: number; name: string }[];
//   products: {
//     id: number;
//     sku: string;
//     name: string;
//     category?: string | null;
//     unit?: string | null;
//     hpp: number;
//     total_stock: number;
//     warehouse_stocks: Record<number, number>;
//   }[];
// };

// type ProductListCache = {
//   products: ProductRow[];
//   categories: CategoryOption[];
//   nextSku: string;
// };

// type TextColumnKey = "sku" | "name" | "category" | "unit";
// type NumberColumnKey = "buy_price" | "hpp" | "sell_price" | "total_stock";
// type SortColumnKey = TextColumnKey | NumberColumnKey;
// type SortDirection = "asc" | "desc";

// type TextColumnFilter = {
//   text: string;
//   firstLetter: string; // "" = semua, atau "A".."Z" / "0-9"
// };

// type ColumnFiltersState = Record<TextColumnKey, TextColumnFilter>;

// const CACHE_PREFIX = "bmp_products_list_v1_";
// const ALL_PRODUCTS_CACHE_KEY = `${CACHE_PREFIX}all`;

// const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// const COLUMN_LABELS: Record<SortColumnKey, string> = {
//   sku: "SKU",
//   name: "Nama Produk",
//   category: "Kategori",
//   unit: "Satuan",
//   buy_price: "Harga Beli Akhir",
//   hpp: "HPP Berjalan",
//   sell_price: "Harga Jual Acuan",
//   total_stock: "Stok (All Gudang)",
// };

// const EMPTY_COLUMN_FILTERS: ColumnFiltersState = {
//   sku: { text: "", firstLetter: "" },
//   name: { text: "", firstLetter: "" },
//   category: { text: "", firstLetter: "" },
//   unit: { text: "", firstLetter: "" },
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function ProductsPage() {
//   const { user } = useAuth();
//   const isGudang = user?.role === "Gudang";

//   const initialCacheRef = useRef<ProductListCache | null>(
//     readSwrCache<ProductListCache>(ALL_PRODUCTS_CACHE_KEY)
//   );

//   const [products, setProducts] = useState<ProductRow[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [categories, setCategories] = useState<CategoryOption[]>(
//     () => initialCacheRef.current?.categories ?? []
//   );
//   const [nextSku, setNextSku] = useState(
//     () => initialCacheRef.current?.nextSku ?? "BRG001"
//   );

//   // Global Real-Time Search, Column Filters & Sorting
//   const [search, setSearch] = useState("");
//   const [columnFilters, setColumnFilters] =
//     useState<ColumnFiltersState>(EMPTY_COLUMN_FILTERS);
//   const [sortConfig, setSortConfig] = useState<{
//     key: SortColumnKey;
//     direction: SortDirection;
//   } | null>(null);

//   // Popover Filter Kolom Teks (fixed positioning agar tidak terpotong overflow tabel)
//   const [openFilterCol, setOpenFilterCol] = useState<{
//     key: TextColumnKey;
//     top: number;
//     left: number;
//   } | null>(null);
//   const popoverRef = useRef<HTMLDivElement | null>(null);

//   // Loading & Feedback
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create / Edit Modal
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formSku, setFormSku] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formCategory, setFormCategory] = useState("");
//   const [formUnit, setFormUnit] = useState("Pcs");
//   const [formMinStock, setFormMinStock] = useState(0);
//   const [formImage, setFormImage] = useState<File | null>(null);

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   // Ambil seluruh master produk sekali (SWR) agar filter & search 0ms di client
//   const fetchProducts = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/products", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: ProductListCache = {
//         products: d?.products ?? [],
//         categories: d?.categories ?? [],
//         nextSku: d?.nextSku ?? "BRG001",
//       };

//       setProducts(fresh.products);
//       setCategories(fresh.categories);
//       setNextSku(fresh.nextSku);
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data produk."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProducts(false);

//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchProducts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchProducts]);

//   // Tutup popover saat klik di luar atau saat resize
//   useEffect(() => {
//     if (!openFilterCol) return;

//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         popoverRef.current &&
//         !popoverRef.current.contains(e.target as Node)
//       ) {
//         setOpenFilterCol(null);
//       }
//     };
//     const handleClose = () => setOpenFilterCol(null);

//     document.addEventListener("mousedown", handleClickOutside);
//     window.addEventListener("resize", handleClose);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       window.removeEventListener("resize", handleClose);
//     };
//   }, [openFilterCol]);

//   // --- HELPER SORT & FILTER KOLOM ---
//   const toggleSort = (key: SortColumnKey) => {
//     setSortConfig((prev) => {
//       if (!prev || prev.key !== key) return { key, direction: "asc" };
//       if (prev.direction === "asc") return { key, direction: "desc" };
//       return null;
//     });
//   };

//   const setExplicitSort = (key: SortColumnKey, direction: SortDirection) => {
//     setSortConfig((prev) =>
//       prev?.key === key && prev.direction === direction
//         ? null
//         : { key, direction }
//     );
//   };

//   const openColumnFilterPopover = (
//     key: TextColumnKey,
//     buttonEl: HTMLButtonElement
//   ) => {
//     if (openFilterCol?.key === key) {
//       setOpenFilterCol(null);
//       return;
//     }
//     const rect = buttonEl.getBoundingClientRect();
//     const popoverWidth = 272;
//     const clampedLeft = Math.min(
//       Math.max(12, rect.left),
//       window.innerWidth - popoverWidth - 12
//     );
//     const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
//     setOpenFilterCol({ key, top, left: clampedLeft });
//   };

//   const updateColumnFilter = (
//     key: TextColumnKey,
//     patch: Partial<TextColumnFilter>
//   ) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { ...prev[key], ...patch },
//     }));
//   };

//   const resetColumnFilter = (key: TextColumnKey) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { text: "", firstLetter: "" },
//     }));
//     if (sortConfig?.key === key) {
//       setSortConfig(null);
//     }
//   };

//   const resetAllFilters = () => {
//     setSearch("");
//     setColumnFilters(EMPTY_COLUMN_FILTERS);
//     setSortConfig(null);
//     setOpenFilterCol(null);
//   };

//   // Kumpulan huruf awal yang tersedia di tiap kolom teks (untuk menandai tombol huruf aktif)
//   const availableLettersByCol = useMemo(() => {
//     const sets: Record<TextColumnKey, Set<string>> = {
//       sku: new Set(),
//       name: new Set(),
//       category: new Set(),
//       unit: new Set(),
//     };

//     for (const p of products) {
//       (["sku", "name", "category", "unit"] as TextColumnKey[]).forEach((k) => {
//         const val = String(p[k] ?? "").trim();
//         if (!val) return;
//         const first = val.charAt(0).toUpperCase();
//         if (first >= "A" && first <= "Z") {
//           sets[k].add(first);
//         } else if (first >= "0" && first <= "9") {
//           sets[k].add("0-9");
//         }
//       });
//     }
//     return sets;
//   }, [products]);

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedProducts = useMemo(() => {
//     const globalQ = search.trim().toLowerCase();

//     const filtered = products.filter((p) => {
//       // 1. Filter global search bar (0ms real-time)
//       if (globalQ !== "") {
//         const haystack = `${p.sku || ""} ${p.name || ""} ${p.category || ""} ${
//           p.unit || ""
//         }`.toLowerCase();
//         if (!haystack.includes(globalQ)) return false;
//       }

//       // 2. Filter per kolom teks (berdasarkan kata & alfabet huruf pertama)
//       for (const col of ["sku", "name", "category", "unit"] as TextColumnKey[]) {
//         const f = columnFilters[col];
//         if (!f.text.trim() && !f.firstLetter) continue;

//         const rawVal = String(p[col] ?? "").trim();
//         const lowerVal = rawVal.toLowerCase();

//         if (f.text.trim() && !lowerVal.includes(f.text.trim().toLowerCase())) {
//           return false;
//         }

//         if (f.firstLetter) {
//           if (!rawVal) return false;
//           const firstChar = rawVal.charAt(0).toUpperCase();
//           if (f.firstLetter === "0-9") {
//             if (firstChar < "0" || firstChar > "9") return false;
//           } else if (firstChar !== f.firstLetter) {
//             return false;
//           }
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;

//     const { key, direction } = sortConfig;
//     const isNumericCol =
//       key === "buy_price" ||
//       key === "hpp" ||
//       key === "sell_price" ||
//       key === "total_stock";

//     return [...filtered].sort((a, b) => {
//       if (isNumericCol) {
//         const diff = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//         return direction === "asc" ? diff : -diff;
//       }
//       const strA = String(a[key] ?? "").trim();
//       const strB = String(b[key] ?? "").trim();
//       const cmp = strA.localeCompare(strB, "id", {
//         numeric: true,
//         sensitivity: "base",
//       });
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [products, search, columnFilters, sortConfig]);

//   const hasActiveColumnFilters = (
//     ["sku", "name", "category", "unit"] as TextColumnKey[]
//   ).some((k) => columnFilters[k].text.trim() !== "" || columnFilters[k].firstLetter !== "");

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // --- CRUD & EXPORT HANDLERS ---
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormSku(nextSku);
//     setFormName("");
//     setFormCategory("");
//     setFormUnit("Pcs");
//     setFormMinStock(0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const openEditModal = (p: ProductRow) => {
//     setEditingId(p.id);
//     setFormSku(p.sku);
//     setFormName(p.name);
//     setFormCategory(p.category || "");
//     setFormUnit(p.unit || "Pcs");
//     setFormMinStock(p.min_stock ?? 0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const fd = new FormData();
//       fd.append("sku", formSku.trim().toUpperCase());
//       fd.append("name", formName.trim());
//       fd.append("category", formCategory);
//       fd.append("unit", formUnit.trim());
//       fd.append("min_stock", String(formMinStock || 0));
//       if (formImage) {
//         fd.append("image", formImage);
//       }

//       let res;
//       if (editingId) {
//         fd.append("_method", "PUT");
//         res = await api.post(`/products/${editingId}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         res = await api.post("/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Master Produk berhasil disimpan.",
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchProducts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan master produk."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDelete = async (p: ProductRow) => {
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus produk "${p.name}" secara permanen?`
//       )
//     )
//       return;

//     const prevProducts = products;
//     const nextProducts = products.filter((item) => item.id !== p.id);

//     setProducts(nextProducts);
//     writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//       products: nextProducts,
//       categories,
//       nextSku,
//     });

//     try {
//       const res = await api.delete(`/products/${p.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Produk berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(`bmp_product_detail_v1_${p.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: nextProducts,
//         categories,
//         nextSku,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setProducts(prevProducts);
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: prevProducts,
//         categories,
//         nextSku,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus produk."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Produk_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "json" },
//         });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data produk."),
//       });
//     }
//   };

//   // --- HELPER RENDER HEADER KOLOM ---
//   const renderSortIcon = (key: SortColumnKey) => {
//     if (sortConfig?.key !== key) {
//       return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
//     }
//     return sortConfig.direction === "asc" ? (
//       <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     ) : (
//       <ArrowDown className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     );
//   };

//   const renderTextColumnHeader = (
//     key: TextColumnKey,
//     align: "left" | "center" = "left"
//   ) => {
//     const f = columnFilters[key];
//     const isFilterActive = f.text.trim() !== "" || f.firstLetter !== "";
//     const isSorted = sortConfig?.key === key;

//     return (
//       <div
//         className={`flex items-center gap-1.5 ${
//           align === "center" ? "justify-center" : "justify-between"
//         }`}
//       >
//         <button
//           type="button"
//           onClick={() => toggleSort(key)}
//           title={`Urutkan ${COLUMN_LABELS[key]} (A-Z / Z-A)`}
//           className={`inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//             isSorted ? "text-blue-600 dark:text-blue-400" : ""
//           }`}
//         >
//           <span>{COLUMN_LABELS[key]}</span>
//           {renderSortIcon(key)}
//         </button>

//         <button
//           type="button"
//           onClick={(e) => openColumnFilterPopover(key, e.currentTarget)}
//           title={`Filter ${COLUMN_LABELS[key]} (Nama & Alfabet)`}
//           className={`p-1 rounded transition-colors ${
//             isFilterActive || openFilterCol?.key === key
//               ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
//               : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
//           }`}
//         >
//           <Filter className="w-3.5 h-3.5" />
//         </button>
//       </div>
//     );
//   };

//   const renderNumberColumnHeader = (
//     key: NumberColumnKey,
//     align: "right" | "center" = "right"
//   ) => {
//     const isSorted = sortConfig?.key === key;
//     return (
//       <button
//         type="button"
//         onClick={() => toggleSort(key)}
//         title={`Urutkan ${COLUMN_LABELS[key]} (Ascending / Descending)`}
//         className={`w-full inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//           align === "right" ? "justify-end" : "justify-center"
//         } ${isSorted ? "text-blue-600 dark:text-blue-400" : ""}`}
//       >
//         <span>{COLUMN_LABELS[key]}</span>
//         {renderSortIcon(key)}
//       </button>
//     );
//   };

//   const totalColCount = isGudang ? 7 : 9;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             Daftar Produk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data master barang dan jasa Anda
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
//             Kelola Kategori
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Tambah Master Produk
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH 0ms + RINGKASAN FILTER AKTIF */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors space-y-3">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, kategori, atau satuan (langsung tampil real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors"
//                 title="Bersihkan Pencarian"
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

//         {/* Chip Filter & Info Jumlah Data */}
//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedProducts.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {products.length}
//               </b>{" "}
//               produk
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {(["sku", "name", "category", "unit"] as TextColumnKey[]).map(
//                   (col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {COLUMN_LABELS[col]}:
//                         {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                         {f.firstLetter && f.text.trim() && " +"}
//                         {f.text.trim() && ` "${f.text.trim()}"`}
//                         <button
//                           type="button"
//                           onClick={() => resetColumnFilter(col)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     );
//                   }
//                 )}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     Urut: {COLUMN_LABELS[sortConfig.key]} (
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

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 select-none">
//               <tr>
//                 <th className="p-4 w-32">{renderTextColumnHeader("sku")}</th>
//                 <th className="p-4">{renderTextColumnHeader("name")}</th>
//                 <th className="p-4 w-44">
//                   {renderTextColumnHeader("category")}
//                 </th>
//                 <th className="p-4 w-32 text-center">
//                   {renderTextColumnHeader("unit", "center")}
//                 </th>
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("buy_price", "right")}
//                   </th>
//                 )}
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("hpp", "right")}
//                   </th>
//                 )}
//                 <th className="p-4 text-right">
//                   {renderNumberColumnHeader("sell_price", "right")}
//                 </th>
//                 <th className="p-4 text-center">
//                   {renderNumberColumnHeader("total_stock", "center")}
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedProducts.length === 0 ? (
//                 <tr>
//                   <td colSpan={totalColCount} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     <p className="text-slate-500 dark:text-slate-400 font-medium">
//                       {hasAnyFilterOrSort
//                         ? "Tidak ada produk yang cocok dengan pencarian atau filter kolom."
//                         : "Belum ada data Master Produk."}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 displayedProducts.map((product) => {
//                   const totalStock = product.total_stock ?? 0;
//                   const isLowStock =
//                     totalStock <= 0 ||
//                     (product.min_stock > 0 && totalStock < product.min_stock);

//                   return (
//                     <tr
//                       key={product.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
//                         {product.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           {product.image_url && (
//                             <img
//                               src={product.image_url}
//                               alt={product.name}
//                               loading="lazy"
//                               className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
//                             />
//                           )}
//                           <span>{product.name}</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                           {product.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
//                         {product.unit || "-"}
//                       </td>
//                       {!isGudang && (
//                         <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
//                           {formatRp(product.buy_price)}
//                         </td>
//                       )}
//                       {!isGudang && (
//                         <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
//                           {formatRp(product.hpp)}
//                         </td>
//                       )}
//                       <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
//                         {formatRp(product.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             isLowStock
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-emerald-600 dark:text-emerald-400"
//                           }`}
//                         >
//                           {totalStock.toLocaleString("id-ID")}
//                         </span>
//                         {product.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] ${
//                               isLowStock
//                                 ? "text-red-500 font-bold"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             Min: {product.min_stock}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <Link
//                             to={`/produk/${product.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title="Lihat Riwayat Kartu Stok & Detail"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(product)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Edit Master Produk"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(product)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus Produk"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* POPOVER FILTER KOLOM TEKS (Nama + Alfabet Huruf Pertama + Sort A-Z / Z-A) */}
//       {openFilterCol && (
//         <div
//           ref={popoverRef}
//           style={{ top: openFilterCol.top, left: openFilterCol.left }}
//           className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3 print:hidden"
//         >
//           <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
//             <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
//               Filter {COLUMN_LABELS[openFilterCol.key]}
//             </span>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="text-slate-400 hover:text-red-500 p-0.5 rounded"
//             >
//               <X className="w-3.5 h-3.5" />
//             </button>
//           </div>

//           {/* 1. Sortir Alfabet Ascending / Descending */}
//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               Urutkan Alfabet
//             </p>
//             <div className="grid grid-cols-2 gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "asc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "asc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowUp className="w-3 h-3" /> A → Z (Asc)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "desc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "desc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowDown className="w-3 h-3" /> Z → A (Desc)
//               </button>
//             </div>
//           </div>

//           {/* 2. Filter Berdasarkan Nama / Teks Kolom (Real-time 0ms) */}
//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               Filter Kata / Nama
//             </p>
//             <div className="relative">
//               <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//               <input
//                 type="text"
//                 autoFocus
//                 value={columnFilters[openFilterCol.key].text}
//                 onChange={(e) =>
//                   updateColumnFilter(openFilterCol.key, {
//                     text: e.target.value,
//                   })
//                 }
//                 placeholder={`Cari ${COLUMN_LABELS[
//                   openFilterCol.key
//                 ].toLowerCase()}...`}
//                 className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               {columnFilters[openFilterCol.key].text && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { text: "" })
//                   }
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* 3. Filter Berdasarkan Alfabet Huruf Pertama */}
//           <div>
//             <div className="flex items-center justify-between mb-1.5">
//               <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
//                 Huruf Pertama
//               </p>
//               {columnFilters[openFilterCol.key].firstLetter && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { firstLetter: "" })
//                   }
//                   className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                 >
//                   Semua
//                 </button>
//               )}
//             </div>
//             <div className="grid grid-cols-7 gap-1">
//               {[...ALPHABET, "0-9"].map((letter) => {
//                 const isSelected =
//                   columnFilters[openFilterCol.key].firstLetter === letter;
//                 const hasMatch =
//                   availableLettersByCol[openFilterCol.key].has(letter);

//                 return (
//                   <button
//                     key={letter}
//                     type="button"
//                     onClick={() =>
//                       updateColumnFilter(openFilterCol.key, {
//                         firstLetter: isSelected ? "" : letter,
//                       })
//                     }
//                     className={`h-6 rounded text-[10px] font-bold transition-colors ${
//                       letter === "0-9" ? "col-span-2" : ""
//                     } ${
//                       isSelected
//                         ? "bg-blue-600 text-white shadow-sm"
//                         : hasMatch
//                         ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-blue-900/40"
//                         : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
//                     }`}
//                   >
//                     {letter}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Footer Reset */}
//           <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
//             <button
//               type="button"
//               onClick={() => resetColumnFilter(openFilterCol.key)}
//               className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
//             >
//               Reset Kolom
//             </button>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
//             >
//               Selesai
//             </button>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAMBAH / EDIT PRODUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Master Produk" : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formSku}
//                   onChange={(e) => setFormSku(e.target.value)}
//                   placeholder="Misal: BRG001"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Stok Minimum
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formMinStock}
//                     onChange={(e) =>
//                       setFormMinStock(Number(e.target.value) || 0)
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Foto Barang (Max 2MB)
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={formCategory}
//                     onChange={(e) => setFormCategory(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       Pilih Kategori...
//                     </option>
//                     {categories.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formUnit}
//                     onChange={(e) => setFormUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan
//                   Harga Beli diatur otomatis melalui modul Pembelian, Penjualan,
//                   dan Penyesuaian.
//                 </p>
//               </div>

//               <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR PRODUK & MATRIKS GUDANG */}
//       {printData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setPrintData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-5xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">{printData.reportName}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak Dokumen
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-6 text-black text-[11px] font-sans overflow-x-auto">
//               <div className="text-center mb-5">
//                 <div className="text-lg font-bold">
//                   PT. BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-sm font-bold mt-1">
//                   {printData.reportName}
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-800">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center w-10">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       SKU
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Nama Produk
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Kategori
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Satuan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       HPP Berjalan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Total Stok
//                     </th>
//                     {printData.warehouses.map((wh) => (
//                       <th
//                         key={wh.id}
//                         className="border border-slate-800 p-1.5 text-center"
//                       >
//                         {wh.name}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.products.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7 + printData.warehouses.length}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data produk ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.products.map((p, idx) => (
//                       <tr key={p.id}>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center font-bold">
//                           {p.sku}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 font-bold">
//                           {p.name}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {p.category || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center">
//                           {p.unit || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-right">
//                           {formatRp(p.hpp)}
//                         </td>
//                         <td className="border border-slate-800 p-1.5 text-center font-bold">
//                           {p.total_stock.toLocaleString("id-ID")}
//                         </td>
//                         {printData.warehouses.map((wh) => (
//                           <td
//                             key={wh.id}
//                             className="border border-slate-800 p-1.5 text-center"
//                           >
//                             {(p.warehouse_stocks[wh.id] ?? 0).toLocaleString(
//                               "id-ID"
//                             )}
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
//   ArrowUpDown,
//   ArrowUp,
//   ArrowDown,
//   Filter,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type CategoryOption = {
//   id: number;
//   name: string;
// };

// type ProductRow = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   buy_price: number;
//   hpp: number;
//   sell_price: number;
//   total_stock: number;
//   min_stock: number;
//   image?: string | null;
//   image_url?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   warehouses: { id: number; name: string }[];
//   products: {
//     id: number;
//     sku: string;
//     name: string;
//     category?: string | null;
//     unit?: string | null;
//     hpp: number;
//     total_stock: number;
//     warehouse_stocks: Record<number, number>;
//   }[];
// };

// type ProductListCache = {
//   products: ProductRow[];
//   categories: CategoryOption[];
//   nextSku: string;
// };

// type TextColumnKey = "sku" | "name" | "category" | "unit";
// type NumberColumnKey = "buy_price" | "hpp" | "sell_price" | "total_stock";
// type SortColumnKey = TextColumnKey | NumberColumnKey;
// type SortDirection = "asc" | "desc";

// type TextColumnFilter = {
//   text: string;
//   firstLetter: string; // "" = semua, atau "A".."Z" / "0-9"
// };

// type ColumnFiltersState = Record<TextColumnKey, TextColumnFilter>;

// const CACHE_PREFIX = "bmp_products_list_v1_";
// const ALL_PRODUCTS_CACHE_KEY = `${CACHE_PREFIX}all`;

// const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// const COLUMN_LABELS: Record<SortColumnKey, string> = {
//   sku: "SKU",
//   name: "Nama Produk",
//   category: "Kategori",
//   unit: "Satuan",
//   buy_price: "Harga Beli Akhir",
//   hpp: "HPP Berjalan",
//   sell_price: "Harga Jual Acuan",
//   total_stock: "Stok (All Gudang)",
// };

// const EMPTY_COLUMN_FILTERS: ColumnFiltersState = {
//   sku: { text: "", firstLetter: "" },
//   name: { text: "", firstLetter: "" },
//   category: { text: "", firstLetter: "" },
//   unit: { text: "", firstLetter: "" },
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildProductReportHtml = (data: ExportPrintPayload): string => {
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const warehouseHeaders = data.warehouses
//     .map((wh) => `<th class="center">${escapeHtml(wh.name)}</th>`)
//     .join("");

//   const totalColspan = 7 + data.warehouses.length;

//   const rowsHtml =
//     data.products.length === 0
//       ? `<tr><td colspan="${totalColspan}" class="center" style="padding: 16px;">Tidak ada data produk ditemukan.</td></tr>`
//       : data.products
//           .map((p, idx) => {
//             const whCells = data.warehouses
//               .map(
//                 (wh) =>
//                   `<td class="center">${Math.round(
//                     Number(p.warehouse_stocks?.[wh.id] ?? 0)
//                   ).toLocaleString("id-ID")}</td>`
//               )
//               .join("");

//             return `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="center font-mono bold">${escapeHtml(p.sku)}</td>
//                 <td class="bold">${escapeHtml(p.name)}</td>
//                 <td class="center">${escapeHtml(p.category || "-")}</td>
//                 <td class="center">${escapeHtml(p.unit || "-")}</td>
//                 <td class="right">${formatRp(Number(p.hpp ?? 0))}</td>
//                 <td class="center bold">${Math.round(
//                   Number(p.total_stock ?? 0)
//                 ).toLocaleString("id-ID")}</td>
//                 ${whCells}
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     th, td { border: 1px solid #334155; padding: 6px 8px; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//     <div class="print-meta">Dicetak pada: ${escapeHtml(printedAt)}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th class="center" style="width: 36px;">No.</th>
//         <th class="center" style="width: 90px;">SKU</th>
//         <th class="center">Nama Produk</th>
//         <th class="center" style="width: 110px;">Kategori</th>
//         <th class="center" style="width: 65px;">Satuan</th>
//         <th class="center" style="width: 110px;">HPP Berjalan</th>
//         <th class="center" style="width: 80px;">Total Stok</th>
//         ${warehouseHeaders}
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printProductReportDirect = (data: ExportPrintPayload) => {
//   const html = buildProductReportHtml(data);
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
//   document.title = data.reportName || "Daftar Master Produk";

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

// export default function ProductsPage() {
//   const { user } = useAuth();
//   const isGudang = user?.role === "Gudang";

//   const initialCacheRef = useRef<ProductListCache | null>(
//     readSwrCache<ProductListCache>(ALL_PRODUCTS_CACHE_KEY)
//   );

//   const [products, setProducts] = useState<ProductRow[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [categories, setCategories] = useState<CategoryOption[]>(
//     () => initialCacheRef.current?.categories ?? []
//   );
//   const [nextSku, setNextSku] = useState(
//     () => initialCacheRef.current?.nextSku ?? "BRG001"
//   );

//   // Global Real-Time Search, Column Filters & Sorting
//   const [search, setSearch] = useState("");
//   const [columnFilters, setColumnFilters] =
//     useState<ColumnFiltersState>(EMPTY_COLUMN_FILTERS);
//   const [sortConfig, setSortConfig] = useState<{
//     key: SortColumnKey;
//     direction: SortDirection;
//   } | null>(null);

//   // Popover Filter Kolom Teks (fixed positioning agar tidak terpotong overflow tabel)
//   const [openFilterCol, setOpenFilterCol] = useState<{
//     key: TextColumnKey;
//     top: number;
//     left: number;
//   } | null>(null);
//   const popoverRef = useRef<HTMLDivElement | null>(null);

//   // Loading & Feedback
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create / Edit Modal
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formSku, setFormSku] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formCategory, setFormCategory] = useState("");
//   const [formUnit, setFormUnit] = useState("Pcs");
//   const [formMinStock, setFormMinStock] = useState(0);
//   const [formImage, setFormImage] = useState<File | null>(null);

//   // Ambil seluruh master produk sekali (SWR) agar filter & search 0ms di client
//   const fetchProducts = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/products", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: ProductListCache = {
//         products: d?.products ?? [],
//         categories: d?.categories ?? [],
//         nextSku: d?.nextSku ?? "BRG001",
//       };

//       setProducts(fresh.products);
//       setCategories(fresh.categories);
//       setNextSku(fresh.nextSku);
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data produk."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProducts(false);

//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchProducts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchProducts]);

//   // Tutup popover saat klik di luar atau saat resize
//   useEffect(() => {
//     if (!openFilterCol) return;

//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         popoverRef.current &&
//         !popoverRef.current.contains(e.target as Node)
//       ) {
//         setOpenFilterCol(null);
//       }
//     };
//     const handleClose = () => setOpenFilterCol(null);

//     document.addEventListener("mousedown", handleClickOutside);
//     window.addEventListener("resize", handleClose);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       window.removeEventListener("resize", handleClose);
//     };
//   }, [openFilterCol]);

//   // --- HELPER SORT & FILTER KOLOM ---
//   const toggleSort = (key: SortColumnKey) => {
//     setSortConfig((prev) => {
//       if (!prev || prev.key !== key) return { key, direction: "asc" };
//       if (prev.direction === "asc") return { key, direction: "desc" };
//       return null;
//     });
//   };

//   const setExplicitSort = (key: SortColumnKey, direction: SortDirection) => {
//     setSortConfig((prev) =>
//       prev?.key === key && prev.direction === direction
//         ? null
//         : { key, direction }
//     );
//   };

//   const openColumnFilterPopover = (
//     key: TextColumnKey,
//     buttonEl: HTMLButtonElement
//   ) => {
//     if (openFilterCol?.key === key) {
//       setOpenFilterCol(null);
//       return;
//     }
//     const rect = buttonEl.getBoundingClientRect();
//     const popoverWidth = 272;
//     const clampedLeft = Math.min(
//       Math.max(12, rect.left),
//       window.innerWidth - popoverWidth - 12
//     );
//     const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
//     setOpenFilterCol({ key, top, left: clampedLeft });
//   };

//   const updateColumnFilter = (
//     key: TextColumnKey,
//     patch: Partial<TextColumnFilter>
//   ) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { ...prev[key], ...patch },
//     }));
//   };

//   const resetColumnFilter = (key: TextColumnKey) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { text: "", firstLetter: "" },
//     }));
//     if (sortConfig?.key === key) {
//       setSortConfig(null);
//     }
//   };

//   const resetAllFilters = () => {
//     setSearch("");
//     setColumnFilters(EMPTY_COLUMN_FILTERS);
//     setSortConfig(null);
//     setOpenFilterCol(null);
//   };

//   // Kumpulan huruf awal yang tersedia di tiap kolom teks (untuk menandai tombol huruf aktif)
//   const availableLettersByCol = useMemo(() => {
//     const sets: Record<TextColumnKey, Set<string>> = {
//       sku: new Set(),
//       name: new Set(),
//       category: new Set(),
//       unit: new Set(),
//     };

//     for (const p of products) {
//       (["sku", "name", "category", "unit"] as TextColumnKey[]).forEach((k) => {
//         const val = String(p[k] ?? "").trim();
//         if (!val) return;
//         const first = val.charAt(0).toUpperCase();
//         if (first >= "A" && first <= "Z") {
//           sets[k].add(first);
//         } else if (first >= "0" && first <= "9") {
//           sets[k].add("0-9");
//         }
//       });
//     }
//     return sets;
//   }, [products]);

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedProducts = useMemo(() => {
//     const globalQ = search.trim().toLowerCase();

//     const filtered = products.filter((p) => {
//       // 1. Filter global search bar (0ms real-time)
//       if (globalQ !== "") {
//         const haystack = `${p.sku || ""} ${p.name || ""} ${p.category || ""} ${
//           p.unit || ""
//         }`.toLowerCase();
//         if (!haystack.includes(globalQ)) return false;
//       }

//       // 2. Filter per kolom teks (berdasarkan kata & alfabet huruf pertama)
//       for (const col of ["sku", "name", "category", "unit"] as TextColumnKey[]) {
//         const f = columnFilters[col];
//         if (!f.text.trim() && !f.firstLetter) continue;

//         const rawVal = String(p[col] ?? "").trim();
//         const lowerVal = rawVal.toLowerCase();

//         if (f.text.trim() && !lowerVal.includes(f.text.trim().toLowerCase())) {
//           return false;
//         }

//         if (f.firstLetter) {
//           if (!rawVal) return false;
//           const firstChar = rawVal.charAt(0).toUpperCase();
//           if (f.firstLetter === "0-9") {
//             if (firstChar < "0" || firstChar > "9") return false;
//           } else if (firstChar !== f.firstLetter) {
//             return false;
//           }
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;

//     const { key, direction } = sortConfig;
//     const isNumericCol =
//       key === "buy_price" ||
//       key === "hpp" ||
//       key === "sell_price" ||
//       key === "total_stock";

//     return [...filtered].sort((a, b) => {
//       if (isNumericCol) {
//         const diff = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//         return direction === "asc" ? diff : -diff;
//       }
//       const strA = String(a[key] ?? "").trim();
//       const strB = String(b[key] ?? "").trim();
//       const cmp = strA.localeCompare(strB, "id", {
//         numeric: true,
//         sensitivity: "base",
//       });
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [products, search, columnFilters, sortConfig]);

//   const hasActiveColumnFilters = (
//     ["sku", "name", "category", "unit"] as TextColumnKey[]
//   ).some(
//     (k) =>
//       columnFilters[k].text.trim() !== "" || columnFilters[k].firstLetter !== ""
//   );

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // --- CRUD & EXPORT HANDLERS ---
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormSku(nextSku);
//     setFormName("");
//     setFormCategory("");
//     setFormUnit("Pcs");
//     setFormMinStock(0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const openEditModal = (p: ProductRow) => {
//     setEditingId(p.id);
//     setFormSku(p.sku);
//     setFormName(p.name);
//     setFormCategory(p.category || "");
//     setFormUnit(p.unit || "Pcs");
//     setFormMinStock(p.min_stock ?? 0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const fd = new FormData();
//       fd.append("sku", formSku.trim().toUpperCase());
//       fd.append("name", formName.trim());
//       fd.append("category", formCategory);
//       fd.append("unit", formUnit.trim());
//       fd.append("min_stock", String(formMinStock || 0));
//       if (formImage) {
//         fd.append("image", formImage);
//       }

//       let res;
//       if (editingId) {
//         fd.append("_method", "PUT");
//         res = await api.post(`/products/${editingId}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         res = await api.post("/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Master Produk berhasil disimpan.",
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchProducts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan master produk."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDelete = async (p: ProductRow) => {
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus produk "${p.name}" secara permanen?`
//       )
//     )
//       return;

//     const prevProducts = products;
//     const nextProducts = products.filter((item) => item.id !== p.id);

//     setProducts(nextProducts);
//     writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//       products: nextProducts,
//       categories,
//       nextSku,
//     });

//     try {
//       const res = await api.delete(`/products/${p.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Produk berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(`bmp_product_detail_v1_${p.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: nextProducts,
//         categories,
//         nextSku,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setProducts(prevProducts);
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: prevProducts,
//         categories,
//         nextSku,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus produk."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Produk_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "json" },
//         });
//         if (res.data?.data) {
//           printProductReportDirect(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data produk."),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // --- HELPER RENDER HEADER KOLOM ---
//   const renderSortIcon = (key: SortColumnKey) => {
//     if (sortConfig?.key !== key) {
//       return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
//     }
//     return sortConfig.direction === "asc" ? (
//       <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     ) : (
//       <ArrowDown className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     );
//   };

//   const renderTextColumnHeader = (
//     key: TextColumnKey,
//     align: "left" | "center" = "left"
//   ) => {
//     const f = columnFilters[key];
//     const isFilterActive = f.text.trim() !== "" || f.firstLetter !== "";
//     const isSorted = sortConfig?.key === key;

//     return (
//       <div
//         className={`flex items-center gap-1.5 ${
//           align === "center" ? "justify-center" : "justify-between"
//         }`}
//       >
//         <button
//           type="button"
//           onClick={() => toggleSort(key)}
//           title={`Urutkan ${COLUMN_LABELS[key]} (A-Z / Z-A)`}
//           className={`inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//             isSorted ? "text-blue-600 dark:text-blue-400" : ""
//           }`}
//         >
//           <span>{COLUMN_LABELS[key]}</span>
//           {renderSortIcon(key)}
//         </button>

//         <button
//           type="button"
//           onClick={(e) => openColumnFilterPopover(key, e.currentTarget)}
//           title={`Filter ${COLUMN_LABELS[key]} (Nama & Alfabet)`}
//           className={`p-1 rounded transition-colors ${
//             isFilterActive || openFilterCol?.key === key
//               ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
//               : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
//           }`}
//         >
//           <Filter className="w-3.5 h-3.5" />
//         </button>
//       </div>
//     );
//   };

//   const renderNumberColumnHeader = (
//     key: NumberColumnKey,
//     align: "right" | "center" = "right"
//   ) => {
//     const isSorted = sortConfig?.key === key;
//     return (
//       <button
//         type="button"
//         onClick={() => toggleSort(key)}
//         title={`Urutkan ${COLUMN_LABELS[key]} (Ascending / Descending)`}
//         className={`w-full inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//           align === "right" ? "justify-end" : "justify-center"
//         } ${isSorted ? "text-blue-600 dark:text-blue-400" : ""}`}
//       >
//         <span>{COLUMN_LABELS[key]}</span>
//         {renderSortIcon(key)}
//       </button>
//     );
//   };

//   const totalColCount = isGudang ? 7 : 9;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//             <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             Daftar Produk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data master barang dan jasa Anda
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting ? "Menyiapkan..." : "Ekspor Data"}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Unduh Excel (XLS)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
//             Kelola Kategori
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> Tambah Master Produk
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH 0ms + RINGKASAN FILTER AKTIF */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors space-y-3">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, kategori, atau satuan (langsung tampil real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors"
//                 title="Bersihkan Pencarian"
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

//         {/* Chip Filter & Info Jumlah Data */}
//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedProducts.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {products.length}
//               </b>{" "}
//               produk
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {(["sku", "name", "category", "unit"] as TextColumnKey[]).map(
//                   (col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {COLUMN_LABELS[col]}:
//                         {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                         {f.firstLetter && f.text.trim() && " +"}
//                         {f.text.trim() && ` "${f.text.trim()}"`}
//                         <button
//                           type="button"
//                           onClick={() => resetColumnFilter(col)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     );
//                   }
//                 )}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     Urut: {COLUMN_LABELS[sortConfig.key]} (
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

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 select-none">
//               <tr>
//                 <th className="p-4 w-32">{renderTextColumnHeader("sku")}</th>
//                 <th className="p-4">{renderTextColumnHeader("name")}</th>
//                 <th className="p-4 w-44">
//                   {renderTextColumnHeader("category")}
//                 </th>
//                 <th className="p-4 w-32 text-center">
//                   {renderTextColumnHeader("unit", "center")}
//                 </th>
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("buy_price", "right")}
//                   </th>
//                 )}
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("hpp", "right")}
//                   </th>
//                 )}
//                 <th className="p-4 text-right">
//                   {renderNumberColumnHeader("sell_price", "right")}
//                 </th>
//                 <th className="p-4 text-center">
//                   {renderNumberColumnHeader("total_stock", "center")}
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedProducts.length === 0 ? (
//                 <tr>
//                   <td colSpan={totalColCount} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     <p className="text-slate-500 dark:text-slate-400 font-medium">
//                       {hasAnyFilterOrSort
//                         ? "Tidak ada produk yang cocok dengan pencarian atau filter kolom."
//                         : "Belum ada data Master Produk."}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 displayedProducts.map((product) => {
//                   const totalStock = product.total_stock ?? 0;
//                   const isLowStock =
//                     totalStock <= 0 ||
//                     (product.min_stock > 0 && totalStock < product.min_stock);

//                   return (
//                     <tr
//                       key={product.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
//                         {product.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           {product.image_url && (
//                             <img
//                               src={product.image_url}
//                               alt={product.name}
//                               loading="lazy"
//                               className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
//                             />
//                           )}
//                           <span>{product.name}</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                           {product.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
//                         {product.unit || "-"}
//                       </td>
//                       {!isGudang && (
//                         <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
//                           {formatRp(product.buy_price)}
//                         </td>
//                       )}
//                       {!isGudang && (
//                         <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
//                           {formatRp(product.hpp)}
//                         </td>
//                       )}
//                       <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
//                         {formatRp(product.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             isLowStock
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-emerald-600 dark:text-emerald-400"
//                           }`}
//                         >
//                           {totalStock.toLocaleString("id-ID")}
//                         </span>
//                         {product.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] ${
//                               isLowStock
//                                 ? "text-red-500 font-bold"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             Min: {product.min_stock}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <Link
//                             to={`/produk/${product.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title="Lihat Riwayat Kartu Stok & Detail"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(product)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Edit Master Produk"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(product)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus Produk"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* POPOVER FILTER KOLOM TEKS (Nama + Alfabet Huruf Pertama + Sort A-Z / Z-A) */}
//       {openFilterCol && (
//         <div
//           ref={popoverRef}
//           style={{ top: openFilterCol.top, left: openFilterCol.left }}
//           className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3"
//         >
//           <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
//             <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
//               Filter {COLUMN_LABELS[openFilterCol.key]}
//             </span>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="text-slate-400 hover:text-red-500 p-0.5 rounded"
//             >
//               <X className="w-3.5 h-3.5" />
//             </button>
//           </div>

//           {/* 1. Sortir Alfabet Ascending / Descending */}
//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               Urutkan Alfabet
//             </p>
//             <div className="grid grid-cols-2 gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "asc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "asc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowUp className="w-3 h-3" /> A → Z (Asc)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "desc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "desc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowDown className="w-3 h-3" /> Z → A (Desc)
//               </button>
//             </div>
//           </div>

//           {/* 2. Filter Berdasarkan Nama / Teks Kolom (Real-time 0ms) */}
//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               Filter Kata / Nama
//             </p>
//             <div className="relative">
//               <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//               <input
//                 type="text"
//                 autoFocus
//                 value={columnFilters[openFilterCol.key].text}
//                 onChange={(e) =>
//                   updateColumnFilter(openFilterCol.key, {
//                     text: e.target.value,
//                   })
//                 }
//                 placeholder={`Cari ${COLUMN_LABELS[
//                   openFilterCol.key
//                 ].toLowerCase()}...`}
//                 className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               {columnFilters[openFilterCol.key].text && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { text: "" })
//                   }
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* 3. Filter Berdasarkan Alfabet Huruf Pertama */}
//           <div>
//             <div className="flex items-center justify-between mb-1.5">
//               <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
//                 Huruf Pertama
//               </p>
//               {columnFilters[openFilterCol.key].firstLetter && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { firstLetter: "" })
//                   }
//                   className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                 >
//                   Semua
//                 </button>
//               )}
//             </div>
//             <div className="grid grid-cols-7 gap-1">
//               {[...ALPHABET, "0-9"].map((letter) => {
//                 const isSelected =
//                   columnFilters[openFilterCol.key].firstLetter === letter;
//                 const hasMatch =
//                   availableLettersByCol[openFilterCol.key].has(letter);

//                 return (
//                   <button
//                     key={letter}
//                     type="button"
//                     onClick={() =>
//                       updateColumnFilter(openFilterCol.key, {
//                         firstLetter: isSelected ? "" : letter,
//                       })
//                     }
//                     className={`h-6 rounded text-[10px] font-bold transition-colors ${
//                       letter === "0-9" ? "col-span-2" : ""
//                     } ${
//                       isSelected
//                         ? "bg-blue-600 text-white shadow-sm"
//                         : hasMatch
//                         ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-blue-900/40"
//                         : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
//                     }`}
//                   >
//                     {letter}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Footer Reset */}
//           <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
//             <button
//               type="button"
//               onClick={() => resetColumnFilter(openFilterCol.key)}
//               className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
//             >
//               Reset Kolom
//             </button>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
//             >
//               Selesai
//             </button>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAMBAH / EDIT PRODUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Master Produk" : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formSku}
//                   onChange={(e) => setFormSku(e.target.value)}
//                   placeholder="Misal: BRG001"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Stok Minimum
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formMinStock}
//                     onChange={(e) =>
//                       setFormMinStock(Number(e.target.value) || 0)
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Foto Barang (Max 2MB)
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={formCategory}
//                     onChange={(e) => setFormCategory(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       Pilih Kategori...
//                     </option>
//                     {categories.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formUnit}
//                     onChange={(e) => setFormUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan
//                   Harga Beli diatur otomatis melalui modul Pembelian, Penjualan,
//                   dan Penyesuaian.
//                 </p>
//               </div>

//               <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
//   ArrowUpDown,
//   ArrowUp,
//   ArrowDown,
//   Filter,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type CategoryOption = { id: number; name: string };

// type ProductRow = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   buy_price: number;
//   hpp: number;
//   sell_price: number;
//   total_stock: number;
//   min_stock: number;
//   image?: string | null;
//   image_url?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   warehouses: { id: number; name: string }[];
//   products: {
//     id: number;
//     sku: string;
//     name: string;
//     category?: string | null;
//     unit?: string | null;
//     hpp: number;
//     total_stock: number;
//     warehouse_stocks: Record<number, number>;
//   }[];
// };

// type ProductPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   defaultTitle: string;
//   printedAt: string;
//   empty: string;
//   colSku: string;
//   colName: string;
//   colCategory: string;
//   colUnit: string;
//   colHpp: string;
//   colTotalStock: string;
// };

// type ProductListCache = {
//   products: ProductRow[];
//   categories: CategoryOption[];
//   nextSku: string;
// };

// type TextColumnKey = "sku" | "name" | "category" | "unit";
// type NumberColumnKey = "buy_price" | "hpp" | "sell_price" | "total_stock";
// type SortColumnKey = TextColumnKey | NumberColumnKey;
// type SortDirection = "asc" | "desc";
// type TextColumnFilter = { text: string; firstLetter: string };
// type ColumnFiltersState = Record<TextColumnKey, TextColumnFilter>;

// const CACHE_PREFIX = "bmp_products_list_v1_";
// const ALL_PRODUCTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// const EMPTY_COLUMN_FILTERS: ColumnFiltersState = {
//   sku: { text: "", firstLetter: "" },
//   name: { text: "", firstLetter: "" },
//   category: { text: "", firstLetter: "" },
//   unit: { text: "", firstLetter: "" },
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildProductReportHtml = (
//   data: ExportPrintPayload,
//   labels: ProductPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const warehouseHeaders = data.warehouses
//     .map((wh) => `<th class="center">${escapeHtml(wh.name)}</th>`)
//     .join("");
//   const totalColspan = 7 + data.warehouses.length;

//   const rowsHtml =
//     data.products.length === 0
//       ? `<tr><td colspan="${totalColspan}" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : data.products
//           .map((p, idx) => {
//             const whCells = data.warehouses
//               .map(
//                 (wh) =>
//                   `<td class="center">${Math.round(
//                     Number(p.warehouse_stocks?.[wh.id] ?? 0)
//                   ).toLocaleString("id-ID")}</td>`
//               )
//               .join("");

//             return `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="center font-mono bold">${escapeHtml(p.sku)}</td>
//                 <td class="bold">${escapeHtml(p.name)}</td>
//                 <td class="center">${escapeHtml(p.category || "-")}</td>
//                 <td class="center">${escapeHtml(p.unit || "-")}</td>
//                 <td class="right">${formatRp(Number(p.hpp ?? 0))}</td>
//                 <td class="center bold">${Math.round(
//                   Number(p.total_stock ?? 0)
//                 ).toLocaleString("id-ID")}</td>
//                 ${whCells}
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName || labels.defaultTitle)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     th, td { border: 1px solid #334155; padding: 6px 8px; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(
//       data.reportName || labels.defaultTitle
//     )}</div>
//     <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th class="center" style="width: 36px;">No.</th>
//         <th class="center" style="width: 90px;">${escapeHtml(labels.colSku)}</th>
//         <th class="center">${escapeHtml(labels.colName)}</th>
//         <th class="center" style="width: 110px;">${escapeHtml(
//           labels.colCategory
//         )}</th>
//         <th class="center" style="width: 65px;">${escapeHtml(
//           labels.colUnit
//         )}</th>
//         <th class="center" style="width: 110px;">${escapeHtml(
//           labels.colHpp
//         )}</th>
//         <th class="center" style="width: 80px;">${escapeHtml(
//           labels.colTotalStock
//         )}</th>
//         ${warehouseHeaders}
//       </tr>
//     </thead>
//     <tbody>${rowsHtml}</tbody>
//   </table>
// </body>
// </html>`;
// };

// const printProductReportDirect = (
//   data: ExportPrintPayload,
//   labels: ProductPrintLabels
// ) => {
//   const html = buildProductReportHtml(data, labels);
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
//   document.title = data.reportName || labels.defaultTitle;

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

// export default function ProductsPage() {
//   const { user } = useAuth();
//   const { t, locale } = useLanguage();
//   const isGudang = user?.role === "Gudang";
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const columnLabels = useMemo<Record<SortColumnKey, string>>(
//     () => ({
//       sku: t("products.colSku"),
//       name: t("products.colName"),
//       category: t("products.colCategory"),
//       unit: t("products.colUnit"),
//       buy_price: t("products.colBuyPrice"),
//       hpp: t("products.colHpp"),
//       sell_price: t("products.colSellPrice"),
//       total_stock: t("products.colTotalStock"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ProductListCache | null>(
//     readSwrCache<ProductListCache>(ALL_PRODUCTS_CACHE_KEY)
//   );

//   const [products, setProducts] = useState<ProductRow[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [categories, setCategories] = useState<CategoryOption[]>(
//     () => initialCacheRef.current?.categories ?? []
//   );
//   const [nextSku, setNextSku] = useState(
//     () => initialCacheRef.current?.nextSku ?? "BRG001"
//   );

//   const [search, setSearch] = useState("");
//   const [columnFilters, setColumnFilters] =
//     useState<ColumnFiltersState>(EMPTY_COLUMN_FILTERS);
//   const [sortConfig, setSortConfig] = useState<{
//     key: SortColumnKey;
//     direction: SortDirection;
//   } | null>(null);

//   const [openFilterCol, setOpenFilterCol] = useState<{
//     key: TextColumnKey;
//     top: number;
//     left: number;
//   } | null>(null);
//   const popoverRef = useRef<HTMLDivElement | null>(null);

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formSku, setFormSku] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formCategory, setFormCategory] = useState("");
//   const [formUnit, setFormUnit] = useState("Pcs");
//   const [formMinStock, setFormMinStock] = useState(0);
//   const [formImage, setFormImage] = useState<File | null>(null);

//   const fetchProducts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/products", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: ProductListCache = {
//           products: d?.products ?? [],
//           categories: d?.categories ?? [],
//           nextSku: d?.nextSku ?? "BRG001",
//         };
//         setProducts(fresh.products);
//         setCategories(fresh.categories);
//         setNextSku(fresh.nextSku);
//         writeSwrCache(ALL_PRODUCTS_CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("products.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchProducts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchProducts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchProducts]);

//   useEffect(() => {
//     if (!openFilterCol) return;
//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         popoverRef.current &&
//         !popoverRef.current.contains(e.target as Node)
//       ) {
//         setOpenFilterCol(null);
//       }
//     };
//     const handleClose = () => setOpenFilterCol(null);
//     document.addEventListener("mousedown", handleClickOutside);
//     window.addEventListener("resize", handleClose);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       window.removeEventListener("resize", handleClose);
//     };
//   }, [openFilterCol]);

//   const toggleSort = (key: SortColumnKey) => {
//     setSortConfig((prev) => {
//       if (!prev || prev.key !== key) return { key, direction: "asc" };
//       if (prev.direction === "asc") return { key, direction: "desc" };
//       return null;
//     });
//   };

//   const setExplicitSort = (key: SortColumnKey, direction: SortDirection) => {
//     setSortConfig((prev) =>
//       prev?.key === key && prev.direction === direction
//         ? null
//         : { key, direction }
//     );
//   };

//   const openColumnFilterPopover = (
//     key: TextColumnKey,
//     buttonEl: HTMLButtonElement
//   ) => {
//     if (openFilterCol?.key === key) {
//       setOpenFilterCol(null);
//       return;
//     }
//     const rect = buttonEl.getBoundingClientRect();
//     const popoverWidth = 272;
//     const clampedLeft = Math.min(
//       Math.max(12, rect.left),
//       window.innerWidth - popoverWidth - 12
//     );
//     const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
//     setOpenFilterCol({ key, top, left: clampedLeft });
//   };

//   const updateColumnFilter = (
//     key: TextColumnKey,
//     patch: Partial<TextColumnFilter>
//   ) => {
//     setColumnFilters((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
//   };

//   const resetColumnFilter = (key: TextColumnKey) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { text: "", firstLetter: "" },
//     }));
//     if (sortConfig?.key === key) setSortConfig(null);
//   };

//   const resetAllFilters = () => {
//     setSearch("");
//     setColumnFilters(EMPTY_COLUMN_FILTERS);
//     setSortConfig(null);
//     setOpenFilterCol(null);
//   };

//   const availableLettersByCol = useMemo(() => {
//     const sets: Record<TextColumnKey, Set<string>> = {
//       sku: new Set(),
//       name: new Set(),
//       category: new Set(),
//       unit: new Set(),
//     };
//     for (const p of products) {
//       (["sku", "name", "category", "unit"] as TextColumnKey[]).forEach((k) => {
//         const val = String(p[k] ?? "").trim();
//         if (!val) return;
//         const first = val.charAt(0).toUpperCase();
//         if (first >= "A" && first <= "Z") sets[k].add(first);
//         else if (first >= "0" && first <= "9") sets[k].add("0-9");
//       });
//     }
//     return sets;
//   }, [products]);

//   const displayedProducts = useMemo(() => {
//     const globalQ = search.trim().toLowerCase();
//     const filtered = products.filter((p) => {
//       if (globalQ !== "") {
//         const haystack = `${p.sku || ""} ${p.name || ""} ${p.category || ""} ${
//           p.unit || ""
//         }`.toLowerCase();
//         if (!haystack.includes(globalQ)) return false;
//       }

//       for (const col of ["sku", "name", "category", "unit"] as TextColumnKey[]) {
//         const f = columnFilters[col];
//         if (!f.text.trim() && !f.firstLetter) continue;
//         const rawVal = String(p[col] ?? "").trim();
//         if (
//           f.text.trim() &&
//           !rawVal.toLowerCase().includes(f.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (f.firstLetter) {
//           if (!rawVal) return false;
//           const firstChar = rawVal.charAt(0).toUpperCase();
//           if (f.firstLetter === "0-9") {
//             if (firstChar < "0" || firstChar > "9") return false;
//           } else if (firstChar !== f.firstLetter) {
//             return false;
//           }
//         }
//       }
//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;
//     const isNumericCol =
//       key === "buy_price" ||
//       key === "hpp" ||
//       key === "sell_price" ||
//       key === "total_stock";

//     return [...filtered].sort((a, b) => {
//       if (isNumericCol) {
//         const diff = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//         return direction === "asc" ? diff : -diff;
//       }
//       const cmp = String(a[key] ?? "")
//         .trim()
//         .localeCompare(String(b[key] ?? "").trim(), locale === "en" ? "en" : "id", {
//           numeric: true,
//           sensitivity: "base",
//         });
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [products, search, columnFilters, sortConfig, locale]);

//   const hasActiveColumnFilters = (
//     ["sku", "name", "category", "unit"] as TextColumnKey[]
//   ).some(
//     (k) =>
//       columnFilters[k].text.trim() !== "" || columnFilters[k].firstLetter !== ""
//   );
//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormSku(nextSku);
//     setFormName("");
//     setFormCategory("");
//     setFormUnit("Pcs");
//     setFormMinStock(0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const openEditModal = (p: ProductRow) => {
//     setEditingId(p.id);
//     setFormSku(p.sku);
//     setFormName(p.name);
//     setFormCategory(p.category || "");
//     setFormUnit(p.unit || "Pcs");
//     setFormMinStock(p.min_stock ?? 0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const fd = new FormData();
//       fd.append("sku", formSku.trim().toUpperCase());
//       fd.append("name", formName.trim());
//       fd.append("category", formCategory);
//       fd.append("unit", formUnit.trim());
//       fd.append("min_stock", String(formMinStock || 0));
//       if (formImage) fd.append("image", formImage);

//       let res;
//       if (editingId) {
//         fd.append("_method", "PUT");
//         res = await api.post(`/products/${editingId}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         res = await api.post("/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("products.saveSuccess"),
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchProducts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("products.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (p: ProductRow) => {
//     if (!window.confirm(t("products.confirmDelete", { name: p.name }))) return;

//     const prevProducts = products;
//     const nextProducts = products.filter((item) => item.id !== p.id);

//     setProducts(nextProducts);
//     writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//       products: nextProducts,
//       categories,
//       nextSku,
//     });

//     try {
//       const res = await api.delete(`/products/${p.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("products.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(`bmp_product_detail_v1_${p.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: nextProducts,
//         categories,
//         nextSku,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setProducts(prevProducts);
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: prevProducts,
//         categories,
//         nextSku,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("products.errDelete")),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Produk_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "json" },
//         });
//         if (res.data?.data) {
//           printProductReportDirect(res.data.data, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             defaultTitle: t("products.printDefaultTitle"),
//             printedAt: t("products.printedAt"),
//             empty: t("products.printEmpty"),
//             colSku: t("products.colSku"),
//             colName: t("products.colName"),
//             colCategory: t("products.colCategory"),
//             colUnit: t("products.colUnit"),
//             colHpp: t("products.colHpp"),
//             colTotalStock: t("products.printColTotalStock"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("products.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const renderSortIcon = (key: SortColumnKey) => {
//     if (sortConfig?.key !== key) {
//       return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
//     }
//     return sortConfig.direction === "asc" ? (
//       <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     ) : (
//       <ArrowDown className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     );
//   };

//   const renderTextColumnHeader = (
//     key: TextColumnKey,
//     align: "left" | "center" = "left"
//   ) => {
//     const f = columnFilters[key];
//     const isFilterActive = f.text.trim() !== "" || f.firstLetter !== "";
//     const isSorted = sortConfig?.key === key;
//     return (
//       <div
//         className={`flex items-center gap-1.5 ${
//           align === "center" ? "justify-center" : "justify-between"
//         }`}
//       >
//         <button
//           type="button"
//           onClick={() => toggleSort(key)}
//           title={t("products.sortAlphaTooltip", { col: columnLabels[key] })}
//           className={`inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//             isSorted ? "text-blue-600 dark:text-blue-400" : ""
//           }`}
//         >
//           <span>{columnLabels[key]}</span>
//           {renderSortIcon(key)}
//         </button>
//         <button
//           type="button"
//           onClick={(e) => openColumnFilterPopover(key, e.currentTarget)}
//           title={t("products.filterColTooltip", { col: columnLabels[key] })}
//           className={`p-1 rounded transition-colors ${
//             isFilterActive || openFilterCol?.key === key
//               ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
//               : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
//           }`}
//         >
//           <Filter className="w-3.5 h-3.5" />
//         </button>
//       </div>
//     );
//   };

//   const renderNumberColumnHeader = (
//     key: NumberColumnKey,
//     align: "right" | "center" = "right"
//   ) => {
//     const isSorted = sortConfig?.key === key;
//     return (
//       <button
//         type="button"
//         onClick={() => toggleSort(key)}
//         title={t("products.sortNumTooltip", { col: columnLabels[key] })}
//         className={`w-full inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//           align === "right" ? "justify-end" : "justify-center"
//         } ${isSorted ? "text-blue-600 dark:text-blue-400" : ""}`}
//       >
//         <span>{columnLabels[key]}</span>
//         {renderSortIcon(key)}
//       </button>
//     );
//   };

//   const totalColCount = isGudang ? 7 : 9;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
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
//             <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("products.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("products.subtitle")}
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting ? t("products.preparing") : t("products.exportData")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("products.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("products.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("products.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("products.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("products.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("products.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
//             {t("products.manageCategories")}
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("products.addMasterBtn")}
//           </button>
//         </div>
//       </div>

//       {/* SEARCH & ACTIVE FILTER CHIPS */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors space-y-3">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("products.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors"
//                 title={t("products.clearSearch")}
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
//               <RotateCcw className="w-3.5 h-3.5" /> {t("products.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("products.showingCount", {
//                 shown: displayedProducts.length,
//                 total: products.length,
//               })}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {(["sku", "name", "category", "unit"] as TextColumnKey[]).map(
//                   (col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {columnLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("products.startsWith")} "${f.firstLetter}"`}
//                         {f.firstLetter && f.text.trim() && " +"}
//                         {f.text.trim() && ` "${f.text.trim()}"`}
//                         <button
//                           type="button"
//                           onClick={() => resetColumnFilter(col)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     );
//                   }
//                 )}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("products.sortPrefix")} {columnLabels[sortConfig.key]} (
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

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 select-none">
//               <tr>
//                 <th className="p-4 w-32">{renderTextColumnHeader("sku")}</th>
//                 <th className="p-4">{renderTextColumnHeader("name")}</th>
//                 <th className="p-4 w-44">
//                   {renderTextColumnHeader("category")}
//                 </th>
//                 <th className="p-4 w-32 text-center">
//                   {renderTextColumnHeader("unit", "center")}
//                 </th>
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("buy_price", "right")}
//                   </th>
//                 )}
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("hpp", "right")}
//                   </th>
//                 )}
//                 <th className="p-4 text-right">
//                   {renderNumberColumnHeader("sell_price", "right")}
//                 </th>
//                 <th className="p-4 text-center">
//                   {renderNumberColumnHeader("total_stock", "center")}
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">
//                   {t("products.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedProducts.length === 0 ? (
//                 <tr>
//                   <td colSpan={totalColCount} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     <p className="text-slate-500 dark:text-slate-400 font-medium">
//                       {hasAnyFilterOrSort
//                         ? t("products.emptyFiltered")
//                         : t("products.empty")}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 displayedProducts.map((product) => {
//                   const totalStock = product.total_stock ?? 0;
//                   const isLowStock =
//                     totalStock <= 0 ||
//                     (product.min_stock > 0 && totalStock < product.min_stock);

//                   return (
//                     <tr
//                       key={product.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
//                         {product.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           {product.image_url && (
//                             <img
//                               src={product.image_url}
//                               alt={product.name}
//                               loading="lazy"
//                               className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
//                             />
//                           )}
//                           <span>{product.name}</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                           {product.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
//                         {product.unit || "-"}
//                       </td>
//                       {!isGudang && (
//                         <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
//                           {formatRp(product.buy_price)}
//                         </td>
//                       )}
//                       {!isGudang && (
//                         <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
//                           {formatRp(product.hpp)}
//                         </td>
//                       )}
//                       <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
//                         {formatRp(product.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             isLowStock
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-emerald-600 dark:text-emerald-400"
//                           }`}
//                         >
//                           {totalStock.toLocaleString("id-ID")}
//                         </span>
//                         {product.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] ${
//                               isLowStock
//                                 ? "text-red-500 font-bold"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             Min: {product.min_stock}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <Link
//                             to={`/produk/${product.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("products.viewStockCard")}
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(product)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("products.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(product)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("products.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* POPOVER FILTER KOLOM TEKS */}
//       {openFilterCol && (
//         <div
//           ref={popoverRef}
//           style={{ top: openFilterCol.top, left: openFilterCol.left }}
//           className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3"
//         >
//           <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
//             <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
//               {t("products.popoverTitle", {
//                 col: columnLabels[openFilterCol.key],
//               })}
//             </span>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="text-slate-400 hover:text-red-500 p-0.5 rounded"
//             >
//               <X className="w-3.5 h-3.5" />
//             </button>
//           </div>

//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               {t("products.sortAlphabet")}
//             </p>
//             <div className="grid grid-cols-2 gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "asc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "asc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowUp className="w-3 h-3" /> A → Z (Asc)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "desc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "desc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowDown className="w-3 h-3" /> Z → A (Desc)
//               </button>
//             </div>
//           </div>

//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               {t("products.filterKeyword")}
//             </p>
//             <div className="relative">
//               <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//               <input
//                 type="text"
//                 autoFocus
//                 value={columnFilters[openFilterCol.key].text}
//                 onChange={(e) =>
//                   updateColumnFilter(openFilterCol.key, {
//                     text: e.target.value,
//                   })
//                 }
//                 placeholder={t("products.searchColPlaceholder", {
//                   col: columnLabels[openFilterCol.key].toLowerCase(),
//                 })}
//                 className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               {columnFilters[openFilterCol.key].text && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { text: "" })
//                   }
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               )}
//             </div>
//           </div>

//           <div>
//             <div className="flex items-center justify-between mb-1.5">
//               <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
//                 {t("products.firstLetter")}
//               </p>
//               {columnFilters[openFilterCol.key].firstLetter && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { firstLetter: "" })
//                   }
//                   className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                 >
//                   {t("products.all")}
//                 </button>
//               )}
//             </div>
//             <div className="grid grid-cols-7 gap-1">
//               {[...ALPHABET, "0-9"].map((letter) => {
//                 const isSelected =
//                   columnFilters[openFilterCol.key].firstLetter === letter;
//                 const hasMatch =
//                   availableLettersByCol[openFilterCol.key].has(letter);
//                 return (
//                   <button
//                     key={letter}
//                     type="button"
//                     onClick={() =>
//                       updateColumnFilter(openFilterCol.key, {
//                         firstLetter: isSelected ? "" : letter,
//                       })
//                     }
//                     className={`h-6 rounded text-[10px] font-bold transition-colors ${
//                       letter === "0-9" ? "col-span-2" : ""
//                     } ${
//                       isSelected
//                         ? "bg-blue-600 text-white shadow-sm"
//                         : hasMatch
//                         ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-blue-900/40"
//                         : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
//                     }`}
//                   >
//                     {letter}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
//             <button
//               type="button"
//               onClick={() => resetColumnFilter(openFilterCol.key)}
//               className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
//             >
//               {t("products.resetCol")}
//             </button>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
//             >
//               {t("products.done")}
//             </button>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAMBAH / EDIT PRODUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("products.modalEditTitle")
//                   : t("products.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("products.labelSku")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formSku}
//                   onChange={(e) => setFormSku(e.target.value)}
//                   placeholder={t("products.skuPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("products.labelName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder={t("products.namePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelMinStock")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formMinStock}
//                     onChange={(e) =>
//                       setFormMinStock(Number(e.target.value) || 0)
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelPhoto")}
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelCategory")}
//                   </label>
//                   <select
//                     required
//                     value={formCategory}
//                     onChange={(e) => setFormCategory(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("products.selectCategory")}
//                     </option>
//                     {categories.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelUnit")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formUnit}
//                     onChange={(e) => setFormUnit(e.target.value)}
//                     placeholder={t("products.unitPlaceholder")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>{t("products.erpInfoTitle")}</strong>{" "}
//                   {t("products.erpInfoDesc")}
//                 </p>
//               </div>

//               <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
//                 >
//                   {t("products.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("products.saving") : t("products.saveMaster")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
//   ArrowUpDown,
//   ArrowUp,
//   ArrowDown,
//   Filter,
//   RotateCcw,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type CategoryOption = { id: number; name: string };

// type ProductRow = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   buy_price: number;
//   hpp: number;
//   sell_price: number;
//   total_stock: number;
//   min_stock: number;
//   image?: string | null;
//   image_url?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   warehouses: { id: number; name: string }[];
//   products: {
//     id: number;
//     sku: string;
//     name: string;
//     category?: string | null;
//     unit?: string | null;
//     hpp: number;
//     total_stock: number;
//     warehouse_stocks: Record<number, number>;
//   }[];
// };

// type ProductPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   defaultTitle: string;
//   printedAt: string;
//   empty: string;
//   colSku: string;
//   colName: string;
//   colCategory: string;
//   colUnit: string;
//   colHpp: string;
//   colTotalStock: string;
// };

// type ProductListCache = {
//   products: ProductRow[];
//   categories: CategoryOption[];
//   nextSku: string;
// };

// type TextColumnKey = "sku" | "name" | "category" | "unit";
// type NumberColumnKey = "buy_price" | "hpp" | "sell_price" | "total_stock";
// type SortColumnKey = TextColumnKey | NumberColumnKey;
// type SortDirection = "asc" | "desc";
// type TextColumnFilter = { text: string; firstLetter: string };
// type ColumnFiltersState = Record<TextColumnKey, TextColumnFilter>;
// type PageSlot = number | "ellipsis-left" | "ellipsis-right";

// const CACHE_PREFIX = "bmp_products_list_v1_";
// const ALL_PRODUCTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
// const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

// const EMPTY_COLUMN_FILTERS: ColumnFiltersState = {
//   sku: { text: "", firstLetter: "" },
//   name: { text: "", firstLetter: "" },
//   category: { text: "", firstLetter: "" },
//   unit: { text: "", firstLetter: "" },
// };

// const getPaginationSlots = (
//   currentPage: number,
//   totalPages: number
// ): PageSlot[] => {
//   if (totalPages <= 7) {
//     return Array.from({ length: totalPages }, (_, i) => i + 1);
//   }
//   if (currentPage <= 4) {
//     return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
//   }
//   if (currentPage >= totalPages - 3) {
//     return [
//       1,
//       "ellipsis-left",
//       totalPages - 4,
//       totalPages - 3,
//       totalPages - 2,
//       totalPages - 1,
//       totalPages,
//     ];
//   }
//   return [
//     1,
//     "ellipsis-left",
//     currentPage - 1,
//     currentPage,
//     currentPage + 1,
//     "ellipsis-right",
//     totalPages,
//   ];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildProductReportHtml = (
//   data: ExportPrintPayload,
//   labels: ProductPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const warehouseHeaders = data.warehouses
//     .map((wh) => `<th class="center">${escapeHtml(wh.name)}</th>`)
//     .join("");
//   const totalColspan = 7 + data.warehouses.length;

//   const rowsHtml =
//     data.products.length === 0
//       ? `<tr><td colspan="${totalColspan}" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : data.products
//           .map((p, idx) => {
//             const whCells = data.warehouses
//               .map(
//                 (wh) =>
//                   `<td class="center">${Math.round(
//                     Number(p.warehouse_stocks?.[wh.id] ?? 0)
//                   ).toLocaleString("id-ID")}</td>`
//               )
//               .join("");

//             return `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="center font-mono bold">${escapeHtml(p.sku)}</td>
//                 <td class="bold">${escapeHtml(p.name)}</td>
//                 <td class="center">${escapeHtml(p.category || "-")}</td>
//                 <td class="center">${escapeHtml(p.unit || "-")}</td>
//                 <td class="right">${formatRp(Number(p.hpp ?? 0))}</td>
//                 <td class="center bold">${Math.round(
//                   Number(p.total_stock ?? 0)
//                 ).toLocaleString("id-ID")}</td>
//                 ${whCells}
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName || labels.defaultTitle)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     th, td { border: 1px solid #334155; padding: 6px 8px; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(
//       data.reportName || labels.defaultTitle
//     )}</div>
//     <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th class="center" style="width: 36px;">No.</th>
//         <th class="center" style="width: 90px;">${escapeHtml(labels.colSku)}</th>
//         <th class="center">${escapeHtml(labels.colName)}</th>
//         <th class="center" style="width: 110px;">${escapeHtml(
//           labels.colCategory
//         )}</th>
//         <th class="center" style="width: 65px;">${escapeHtml(
//           labels.colUnit
//         )}</th>
//         <th class="center" style="width: 110px;">${escapeHtml(
//           labels.colHpp
//         )}</th>
//         <th class="center" style="width: 80px;">${escapeHtml(
//           labels.colTotalStock
//         )}</th>
//         ${warehouseHeaders}
//       </tr>
//     </thead>
//     <tbody>${rowsHtml}</tbody>
//   </table>
// </body>
// </html>`;
// };

// const printProductReportDirect = (
//   data: ExportPrintPayload,
//   labels: ProductPrintLabels
// ) => {
//   const html = buildProductReportHtml(data, labels);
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
//   document.title = data.reportName || labels.defaultTitle;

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

// export default function ProductsPage() {
//   const { user } = useAuth();
//   const { t, locale } = useLanguage();
//   const isGudang = user?.role === "Gudang";
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const columnLabels = useMemo<Record<SortColumnKey, string>>(
//     () => ({
//       sku: t("products.colSku"),
//       name: t("products.colName"),
//       category: t("products.colCategory"),
//       unit: t("products.colUnit"),
//       buy_price: t("products.colBuyPrice"),
//       hpp: t("products.colHpp"),
//       sell_price: t("products.colSellPrice"),
//       total_stock: t("products.colTotalStock"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ProductListCache | null>(
//     readSwrCache<ProductListCache>(ALL_PRODUCTS_CACHE_KEY)
//   );

//   const [products, setProducts] = useState<ProductRow[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [categories, setCategories] = useState<CategoryOption[]>(
//     () => initialCacheRef.current?.categories ?? []
//   );
//   const [nextSku, setNextSku] = useState(
//     () => initialCacheRef.current?.nextSku ?? "BRG001"
//   );

//   const [search, setSearch] = useState("");
//   const [columnFilters, setColumnFilters] =
//     useState<ColumnFiltersState>(EMPTY_COLUMN_FILTERS);
//   const [sortConfig, setSortConfig] = useState<{
//     key: SortColumnKey;
//     direction: SortDirection;
//   } | null>(null);

//   // Pagination state (maksimal 7 kotak dengan elipsis)
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState<number>(20);
//   const tableTopRef = useRef<HTMLDivElement | null>(null);

//   const [openFilterCol, setOpenFilterCol] = useState<{
//     key: TextColumnKey;
//     top: number;
//     left: number;
//   } | null>(null);
//   const popoverRef = useRef<HTMLDivElement | null>(null);

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formSku, setFormSku] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formCategory, setFormCategory] = useState("");
//   const [formUnit, setFormUnit] = useState("Pcs");
//   const [formMinStock, setFormMinStock] = useState(0);
//   const [formImage, setFormImage] = useState<File | null>(null);

//   const fetchProducts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/products", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: ProductListCache = {
//           products: d?.products ?? [],
//           categories: d?.categories ?? [],
//           nextSku: d?.nextSku ?? "BRG001",
//         };
//         setProducts(fresh.products);
//         setCategories(fresh.categories);
//         setNextSku(fresh.nextSku);
//         writeSwrCache(ALL_PRODUCTS_CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("products.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchProducts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchProducts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchProducts]);

//   useEffect(() => {
//     if (!openFilterCol) return;
//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         popoverRef.current &&
//         !popoverRef.current.contains(e.target as Node)
//       ) {
//         setOpenFilterCol(null);
//       }
//     };
//     const handleClose = () => setOpenFilterCol(null);
//     document.addEventListener("mousedown", handleClickOutside);
//     window.addEventListener("resize", handleClose);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       window.removeEventListener("resize", handleClose);
//     };
//   }, [openFilterCol]);

//   const toggleSort = (key: SortColumnKey) => {
//     setSortConfig((prev) => {
//       if (!prev || prev.key !== key) return { key, direction: "asc" };
//       if (prev.direction === "asc") return { key, direction: "desc" };
//       return null;
//     });
//   };

//   const setExplicitSort = (key: SortColumnKey, direction: SortDirection) => {
//     setSortConfig((prev) =>
//       prev?.key === key && prev.direction === direction
//         ? null
//         : { key, direction }
//     );
//   };

//   const openColumnFilterPopover = (
//     key: TextColumnKey,
//     buttonEl: HTMLButtonElement
//   ) => {
//     if (openFilterCol?.key === key) {
//       setOpenFilterCol(null);
//       return;
//     }
//     const rect = buttonEl.getBoundingClientRect();
//     const popoverWidth = 272;
//     const clampedLeft = Math.min(
//       Math.max(12, rect.left),
//       window.innerWidth - popoverWidth - 12
//     );
//     const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
//     setOpenFilterCol({ key, top, left: clampedLeft });
//   };

//   const updateColumnFilter = (
//     key: TextColumnKey,
//     patch: Partial<TextColumnFilter>
//   ) => {
//     setColumnFilters((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
//   };

//   const resetColumnFilter = (key: TextColumnKey) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { text: "", firstLetter: "" },
//     }));
//     if (sortConfig?.key === key) setSortConfig(null);
//   };

//   const resetAllFilters = () => {
//     setSearch("");
//     setColumnFilters(EMPTY_COLUMN_FILTERS);
//     setSortConfig(null);
//     setOpenFilterCol(null);
//   };

//   const availableLettersByCol = useMemo(() => {
//     const sets: Record<TextColumnKey, Set<string>> = {
//       sku: new Set(),
//       name: new Set(),
//       category: new Set(),
//       unit: new Set(),
//     };
//     for (const p of products) {
//       (["sku", "name", "category", "unit"] as TextColumnKey[]).forEach((k) => {
//         const val = String(p[k] ?? "").trim();
//         if (!val) return;
//         const first = val.charAt(0).toUpperCase();
//         if (first >= "A" && first <= "Z") sets[k].add(first);
//         else if (first >= "0" && first <= "9") sets[k].add("0-9");
//       });
//     }
//     return sets;
//   }, [products]);

//   const displayedProducts = useMemo(() => {
//     const globalQ = search.trim().toLowerCase();
//     const filtered = products.filter((p) => {
//       if (globalQ !== "") {
//         const haystack = `${p.sku || ""} ${p.name || ""} ${p.category || ""} ${
//           p.unit || ""
//         }`.toLowerCase();
//         if (!haystack.includes(globalQ)) return false;
//       }

//       for (const col of ["sku", "name", "category", "unit"] as TextColumnKey[]) {
//         const f = columnFilters[col];
//         if (!f.text.trim() && !f.firstLetter) continue;
//         const rawVal = String(p[col] ?? "").trim();
//         if (
//           f.text.trim() &&
//           !rawVal.toLowerCase().includes(f.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (f.firstLetter) {
//           if (!rawVal) return false;
//           const firstChar = rawVal.charAt(0).toUpperCase();
//           if (f.firstLetter === "0-9") {
//             if (firstChar < "0" || firstChar > "9") return false;
//           } else if (firstChar !== f.firstLetter) {
//             return false;
//           }
//         }
//       }
//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;
//     const isNumericCol =
//       key === "buy_price" ||
//       key === "hpp" ||
//       key === "sell_price" ||
//       key === "total_stock";

//     return [...filtered].sort((a, b) => {
//       if (isNumericCol) {
//         const diff = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//         return direction === "asc" ? diff : -diff;
//       }
//       const cmp = String(a[key] ?? "")
//         .trim()
//         .localeCompare(String(b[key] ?? "").trim(), isEn ? "en" : "id", {
//           numeric: true,
//           sensitivity: "base",
//         });
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [products, search, columnFilters, sortConfig, isEn]);

//   // Reset ke halaman 1 setiap kali filter/search/sort/ukuran halaman berubah
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search, columnFilters, sortConfig, pageSize]);

//   const totalPages = Math.max(1, Math.ceil(displayedProducts.length / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);

//   useEffect(() => {
//     if (currentPage > totalPages) {
//       setCurrentPage(totalPages);
//     }
//   }, [currentPage, totalPages]);

//   const paginatedProducts = useMemo(() => {
//     const start = (safePage - 1) * pageSize;
//     return displayedProducts.slice(start, start + pageSize);
//   }, [displayedProducts, safePage, pageSize]);

//   const pageSlots = useMemo(
//     () => getPaginationSlots(safePage, totalPages),
//     [safePage, totalPages]
//   );

//   const pageStartItem =
//     displayedProducts.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
//   const pageEndItem = Math.min(safePage * pageSize, displayedProducts.length);

//   const handlePageChange = (page: number) => {
//     setCurrentPage(page);
//     tableTopRef.current?.scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//   };

//   const hasActiveColumnFilters = (
//     ["sku", "name", "category", "unit"] as TextColumnKey[]
//   ).some(
//     (k) =>
//       columnFilters[k].text.trim() !== "" || columnFilters[k].firstLetter !== ""
//   );
//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormSku(nextSku);
//     setFormName("");
//     setFormCategory("");
//     setFormUnit("Pcs");
//     setFormMinStock(0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const openEditModal = (p: ProductRow) => {
//     setEditingId(p.id);
//     setFormSku(p.sku);
//     setFormName(p.name);
//     setFormCategory(p.category || "");
//     setFormUnit(p.unit || "Pcs");
//     setFormMinStock(p.min_stock ?? 0);
//     setFormImage(null);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const fd = new FormData();
//       fd.append("sku", formSku.trim().toUpperCase());
//       fd.append("name", formName.trim());
//       fd.append("category", formCategory);
//       fd.append("unit", formUnit.trim());
//       fd.append("min_stock", String(formMinStock || 0));
//       if (formImage) fd.append("image", formImage);

//       let res;
//       if (editingId) {
//         fd.append("_method", "PUT");
//         res = await api.post(`/products/${editingId}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       } else {
//         res = await api.post("/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("products.saveSuccess"),
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       await fetchProducts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("products.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (p: ProductRow) => {
//     if (!window.confirm(t("products.confirmDelete", { name: p.name }))) return;

//     const prevProducts = products;
//     const nextProducts = products.filter((item) => item.id !== p.id);

//     setProducts(nextProducts);
//     writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//       products: nextProducts,
//       categories,
//       nextSku,
//     });

//     try {
//       const res = await api.delete(`/products/${p.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("products.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(`bmp_product_detail_v1_${p.id}`);
//       clearSwrCacheByPrefix("bmp_purchase_");
//       clearSwrCacheByPrefix("bmp_sales_");
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: nextProducts,
//         categories,
//         nextSku,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setProducts(prevProducts);
//       writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
//         products: prevProducts,
//         categories,
//         nextSku,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("products.errDelete")),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Produk_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/products/export", {
//           params: { search: search.trim() || undefined, type, format: "json" },
//         });
//         if (res.data?.data) {
//           printProductReportDirect(res.data.data, {
//             lang: isEn ? "en" : "id",
//             dateLocale,
//             defaultTitle: t("products.printDefaultTitle"),
//             printedAt: t("products.printedAt"),
//             empty: t("products.printEmpty"),
//             colSku: t("products.colSku"),
//             colName: t("products.colName"),
//             colCategory: t("products.colCategory"),
//             colUnit: t("products.colUnit"),
//             colHpp: t("products.colHpp"),
//             colTotalStock: t("products.printColTotalStock"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("products.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const renderSortIcon = (key: SortColumnKey) => {
//     if (sortConfig?.key !== key) {
//       return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
//     }
//     return sortConfig.direction === "asc" ? (
//       <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     ) : (
//       <ArrowDown className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
//     );
//   };

//   const renderTextColumnHeader = (
//     key: TextColumnKey,
//     align: "left" | "center" = "left"
//   ) => {
//     const f = columnFilters[key];
//     const isFilterActive = f.text.trim() !== "" || f.firstLetter !== "";
//     const isSorted = sortConfig?.key === key;
//     return (
//       <div
//         className={`flex items-center gap-1.5 ${
//           align === "center" ? "justify-center" : "justify-between"
//         }`}
//       >
//         <button
//           type="button"
//           onClick={() => toggleSort(key)}
//           title={t("products.sortAlphaTooltip", { col: columnLabels[key] })}
//           className={`inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//             isSorted ? "text-blue-600 dark:text-blue-400" : ""
//           }`}
//         >
//           <span>{columnLabels[key]}</span>
//           {renderSortIcon(key)}
//         </button>
//         <button
//           type="button"
//           onClick={(e) => openColumnFilterPopover(key, e.currentTarget)}
//           title={t("products.filterColTooltip", { col: columnLabels[key] })}
//           className={`p-1 rounded transition-colors ${
//             isFilterActive || openFilterCol?.key === key
//               ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
//               : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
//           }`}
//         >
//           <Filter className="w-3.5 h-3.5" />
//         </button>
//       </div>
//     );
//   };

//   const renderNumberColumnHeader = (
//     key: NumberColumnKey,
//     align: "right" | "center" = "right"
//   ) => {
//     const isSorted = sortConfig?.key === key;
//     return (
//       <button
//         type="button"
//         onClick={() => toggleSort(key)}
//         title={t("products.sortNumTooltip", { col: columnLabels[key] })}
//         className={`w-full inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
//           align === "right" ? "justify-end" : "justify-center"
//         } ${isSorted ? "text-blue-600 dark:text-blue-400" : ""}`}
//       >
//         <span>{columnLabels[key]}</span>
//         {renderSortIcon(key)}
//       </button>
//     );
//   };

//   const totalColCount = isGudang ? 7 : 9;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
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
//             <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("products.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("products.subtitle")}
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting ? t("products.preparing") : t("products.exportData")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("products.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("products.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("products.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("products.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("products.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("products.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
//             {t("products.manageCategories")}
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//           >
//             <Plus className="w-4 h-4" /> {t("products.addMasterBtn")}
//           </button>
//         </div>
//       </div>

//       {/* SEARCH & ACTIVE FILTER CHIPS */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors space-y-3">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("products.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors"
//                 title={t("products.clearSearch")}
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
//               <RotateCcw className="w-3.5 h-3.5" /> {t("products.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("products.showingCount", {
//                 shown: displayedProducts.length,
//                 total: products.length,
//               })}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {(["sku", "name", "category", "unit"] as TextColumnKey[]).map(
//                   (col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {columnLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("products.startsWith")} "${f.firstLetter}"`}
//                         {f.firstLetter && f.text.trim() && " +"}
//                         {f.text.trim() && ` "${f.text.trim()}"`}
//                         <button
//                           type="button"
//                           onClick={() => resetColumnFilter(col)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     );
//                   }
//                 )}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("products.sortPrefix")} {columnLabels[sortConfig.key]} (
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

//       {/* TABEL DAFTAR PRODUK + PAGINATION */}
//       <div
//         ref={tableTopRef}
//         className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//       >
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 select-none">
//               <tr>
//                 <th className="p-4 w-32">{renderTextColumnHeader("sku")}</th>
//                 <th className="p-4">{renderTextColumnHeader("name")}</th>
//                 <th className="p-4 w-44">
//                   {renderTextColumnHeader("category")}
//                 </th>
//                 <th className="p-4 w-32 text-center">
//                   {renderTextColumnHeader("unit", "center")}
//                 </th>
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("buy_price", "right")}
//                   </th>
//                 )}
//                 {!isGudang && (
//                   <th className="p-4 text-right">
//                     {renderNumberColumnHeader("hpp", "right")}
//                   </th>
//                 )}
//                 <th className="p-4 text-right">
//                   {renderNumberColumnHeader("sell_price", "right")}
//                 </th>
//                 <th className="p-4 text-center">
//                   {renderNumberColumnHeader("total_stock", "center")}
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">
//                   {t("products.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="flex items-center gap-3">
//                         <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     {!isGudang && (
//                       <td className="p-4">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                       </td>
//                     )}
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedProducts.length === 0 ? (
//                 <tr>
//                   <td colSpan={totalColCount} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     <p className="text-slate-500 dark:text-slate-400 font-medium">
//                       {hasAnyFilterOrSort
//                         ? t("products.emptyFiltered")
//                         : t("products.empty")}
//                     </p>
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedProducts.map((product) => {
//                   const totalStock = product.total_stock ?? 0;
//                   const isLowStock =
//                     totalStock <= 0 ||
//                     (product.min_stock > 0 && totalStock < product.min_stock);

//                   return (
//                     <tr
//                       key={product.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
//                         {product.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           {product.image_url && (
//                             <img
//                               src={product.image_url}
//                               alt={product.name}
//                               loading="lazy"
//                               className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
//                             />
//                           )}
//                           <span>{product.name}</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                           {product.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
//                         {product.unit || "-"}
//                       </td>
//                       {!isGudang && (
//                         <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
//                           {formatRp(product.buy_price)}
//                         </td>
//                       )}
//                       {!isGudang && (
//                         <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
//                           {formatRp(product.hpp)}
//                         </td>
//                       )}
//                       <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
//                         {formatRp(product.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             isLowStock
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-emerald-600 dark:text-emerald-400"
//                           }`}
//                         >
//                           {totalStock.toLocaleString("id-ID")}
//                         </span>
//                         {product.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] ${
//                               isLowStock
//                                 ? "text-red-500 font-bold"
//                                 : "text-slate-400"
//                             }`}
//                           >
//                             Min: {product.min_stock}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <Link
//                             to={`/produk/${product.id}`}
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                             title={t("products.viewStockCard")}
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(product)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("products.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(product)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("products.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION BAR (MAKSIMAL 7 KOTAK + ELIPSIS) */}
//         {!loading && displayedProducts.length > 0 && (
//           <div className="px-4 py-3.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
//             <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400">
//               <span>
//                 {isEn ? "Showing" : "Menampilkan"}{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {pageStartItem.toLocaleString("id-ID")}–
//                   {pageEndItem.toLocaleString("id-ID")}
//                 </b>{" "}
//                 {isEn ? "of" : "dari"}{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {displayedProducts.length.toLocaleString("id-ID")}
//                 </b>{" "}
//                 {isEn ? "products" : "produk"}
//               </span>

//               <label className="inline-flex items-center gap-1.5">
//                 <span>{isEn ? "Per page:" : "Per halaman:"}</span>
//                 <select
//                   value={pageSize}
//                   onChange={(e) => setPageSize(Number(e.target.value))}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-md px-2 py-1 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   {PAGE_SIZE_OPTIONS.map((opt) => (
//                     <option key={opt} value={opt}>
//                       {opt}
//                     </option>
//                   ))}
//                 </select>
//               </label>
//             </div>

//             {totalPages > 1 && (
//               <nav
//                 aria-label="Pagination"
//                 className="flex items-center gap-1 select-none"
//               >
//                 <button
//                   type="button"
//                   disabled={safePage <= 1}
//                   onClick={() => handlePageChange(safePage - 1)}
//                   title={isEn ? "Previous page" : "Halaman sebelumnya"}
//                   className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 >
//                   <ChevronLeft className="w-4 h-4" />
//                 </button>

//                 {pageSlots.map((slot) => {
//                   if (slot === "ellipsis-left" || slot === "ellipsis-right") {
//                     const jumpTarget =
//                       slot === "ellipsis-left"
//                         ? Math.max(1, safePage - 5)
//                         : Math.min(totalPages, safePage + 5);
//                     return (
//                       <button
//                         key={slot}
//                         type="button"
//                         onClick={() => handlePageChange(jumpTarget)}
//                         title={
//                           isEn
//                             ? `Jump to page ${jumpTarget}`
//                             : `Lompat ke halaman ${jumpTarget}`
//                         }
//                         className="h-8 min-w-[32px] px-1.5 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold tracking-widest transition-colors"
//                       >
//                         ...
//                       </button>
//                     );
//                   }

//                   const isActive = slot === safePage;
//                   return (
//                     <button
//                       key={slot}
//                       type="button"
//                       aria-current={isActive ? "page" : undefined}
//                       onClick={() => handlePageChange(slot)}
//                       className={`h-8 min-w-[32px] px-2 flex items-center justify-center rounded-lg border font-bold transition-colors ${
//                         isActive
//                           ? "bg-blue-600 text-white border-blue-600 shadow-sm"
//                           : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
//                       }`}
//                     >
//                       {slot}
//                     </button>
//                   );
//                 })}

//                 <button
//                   type="button"
//                   disabled={safePage >= totalPages}
//                   onClick={() => handlePageChange(safePage + 1)}
//                   title={isEn ? "Next page" : "Halaman berikutnya"}
//                   className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                 >
//                   <ChevronRight className="w-4 h-4" />
//                 </button>
//               </nav>
//             )}
//           </div>
//         )}
//       </div>

//       {/* POPOVER FILTER KOLOM TEKS */}
//       {openFilterCol && (
//         <div
//           ref={popoverRef}
//           style={{ top: openFilterCol.top, left: openFilterCol.left }}
//           className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3"
//         >
//           <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
//             <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
//               {t("products.popoverTitle", {
//                 col: columnLabels[openFilterCol.key],
//               })}
//             </span>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="text-slate-400 hover:text-red-500 p-0.5 rounded"
//             >
//               <X className="w-3.5 h-3.5" />
//             </button>
//           </div>

//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               {t("products.sortAlphabet")}
//             </p>
//             <div className="grid grid-cols-2 gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "asc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "asc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowUp className="w-3 h-3" /> A → Z (Asc)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setExplicitSort(openFilterCol.key, "desc")}
//                 className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//                   sortConfig?.key === openFilterCol.key &&
//                   sortConfig.direction === "desc"
//                     ? "bg-blue-600 text-white border-blue-600"
//                     : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//                 }`}
//               >
//                 <ArrowDown className="w-3 h-3" /> Z → A (Desc)
//               </button>
//             </div>
//           </div>

//           <div>
//             <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//               {t("products.filterKeyword")}
//             </p>
//             <div className="relative">
//               <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//               <input
//                 type="text"
//                 autoFocus
//                 value={columnFilters[openFilterCol.key].text}
//                 onChange={(e) =>
//                   updateColumnFilter(openFilterCol.key, {
//                     text: e.target.value,
//                   })
//                 }
//                 placeholder={t("products.searchColPlaceholder", {
//                   col: columnLabels[openFilterCol.key].toLowerCase(),
//                 })}
//                 className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//               />
//               {columnFilters[openFilterCol.key].text && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { text: "" })
//                   }
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               )}
//             </div>
//           </div>

//           <div>
//             <div className="flex items-center justify-between mb-1.5">
//               <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
//                 {t("products.firstLetter")}
//               </p>
//               {columnFilters[openFilterCol.key].firstLetter && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     updateColumnFilter(openFilterCol.key, { firstLetter: "" })
//                   }
//                   className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                 >
//                   {t("products.all")}
//                 </button>
//               )}
//             </div>
//             <div className="grid grid-cols-7 gap-1">
//               {[...ALPHABET, "0-9"].map((letter) => {
//                 const isSelected =
//                   columnFilters[openFilterCol.key].firstLetter === letter;
//                 const hasMatch =
//                   availableLettersByCol[openFilterCol.key].has(letter);
//                 return (
//                   <button
//                     key={letter}
//                     type="button"
//                     onClick={() =>
//                       updateColumnFilter(openFilterCol.key, {
//                         firstLetter: isSelected ? "" : letter,
//                       })
//                     }
//                     className={`h-6 rounded text-[10px] font-bold transition-colors ${
//                       letter === "0-9" ? "col-span-2" : ""
//                     } ${
//                       isSelected
//                         ? "bg-blue-600 text-white shadow-sm"
//                         : hasMatch
//                         ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-blue-900/40"
//                         : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
//                     }`}
//                   >
//                     {letter}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
//             <button
//               type="button"
//               onClick={() => resetColumnFilter(openFilterCol.key)}
//               className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
//             >
//               {t("products.resetCol")}
//             </button>
//             <button
//               type="button"
//               onClick={() => setOpenFilterCol(null)}
//               className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
//             >
//               {t("products.done")}
//             </button>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAMBAH / EDIT PRODUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("products.modalEditTitle")
//                   : t("products.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("products.labelSku")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formSku}
//                   onChange={(e) => setFormSku(e.target.value)}
//                   placeholder={t("products.skuPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("products.labelName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder={t("products.namePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelMinStock")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formMinStock}
//                     onChange={(e) =>
//                       setFormMinStock(Number(e.target.value) || 0)
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelPhoto")}
//                   </label>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2 text-xs"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelCategory")}
//                   </label>
//                   <select
//                     required
//                     value={formCategory}
//                     onChange={(e) => setFormCategory(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="" disabled>
//                       {t("products.selectCategory")}
//                     </option>
//                     {categories.map((cat) => (
//                       <option key={cat.id} value={cat.name}>
//                         {cat.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("products.labelUnit")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={formUnit}
//                     onChange={(e) => setFormUnit(e.target.value)}
//                     placeholder={t("products.unitPlaceholder")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>{t("products.erpInfoTitle")}</strong>{" "}
//                   {t("products.erpInfoDesc")}
//                 </p>
//               </div>

//               <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
//                 >
//                   {t("products.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("products.saving") : t("products.saveMaster")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ProductPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Package,
  Printer,
  Tag,
  Plus,
  Search,
  X,
  Eye,
  Edit,
  Trash2,
  Info,
  Save,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Filter,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

type CategoryOption = { id: number; name: string };

type ProductRow = {
  id: number;
  sku: string;
  name: string;
  category?: string | null;
  unit?: string | null;
  buy_price: number;
  hpp: number;
  sell_price: number;
  total_stock: number;
  min_stock: number;
  image?: string | null;
  image_url?: string | null;
};

type ExportPrintPayload = {
  reportName: string;
  warehouses: { id: number; name: string }[];
  products: {
    id: number;
    sku: string;
    name: string;
    category?: string | null;
    unit?: string | null;
    hpp: number;
    total_stock: number;
    warehouse_stocks: Record<number, number>;
  }[];
};

type ProductPrintLabels = {
  lang: string;
  dateLocale: string;
  defaultTitle: string;
  printedAt: string;
  empty: string;
  colSku: string;
  colName: string;
  colCategory: string;
  colUnit: string;
  colHpp: string;
  colTotalStock: string;
};

type ProductListCache = {
  products: ProductRow[];
  categories: CategoryOption[];
  nextSku: string;
};

type TextColumnKey = "sku" | "name" | "category" | "unit";
type NumberColumnKey = "buy_price" | "hpp" | "sell_price" | "total_stock";
type SortColumnKey = TextColumnKey | NumberColumnKey;
type SortDirection = "asc" | "desc";
type TextColumnFilter = { text: string; firstLetter: string };
type ColumnFiltersState = Record<TextColumnKey, TextColumnFilter>;
type PageSlot = number | "ellipsis-left" | "ellipsis-right";

const CACHE_PREFIX = "bmp_products_list_v1_";
const ALL_PRODUCTS_CACHE_KEY = `${CACHE_PREFIX}all`;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

const EMPTY_COLUMN_FILTERS: ColumnFiltersState = {
  sku: { text: "", firstLetter: "" },
  name: { text: "", firstLetter: "" },
  category: { text: "", firstLetter: "" },
  unit: { text: "", firstLetter: "" },
};

const getSwalTheme = () => {
  const isDark = document.documentElement.classList.contains("dark");
  return {
    background: isDark ? "#1e293b" : "#ffffff",
    color: isDark ? "#f1f5f9" : "#0f172a",
  };
};

const getPaginationSlots = (
  currentPage: number,
  totalPages: number
): PageSlot[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
  }
  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis-left",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
};

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildProductReportHtml = (
  data: ExportPrintPayload,
  labels: ProductPrintLabels
): string => {
  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const warehouseHeaders = data.warehouses
    .map((wh) => `<th class="center">${escapeHtml(wh.name)}</th>`)
    .join("");
  const totalColspan = 7 + data.warehouses.length;

  const rowsHtml =
    data.products.length === 0
      ? `<tr><td colspan="${totalColspan}" class="center" style="padding: 16px;">${escapeHtml(
          labels.empty
        )}</td></tr>`
      : data.products
          .map((p, idx) => {
            const whCells = data.warehouses
              .map(
                (wh) =>
                  `<td class="center">${Math.round(
                    Number(p.warehouse_stocks?.[wh.id] ?? 0)
                  ).toLocaleString("id-ID")}</td>`
              )
              .join("");

            return `
              <tr>
                <td class="center">${idx + 1}</td>
                <td class="center font-mono bold">${escapeHtml(p.sku)}</td>
                <td class="bold">${escapeHtml(p.name)}</td>
                <td class="center">${escapeHtml(p.category || "-")}</td>
                <td class="center">${escapeHtml(p.unit || "-")}</td>
                <td class="right">${formatRp(Number(p.hpp ?? 0))}</td>
                <td class="center bold">${Math.round(
                  Number(p.total_stock ?? 0)
                ).toLocaleString("id-ID")}</td>
                ${whCells}
              </tr>`;
          })
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.reportName || labels.defaultTitle)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
    .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
    .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
    .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
    .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #334155; padding: 6px 8px; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
    <div class="report-title">${escapeHtml(
      data.reportName || labels.defaultTitle
    )}</div>
    <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
    printedAt
  )}</div>
  </div>
  <table>
    <thead>
      <tr>
        <th class="center" style="width: 36px;">No.</th>
        <th class="center" style="width: 90px;">${escapeHtml(labels.colSku)}</th>
        <th class="center">${escapeHtml(labels.colName)}</th>
        <th class="center" style="width: 110px;">${escapeHtml(
          labels.colCategory
        )}</th>
        <th class="center" style="width: 65px;">${escapeHtml(
          labels.colUnit
        )}</th>
        <th class="center" style="width: 110px;">${escapeHtml(
          labels.colHpp
        )}</th>
        <th class="center" style="width: 80px;">${escapeHtml(
          labels.colTotalStock
        )}</th>
        ${warehouseHeaders}
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;
};

const printProductReportDirect = (
  data: ExportPrintPayload,
  labels: ProductPrintLabels
) => {
  const html = buildProductReportHtml(data, labels);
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
  document.title = data.reportName || labels.defaultTitle;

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

export default function ProductsPage() {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const isGudang = user?.role === "Gudang";
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const showSwalSuccess = useCallback(
    (msg: string) => {
      void Swal.fire({
        icon: "success",
        title: isEn ? "Success" : "Berhasil",
        text: msg,
        confirmButtonColor: "#2563eb",
        timer: 2200,
        timerProgressBar: true,
        ...getSwalTheme(),
      });
    },
    [isEn]
  );

  const showSwalError = useCallback(
    (msg: string) => {
      void Swal.fire({
        icon: "error",
        title: isEn ? "Failed" : "Gagal",
        text: msg,
        confirmButtonColor: "#dc2626",
        ...getSwalTheme(),
      });
    },
    [isEn]
  );

  const columnLabels = useMemo<Record<SortColumnKey, string>>(
    () => ({
      sku: t("products.colSku"),
      name: t("products.colName"),
      category: t("products.colCategory"),
      unit: t("products.colUnit"),
      buy_price: t("products.colBuyPrice"),
      hpp: t("products.colHpp"),
      sell_price: t("products.colSellPrice"),
      total_stock: t("products.colTotalStock"),
    }),
    [t]
  );

  const initialCacheRef = useRef<ProductListCache | null>(
    readSwrCache<ProductListCache>(ALL_PRODUCTS_CACHE_KEY)
  );

  const [products, setProducts] = useState<ProductRow[]>(
    () => initialCacheRef.current?.products ?? []
  );
  const [categories, setCategories] = useState<CategoryOption[]>(
    () => initialCacheRef.current?.categories ?? []
  );
  const [nextSku, setNextSku] = useState(
    () => initialCacheRef.current?.nextSku ?? "BRG001"
  );

  const [search, setSearch] = useState("");
  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>(EMPTY_COLUMN_FILTERS);
  const [sortConfig, setSortConfig] = useState<{
    key: SortColumnKey;
    direction: SortDirection;
  } | null>(null);

  // Pagination state (maksimal 7 kotak dengan elipsis)
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const tableTopRef = useRef<HTMLDivElement | null>(null);

  const [openFilterCol, setOpenFilterCol] = useState<{
    key: TextColumnKey;
    top: number;
    left: number;
  } | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formSku, setFormSku] = useState("");
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formUnit, setFormUnit] = useState("Pcs");
  const [formMinStock, setFormMinStock] = useState(0);
  const [formImage, setFormImage] = useState<File | null>(null);

  const fetchProducts = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/products", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: ProductListCache = {
          products: d?.products ?? [],
          categories: d?.categories ?? [],
          nextSku: d?.nextSku ?? "BRG001",
        };
        setProducts(fresh.products);
        setCategories(fresh.categories);
        setNextSku(fresh.nextSku);
        writeSwrCache(ALL_PRODUCTS_CACHE_KEY, fresh);
      } catch (err) {
        showSwalError(extractApiError(err, t("products.errLoad")));
      } finally {
        setLoading(false);
      }
    },
    [t, showSwalError]
  );

  useEffect(() => {
    fetchProducts(false);
    const handleUpdated = () => {
      clearSwrCacheByPrefix(CACHE_PREFIX);
      fetchProducts(true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchProducts]);

  useEffect(() => {
    if (!openFilterCol) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setOpenFilterCol(null);
      }
    };
    const handleClose = () => setOpenFilterCol(null);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleClose);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleClose);
    };
  }, [openFilterCol]);

  const toggleSort = (key: SortColumnKey) => {
    setSortConfig((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return null;
    });
  };

  const setExplicitSort = (key: SortColumnKey, direction: SortDirection) => {
    setSortConfig((prev) =>
      prev?.key === key && prev.direction === direction
        ? null
        : { key, direction }
    );
  };

  const openColumnFilterPopover = (
    key: TextColumnKey,
    buttonEl: HTMLButtonElement
  ) => {
    if (openFilterCol?.key === key) {
      setOpenFilterCol(null);
      return;
    }
    const rect = buttonEl.getBoundingClientRect();
    const popoverWidth = 272;
    const clampedLeft = Math.min(
      Math.max(12, rect.left),
      window.innerWidth - popoverWidth - 12
    );
    const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
    setOpenFilterCol({ key, top, left: clampedLeft });
  };

  const updateColumnFilter = (
    key: TextColumnKey,
    patch: Partial<TextColumnFilter>
  ) => {
    setColumnFilters((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  };

  const resetColumnFilter = (key: TextColumnKey) => {
    setColumnFilters((prev) => ({
      ...prev,
      [key]: { text: "", firstLetter: "" },
    }));
    if (sortConfig?.key === key) setSortConfig(null);
  };

  const resetAllFilters = () => {
    setSearch("");
    setColumnFilters(EMPTY_COLUMN_FILTERS);
    setSortConfig(null);
    setOpenFilterCol(null);
  };

  const availableLettersByCol = useMemo(() => {
    const sets: Record<TextColumnKey, Set<string>> = {
      sku: new Set(),
      name: new Set(),
      category: new Set(),
      unit: new Set(),
    };
    for (const p of products) {
      (["sku", "name", "category", "unit"] as TextColumnKey[]).forEach((k) => {
        const val = String(p[k] ?? "").trim();
        if (!val) return;
        const first = val.charAt(0).toUpperCase();
        if (first >= "A" && first <= "Z") sets[k].add(first);
        else if (first >= "0" && first <= "9") sets[k].add("0-9");
      });
    }
    return sets;
  }, [products]);

  const displayedProducts = useMemo(() => {
    const globalQ = search.trim().toLowerCase();
    const filtered = products.filter((p) => {
      if (globalQ !== "") {
        const haystack = `${p.sku || ""} ${p.name || ""} ${p.category || ""} ${
          p.unit || ""
        }`.toLowerCase();
        if (!haystack.includes(globalQ)) return false;
      }

      for (const col of ["sku", "name", "category", "unit"] as TextColumnKey[]) {
        const f = columnFilters[col];
        if (!f.text.trim() && !f.firstLetter) continue;
        const rawVal = String(p[col] ?? "").trim();
        if (
          f.text.trim() &&
          !rawVal.toLowerCase().includes(f.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (f.firstLetter) {
          if (!rawVal) return false;
          const firstChar = rawVal.charAt(0).toUpperCase();
          if (f.firstLetter === "0-9") {
            if (firstChar < "0" || firstChar > "9") return false;
          } else if (firstChar !== f.firstLetter) {
            return false;
          }
        }
      }
      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;
    const isNumericCol =
      key === "buy_price" ||
      key === "hpp" ||
      key === "sell_price" ||
      key === "total_stock";

    return [...filtered].sort((a, b) => {
      if (isNumericCol) {
        const diff = Number(a[key] ?? 0) - Number(b[key] ?? 0);
        return direction === "asc" ? diff : -diff;
      }
      const cmp = String(a[key] ?? "")
        .trim()
        .localeCompare(String(b[key] ?? "").trim(), isEn ? "en" : "id", {
          numeric: true,
          sensitivity: "base",
        });
      return direction === "asc" ? cmp : -cmp;
    });
  }, [products, search, columnFilters, sortConfig, isEn]);

  // Reset ke halaman 1 setiap kali filter/search/sort/ukuran halaman berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [search, columnFilters, sortConfig, pageSize]);

  const totalPages = Math.max(1, Math.ceil(displayedProducts.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedProducts.slice(start, start + pageSize);
  }, [displayedProducts, safePage, pageSize]);

  const pageSlots = useMemo(
    () => getPaginationSlots(safePage, totalPages),
    [safePage, totalPages]
  );

  const pageStartItem =
    displayedProducts.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const pageEndItem = Math.min(safePage * pageSize, displayedProducts.length);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  const hasActiveColumnFilters = (
    ["sku", "name", "category", "unit"] as TextColumnKey[]
  ).some(
    (k) =>
      columnFilters[k].text.trim() !== "" || columnFilters[k].firstLetter !== ""
  );
  const hasAnyFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const openCreateModal = () => {
    setEditingId(null);
    setFormSku(nextSku);
    setFormName("");
    setFormCategory("");
    setFormUnit("Pcs");
    setFormMinStock(0);
    setFormImage(null);
    setShowModal(true);
  };

  const openEditModal = (p: ProductRow) => {
    setEditingId(p.id);
    setFormSku(p.sku);
    setFormName(p.name);
    setFormCategory(p.category || "");
    setFormUnit(p.unit || "Pcs");
    setFormMinStock(p.min_stock ?? 0);
    setFormImage(null);
    setShowModal(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append("sku", formSku.trim().toUpperCase());
      fd.append("name", formName.trim());
      fd.append("category", formCategory);
      fd.append("unit", formUnit.trim());
      fd.append("min_stock", String(formMinStock || 0));
      if (formImage) fd.append("image", formImage);

      let res;
      if (editingId) {
        fd.append("_method", "PUT");
        res = await api.post(`/products/${editingId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        res = await api.post("/products", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setShowModal(false);
      clearSwrCacheByPrefix(CACHE_PREFIX);
      clearSwrCacheByPrefix("bmp_product_detail_");
      clearSwrCacheByPrefix("bmp_purchase_");
      clearSwrCacheByPrefix("bmp_sales_");
      await fetchProducts(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      showSwalSuccess(res.data?.message || t("products.saveSuccess"));
    } catch (err) {
      showSwalError(extractApiError(err, t("products.errSave")));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (p: ProductRow) => {
    const confirmResult = await Swal.fire({
      icon: "warning",
      title: isEn ? "Delete Product?" : "Hapus Produk?",
      text: t("products.confirmDelete", { name: p.name }),
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: isEn ? "Yes, Delete" : "Ya, Hapus",
      cancelButtonText: isEn ? "Cancel" : "Batal",
      reverseButtons: true,
      ...getSwalTheme(),
    });

    if (!confirmResult.isConfirmed) return;

    const prevProducts = products;
    const nextProducts = products.filter((item) => item.id !== p.id);

    setProducts(nextProducts);
    writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
      products: nextProducts,
      categories,
      nextSku,
    });

    try {
      const res = await api.delete(`/products/${p.id}`);
      clearSwrCacheByPrefix(CACHE_PREFIX);
      clearSwrCacheByPrefix(`bmp_product_detail_v1_${p.id}`);
      clearSwrCacheByPrefix("bmp_purchase_");
      clearSwrCacheByPrefix("bmp_sales_");
      writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
        products: nextProducts,
        categories,
        nextSku,
      });
      window.dispatchEvent(new CustomEvent("finance-updated"));

      showSwalSuccess(res.data?.message || t("products.deleteSuccess"));
    } catch (err) {
      setProducts(prevProducts);
      writeSwrCache(ALL_PRODUCTS_CACHE_KEY, {
        products: prevProducts,
        categories,
        nextSku,
      });
      showSwalError(extractApiError(err, t("products.errDelete")));
    }
  };

  const handleExport = async (
    type: "internal" | "pajak",
    format: "csv" | "pdf"
  ) => {
    if (exporting) return;
    setExporting(true);
    try {
      if (format === "csv") {
        const res = await api.get("/products/export", {
          params: { search: search.trim() || undefined, type, format: "csv" },
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `Produk_${type}.xls`;
        a.click();
        window.URL.revokeObjectURL(url);

        showSwalSuccess(
          isEn
            ? "Product Excel file downloaded successfully."
            : "File Excel daftar produk berhasil diunduh."
        );
      } else {
        const res = await api.get("/products/export", {
          params: { search: search.trim() || undefined, type, format: "json" },
        });
        if (res.data?.data) {
          printProductReportDirect(res.data.data, {
            lang: isEn ? "en" : "id",
            dateLocale,
            defaultTitle: t("products.printDefaultTitle"),
            printedAt: t("products.printedAt"),
            empty: t("products.printEmpty"),
            colSku: t("products.colSku"),
            colName: t("products.colName"),
            colCategory: t("products.colCategory"),
            colUnit: t("products.colUnit"),
            colHpp: t("products.colHpp"),
            colTotalStock: t("products.printColTotalStock"),
          });
        }
      }
    } catch (err) {
      showSwalError(extractApiError(err, t("products.errExport")));
    } finally {
      setExporting(false);
    }
  };

  const renderSortIcon = (key: SortColumnKey) => {
    if (sortConfig?.key !== key) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
    }
    return sortConfig.direction === "asc" ? (
      <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
    );
  };

  const renderTextColumnHeader = (
    key: TextColumnKey,
    align: "left" | "center" = "left"
  ) => {
    const f = columnFilters[key];
    const isFilterActive = f.text.trim() !== "" || f.firstLetter !== "";
    const isSorted = sortConfig?.key === key;
    return (
      <div
        className={`flex items-center gap-1.5 ${
          align === "center" ? "justify-center" : "justify-between"
        }`}
      >
        <button
          type="button"
          onClick={() => toggleSort(key)}
          title={t("products.sortAlphaTooltip", { col: columnLabels[key] })}
          className={`inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
            isSorted ? "text-blue-600 dark:text-blue-400" : ""
          }`}
        >
          <span>{columnLabels[key]}</span>
          {renderSortIcon(key)}
        </button>
        <button
          type="button"
          onClick={(e) => openColumnFilterPopover(key, e.currentTarget)}
          title={t("products.filterColTooltip", { col: columnLabels[key] })}
          className={`p-1 rounded transition-colors ${
            isFilterActive || openFilterCol?.key === key
              ? "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400"
              : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          <Filter className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  };

  const renderNumberColumnHeader = (
    key: NumberColumnKey,
    align: "right" | "center" = "right"
  ) => {
    const isSorted = sortConfig?.key === key;
    return (
      <button
        type="button"
        onClick={() => toggleSort(key)}
        title={t("products.sortNumTooltip", { col: columnLabels[key] })}
        className={`w-full inline-flex items-center gap-1 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
          align === "right" ? "justify-end" : "justify-center"
        } ${isSorted ? "text-blue-600 dark:text-blue-400" : ""}`}
      >
        <span>{columnLabels[key]}</span>
        {renderSortIcon(key)}
      </button>
    );
  };

  const totalColCount = isGudang ? 7 : 9;

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
            {t("products.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("products.subtitle")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative group z-20 w-full sm:w-auto">
            <button
              type="button"
              disabled={exporting}
              className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />{" "}
              {exporting ? t("products.preparing") : t("products.exportData")}
            </button>
            <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
                  {t("products.internalReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("products.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
                >
                  {t("products.printPdf")}
                </button>

                <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
                  {t("products.taxReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("products.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("products.printPdf")}
                </button>
              </div>
            </div>
          </div>

          <Link
            to="/categories"
            className="w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
          >
            <Tag className="w-4 h-4 text-purple-600 dark:text-purple-400" />{" "}
            {t("products.manageCategories")}
          </Link>

          <button
            type="button"
            onClick={openCreateModal}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> {t("products.addMasterBtn")}
          </button>
        </div>
      </div>

      {/* SEARCH & ACTIVE FILTER CHIPS */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("products.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors"
                title={t("products.clearSearch")}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {hasAnyFilterOrSort && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t("products.resetFilter")}
            </button>
          )}
        </div>

        {!loading && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {t("products.showingCount", {
                shown: displayedProducts.length,
                total: products.length,
              })}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(["sku", "name", "category", "unit"] as TextColumnKey[]).map(
                  (col) => {
                    const f = columnFilters[col];
                    if (!f.text.trim() && !f.firstLetter) return null;
                    return (
                      <span
                        key={col}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
                      >
                        {columnLabels[col]}:
                        {f.firstLetter &&
                          ` ${t("products.startsWith")} "${f.firstLetter}"`}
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
                  }
                )}
                {sortConfig && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                    {t("products.sortPrefix")} {columnLabels[sortConfig.key]} (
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

      {/* TABEL DAFTAR PRODUK + PAGINATION */}
      <div
        ref={tableTopRef}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1050px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 select-none">
              <tr>
                <th className="p-4 w-32">{renderTextColumnHeader("sku")}</th>
                <th className="p-4">{renderTextColumnHeader("name")}</th>
                <th className="p-4 w-44">
                  {renderTextColumnHeader("category")}
                </th>
                <th className="p-4 w-32 text-center">
                  {renderTextColumnHeader("unit", "center")}
                </th>
                {!isGudang && (
                  <th className="p-4 text-right">
                    {renderNumberColumnHeader("buy_price", "right")}
                  </th>
                )}
                {!isGudang && (
                  <th className="p-4 text-right">
                    {renderNumberColumnHeader("hpp", "right")}
                  </th>
                )}
                <th className="p-4 text-right">
                  {renderNumberColumnHeader("sell_price", "right")}
                </th>
                <th className="p-4 text-center">
                  {renderNumberColumnHeader("total_stock", "center")}
                </th>
                <th className="p-4 font-semibold text-center w-28">
                  {t("products.colAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-lg shrink-0" />
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
                    </td>
                    {!isGudang && (
                      <td className="p-4">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                      </td>
                    )}
                    {!isGudang && (
                      <td className="p-4">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                      </td>
                    )}
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : paginatedProducts.length === 0 ? (
                <tr>
                  <td colSpan={totalColCount} className="p-10 text-center">
                    <Search className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                      {hasAnyFilterOrSort
                        ? t("products.emptyFiltered")
                        : t("products.empty")}
                    </p>
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((product) => {
                  const totalStock = product.total_stock ?? 0;
                  const isLowStock =
                    totalStock <= 0 ||
                    (product.min_stock > 0 && totalStock < product.min_stock);

                  return (
                    <tr
                      key={product.id}
                      className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="p-4 text-sm font-mono font-medium text-blue-600 dark:text-blue-400">
                        {product.sku}
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                        <div className="flex items-center gap-3">
                          {product.image_url && (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              loading="lazy"
                              className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
                            />
                          )}
                          <span>{product.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sm">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                          {product.category || "-"}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400 font-semibold">
                        {product.unit || "-"}
                      </td>
                      {!isGudang && (
                        <td className="p-4 text-sm text-slate-600 dark:text-slate-400 text-right font-medium">
                          {formatRp(product.buy_price)}
                        </td>
                      )}
                      {!isGudang && (
                        <td className="p-4 text-sm font-bold text-orange-600 dark:text-orange-400 text-right">
                          {formatRp(product.hpp)}
                        </td>
                      )}
                      <td className="p-4 text-sm font-bold text-indigo-600 dark:text-indigo-400 text-right">
                        {formatRp(product.sell_price)}
                      </td>
                      <td className="p-4 text-sm text-center">
                        <span
                          className={`font-bold text-lg ${
                            isLowStock
                              ? "text-red-600 dark:text-red-400"
                              : "text-emerald-600 dark:text-emerald-400"
                          }`}
                        >
                          {totalStock.toLocaleString("id-ID")}
                        </span>
                        {product.min_stock > 0 && (
                          <div
                            className={`text-[10px] ${
                              isLowStock
                                ? "text-red-500 font-bold"
                                : "text-slate-400"
                            }`}
                          >
                            Min: {product.min_stock}
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <Link
                            to={`/produk/${product.id}`}
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                            title={t("products.viewStockCard")}
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                            title={t("products.editTitle")}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                            title={t("products.deleteTitle")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION BAR (MAKSIMAL 7 KOTAK + ELIPSIS) */}
        {!loading && displayedProducts.length > 0 && (
          <div className="px-4 py-3.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400">
              <span>
                {isEn ? "Showing" : "Menampilkan"}{" "}
                <b className="text-slate-800 dark:text-white">
                  {pageStartItem.toLocaleString("id-ID")}–
                  {pageEndItem.toLocaleString("id-ID")}
                </b>{" "}
                {isEn ? "of" : "dari"}{" "}
                <b className="text-slate-800 dark:text-white">
                  {displayedProducts.length.toLocaleString("id-ID")}
                </b>{" "}
                {isEn ? "products" : "produk"}
              </span>

              <label className="inline-flex items-center gap-1.5">
                <span>{isEn ? "Per page:" : "Per halaman:"}</span>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-md px-2 py-1 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {PAGE_SIZE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="flex items-center gap-1 select-none"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  title={isEn ? "Previous page" : "Halaman sebelumnya"}
                  className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {pageSlots.map((slot) => {
                  if (slot === "ellipsis-left" || slot === "ellipsis-right") {
                    const jumpTarget =
                      slot === "ellipsis-left"
                        ? Math.max(1, safePage - 5)
                        : Math.min(totalPages, safePage + 5);
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handlePageChange(jumpTarget)}
                        title={
                          isEn
                            ? `Jump to page ${jumpTarget}`
                            : `Lompat ke halaman ${jumpTarget}`
                        }
                        className="h-8 min-w-[32px] px-1.5 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold tracking-widest transition-colors"
                      >
                        ...
                      </button>
                    );
                  }

                  const isActive = slot === safePage;
                  return (
                    <button
                      key={slot}
                      type="button"
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => handlePageChange(slot)}
                      className={`h-8 min-w-[32px] px-2 flex items-center justify-center rounded-lg border font-bold transition-colors ${
                        isActive
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                          : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  title={isEn ? "Next page" : "Halaman berikutnya"}
                  className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </div>
        )}
      </div>

      {/* POPOVER FILTER KOLOM TEKS */}
      {openFilterCol && (
        <div
          ref={popoverRef}
          style={{ top: openFilterCol.top, left: openFilterCol.left }}
          className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              {t("products.popoverTitle", {
                col: columnLabels[openFilterCol.key],
              })}
            </span>
            <button
              type="button"
              onClick={() => setOpenFilterCol(null)}
              className="text-slate-400 hover:text-red-500 p-0.5 rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              {t("products.sortAlphabet")}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setExplicitSort(openFilterCol.key, "asc")}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
                  sortConfig?.key === openFilterCol.key &&
                  sortConfig.direction === "asc"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
                }`}
              >
                <ArrowUp className="w-3 h-3" /> A → Z (Asc)
              </button>
              <button
                type="button"
                onClick={() => setExplicitSort(openFilterCol.key, "desc")}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
                  sortConfig?.key === openFilterCol.key &&
                  sortConfig.direction === "desc"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
                }`}
              >
                <ArrowDown className="w-3 h-3" /> Z → A (Desc)
              </button>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              {t("products.filterKeyword")}
            </p>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                autoFocus
                value={columnFilters[openFilterCol.key].text}
                onChange={(e) =>
                  updateColumnFilter(openFilterCol.key, {
                    text: e.target.value,
                  })
                }
                placeholder={t("products.searchColPlaceholder", {
                  col: columnLabels[openFilterCol.key].toLowerCase(),
                })}
                className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
              {columnFilters[openFilterCol.key].text && (
                <button
                  type="button"
                  onClick={() =>
                    updateColumnFilter(openFilterCol.key, { text: "" })
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {t("products.firstLetter")}
              </p>
              {columnFilters[openFilterCol.key].firstLetter && (
                <button
                  type="button"
                  onClick={() =>
                    updateColumnFilter(openFilterCol.key, { firstLetter: "" })
                  }
                  className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {t("products.all")}
                </button>
              )}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {[...ALPHABET, "0-9"].map((letter) => {
                const isSelected =
                  columnFilters[openFilterCol.key].firstLetter === letter;
                const hasMatch =
                  availableLettersByCol[openFilterCol.key].has(letter);
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() =>
                      updateColumnFilter(openFilterCol.key, {
                        firstLetter: isSelected ? "" : letter,
                      })
                    }
                    className={`h-6 rounded text-[10px] font-bold transition-colors ${
                      letter === "0-9" ? "col-span-2" : ""
                    } ${
                      isSelected
                        ? "bg-blue-600 text-white shadow-sm"
                        : hasMatch
                        ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-blue-900/40"
                        : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <button
              type="button"
              onClick={() => resetColumnFilter(openFilterCol.key)}
              className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
            >
              {t("products.resetCol")}
            </button>
            <button
              type="button"
              onClick={() => setOpenFilterCol(null)}
              className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
            >
              {t("products.done")}
            </button>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT PRODUK */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {editingId
                  ? t("products.modalEditTitle")
                  : t("products.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("products.labelSku")}
                </label>
                <input
                  type="text"
                  required
                  value={formSku}
                  onChange={(e) => setFormSku(e.target.value)}
                  placeholder={t("products.skuPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("products.labelName")}
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={t("products.namePlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("products.labelMinStock")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formMinStock}
                    onChange={(e) =>
                      setFormMinStock(Number(e.target.value) || 0)
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("products.labelPhoto")}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormImage(e.target.files?.[0] ?? null)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("products.labelCategory")}
                  </label>
                  <select
                    required
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>
                      {t("products.selectCategory")}
                    </option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("products.labelUnit")}
                  </label>
                  <input
                    type="text"
                    required
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    placeholder={t("products.unitPlaceholder")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs p-3 rounded-lg border border-blue-100 dark:border-blue-900/30 flex items-start gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  <strong>{t("products.erpInfoTitle")}</strong>{" "}
                  {t("products.erpInfoDesc")}
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
                >
                  {t("products.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("products.saving") : t("products.saveMaster")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}