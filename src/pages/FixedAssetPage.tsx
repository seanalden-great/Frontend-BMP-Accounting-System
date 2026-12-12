// // src/pages/FixedAssets.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { Briefcase, Plus, X, Loader2, Search, TrendingDown, CheckCircle2 } from "lucide-react";

// type Account = { code: string; name: string; };
// type FixedAsset = { id: number; name: string; purchase_date: string; purchase_price: number; useful_life: number; accum_depreciation: number; status: string; };

// export default function FixedAssetPage() {
//   const [assets, setAssets] = useState<FixedAsset[]>([]);
//   const [cashAccounts, setCashAccounts] = useState<Account[]>([]);
//   const [assetAccounts, setAssetAccounts] = useState<Account[]>([]);
  
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "", purchase_date: new Date().toISOString().split('T')[0], purchase_price: "", useful_life: "", payment_account: "", asset_account: ""
//   });

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [astRes, accRes] = await Promise.all([
//         api.get('/fixed-assets'),
//         api.get('/accounts')
//       ]);
//       setAssets(astRes.data.data || []);
      
//       const allAccs = accRes.data.data || [];
//       setCashAccounts(allAccs.filter((a: Account) => a.code.startsWith('111'))); // Kas/Bank
//       setAssetAccounts(allAccs.filter((a: Account) => a.code.startsWith('121'))); // Aset Tetap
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
//       await api.post('/fixed-assets', {
//         ...formData,
//         purchase_price: Number(formData.purchase_price),
//         useful_life: Number(formData.useful_life)
//       });
//       setIsModalOpen(false);
//       setFormData({ name: "", purchase_date: new Date().toISOString().split('T')[0], purchase_price: "", useful_life: "", payment_account: "", asset_account: "" });
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal mendaftarkan aset");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDepreciate = async (id: number) => {
//     if(!confirm("Proses penyusutan 1 bulan untuk aset ini? Jurnal akan otomatis dibuat.")) return;
//     try {
//       await api.put(`/fixed-assets/${id}/depreciate`);
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal memproses penyusutan");
//     }
//   };

//   const filteredAssets = assets.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()));

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Briefcase className="text-slate-700" size={28} /> Aset Tetap (Fixed Assets)
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola pembelian inventaris perusahaan dan jurnal penyusutan otomatis</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Beli Aset Baru
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari nama aset..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Nama Aset</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Beli</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Harga Beli</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Akumulasi Susut</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nilai Buku</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredAssets.length === 0 ? (
//                 <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada aset tetap yang didaftarkan.</td></tr>
//               ) : (
//                 filteredAssets.map((ast) => {
//                   const bookValue = ast.purchase_price - ast.accum_depreciation;
//                   return (
//                     <tr key={ast.id} className="border-b border-slate-50 hover:bg-slate-50">
//                       <td className="p-4 text-sm font-bold text-slate-800">{ast.name} <br/><span className="text-xs font-normal text-slate-400">Umur: {ast.useful_life} Bln</span></td>
//                       <td className="p-4 text-sm text-slate-600">{new Date(ast.purchase_date).toLocaleDateString('id-ID')}</td>
//                       <td className="p-4 text-sm text-right text-slate-800 font-medium">{formatRupiah(ast.purchase_price)}</td>
//                       <td className="p-4 text-sm text-right text-red-600 font-medium">{formatRupiah(ast.accum_depreciation)}</td>
//                       <td className="p-4 text-sm text-right text-emerald-700 font-bold">{formatRupiah(bookValue)}</td>
//                       <td className="p-4 text-center">
//                         {ast.status === 'Aktif' ? (
//                           <button onClick={() => handleDepreciate(ast.id)} className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full transition-colors">
//                             <TrendingDown size={14}/> Susutkan
//                           </button>
//                         ) : (
//                           <span className="bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full">
//                             <CheckCircle2 size={14}/> Lunas
//                           </span>
//                         )}
//                       </td>
//                     </tr>
//                   )
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Daftarkan Aset Tetap Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Aset / Inventaris</label>
//                 <input type="text" required placeholder="Cth: MacBook Pro M3, Mobil Operasional..." className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500"
//                   value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
//               </div>
              
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal Pembelian</label>
//                   <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500"
//                     value={formData.purchase_date} onChange={(e) => setFormData({...formData, purchase_date: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Umur Ekonomis (Bulan)</label>
//                   <div className="relative">
//                     <input type="number" required min="1" placeholder="48" className="w-full pr-14 pl-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-slate-500"
//                       value={formData.useful_life} onChange={(e) => setFormData({...formData, useful_life: e.target.value})} />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-medium text-slate-400">Bln</span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Harga Beli Aset</label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">Rp</span>
//                   <input type="number" required min="1" className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 rounded-lg font-bold text-lg outline-none focus:border-slate-500"
//                     value={formData.purchase_price} onChange={(e) => setFormData({...formData, purchase_price: e.target.value})} />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Akun Aset (Debit)</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500"
//                     value={formData.asset_account} onChange={(e) => setFormData({...formData, asset_account: e.target.value})}>
//                     <option value="" disabled>-- Pilih Akun 121 --</option>
//                     {assetAccounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Bayar Dari (Kredit)</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500"
//                     value={formData.payment_account} onChange={(e) => setFormData({...formData, payment_account: e.target.value})}>
//                     <option value="" disabled>-- Pilih Kas/Bank --</option>
//                     {cashAccounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Simpan & Buat Jurnal Pembelian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FixedAssets.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type FixedAsset = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   status: "Aktif" | "Lunas Disusutkan" | "Dijual" | string;
// };

// type PaginationMeta = {
//   current_page: number;
//   per_page: number;
//   total: number;
//   last_page: number;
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

// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function FixedAssetPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [assets, setAssets] = useState<FixedAsset[]>([]);
//   const [pagination, setPagination] = useState<PaginationMeta>({
//     current_page: 1,
//     per_page: 15,
//     total: 0,
//     last_page: 1,
//   });

//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Filter & Pencarian
//   const [statusFilter, setStatusFilter] = useState("");
//   const [searchInput, setSearchInput] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   // Modal Form Beli Aset
//   const today = new Date().toISOString().split("T")[0];
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [formName, setFormName] = useState("");
//   const [formDate, setFormDate] = useState(today);
//   const [formUsefulLife, setFormUsefulLife] = useState("");
//   const [formPrice, setFormPrice] = useState("");
//   const [formAssetAcc, setFormAssetAcc] = useState("");
//   const [formPayAcc, setFormPayAcc] = useState("");

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchAssets = useCallback(
//     async (page = currentPage, status = statusFilter, search = activeSearch) => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         params.set("page", String(page));
//         params.set("per_page", "15");
//         if (status) params.set("status", status);
//         if (search.trim()) params.set("search", search.trim());

//         const res = await fetch(`${API_BASE}/fixed-assets?${params.toString()}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data aset tetap.");
//         }

//         const list: FixedAsset[] = json.data || [];
//         setAssets(list);
//         if (json.pagination) {
//           setPagination(json.pagination);
//         } else {
//           setPagination({
//             current_page: 1,
//             per_page: 15,
//             total: list.length,
//             last_page: 1,
//           });
//         }
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text:
//             err instanceof Error ? err.message : "Gagal memuat data aset tetap.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders, currentPage, statusFilter, activeSearch]
//   );

//   const fetchAccounts = useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, { headers: authHeaders() });
//       const json = await res.json();
//       const nonHeaders: AccountOption[] = (json.data || []).filter(
//         (a: AccountOption) => !a.isHeader && !a.is_header
//       );

//       // Sama persis dengan FixedAssetController.php Laravel:
//       // Kas/Bank: awalan 10% atau 11% | Aktiva Tetap: awalan 20%
//       setBanks(
//         nonHeaders.filter(
//           (a) => a.code.startsWith("10") || a.code.startsWith("11")
//         )
//       );
//       setAssetAccounts(nonHeaders.filter((a) => a.code.startsWith("20")));
//     } catch (err) {
//       console.error("Gagal mengambil akun CoA:", err);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   useEffect(() => {
//     fetchAssets(currentPage, statusFilter, activeSearch);
//   }, [currentPage, statusFilter, activeSearch, fetchAssets]);

//   // --- FILTER & SEARCH HANDLERS ---
//   const handleStatusChange = (nextStatus: string) => {
//     setStatusFilter(nextStatus);
//     setCurrentPage(1);
//   };

//   const handleSearchSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setActiveSearch(searchInput.trim());
//     setCurrentPage(1);
//   };

//   const handleResetFilter = () => {
//     setStatusFilter("");
//     setSearchInput("");
//     setActiveSearch("");
//     setCurrentPage(1);
//   };

//   // --- MODAL BELI ASET ---
//   const openAssetModal = () => {
//     setFormName("");
//     setFormDate(today);
//     setFormUsefulLife("");
//     setFormPrice("");
//     setFormAssetAcc("");
//     setFormPayAcc("");
//     setIsModalOpen(true);
//   };

//   const handleSubmitAsset = async (e: FormEvent) => {
//     e.preventDefault();

//     const priceNum = parseRibuanValue(formPrice);
//     const lifeNum = Number(formUsefulLife || 0);

//     if (priceNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Validasi Gagal!",
//         text: "Harga beli aset (DPP) minimal Rp 1.",
//         confirmButtonColor: "#f59e0b",
//       });
//       return;
//     }

//     if (lifeNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Validasi Gagal!",
//         text: "Umur ekonomis minimal 1 bulan.",
//         confirmButtonColor: "#f59e0b",
//       });
//       return;
//     }

//     setSaving(true);
//     Swal.fire({
//       title: "Mencatat Pembelian Aset...",
//       text: "Sistem sedang mendaftarkan aset dan membuat Jurnal Pengeluaran Kas.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/fixed-assets`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           name: formName.trim(),
//           purchase_date: formDate,
//           purchase_price: priceNum,
//           useful_life: lifeNum,
//           asset_account: formAssetAcc,
//           payment_account: formPayAcc,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan aset.");
//       }

//       setIsModalOpen(false);
//       setCurrentPage(1);
//       await fetchAssets(1, statusFilter, activeSearch);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Aset berhasil didaftarkan dan dibayar!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal menyimpan aset.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   // --- PROSES PENYUSUTAN 1 BULAN ---
//   const handleDepreciate = async (ast: FixedAsset) => {
//     const confirm = await Swal.fire({
//       title: "Susutkan Aset?",
//       html: `Proses penyusutan 1 bulan untuk <b>"${escapeHtml(
//         ast.name
//       )}"</b> akan dijalankan.<br><br><span class="text-sm text-slate-500 font-medium">Sistem akan secara otomatis menghitung nilai depresiasi (Garis Lurus) dan mencetak Jurnal Biaya Penyusutan ke Buku Besar.</span>`,
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonColor: "#ea580c",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Susutkan Sekarang",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     Swal.fire({
//       title: "Memproses Jurnal...",
//       text: "Menghitung penyusutan dan mencatat ke Buku Besar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/fixed-assets/${ast.id}/depreciate`, {
//         method: "PUT",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses penyusutan.");
//       }

//       await fetchAssets(currentPage, statusFilter, activeSearch);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Penyusutan 1 bulan berhasil diproses!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal memproses penyusutan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF (MENARIK SELURUH DATA SESUAI FILTER) ---
//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     try {
//       const params = new URLSearchParams();
//       params.set("all", "true");
//       if (statusFilter) params.set("status", statusFilter);
//       if (activeSearch) params.set("search", activeSearch);

//       const res = await fetch(`${API_BASE}/fixed-assets?${params.toString()}`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data untuk ekspor.");
//       }

//       const exportAssets: FixedAsset[] = json.data || [];

//       let reportName =
//         type === "pajak"
//           ? "DAFTAR ASET TETAP & PENYUSUTAN (PAJAK)"
//           : "DAFTAR ASET TETAP & PENYUSUTAN (INTERNAL)";
//       if (statusFilter) {
//         reportName += ` - ${statusFilter.toUpperCase()}`;
//       }

//       let totalBeli = 0;
//       let totalSusut = 0;
//       let totalBuku = 0;

//       const rowsHtml = exportAssets
//         .map((ast, index) => {
//           const price = Number(ast.purchase_price || 0);
//           const accum = Number(ast.accum_depreciation || 0);
//           const bookValue = price - accum;

//           totalBeli += price;
//           totalSusut += accum;
//           totalBuku += bookValue;

//           const pad = format === "csv" ? "8px" : "6px";
//           return `<tr>
//             <td class="center" style="padding:${pad};text-align:center;">${index + 1}</td>
//             <td style="padding:${pad};font-weight:bold;">${escapeHtml(ast.name)}</td>
//             <td class="center" style="padding:${pad};text-align:center;">${formatDateDMY(
//             ast.purchase_date
//           )}</td>
//             <td class="center" style="padding:${pad};text-align:center;">${ast.useful_life}</td>
//             <td class="right" style="padding:${pad};text-align:right;">${formatRp(price)}</td>
//             <td class="right red" style="padding:${pad};text-align:right;color:#dc2626;">${formatRp(
//             accum
//           )}</td>
//             <td class="right green" style="padding:${pad};text-align:right;font-weight:bold;color:#047857;">${formatRp(
//             bookValue
//           )}</td>
//           </tr>`;
//         })
//         .join("");

//       if (format === "csv") {
//         // HTML-to-Excel Spoofing sama persis dengan FixedAssetController::export()
//         const excelHtml = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family: Arial, sans-serif;">
//     <tr><th colspan="7" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="7" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//           reportName
//         )}</th></tr>
//     <tr><td colspan="7"></td></tr>
//   </table>
//   <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
//     <thead style="background-color: #e2e8f0;">
//       <tr>
//         <th style="padding:8px;text-align:center;width:50px;">No.</th>
//         <th style="padding:8px;text-align:center;width:250px;">Nama Aset / Inventaris</th>
//         <th style="padding:8px;text-align:center;width:120px;">Tgl Beli</th>
//         <th style="padding:8px;text-align:center;width:100px;">Umur (Bln)</th>
//         <th style="padding:8px;text-align:center;width:150px;">Harga Beli Awal</th>
//         <th style="padding:8px;text-align:center;width:150px;">Akumulasi Susut</th>
//         <th style="padding:8px;text-align:center;width:150px;">Nilai Buku (Sisa)</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="7" style="padding:8px;text-align:center;">Tidak ada data aset tetap ditemukan.</td></tr>'
//       }
//       <tr style="background-color:#f8fafc;font-weight:bold;">
//         <td colspan="4" style="padding:8px;text-align:right;">TOTAL KESELURUHAN</td>
//         <td style="padding:8px;text-align:right;">${formatRp(totalBeli)}</td>
//         <td style="padding:8px;text-align:right;color:#dc2626;">${formatRp(totalSusut)}</td>
//         <td style="padding:8px;text-align:right;color:#047857;">${formatRp(totalBuku)}</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;

//         const blob = new Blob([excelHtml], {
//           type: "application/vnd.ms-excel;charset=utf-8;",
//         });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//         URL.revokeObjectURL(url);
//         return;
//       }

//       // Format Print PDF (sama persis dengan fixed_assets/export_print.blade.php)
//       const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Aset Tetap</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 25px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .red { color: #dc2626; }
//     .green { color: #047857; }
//     .grand-total { background-color: #f8fafc; font-weight: bold; }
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
//         <th>Nama Aset / Inventaris</th>
//         <th style="width:90px;">Tgl Beli</th>
//         <th style="width:70px;">Umur (Bln)</th>
//         <th style="width:120px;">Harga Beli Awal</th>
//         <th style="width:120px;">Akumulasi Susut</th>
//         <th style="width:120px;">Nilai Buku (Sisa)</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="7" class="center">Tidak ada data aset tetap ditemukan.</td></tr>'
//       }
//     </tbody>
//     <tfoot>
//       <tr class="grand-total">
//         <td colspan="4" class="right">TOTAL KESELURUHAN</td>
//         <td class="right">${formatRp(totalBeli)}</td>
//         <td class="right red">${formatRp(totalSusut)}</td>
//         <td class="right green">${formatRp(totalBuku)}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;

//       const win = window.open("", "_blank");
//       if (win) {
//         win.document.open();
//         win.document.write(printHtml);
//         win.document.close();
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Ekspor Gagal!",
//         text: err instanceof Error ? err.message : "Gagal mengekspor data aset.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const startItem =
//     pagination.total === 0
//       ? 0
//       : (pagination.current_page - 1) * pagination.per_page + 1;
//   const endItem = Math.min(
//     pagination.current_page * pagination.per_page,
//     pagination.total
//   );

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Briefcase className="text-slate-700 w-7 h-7" /> Aset Tetap (Fixed
//             Assets)
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola pembelian inventaris perusahaan dan jurnal penyusutan otomatis
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full md:w-auto">
//           {/* Dropdown Ekspor */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExport("internal", "csv")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExport("internal", "pdf")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExport("pajak", "csv")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExport("pajak", "pdf")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Aset Tetap") && (
//             <button
//               type="button"
//               onClick={openAssetModal}
//               className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center"
//             >
//               <Plus className="w-4 h-4" /> Beli Aset Baru
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         {/* BAR FILTER & PENCARIAN */}
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <form
//             onSubmit={handleSearchSubmit}
//             className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full"
//           >
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => handleStatusChange(e.target.value)}
//                 className="border border-slate-300 bg-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-500 text-slate-700 font-medium"
//               >
//                 <option value="">Semua Status</option>
//                 <option value="Aktif">Aktif</option>
//                 <option value="Lunas Disusutkan">Lunas Disusutkan</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-72">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
//                   <Search className="w-4 h-4" />
//                 </div>
//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder="Cari nama aset..."
//                   className="w-full pl-9 pr-3 py-2 border border-slate-300 bg-white text-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
//               >
//                 Cari
//               </button>

//               {(activeSearch || statusFilter) && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilter}
//                   title="Reset Filter"
//                   className="px-3 py-2 text-slate-500 hover:bg-slate-200 rounded-lg text-sm font-semibold transition-colors"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Nama Aset
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Tgl Beli
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Harga Beli
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Akumulasi Susut
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Nilai Buku
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-44">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data aset tetap...
//                   </td>
//                 </tr>
//               ) : assets.length > 0 ? (
//                 assets.map((ast) => {
//                   const bookValue =
//                     Number(ast.purchase_price || 0) -
//                     Number(ast.accum_depreciation || 0);

//                   return (
//                     <tr
//                       key={ast.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         {ast.name}
//                         <br />
//                         <span className="text-xs font-normal text-slate-400">
//                           Umur: {ast.useful_life} Bln
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 whitespace-nowrap">
//                         {formatDateDMY(ast.purchase_date)}
//                       </td>
//                       <td className="p-4 text-sm text-right text-slate-800 font-medium whitespace-nowrap">
//                         {formatRp(ast.purchase_price)}
//                       </td>
//                       <td className="p-4 text-sm text-right text-red-600 font-medium whitespace-nowrap">
//                         {formatRp(ast.accum_depreciation)}
//                       </td>
//                       <td className="p-4 text-sm text-right text-emerald-700 font-bold whitespace-nowrap">
//                         {formatRp(bookValue)}
//                       </td>
//                       <td className="p-4 text-center">
//                         {ast.status === "Aktif" ? (
//                           canAction("U", "Aset Tetap") ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDepreciate(ast)}
//                               className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full transition-colors shadow-sm"
//                             >
//                               <TrendingDown className="w-3.5 h-3.5" /> Susutkan
//                             </button>
//                           ) : (
//                             <span
//                               className="bg-slate-100 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full cursor-not-allowed"
//                               title="Anda tidak memiliki hak akses (Update) untuk menyusutkan aset"
//                             >
//                               <Lock className="w-3.5 h-3.5" /> Terkunci
//                             </span>
//                           )
//                         ) : (
//                           <span className="bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full border border-slate-200">
//                             <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                             Lunas Disusutkan
//                           </span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500">
//                     Belum ada aset tetap yang didaftarkan.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
//             <p className="text-slate-600">
//               Menampilkan <b>{startItem}</b> – <b>{endItem}</b> dari{" "}
//               <b>{pagination.total}</b> aset
//             </p>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 disabled={pagination.current_page <= 1}
//                 onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 font-medium"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 text-slate-700 font-semibold">
//                 Hal {pagination.current_page} / {pagination.last_page}
//               </span>
//               <button
//                 type="button"
//                 disabled={pagination.current_page >= pagination.last_page}
//                 onClick={() =>
//                   setCurrentPage((p) => Math.min(pagination.last_page, p + 1))
//                 }
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 font-medium"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* MODAL FORM BELI ASET */}
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setIsModalOpen(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Daftarkan Aset Tetap Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitAsset} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Aset / Inventaris
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Cth: MacBook Pro M3, Mobil Operasional..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Tanggal Pembelian
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Umur Ekonomis (Bulan)
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={formUsefulLife}
//                       onChange={(e) => setFormUsefulLife(e.target.value)}
//                       placeholder="48"
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 bg-white text-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-slate-500 font-bold text-center"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       Bln
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Harga Beli Aset (DPP)
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={formPrice}
//                     onChange={(e) =>
//                       setFormPrice(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 bg-white text-slate-800 rounded-lg font-black text-lg outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-400"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Akun Aset (Debit)
//                   </label>
//                   <select
//                     required
//                     value={formAssetAcc}
//                     onChange={(e) => setFormAssetAcc(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-semibold"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Akun Aset (20x) --
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Bayar Dari (Kredit)
//                   </label>
//                   <select
//                     required
//                     value={formPayAcc}
//                     onChange={(e) => setFormPayAcc(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-semibold"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas/Bank --
//                     </option>
//                     {banks.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan & Buat Jurnal Pembelian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/FixedAssets.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type FixedAsset = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   status: "Aktif" | "Lunas Disusutkan" | "Dijual" | string;
// };

// type PaginationMeta = {
//   current_page: number;
//   per_page: number;
//   total: number;
//   last_page: number;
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

// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function FixedAssetPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [assets, setAssets] = useState<FixedAsset[]>([]);
//   const [pagination, setPagination] = useState<PaginationMeta>({
//     current_page: 1,
//     per_page: 15,
//     total: 0,
//     last_page: 1,
//   });

//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [statusFilter, setStatusFilter] = useState("");
//   const [searchInput, setSearchInput] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   const today = new Date().toISOString().split("T")[0];
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [formName, setFormName] = useState("");
//   const [formDate, setFormDate] = useState(today);
//   const [formUsefulLife, setFormUsefulLife] = useState("");
//   const [formPrice, setFormPrice] = useState("");
//   const [formAssetAcc, setFormAssetAcc] = useState("");
//   const [formPayAcc, setFormPayAcc] = useState("");

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchAssets = useCallback(
//     async (page = currentPage, status = statusFilter, search = activeSearch) => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         params.set("page", String(page));
//         params.set("per_page", "15");
//         if (status) params.set("status", status);
//         if (search.trim()) params.set("search", search.trim());

//         const res = await fetch(`${API_BASE}/fixed-assets?${params.toString()}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data aset tetap.");
//         }

//         const list: FixedAsset[] = json.data || [];
//         setAssets(list);
//         if (json.pagination) {
//           setPagination(json.pagination);
//         } else {
//           setPagination({
//             current_page: 1,
//             per_page: 15,
//             total: list.length,
//             last_page: 1,
//           });
//         }
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: t("expense.swalErrorTitle"),
//           text:
//             err instanceof Error ? err.message : "Gagal memuat data aset tetap.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders, currentPage, statusFilter, activeSearch, t]
//   );

//   const fetchAccounts = useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, { headers: authHeaders() });
//       const json = await res.json();
//       const nonHeaders: AccountOption[] = (json.data || []).filter(
//         (a: AccountOption) => !a.isHeader && !a.is_header
//       );

//       setBanks(
//         nonHeaders.filter(
//           (a) => a.code.startsWith("10") || a.code.startsWith("11")
//         )
//       );
//       setAssetAccounts(nonHeaders.filter((a) => a.code.startsWith("20")));
//     } catch (err) {
//       console.error("Gagal mengambil akun CoA:", err);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   useEffect(() => {
//     fetchAssets(currentPage, statusFilter, activeSearch);
//   }, [currentPage, statusFilter, activeSearch, fetchAssets]);

//   const handleStatusChange = (nextStatus: string) => {
//     setStatusFilter(nextStatus);
//     setCurrentPage(1);
//   };

//   const handleSearchSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setActiveSearch(searchInput.trim());
//     setCurrentPage(1);
//   };

//   const handleResetFilter = () => {
//     setStatusFilter("");
//     setSearchInput("");
//     setActiveSearch("");
//     setCurrentPage(1);
//   };

//   const openAssetModal = () => {
//     setFormName("");
//     setFormDate(today);
//     setFormUsefulLife("");
//     setFormPrice("");
//     setFormAssetAcc("");
//     setFormPayAcc("");
//     setIsModalOpen(true);
//   };

//   const handleSubmitAsset = async (e: FormEvent) => {
//     e.preventDefault();

//     const priceNum = parseRibuanValue(formPrice);
//     const lifeNum = Number(formUsefulLife || 0);

//     if (priceNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: t("fixedAsset.swalValidationTitle"),
//         text: t("fixedAsset.swalInvalidPrice"),
//         confirmButtonColor: "#f59e0b",
//       });
//       return;
//     }

//     if (lifeNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: t("fixedAsset.swalValidationTitle"),
//         text: t("fixedAsset.swalInvalidLife"),
//         confirmButtonColor: "#f59e0b",
//       });
//       return;
//     }

//     setSaving(true);
//     Swal.fire({
//       title: t("fixedAsset.swalSavingTitle"),
//       text: t("fixedAsset.swalSavingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/fixed-assets`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           name: formName.trim(),
//           purchase_date: formDate,
//           purchase_price: priceNum,
//           useful_life: lifeNum,
//           asset_account: formAssetAcc,
//           payment_account: formPayAcc,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan aset.");
//       }

//       setIsModalOpen(false);
//       setCurrentPage(1);
//       await fetchAssets(1, statusFilter, activeSearch);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Aset berhasil didaftarkan dan dibayar!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal menyimpan aset.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDepreciate = async (ast: FixedAsset) => {
//     const confirm = await Swal.fire({
//       title: t("fixedAsset.swalDepTitle"),
//       html: `${escapeHtml(
//         t("fixedAsset.swalDepBody", { name: ast.name })
//       )}<br><br><span class="text-sm text-slate-500 font-medium">${escapeHtml(
//         t("fixedAsset.swalDepNote")
//       )}</span>`,
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonColor: "#ea580c",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t("fixedAsset.swalDepConfirm"),
//       cancelButtonText: t("expense.cancel"),
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     Swal.fire({
//       title: t("fixedAsset.swalDepLoadingTitle"),
//       text: t("fixedAsset.swalDepLoadingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/fixed-assets/${ast.id}/depreciate`, {
//         method: "PUT",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses penyusutan.");
//       }

//       await fetchAssets(currentPage, statusFilter, activeSearch);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Penyusutan 1 bulan berhasil diproses!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal memproses penyusutan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     try {
//       const params = new URLSearchParams();
//       params.set("all", "true");
//       if (statusFilter) params.set("status", statusFilter);
//       if (activeSearch) params.set("search", activeSearch);

//       const res = await fetch(`${API_BASE}/fixed-assets?${params.toString()}`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data untuk ekspor.");
//       }

//       const exportAssets: FixedAsset[] = json.data || [];

//       let reportName =
//         type === "pajak"
//           ? "DAFTAR ASET TETAP & PENYUSUTAN (PAJAK)"
//           : "DAFTAR ASET TETAP & PENYUSUTAN (INTERNAL)";
//       if (statusFilter) {
//         reportName += ` - ${statusFilter.toUpperCase()}`;
//       }

//       let totalBeli = 0;
//       let totalSusut = 0;
//       let totalBuku = 0;

//       const rowsHtml = exportAssets
//         .map((ast, index) => {
//           const price = Number(ast.purchase_price || 0);
//           const accum = Number(ast.accum_depreciation || 0);
//           const bookValue = price - accum;

//           totalBeli += price;
//           totalSusut += accum;
//           totalBuku += bookValue;

//           const pad = format === "csv" ? "8px" : "6px";
//           return `<tr>
//             <td class="center" style="padding:${pad};text-align:center;">${index + 1}</td>
//             <td style="padding:${pad};font-weight:bold;">${escapeHtml(ast.name)}</td>
//             <td class="center" style="padding:${pad};text-align:center;">${formatDateDMY(
//             ast.purchase_date
//           )}</td>
//             <td class="center" style="padding:${pad};text-align:center;">${ast.useful_life}</td>
//             <td class="right" style="padding:${pad};text-align:right;">${formatRp(price)}</td>
//             <td class="right red" style="padding:${pad};text-align:right;color:#dc2626;">${formatRp(
//             accum
//           )}</td>
//             <td class="right green" style="padding:${pad};text-align:right;font-weight:bold;color:#047857;">${formatRp(
//             bookValue
//           )}</td>
//           </tr>`;
//         })
//         .join("");

//       if (format === "csv") {
//         const excelHtml = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family: Arial, sans-serif;">
//     <tr><th colspan="7" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="7" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//           reportName
//         )}</th></tr>
//     <tr><td colspan="7"></td></tr>
//   </table>
//   <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
//     <thead style="background-color: #e2e8f0;">
//       <tr>
//         <th style="padding:8px;text-align:center;width:50px;">No.</th>
//         <th style="padding:8px;text-align:center;width:250px;">Nama Aset / Inventaris</th>
//         <th style="padding:8px;text-align:center;width:120px;">Tgl Beli</th>
//         <th style="padding:8px;text-align:center;width:100px;">Umur (Bln)</th>
//         <th style="padding:8px;text-align:center;width:150px;">Harga Beli Awal</th>
//         <th style="padding:8px;text-align:center;width:150px;">Akumulasi Susut</th>
//         <th style="padding:8px;text-align:center;width:150px;">Nilai Buku (Sisa)</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="7" style="padding:8px;text-align:center;">Tidak ada data aset tetap ditemukan.</td></tr>'
//       }
//       <tr style="background-color:#f8fafc;font-weight:bold;">
//         <td colspan="4" style="padding:8px;text-align:right;">TOTAL KESELURUHAN</td>
//         <td style="padding:8px;text-align:right;">${formatRp(totalBeli)}</td>
//         <td style="padding:8px;text-align:right;color:#dc2626;">${formatRp(totalSusut)}</td>
//         <td style="padding:8px;text-align:right;color:#047857;">${formatRp(totalBuku)}</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;

//         const blob = new Blob([excelHtml], {
//           type: "application/vnd.ms-excel;charset=utf-8;",
//         });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//         URL.revokeObjectURL(url);
//         return;
//       }

//       const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Aset Tetap</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 25px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .red { color: #dc2626; }
//     .green { color: #047857; }
//     .grand-total { background-color: #f8fafc; font-weight: bold; }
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
//         <th>Nama Aset / Inventaris</th>
//         <th style="width:90px;">Tgl Beli</th>
//         <th style="width:70px;">Umur (Bln)</th>
//         <th style="width:120px;">Harga Beli Awal</th>
//         <th style="width:120px;">Akumulasi Susut</th>
//         <th style="width:120px;">Nilai Buku (Sisa)</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="7" class="center">Tidak ada data aset tetap ditemukan.</td></tr>'
//       }
//     </tbody>
//     <tfoot>
//       <tr class="grand-total">
//         <td colspan="4" class="right">TOTAL KESELURUHAN</td>
//         <td class="right">${formatRp(totalBeli)}</td>
//         <td class="right red">${formatRp(totalSusut)}</td>
//         <td class="right green">${formatRp(totalBuku)}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;

//       const win = window.open("", "_blank");
//       if (win) {
//         win.document.open();
//         win.document.write(printHtml);
//         win.document.close();
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("fixedAsset.swalExportFailTitle"),
//         text: err instanceof Error ? err.message : "Gagal mengekspor data aset.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const startItem =
//     pagination.total === 0
//       ? 0
//       : (pagination.current_page - 1) * pagination.per_page + 1;
//   const endItem = Math.min(
//     pagination.current_page * pagination.per_page,
//     pagination.total
//   );

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Briefcase className="text-slate-700 w-7 h-7" />{" "}
//             {t("fixedAsset.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("fixedAsset.subtitle")}</p>
//         </div>

//         <div className="flex items-center gap-3 w-full md:w-auto">
//           {/* Dropdown Ekspor */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> {t("fixedAsset.exportBtn")}
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 {t("expense.internalReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExport("internal", "csv")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("product.downloadXls")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExport("internal", "pdf")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 {t("expense.printPdf")}
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 {t("expense.taxReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExport("pajak", "csv")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("product.downloadXls")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExport("pajak", "pdf")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("expense.printPdf")}
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Aset Tetap") && (
//             <button
//               type="button"
//               onClick={openAssetModal}
//               className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center"
//             >
//               <Plus className="w-4 h-4" /> {t("fixedAsset.buyNewBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         {/* BAR FILTER & PENCARIAN */}
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <form
//             onSubmit={handleSearchSubmit}
//             className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full"
//           >
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => handleStatusChange(e.target.value)}
//                 className="border border-slate-300 bg-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-500 text-slate-700 font-medium"
//               >
//                 <option value="">{t("fixedAsset.allStatus")}</option>
//                 <option value="Aktif">{t("fixedAsset.statusActive")}</option>
//                 <option value="Lunas Disusutkan">
//                   {t("fixedAsset.statusDepreciated")}
//                 </option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-72">
//                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
//                   <Search className="w-4 h-4" />
//                 </div>
//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder={t("fixedAsset.searchPlaceholder")}
//                   className="w-full pl-9 pr-3 py-2 border border-slate-300 bg-white text-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
//               >
//                 {t("fixedAsset.searchBtn")}
//               </button>

//               {(activeSearch || statusFilter) && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilter}
//                   title={t("fixedAsset.resetFilter")}
//                   className="px-3 py-2 text-slate-500 hover:bg-slate-200 rounded-lg text-sm font-semibold transition-colors"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("fixedAsset.colName")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("fixedAsset.colPurchaseDate")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("fixedAsset.colPurchasePrice")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("fixedAsset.colAccumDep")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("fixedAsset.colBookValue")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-44">
//                   {t("fixedAsset.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("fixedAsset.loading")}
//                   </td>
//                 </tr>
//               ) : assets.length > 0 ? (
//                 assets.map((ast) => {
//                   const bookValue =
//                     Number(ast.purchase_price || 0) -
//                     Number(ast.accum_depreciation || 0);

//                   return (
//                     <tr
//                       key={ast.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         {ast.name}
//                         <br />
//                         <span className="text-xs font-normal text-slate-400">
//                           {t("fixedAsset.lifeLabel", {
//                             months: ast.useful_life,
//                           })}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 whitespace-nowrap">
//                         {formatDateDMY(ast.purchase_date)}
//                       </td>
//                       <td className="p-4 text-sm text-right text-slate-800 font-medium whitespace-nowrap">
//                         {formatRp(ast.purchase_price)}
//                       </td>
//                       <td className="p-4 text-sm text-right text-red-600 font-medium whitespace-nowrap">
//                         {formatRp(ast.accum_depreciation)}
//                       </td>
//                       <td className="p-4 text-sm text-right text-emerald-700 font-bold whitespace-nowrap">
//                         {formatRp(bookValue)}
//                       </td>
//                       <td className="p-4 text-center">
//                         {ast.status === "Aktif" ? (
//                           canAction("U", "Aset Tetap") ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDepreciate(ast)}
//                               className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full transition-colors shadow-sm"
//                             >
//                               <TrendingDown className="w-3.5 h-3.5" />{" "}
//                               {t("fixedAsset.depreciateBtn")}
//                             </button>
//                           ) : (
//                             <span
//                               className="bg-slate-100 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full cursor-not-allowed"
//                               title={t("fixedAsset.lockedTooltip")}
//                             >
//                               <Lock className="w-3.5 h-3.5" />{" "}
//                               {t("fixedAsset.locked")}
//                             </span>
//                           )
//                         ) : (
//                           <span className="bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 w-full border border-slate-200">
//                             <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                             {t("fixedAsset.statusDepreciated")}
//                           </span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500">
//                     {t("fixedAsset.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
//             <p className="text-slate-600">
//               {t("fixedAsset.showing")} <b>{startItem}</b> – <b>{endItem}</b>{" "}
//               {t("fixedAsset.of")} <b>{pagination.total}</b>{" "}
//               {t("fixedAsset.assetsUnit")}
//             </p>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 disabled={pagination.current_page <= 1}
//                 onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 font-medium"
//               >
//                 <ChevronLeft className="w-4 h-4" /> {t("fixedAsset.prev")}
//               </button>
//               <span className="px-3 py-1.5 text-slate-700 font-semibold">
//                 {t("fixedAsset.pageLabel", {
//                   current: pagination.current_page,
//                   last: pagination.last_page,
//                 })}
//               </span>
//               <button
//                 type="button"
//                 disabled={pagination.current_page >= pagination.last_page}
//                 onClick={() =>
//                   setCurrentPage((p) => Math.min(pagination.last_page, p + 1))
//                 }
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 font-medium"
//               >
//                 {t("fixedAsset.next")} <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* MODAL FORM BELI ASET */}
//       {isModalOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setIsModalOpen(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {t("fixedAsset.modalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitAsset} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("fixedAsset.nameLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder={t("fixedAsset.namePlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("fixedAsset.purchaseDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("fixedAsset.usefulLifeLabel")}
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={formUsefulLife}
//                       onChange={(e) => setFormUsefulLife(e.target.value)}
//                       placeholder="48"
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 bg-white text-slate-800 rounded-lg outline-none focus:ring-2 focus:ring-slate-500 font-bold text-center"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       {t("fixedAsset.monthShort")}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("fixedAsset.priceLabel")}
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={formPrice}
//                     onChange={(e) =>
//                       setFormPrice(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 bg-white text-slate-800 rounded-lg font-black text-lg outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-400"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("fixedAsset.assetAccLabel")}
//                   </label>
//                   <select
//                     required
//                     value={formAssetAcc}
//                     onChange={(e) => setFormAssetAcc(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-semibold"
//                   >
//                     <option value="" disabled>
//                       {t("fixedAsset.selectAssetAcc")}
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("fixedAsset.payFromLabel")}
//                   </label>
//                   <select
//                     required
//                     value={formPayAcc}
//                     onChange={(e) => setFormPayAcc(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-slate-500 font-semibold"
//                   >
//                     <option value="" disabled>
//                       {t("fixedAsset.selectBank")}
//                     </option>
//                     {banks.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}

//                   {saving
//                     ? t("expense.saving")
//                     : t("fixedAsset.saveAndJournal")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FixedAssetPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type FixedAssetRow = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   book_value: number;
//   status: string;
// };

// type PaginationMeta = {
//   current_page: number;
//   last_page: number;
//   per_page: number;
//   total: number;
//   from: number | null;
//   to: number | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   assets: FixedAssetRow[];
//   totals: {
//     purchase_price: number;
//     accum_depreciation: number;
//     book_value: number;
//   };
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function FixedAssetPage() {
//   const [assets, setAssets] = useState<FixedAssetRow[]>([]);
//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>([]);
//   const [permissions, setPermissions] = useState({
//     can_create: true,
//     can_update: true,
//   });
//   const [pagination, setPagination] = useState<PaginationMeta>({
//     current_page: 1,
//     last_page: 1,
//     per_page: 15,
//     total: 0,
//     from: null,
//     to: null,
//   });

//   // Filter & Search
//   const [statusFilter, setStatusFilter] = useState("");
//   const [searchInput, setSearchInput] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [page, setPage] = useState(1);

//   // Loading & Feedback
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [depreciatingId, setDepreciatingId] = useState<number | null>(null);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create Modal State
//   const [showModal, setShowModal] = useState(false);
//   const [name, setName] = useState("");
//   const [purchaseDate, setPurchaseDate] = useState(todayStr());
//   const [usefulLife, setUsefulLife] = useState<number>(48);
//   const [purchasePrice, setPurchasePrice] = useState<number>(0);
//   const [assetAccount, setAssetAccount] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchAssets = useCallback(
//     async (
//       targetPage = page,
//       targetStatus = statusFilter,
//       targetSearch = activeSearch
//     ) => {
//       setLoading(true);
//       try {
//         const params: Record<string, string | number> = { page: targetPage };
//         if (targetStatus) params.status = targetStatus;
//         if (targetSearch.trim()) params.search = targetSearch.trim();

//         const res = await api.get("/fixed-assets", { params });
//         const d = res.data?.data;
//         setAssets(d?.assets ?? []);
//         if (d?.pagination) setPagination(d.pagination);
//         setBanks(d?.banks ?? []);
//         setAssetAccounts(d?.assetAccounts ?? []);
//         if (d?.permissions) setPermissions(d.permissions);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data aset tetap."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [page, statusFilter, activeSearch]
//   );

//   useEffect(() => {
//     fetchAssets(page, statusFilter, activeSearch);
//   }, [page, statusFilter, activeSearch, fetchAssets]);

//   const handleSearchSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setPage(1);
//     setActiveSearch(searchInput);
//   };

//   const handleResetFilters = () => {
//     setStatusFilter("");
//     setSearchInput("");
//     setActiveSearch("");
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setName("");
//     setPurchaseDate(todayStr());
//     setUsefulLife(48);
//     setPurchasePrice(0);
//     setAssetAccount("");
//     setPaymentAccount("");
//     setShowModal(true);
//   };

//   const handleCreateSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.post("/fixed-assets", {
//         name: name.trim(),
//         purchase_date: purchaseDate,
//         purchase_price: purchasePrice,
//         useful_life: usefulLife,
//         asset_account: assetAccount,
//         payment_account: paymentAccount,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aset berhasil didaftarkan dan dibayar!",
//       });
//       setShowModal(false);
//       setPage(1);
//       await fetchAssets(1, statusFilter, activeSearch);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan aset tetap."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDepreciate = async (ast: FixedAssetRow) => {
//     const confirmed = window.confirm(
//       `Susutkan Aset "${ast.name}" selama 1 bulan?\nSistem akan menghitung depresiasi Garis Lurus dan mencatat Jurnal Penyusutan ke Buku Besar.`
//     );
//     if (!confirmed) return;

//     setDepreciatingId(ast.id);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/fixed-assets/${ast.id}/depreciate`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penyusutan 1 bulan berhasil diproses!",
//       });
//       await fetchAssets(page, statusFilter, activeSearch);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penyusutan aset."),
//       });
//     } finally {
//       setDepreciatingId(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (statusFilter) params.status = statusFilter;
//     if (activeSearch.trim()) params.search = activeSearch.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/fixed-assets/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//       } else {
//         const res = await api.get("/fixed-assets/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data aset tetap."),
//       });
//     }
//   };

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
//             <Briefcase className="text-slate-700 dark:text-slate-400 w-7 h-7" />{" "}
//             Aset Tetap (Fixed Assets)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola pembelian inventaris perusahaan dan jurnal penyusutan
//             otomatis
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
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

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center"
//             >
//               <Plus className="w-4 h-4" /> Beli Aset Baru
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         {/* FILTER & PENCARIAN */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//           <form
//             onSubmit={handleSearchSubmit}
//             className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full"
//           >
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => {
//                   setStatusFilter(e.target.value);
//                   setPage(1);
//                 }}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-slate-500"
//               >
//                 <option value="">Semua Status</option>
//                 <option value="Aktif">Aktif</option>
//                 <option value="Lunas Disusutkan">Lunas Disusutkan</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-72">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder="Cari nama aset..."
//                   className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm"
//               >
//                 Cari
//               </button>
//               {(activeSearch || statusFilter) && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilters}
//                   className="px-3 py-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg"
//                   title="Reset Filter"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Nama Aset</th>
//                 <th className="p-4 font-semibold">Tgl Beli</th>
//                 <th className="p-4 font-semibold text-right">Harga Beli</th>
//                 <th className="p-4 font-semibold text-right">
//                   Akumulasi Susut
//                 </th>
//                 <th className="p-4 font-semibold text-right">Nilai Buku</th>
//                 <th className="p-4 font-semibold text-center w-44">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44 mb-1.5" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-32 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : assets.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada aset tetap yang didaftarkan.
//                   </td>
//                 </tr>
//               ) : (
//                 assets.map((ast) => (
//                   <tr
//                     key={ast.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {ast.name}
//                       <div className="text-xs font-normal text-slate-400 mt-0.5">
//                         Umur: {ast.useful_life} Bln
//                       </div>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {formatDate(ast.purchase_date)}
//                     </td>
//                     <td className="p-4 text-sm text-right font-medium">
//                       {formatRp(ast.purchase_price)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-red-600 dark:text-red-400 font-medium">
//                       {formatRp(ast.accum_depreciation)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-emerald-700 dark:text-emerald-400 font-bold">
//                       {formatRp(ast.book_value)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {ast.status === "Aktif" ? (
//                         permissions.can_update ? (
//                           <button
//                             type="button"
//                             disabled={depreciatingId === ast.id}
//                             onClick={() => handleDepreciate(ast)}
//                             className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 disabled:opacity-60 text-orange-700 dark:text-orange-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full shadow-sm transition-colors"
//                           >
//                             <TrendingDown className="w-3.5 h-3.5" />
//                             {depreciatingId === ast.id
//                               ? "Memproses..."
//                               : "Susutkan"}
//                           </button>
//                         ) : (
//                           <span
//                             className="bg-slate-100 dark:bg-slate-700 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full cursor-not-allowed"
//                             title="Anda tidak memiliki hak akses Update untuk menyusutkan aset"
//                           >
//                             <Lock className="w-3.5 h-3.5" /> Terkunci
//                           </span>
//                         )
//                       ) : (
//                         <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-slate-200 dark:border-slate-600">
//                           <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                           Lunas Disusutkan
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{pagination.from ?? 0}</b>–
//               <b>{pagination.to ?? 0}</b> dari <b>{pagination.total}</b> aset
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={pagination.current_page <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {pagination.current_page} / {pagination.last_page}
//               </span>
//               <button
//                 type="button"
//                 disabled={pagination.current_page >= pagination.last_page}
//                 onClick={() =>
//                   setPage((p) => Math.min(pagination.last_page, p + 1))
//                 }
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* MODAL FORM BELI ASET BARU */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800 dark:border-slate-500">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Daftarkan Aset Tetap Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Aset / Inventaris
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Cth: MacBook Pro M3, Mobil Operasional..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal Pembelian
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={purchaseDate}
//                     onChange={(e) => setPurchaseDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Umur Ekonomis (Bulan)
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={usefulLife}
//                       onChange={(e) =>
//                         setUsefulLife(Number(e.target.value) || 1)
//                       }
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg font-bold text-center"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       Bln
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Harga Beli Aset (DPP)
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={purchasePrice || ""}
//                     onChange={(e) =>
//                       setPurchasePrice(Number(e.target.value) || 0)
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg font-black text-lg"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-sm font-bold mb-1">
//                     Akun Aset (Debit)
//                   </label>
//                   <select
//                     required
//                     value={assetAccount}
//                     onChange={(e) => setAssetAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-semibold text-sm"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Akun Aset (20x) --
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold mb-1">
//                     Bayar Dari (Kredit)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-semibold text-sm"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas/Bank --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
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
//                   className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? "Menyimpan..."
//                     : "Simpan & Buat Jurnal Pembelian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR ASET TETAP (Pengganti export_print.blade.php) */}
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

//             <div className="p-8 text-black text-xs font-sans overflow-x-auto">
//               <div className="text-center mb-6">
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
//                     <th className="border border-slate-800 p-2 text-center w-10">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center">
//                       Nama Aset / Inventaris
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-24">
//                       Tgl Beli
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-20">
//                       Umur (Bln)
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Harga Beli Awal
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Akumulasi Susut
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Nilai Buku (Sisa)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.assets.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data aset tetap ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.assets.map((ast, idx) => (
//                       <tr key={ast.id}>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-2 font-bold">
//                           {ast.name}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {formatDate(ast.purchase_date)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {ast.useful_life}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(ast.purchase_price)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right text-red-600">
//                           {formatRp(ast.accum_depreciation)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right font-bold text-emerald-700">
//                           {formatRp(ast.book_value)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//                 <tfoot>
//                   <tr className="bg-slate-50 font-bold">
//                     <td
//                       colSpan={4}
//                       className="border border-slate-800 p-2 text-right"
//                     >
//                       TOTAL KESELURUHAN
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right">
//                       {formatRp(printData.totals.purchase_price)}
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right text-red-600">
//                       {formatRp(printData.totals.accum_depreciation)}
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right text-emerald-700">
//                       {formatRp(printData.totals.book_value)}
//                     </td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FixedAssetPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type FixedAssetRow = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   book_value: number;
//   status: string;
// };

// type PaginationMeta = {
//   current_page: number;
//   last_page: number;
//   per_page: number;
//   total: number;
//   from: number | null;
//   to: number | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   assets: FixedAssetRow[];
//   totals: {
//     purchase_price: number;
//     accum_depreciation: number;
//     book_value: number;
//   };
// };

// type FixedAssetCache = {
//   assets: FixedAssetRow[];
//   pagination: PaginationMeta;
//   banks: AccountOption[];
//   assetAccounts: AccountOption[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//   };
// };

// const CACHE_PREFIX = "bmp_fixed_assets_v1_";
// const buildCacheKey = (page: number, status: string, search: string) =>
//   `${CACHE_PREFIX}p${page}_${status || "all"}_${search.trim().toLowerCase() || "all"}`;

// const DEFAULT_PAGINATION: PaginationMeta = {
//   current_page: 1,
//   last_page: 1,
//   per_page: 15,
//   total: 0,
//   from: null,
//   to: null,
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function FixedAssetPage() {
//   const initialCacheRef = useRef<FixedAssetCache | null>(
//     readSwrCache<FixedAssetCache>(buildCacheKey(1, "", ""))
//   );

//   const [assets, setAssets] = useState<FixedAssetRow[]>(
//     () => initialCacheRef.current?.assets ?? []
//   );
//   const [banks, setBanks] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.assetAccounts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//       }
//   );
//   const [pagination, setPagination] = useState<PaginationMeta>(
//     () => initialCacheRef.current?.pagination ?? DEFAULT_PAGINATION
//   );

//   // Filter & Search
//   const [statusFilter, setStatusFilter] = useState("");
//   const [searchInput, setSearchInput] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [page, setPage] = useState(1);

//   // Loading & Feedback
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [depreciatingId, setDepreciatingId] = useState<number | null>(null);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create Modal State
//   const [showModal, setShowModal] = useState(false);
//   const [name, setName] = useState("");
//   const [purchaseDate, setPurchaseDate] = useState(todayStr());
//   const [usefulLife, setUsefulLife] = useState<number>(48);
//   const [purchasePrice, setPurchasePrice] = useState<number>(0);
//   const [assetAccount, setAssetAccount] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchAssets = useCallback(
//     async (
//       targetPage: number,
//       targetStatus: string,
//       targetSearch: string,
//       forceRefresh = false
//     ) => {
//       const key = buildCacheKey(targetPage, targetStatus, targetSearch);
//       const cached = !forceRefresh
//         ? readSwrCache<FixedAssetCache>(key)
//         : null;

//       if (cached) {
//         setAssets(cached.assets);
//         setPagination(cached.pagination);
//         setBanks(cached.banks);
//         setAssetAccounts(cached.assetAccounts);
//         setPermissions(cached.permissions);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = { page: targetPage };
//         if (targetStatus) params.status = targetStatus;
//         if (targetSearch.trim()) params.search = targetSearch.trim();
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/fixed-assets", { params });
//         const d = res.data?.data;
//         const fresh: FixedAssetCache = {
//           assets: d?.assets ?? [],
//           pagination: d?.pagination ?? DEFAULT_PAGINATION,
//           banks: d?.banks ?? [],
//           assetAccounts: d?.assetAccounts ?? [],
//           permissions: d?.permissions ?? {
//             can_create: true,
//             can_update: true,
//           },
//         };

//         setAssets(fresh.assets);
//         setPagination(fresh.pagination);
//         setBanks(fresh.banks);
//         setAssetAccounts(fresh.assetAccounts);
//         setPermissions(fresh.permissions);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data aset tetap."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchAssets(page, statusFilter, activeSearch, false);
//   }, [page, statusFilter, activeSearch, fetchAssets]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchAssets(page, statusFilter, activeSearch, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [page, statusFilter, activeSearch, fetchAssets]);

//   const handleSearchSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setPage(1);
//     setActiveSearch(searchInput);
//   };

//   const handleResetFilters = () => {
//     setStatusFilter("");
//     setSearchInput("");
//     setActiveSearch("");
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setName("");
//     setPurchaseDate(todayStr());
//     setUsefulLife(48);
//     setPurchasePrice(0);
//     setAssetAccount("");
//     setPaymentAccount("");
//     setShowModal(true);
//   };

//   const handleCreateSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.post("/fixed-assets", {
//         name: name.trim(),
//         purchase_date: purchaseDate,
//         purchase_price: purchasePrice,
//         useful_life: usefulLife,
//         asset_account: assetAccount,
//         payment_account: paymentAccount,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aset berhasil didaftarkan dan dibayar!",
//       });
//       setShowModal(false);
//       setPage(1);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchAssets(1, statusFilter, activeSearch, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan aset tetap."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDepreciate = async (ast: FixedAssetRow) => {
//     const confirmed = window.confirm(
//       `Susutkan Aset "${ast.name}" selama 1 bulan?\nSistem akan menghitung depresiasi Garis Lurus dan mencatat Jurnal Penyusutan ke Buku Besar.`
//     );
//     if (!confirmed) return;

//     setDepreciatingId(ast.id);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/fixed-assets/${ast.id}/depreciate`);
//       const updatedAsset: FixedAssetRow | undefined = res.data?.data;

//       if (updatedAsset) {
//         const nextAssets = assets.map((item) =>
//           item.id === updatedAsset.id ? updatedAsset : item
//         );
//         setAssets(nextAssets);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         writeSwrCache(buildCacheKey(page, statusFilter, activeSearch), {
//           assets: nextAssets,
//           pagination,
//           banks,
//           assetAccounts,
//           permissions,
//         });
//       } else {
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchAssets(page, statusFilter, activeSearch, true);
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penyusutan 1 bulan berhasil diproses!",
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penyusutan aset."),
//       });
//     } finally {
//       setDepreciatingId(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (statusFilter) params.status = statusFilter;
//     if (activeSearch.trim()) params.search = activeSearch.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/fixed-assets/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/fixed-assets/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data aset tetap."),
//       });
//     }
//   };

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
//             <Briefcase className="text-slate-700 dark:text-slate-400 w-7 h-7" />{" "}
//             Aset Tetap (Fixed Assets)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola pembelian inventaris perusahaan dan jurnal penyusutan
//             otomatis
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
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

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Beli Aset Baru
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         {/* FILTER & PENCARIAN */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//           <form
//             onSubmit={handleSearchSubmit}
//             className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full"
//           >
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => {
//                   setStatusFilter(e.target.value);
//                   setPage(1);
//                 }}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-slate-500"
//               >
//                 <option value="">Semua Status</option>
//                 <option value="Aktif">Aktif</option>
//                 <option value="Lunas Disusutkan">Lunas Disusutkan</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-72">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder="Cari nama aset..."
//                   className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors"
//               >
//                 Cari
//               </button>
//               {(activeSearch || statusFilter) && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilters}
//                   className="px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                   title="Reset Filter"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Nama Aset</th>
//                 <th className="p-4 font-semibold">Tgl Beli</th>
//                 <th className="p-4 font-semibold text-right">Harga Beli</th>
//                 <th className="p-4 font-semibold text-right">
//                   Akumulasi Susut
//                 </th>
//                 <th className="p-4 font-semibold text-right">Nilai Buku</th>
//                 <th className="p-4 font-semibold text-center w-44">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44 mb-1.5" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-32 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : assets.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada aset tetap yang didaftarkan.
//                   </td>
//                 </tr>
//               ) : (
//                 assets.map((ast) => (
//                   <tr
//                     key={ast.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {ast.name}
//                       <div className="text-xs font-normal text-slate-400 mt-0.5">
//                         Umur: {ast.useful_life} Bln
//                       </div>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {formatDate(ast.purchase_date)}
//                     </td>
//                     <td className="p-4 text-sm text-right font-medium text-slate-800 dark:text-slate-200">
//                       {formatRp(ast.purchase_price)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-red-600 dark:text-red-400 font-medium">
//                       {formatRp(ast.accum_depreciation)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-emerald-700 dark:text-emerald-400 font-bold">
//                       {formatRp(ast.book_value)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {ast.status === "Aktif" ? (
//                         permissions.can_update ? (
//                           <button
//                             type="button"
//                             disabled={depreciatingId === ast.id}
//                             onClick={() => handleDepreciate(ast)}
//                             className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 disabled:opacity-60 text-orange-700 dark:text-orange-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full shadow-sm transition-colors"
//                           >
//                             <TrendingDown className="w-3.5 h-3.5" />
//                             {depreciatingId === ast.id
//                               ? "Memproses..."
//                               : "Susutkan"}
//                           </button>
//                         ) : (
//                           <span
//                             className="bg-slate-100 dark:bg-slate-700 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full cursor-not-allowed"
//                             title="Anda tidak memiliki hak akses Update untuk menyusutkan aset"
//                           >
//                             <Lock className="w-3.5 h-3.5" /> Terkunci
//                           </span>
//                         )
//                       ) : (
//                         <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-slate-200 dark:border-slate-600">
//                           <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                           Lunas Disusutkan
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{pagination.from ?? 0}</b>–
//               <b>{pagination.to ?? 0}</b> dari <b>{pagination.total}</b> aset
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={pagination.current_page <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {pagination.current_page} / {pagination.last_page}
//               </span>
//               <button
//                 type="button"
//                 disabled={pagination.current_page >= pagination.last_page}
//                 onClick={() =>
//                   setPage((p) => Math.min(pagination.last_page, p + 1))
//                 }
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* MODAL FORM BELI ASET BARU */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800 dark:border-slate-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Daftarkan Aset Tetap Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Aset / Inventaris
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Cth: MacBook Pro M3, Mobil Operasional..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-medium outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal Pembelian
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={purchaseDate}
//                     onChange={(e) => setPurchaseDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Umur Ekonomis (Bulan)
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={usefulLife}
//                       onChange={(e) =>
//                         setUsefulLife(Number(e.target.value) || 1)
//                       }
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold text-center outline-none focus:ring-2 focus:ring-slate-500"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       Bln
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Harga Beli Aset (DPP)
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={purchasePrice || ""}
//                     onChange={(e) =>
//                       setPurchasePrice(Number(e.target.value) || 0)
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-black text-lg outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Akun Aset (Debit)
//                   </label>
//                   <select
//                     required
//                     value={assetAccount}
//                     onChange={(e) => setAssetAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Akun Aset (20x) --
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Bayar Dari (Kredit)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas/Bank --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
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
//                   className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? "Menyimpan..."
//                     : "Simpan & Buat Jurnal Pembelian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR ASET TETAP */}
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

//             <div className="p-8 text-black text-xs font-sans overflow-x-auto">
//               <div className="text-center mb-6">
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
//                     <th className="border border-slate-800 p-2 text-center w-10">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center">
//                       Nama Aset / Inventaris
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-24">
//                       Tgl Beli
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-20">
//                       Umur (Bln)
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Harga Beli Awal
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Akumulasi Susut
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Nilai Buku (Sisa)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.assets.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data aset tetap ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.assets.map((ast, idx) => (
//                       <tr key={ast.id}>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-2 font-bold">
//                           {ast.name}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {formatDate(ast.purchase_date)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {ast.useful_life}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(ast.purchase_price)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right text-red-600">
//                           {formatRp(ast.accum_depreciation)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right font-bold text-emerald-700">
//                           {formatRp(ast.book_value)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//                 <tfoot>
//                   <tr className="bg-slate-50 font-bold">
//                     <td
//                       colSpan={4}
//                       className="border border-slate-800 p-2 text-right"
//                     >
//                       TOTAL KESELURUHAN
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right">
//                       {formatRp(printData.totals.purchase_price)}
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right text-red-600">
//                       {formatRp(printData.totals.accum_depreciation)}
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right text-emerald-700">
//                       {formatRp(printData.totals.book_value)}
//                     </td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FixedAssetPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type FixedAssetRow = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   book_value: number;
//   status: string;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   assets: FixedAssetRow[];
//   totals: {
//     purchase_price: number;
//     accum_depreciation: number;
//     book_value: number;
//   };
// };

// type FixedAssetCache = {
//   assets: FixedAssetRow[];
//   banks: AccountOption[];
//   assetAccounts: AccountOption[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//   };
// };

// type AssetTextCol = "name" | "status";
// type AssetSortCol =
//   | AssetTextCol
//   | "purchase_date"
//   | "purchase_price"
//   | "accum_depreciation"
//   | "book_value";

// const ASSET_TEXT_COLS: readonly AssetTextCol[] = ["name", "status"];

// const ASSET_COL_LABELS: Record<AssetSortCol, string> = {
//   name: "Nama Aset",
//   purchase_date: "Tgl Beli",
//   purchase_price: "Harga Beli",
//   accum_depreciation: "Akumulasi Susut",
//   book_value: "Nilai Buku",
//   status: "Status",
// };

// const CACHE_PREFIX = "bmp_fixed_assets_v1_";
// const ALL_ASSETS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function FixedAssetPage() {
//   const initialCacheRef = useRef<FixedAssetCache | null>(
//     readSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY)
//   );

//   const [assets, setAssets] = useState<FixedAssetRow[]>(
//     () => initialCacheRef.current?.assets ?? []
//   );
//   const [banks, setBanks] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.assetAccounts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//       }
//   );

//   // Filter, Real-time 0ms Search, Per-Column Filter/Sort & Client Pagination
//   const [statusFilter, setStatusFilter] = useState("");
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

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
//   } = useTableColumnControls<AssetTextCol, AssetSortCol>(ASSET_TEXT_COLS);

//   // Loading & Feedback
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [depreciatingId, setDepreciatingId] = useState<number | null>(null);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create Modal State
//   const [showModal, setShowModal] = useState(false);
//   const [name, setName] = useState("");
//   const [purchaseDate, setPurchaseDate] = useState(todayStr());
//   const [usefulLife, setUsefulLife] = useState<number>(48);
//   const [purchasePrice, setPurchasePrice] = useState<number>(0);
//   const [assetAccount, setAssetAccount] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   // Tarik seluruh data aset ke memori (SWR) agar search & filter kolom 0ms lintas semua halaman
//   const fetchAssets = useCallback(async (forceRefresh = false) => {
//     try {
//       const baseParams: Record<string, string | number> = { page: 1 };
//       if (forceRefresh) baseParams.refresh = 1;

//       const firstRes = await api.get("/fixed-assets", { params: baseParams });
//       const d = firstRes.data?.data;

//       let allAssets: FixedAssetRow[] = d?.assets ?? [];
//       const nextBanks: AccountOption[] = d?.banks ?? [];
//       const nextAssetAccounts: AccountOption[] = d?.assetAccounts ?? [];
//       const nextPermissions = d?.permissions ?? {
//         can_create: true,
//         can_update: true,
//       };
//       const lastPage = Number(d?.pagination?.last_page ?? 1);

//       // Tampilkan halaman 1 segera
//       setAssets(allAssets);
//       setBanks(nextBanks);
//       setAssetAccounts(nextAssetAccounts);
//       setPermissions(nextPermissions);
//       setLoading(false);

//       // Jika backend memaginasi > 1 halaman, gabungkan halaman sisanya secara paralel
//       if (lastPage > 1) {
//         const cappedLast = Math.min(lastPage, 25);
//         const pageNumbers = Array.from(
//           { length: cappedLast - 1 },
//           (_, i) => i + 2
//         );
//         const restResponses = await Promise.all(
//           pageNumbers.map((p) =>
//             api.get("/fixed-assets", {
//               params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//             })
//           )
//         );

//         const seen = new Set(allAssets.map((a) => a.id));
//         const merged = [...allAssets];
//         for (const r of restResponses) {
//           const rows: FixedAssetRow[] = r.data?.data?.assets ?? [];
//           for (const row of rows) {
//             if (!seen.has(row.id)) {
//               seen.add(row.id);
//               merged.push(row);
//             }
//           }
//         }
//         allAssets = merged;
//         setAssets(allAssets);
//       }

//       writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
//         assets: allAssets,
//         banks: nextBanks,
//         assetAccounts: nextAssetAccounts,
//         permissions: nextPermissions,
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data aset tetap."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAssets(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchAssets(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAssets]);

//   // Reset ke halaman 1 setiap kali filter/search/sortir berubah
//   useEffect(() => {
//     setPage(1);
//   }, [search, statusFilter, columnFilters, sortConfig]);

//   const extractTextCol = useCallback(
//     (ast: FixedAssetRow, col: AssetTextCol): string => {
//       switch (col) {
//         case "name":
//           return ast.name || "";
//         case "status":
//           return ast.status || "";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(assets, ASSET_TEXT_COLS, extractTextCol),
//     [assets, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedAssets = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = assets.filter((ast) => {
//       if (statusFilter && ast.status !== statusFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           ast.name,
//           ast.status,
//           formatDate(ast.purchase_date),
//           `${ast.useful_life} bln`,
//           String(ast.purchase_price ?? ""),
//           String(ast.book_value ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(ast.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(ast.status, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "purchase_date") {
//         cmp = compareDateStrings(a.purchase_date, b.purchase_date);
//       } else if (
//         key === "purchase_price" ||
//         key === "accum_depreciation" ||
//         key === "book_value"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [assets, statusFilter, search, columnFilters, sortConfig, extractTextCol]);

//   // Paginasi Client-Side 0ms
//   const totalFiltered = displayedAssets.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedAssets = displayedAssets.slice(startIdx, startIdx + PER_PAGE);
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" ||
//     statusFilter !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setStatusFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setName("");
//     setPurchaseDate(todayStr());
//     setUsefulLife(48);
//     setPurchasePrice(0);
//     setAssetAccount("");
//     setPaymentAccount("");
//     setShowModal(true);
//   };

//   const handleCreateSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.post("/fixed-assets", {
//         name: name.trim(),
//         purchase_date: purchaseDate,
//         purchase_price: purchasePrice,
//         useful_life: usefulLife,
//         asset_account: assetAccount,
//         payment_account: paymentAccount,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aset berhasil didaftarkan dan dibayar!",
//       });
//       setShowModal(false);
//       setPage(1);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchAssets(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan aset tetap."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDepreciate = async (ast: FixedAssetRow) => {
//     const confirmed = window.confirm(
//       `Susutkan Aset "${ast.name}" selama 1 bulan?\nSistem akan menghitung depresiasi Garis Lurus dan mencatat Jurnal Penyusutan ke Buku Besar.`
//     );
//     if (!confirmed) return;

//     setDepreciatingId(ast.id);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/fixed-assets/${ast.id}/depreciate`);
//       const updatedAsset: FixedAssetRow | undefined = res.data?.data;

//       if (updatedAsset) {
//         const nextAssets = assets.map((item) =>
//           item.id === updatedAsset.id ? updatedAsset : item
//         );
//         setAssets(nextAssets);
//         writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
//           assets: nextAssets,
//           banks,
//           assetAccounts,
//           permissions,
//         });
//       } else {
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchAssets(true);
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penyusutan 1 bulan berhasil diproses!",
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penyusutan aset."),
//       });
//     } finally {
//       setDepreciatingId(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (statusFilter) params.status = statusFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/fixed-assets/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/fixed-assets/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data aset tetap."),
//       });
//     }
//   };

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
//             <Briefcase className="text-slate-700 dark:text-slate-400 w-7 h-7" />{" "}
//             Aset Tetap (Fixed Assets)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola pembelian inventaris perusahaan dan jurnal penyusutan
//             otomatis
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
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

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Beli Aset Baru
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         {/* FILTER & PENCARIAN REAL-TIME 0ms */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-slate-500"
//               >
//                 <option value="">Semua Status</option>
//                 <option value="Aktif">Aktif</option>
//                 <option value="Lunas Disusutkan">Lunas Disusutkan</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Cari nama aset, tanggal beli, atau status (real-time)..."
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                 />
//                 {search && (
//                   <button
//                     type="button"
//                     onClick={() => setSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilters}
//                   className="px-3 py-2 bg-slate-200/80 dark:bg-slate-700 hover:bg-slate-300/80 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {totalFiltered}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {assets.length}
//                 </b>{" "}
//                 aset tetap
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {ASSET_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-semibold"
//                       >
//                         {ASSET_COL_LABELS[col]}:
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
//                   })}
//                   {sortConfig && (
//                     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                       Urut: {ASSET_COL_LABELS[sortConfig.key]} (
//                       {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                       <button
//                         type="button"
//                         onClick={() => setSortConfig(null)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   )}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Aset"
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tgl Beli"
//                     colKey="purchase_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Harga Beli"
//                     colKey="purchase_price"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Akumulasi Susut"
//                     colKey="accum_depreciation"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Nilai Buku"
//                     colKey="book_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center w-48">
//                   <TextColumnHeader
//                     label="Status / Aksi"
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
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44 mb-1.5" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-32 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedAssets.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada aset tetap yang cocok dengan pencarian atau filter."
//                       : "Belum ada aset tetap yang didaftarkan."}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedAssets.map((ast) => (
//                   <tr
//                     key={ast.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {ast.name}
//                       <div className="text-xs font-normal text-slate-400 mt-0.5">
//                         Umur: {ast.useful_life} Bln
//                       </div>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {formatDate(ast.purchase_date)}
//                     </td>
//                     <td className="p-4 text-sm text-right font-medium text-slate-800 dark:text-slate-200">
//                       {formatRp(ast.purchase_price)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-red-600 dark:text-red-400 font-medium">
//                       {formatRp(ast.accum_depreciation)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-emerald-700 dark:text-emerald-400 font-bold">
//                       {formatRp(ast.book_value)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {ast.status === "Aktif" ? (
//                         permissions.can_update ? (
//                           <button
//                             type="button"
//                             disabled={depreciatingId === ast.id}
//                             onClick={() => handleDepreciate(ast)}
//                             className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 disabled:opacity-60 text-orange-700 dark:text-orange-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full shadow-sm transition-colors"
//                           >
//                             <TrendingDown className="w-3.5 h-3.5" />
//                             {depreciatingId === ast.id
//                               ? "Memproses..."
//                               : "Susutkan"}
//                           </button>
//                         ) : (
//                           <span
//                             className="bg-slate-100 dark:bg-slate-700 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full cursor-not-allowed"
//                             title="Anda tidak memiliki hak akses Update untuk menyusutkan aset"
//                           >
//                             <Lock className="w-3.5 h-3.5" /> Terkunci
//                           </span>
//                         )
//                       ) : (
//                         <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-slate-200 dark:border-slate-600">
//                           <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                           Lunas Disusutkan
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION (0ms CLIENT-SIDE) */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{fromItem}</b>–<b>{toItem}</b> dari{" "}
//               <b>{totalFiltered}</b> aset
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={safePage <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {safePage} / {lastPage}
//               </span>
//               <button
//                 type="button"
//                 disabled={safePage >= lastPage}
//                 onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={ASSET_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL FORM BELI ASET BARU */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800 dark:border-slate-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Daftarkan Aset Tetap Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Aset / Inventaris
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Cth: MacBook Pro M3, Mobil Operasional..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-medium outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal Pembelian
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={purchaseDate}
//                     onChange={(e) => setPurchaseDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Umur Ekonomis (Bulan)
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={usefulLife}
//                       onChange={(e) =>
//                         setUsefulLife(Number(e.target.value) || 1)
//                       }
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold text-center outline-none focus:ring-2 focus:ring-slate-500"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       Bln
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Harga Beli Aset (DPP)
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={purchasePrice || ""}
//                     onChange={(e) =>
//                       setPurchasePrice(Number(e.target.value) || 0)
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-black text-lg outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Akun Aset (Debit)
//                   </label>
//                   <select
//                     required
//                     value={assetAccount}
//                     onChange={(e) => setAssetAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Akun Aset (20x) --
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Bayar Dari (Kredit)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas/Bank --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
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
//                   className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? "Menyimpan..."
//                     : "Simpan & Buat Jurnal Pembelian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR ASET TETAP */}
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

//             <div className="p-8 text-black text-xs font-sans overflow-x-auto">
//               <div className="text-center mb-6">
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
//                     <th className="border border-slate-800 p-2 text-center w-10">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center">
//                       Nama Aset / Inventaris
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-24">
//                       Tgl Beli
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-20">
//                       Umur (Bln)
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Harga Beli Awal
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Akumulasi Susut
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       Nilai Buku (Sisa)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.assets.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data aset tetap ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.assets.map((ast, idx) => (
//                       <tr key={ast.id}>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-2 font-bold">
//                           {ast.name}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {formatDate(ast.purchase_date)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {ast.useful_life}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(ast.purchase_price)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right text-red-600">
//                           {formatRp(ast.accum_depreciation)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right font-bold text-emerald-700">
//                           {formatRp(ast.book_value)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//                 <tfoot>
//                   <tr className="bg-slate-50 font-bold">
//                     <td
//                       colSpan={4}
//                       className="border border-slate-800 p-2 text-right"
//                     >
//                       TOTAL KESELURUHAN
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right">
//                       {formatRp(printData.totals.purchase_price)}
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right text-red-600">
//                       {formatRp(printData.totals.accum_depreciation)}
//                     </td>
//                     <td className="border border-slate-800 p-2 text-right text-emerald-700">
//                       {formatRp(printData.totals.book_value)}
//                     </td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FixedAssetPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type FixedAssetRow = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   book_value: number;
//   status: string;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   assets: FixedAssetRow[];
//   totals: {
//     purchase_price: number;
//     accum_depreciation: number;
//     book_value: number;
//   };
// };

// type FixedAssetCache = {
//   assets: FixedAssetRow[];
//   banks: AccountOption[];
//   assetAccounts: AccountOption[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//   };
// };

// type AssetTextCol = "name" | "status";
// type AssetSortCol =
//   | AssetTextCol
//   | "purchase_date"
//   | "purchase_price"
//   | "accum_depreciation"
//   | "book_value";

// const ASSET_TEXT_COLS: readonly AssetTextCol[] = ["name", "status"];

// const ASSET_COL_LABELS: Record<AssetSortCol, string> = {
//   name: "Nama Aset",
//   purchase_date: "Tgl Beli",
//   purchase_price: "Harga Beli",
//   accum_depreciation: "Akumulasi Susut",
//   book_value: "Nilai Buku",
//   status: "Status",
// };

// const CACHE_PREFIX = "bmp_fixed_assets_v1_";
// const ALL_ASSETS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildFixedAssetReportHtml = (data: ExportPrintPayload): string => {
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const rowsHtml =
//     data.assets.length === 0
//       ? `<tr><td colspan="7" class="center" style="padding: 16px;">Tidak ada data aset tetap ditemukan.</td></tr>`
//       : data.assets
//           .map(
//             (ast, idx) => `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="bold">${escapeHtml(ast.name)}</td>
//                 <td class="center">${escapeHtml(
//                   formatDate(ast.purchase_date)
//                 )}</td>
//                 <td class="center">${Number(ast.useful_life ?? 0)}</td>
//                 <td class="right">${formatRp(
//                   Number(ast.purchase_price ?? 0)
//                 )}</td>
//                 <td class="right text-red">${formatRp(
//                   Number(ast.accum_depreciation ?? 0)
//                 )}</td>
//                 <td class="right bold text-emerald">${formatRp(
//                   Number(ast.book_value ?? 0)
//                 )}</td>
//               </tr>`
//           )
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 18px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 7px 8px; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
//     tfoot tr { background-color: #f8fafc; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .text-red { color: #dc2626; }
//     .text-emerald { color: #047857; }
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
//         <th class="center" style="width: 40px;">No.</th>
//         <th class="center">Nama Aset / Inventaris</th>
//         <th class="center" style="width: 95px;">Tgl Beli</th>
//         <th class="center" style="width: 80px;">Umur (Bln)</th>
//         <th class="center" style="width: 130px;">Harga Beli Awal</th>
//         <th class="center" style="width: 130px;">Akumulasi Susut</th>
//         <th class="center" style="width: 130px;">Nilai Buku (Sisa)</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="4" class="right">TOTAL KESELURUHAN</td>
//         <td class="right">${formatRp(
//           Number(data.totals?.purchase_price ?? 0)
//         )}</td>
//         <td class="right text-red">${formatRp(
//           Number(data.totals?.accum_depreciation ?? 0)
//         )}</td>
//         <td class="right text-emerald">${formatRp(
//           Number(data.totals?.book_value ?? 0)
//         )}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printFixedAssetReportDirect = (data: ExportPrintPayload) => {
//   const html = buildFixedAssetReportHtml(data);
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
//   document.title = data.reportName || "Daftar Aset Tetap";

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

// export default function FixedAssetPage() {
//   const initialCacheRef = useRef<FixedAssetCache | null>(
//     readSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY)
//   );

//   const [assets, setAssets] = useState<FixedAssetRow[]>(
//     () => initialCacheRef.current?.assets ?? []
//   );
//   const [banks, setBanks] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.assetAccounts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//       }
//   );

//   // Filter, Real-time 0ms Search, Per-Column Filter/Sort & Client Pagination
//   const [statusFilter, setStatusFilter] = useState("");
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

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
//   } = useTableColumnControls<AssetTextCol, AssetSortCol>(ASSET_TEXT_COLS);

//   // Loading & Feedback
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [depreciatingId, setDepreciatingId] = useState<number | null>(null);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create Modal State
//   const [showModal, setShowModal] = useState(false);
//   const [name, setName] = useState("");
//   const [purchaseDate, setPurchaseDate] = useState(todayStr());
//   const [usefulLife, setUsefulLife] = useState<number>(48);
//   const [purchasePrice, setPurchasePrice] = useState<number>(0);
//   const [assetAccount, setAssetAccount] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");

//   // Tarik seluruh data aset ke memori (SWR) agar search & filter kolom 0ms lintas semua halaman
//   const fetchAssets = useCallback(async (forceRefresh = false) => {
//     try {
//       const baseParams: Record<string, string | number> = { page: 1 };
//       if (forceRefresh) baseParams.refresh = 1;

//       const firstRes = await api.get("/fixed-assets", { params: baseParams });
//       const d = firstRes.data?.data;

//       let allAssets: FixedAssetRow[] = d?.assets ?? [];
//       const nextBanks: AccountOption[] = d?.banks ?? [];
//       const nextAssetAccounts: AccountOption[] = d?.assetAccounts ?? [];
//       const nextPermissions = d?.permissions ?? {
//         can_create: true,
//         can_update: true,
//       };
//       const lastPage = Number(d?.pagination?.last_page ?? 1);

//       // Tampilkan halaman 1 segera
//       setAssets(allAssets);
//       setBanks(nextBanks);
//       setAssetAccounts(nextAssetAccounts);
//       setPermissions(nextPermissions);
//       setLoading(false);

//       // Jika backend memaginasi lebih dari 1 halaman, gabungkan halaman sisanya secara paralel
//       if (lastPage > 1) {
//         const cappedLast = Math.min(lastPage, 25);
//         const pageNumbers = Array.from(
//           { length: cappedLast - 1 },
//           (_, i) => i + 2
//         );
//         const restResponses = await Promise.all(
//           pageNumbers.map((p) =>
//             api.get("/fixed-assets", {
//               params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//             })
//           )
//         );

//         const seen = new Set(allAssets.map((a) => a.id));
//         const merged = [...allAssets];
//         for (const r of restResponses) {
//           const rows: FixedAssetRow[] = r.data?.data?.assets ?? [];
//           for (const row of rows) {
//             if (!seen.has(row.id)) {
//               seen.add(row.id);
//               merged.push(row);
//             }
//           }
//         }
//         allAssets = merged;
//         setAssets(allAssets);
//       }

//       writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
//         assets: allAssets,
//         banks: nextBanks,
//         assetAccounts: nextAssetAccounts,
//         permissions: nextPermissions,
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data aset tetap."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAssets(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchAssets(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAssets]);

//   // Reset ke halaman 1 setiap kali filter/search/sortir berubah
//   useEffect(() => {
//     setPage(1);
//   }, [search, statusFilter, columnFilters, sortConfig]);

//   const extractTextCol = useCallback(
//     (ast: FixedAssetRow, col: AssetTextCol): string => {
//       switch (col) {
//         case "name":
//           return ast.name || "";
//         case "status":
//           return ast.status || "";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(assets, ASSET_TEXT_COLS, extractTextCol),
//     [assets, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedAssets = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = assets.filter((ast) => {
//       if (statusFilter && ast.status !== statusFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           ast.name,
//           ast.status,
//           formatDate(ast.purchase_date),
//           `${ast.useful_life} bln`,
//           String(ast.purchase_price ?? ""),
//           String(ast.book_value ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(ast.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(ast.status, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "purchase_date") {
//         cmp = compareDateStrings(a.purchase_date, b.purchase_date);
//       } else if (
//         key === "purchase_price" ||
//         key === "accum_depreciation" ||
//         key === "book_value"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [assets, statusFilter, search, columnFilters, sortConfig, extractTextCol]);

//   // Paginasi Client-Side 0ms
//   const totalFiltered = displayedAssets.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedAssets = displayedAssets.slice(startIdx, startIdx + PER_PAGE);
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" ||
//     statusFilter !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setStatusFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setName("");
//     setPurchaseDate(todayStr());
//     setUsefulLife(48);
//     setPurchasePrice(0);
//     setAssetAccount("");
//     setPaymentAccount("");
//     setShowModal(true);
//   };

//   const handleCreateSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.post("/fixed-assets", {
//         name: name.trim(),
//         purchase_date: purchaseDate,
//         purchase_price: purchasePrice,
//         useful_life: usefulLife,
//         asset_account: assetAccount,
//         payment_account: paymentAccount,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Aset berhasil didaftarkan dan dibayar!",
//       });
//       setShowModal(false);
//       setPage(1);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchAssets(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan aset tetap."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDepreciate = async (ast: FixedAssetRow) => {
//     const confirmed = window.confirm(
//       `Susutkan Aset "${ast.name}" selama 1 bulan?\nSistem akan menghitung depresiasi Garis Lurus dan mencatat Jurnal Penyusutan ke Buku Besar.`
//     );
//     if (!confirmed) return;

//     setDepreciatingId(ast.id);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/fixed-assets/${ast.id}/depreciate`);
//       const updatedAsset: FixedAssetRow | undefined = res.data?.data;

//       if (updatedAsset) {
//         const nextAssets = assets.map((item) =>
//           item.id === updatedAsset.id ? updatedAsset : item
//         );
//         setAssets(nextAssets);
//         writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
//           assets: nextAssets,
//           banks,
//           assetAccounts,
//           permissions,
//         });
//       } else {
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchAssets(true);
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penyusutan 1 bulan berhasil diproses!",
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penyusutan aset."),
//       });
//     } finally {
//       setDepreciatingId(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (statusFilter) params.status = statusFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/fixed-assets/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/fixed-assets/export", { params });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printFixedAssetReportDirect(d);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data aset tetap."),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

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
//             <Briefcase className="text-slate-700 dark:text-slate-400 w-7 h-7" />{" "}
//             Aset Tetap (Fixed Assets)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola pembelian inventaris perusahaan dan jurnal penyusutan
//             otomatis
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               disabled={exporting}
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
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

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Beli Aset Baru
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         {/* FILTER & PENCARIAN REAL-TIME 0ms */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-slate-500"
//               >
//                 <option value="">Semua Status</option>
//                 <option value="Aktif">Aktif</option>
//                 <option value="Lunas Disusutkan">Lunas Disusutkan</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Cari nama aset, tanggal beli, atau status (real-time)..."
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                 />
//                 {search && (
//                   <button
//                     type="button"
//                     onClick={() => setSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilters}
//                   className="px-3 py-2 bg-slate-200/80 dark:bg-slate-700 hover:bg-slate-300/80 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {totalFiltered}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {assets.length}
//                 </b>{" "}
//                 aset tetap
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {ASSET_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-semibold"
//                       >
//                         {ASSET_COL_LABELS[col]}:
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
//                   })}
//                   {sortConfig && (
//                     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                       Urut: {ASSET_COL_LABELS[sortConfig.key]} (
//                       {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                       <button
//                         type="button"
//                         onClick={() => setSortConfig(null)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   )}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Aset"
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tgl Beli"
//                     colKey="purchase_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Harga Beli"
//                     colKey="purchase_price"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Akumulasi Susut"
//                     colKey="accum_depreciation"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Nilai Buku"
//                     colKey="book_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center w-48">
//                   <TextColumnHeader
//                     label="Status / Aksi"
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
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44 mb-1.5" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-32 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedAssets.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada aset tetap yang cocok dengan pencarian atau filter."
//                       : "Belum ada aset tetap yang didaftarkan."}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedAssets.map((ast) => (
//                   <tr
//                     key={ast.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {ast.name}
//                       <div className="text-xs font-normal text-slate-400 mt-0.5">
//                         Umur: {ast.useful_life} Bln
//                       </div>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {formatDate(ast.purchase_date)}
//                     </td>
//                     <td className="p-4 text-sm text-right font-medium text-slate-800 dark:text-slate-200">
//                       {formatRp(ast.purchase_price)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-red-600 dark:text-red-400 font-medium">
//                       {formatRp(ast.accum_depreciation)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-emerald-700 dark:text-emerald-400 font-bold">
//                       {formatRp(ast.book_value)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {ast.status === "Aktif" ? (
//                         permissions.can_update ? (
//                           <button
//                             type="button"
//                             disabled={depreciatingId === ast.id}
//                             onClick={() => handleDepreciate(ast)}
//                             className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 disabled:opacity-60 text-orange-700 dark:text-orange-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full shadow-sm transition-colors"
//                           >
//                             <TrendingDown className="w-3.5 h-3.5" />
//                             {depreciatingId === ast.id
//                               ? "Memproses..."
//                               : "Susutkan"}
//                           </button>
//                         ) : (
//                           <span
//                             className="bg-slate-100 dark:bg-slate-700 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full cursor-not-allowed"
//                             title="Anda tidak memiliki hak akses Update untuk menyusutkan aset"
//                           >
//                             <Lock className="w-3.5 h-3.5" /> Terkunci
//                           </span>
//                         )
//                       ) : (
//                         <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-slate-200 dark:border-slate-600">
//                           <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                           Lunas Disusutkan
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION (0ms CLIENT-SIDE) */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{fromItem}</b>–<b>{toItem}</b> dari{" "}
//               <b>{totalFiltered}</b> aset
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={safePage <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> Prev
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {safePage} / {lastPage}
//               </span>
//               <button
//                 type="button"
//                 disabled={safePage >= lastPage}
//                 onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 Next <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={ASSET_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL FORM BELI ASET BARU */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800 dark:border-slate-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 Daftarkan Aset Tetap Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Aset / Inventaris
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Cth: MacBook Pro M3, Mobil Operasional..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-medium outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal Pembelian
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={purchaseDate}
//                     onChange={(e) => setPurchaseDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Umur Ekonomis (Bulan)
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={usefulLife}
//                       onChange={(e) =>
//                         setUsefulLife(Number(e.target.value) || 1)
//                       }
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold text-center outline-none focus:ring-2 focus:ring-slate-500"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       Bln
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Harga Beli Aset (DPP)
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={purchasePrice || ""}
//                     onChange={(e) =>
//                       setPurchasePrice(Number(e.target.value) || 0)
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-black text-lg outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Akun Aset (Debit)
//                   </label>
//                   <select
//                     required
//                     value={assetAccount}
//                     onChange={(e) => setAssetAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Akun Aset (20x) --
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     Bayar Dari (Kredit)
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas/Bank --
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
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
//                   className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? "Menyimpan..."
//                     : "Simpan & Buat Jurnal Pembelian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FixedAssetPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Briefcase,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   TrendingDown,
//   Lock,
//   CheckCircle,
//   Save,
//   ChevronLeft,
//   ChevronRight,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type FixedAssetRow = {
//   id: number;
//   name: string;
//   purchase_date: string;
//   purchase_price: number;
//   useful_life: number;
//   accum_depreciation: number;
//   book_value: number;
//   status: string;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   assets: FixedAssetRow[];
//   totals: {
//     purchase_price: number;
//     accum_depreciation: number;
//     book_value: number;
//   };
// };

// type FixedAssetPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   defaultTitle: string;
//   printedAt: string;
//   empty: string;
//   colName: string;
//   colDate: string;
//   colLife: string;
//   colInitialPrice: string;
//   colAccumDep: string;
//   colBookValue: string;
//   grandTotal: string;
// };

// type FixedAssetCache = {
//   assets: FixedAssetRow[];
//   banks: AccountOption[];
//   assetAccounts: AccountOption[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//   };
// };

// type AssetTextCol = "name" | "status";
// type AssetSortCol =
//   | AssetTextCol
//   | "purchase_date"
//   | "purchase_price"
//   | "accum_depreciation"
//   | "book_value";

// const ASSET_TEXT_COLS: readonly AssetTextCol[] = ["name", "status"];

// const CACHE_PREFIX = "bmp_fixed_assets_v1_";
// const ALL_ASSETS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildFixedAssetReportHtml = (
//   data: ExportPrintPayload,
//   labels: FixedAssetPrintLabels
// ): string => {
//   const fmtDate = (s?: string) =>
//     s ? new Date(s).toLocaleDateString(labels.dateLocale) : "-";

//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const rowsHtml =
//     data.assets.length === 0
//       ? `<tr><td colspan="7" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : data.assets
//           .map(
//             (ast, idx) => `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="bold">${escapeHtml(ast.name)}</td>
//                 <td class="center">${escapeHtml(
//                   fmtDate(ast.purchase_date)
//                 )}</td>
//                 <td class="center">${Number(ast.useful_life ?? 0)}</td>
//                 <td class="right">${formatRp(
//                   Number(ast.purchase_price ?? 0)
//                 )}</td>
//                 <td class="right text-red">${formatRp(
//                   Number(ast.accum_depreciation ?? 0)
//                 )}</td>
//                 <td class="right bold text-emerald">${formatRp(
//                   Number(ast.book_value ?? 0)
//                 )}</td>
//               </tr>`
//           )
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName || labels.defaultTitle)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 18px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 7px 8px; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
//     tfoot tr { background-color: #f8fafc; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .text-red { color: #dc2626; }
//     .text-emerald { color: #047857; }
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
//         <th class="center" style="width: 40px;">No.</th>
//         <th class="center">${escapeHtml(labels.colName)}</th>
//         <th class="center" style="width: 95px;">${escapeHtml(
//           labels.colDate
//         )}</th>
//         <th class="center" style="width: 80px;">${escapeHtml(
//           labels.colLife
//         )}</th>
//         <th class="center" style="width: 130px;">${escapeHtml(
//           labels.colInitialPrice
//         )}</th>
//         <th class="center" style="width: 130px;">${escapeHtml(
//           labels.colAccumDep
//         )}</th>
//         <th class="center" style="width: 130px;">${escapeHtml(
//           labels.colBookValue
//         )}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="4" class="right">${escapeHtml(labels.grandTotal)}</td>
//         <td class="right">${formatRp(
//           Number(data.totals?.purchase_price ?? 0)
//         )}</td>
//         <td class="right text-red">${formatRp(
//           Number(data.totals?.accum_depreciation ?? 0)
//         )}</td>
//         <td class="right text-emerald">${formatRp(
//           Number(data.totals?.book_value ?? 0)
//         )}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printFixedAssetReportDirect = (
//   data: ExportPrintPayload,
//   labels: FixedAssetPrintLabels
// ) => {
//   const html = buildFixedAssetReportHtml(data, labels);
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

// export default function FixedAssetPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (status: string) =>
//       status === "Aktif"
//         ? t("fixedAssets.statusActive")
//         : t("fixedAssets.statusDepreciated"),
//     [t]
//   );

//   const colLabels = useMemo<Record<AssetSortCol, string>>(
//     () => ({
//       name: t("fixedAssets.colName"),
//       purchase_date: t("fixedAssets.colPurchaseDate"),
//       purchase_price: t("fixedAssets.colPurchasePrice"),
//       accum_depreciation: t("fixedAssets.colAccumDep"),
//       book_value: t("fixedAssets.colBookValue"),
//       status: t("fixedAssets.colStatus"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<FixedAssetCache | null>(
//     readSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY)
//   );

//   const [assets, setAssets] = useState<FixedAssetRow[]>(
//     () => initialCacheRef.current?.assets ?? []
//   );
//   const [banks, setBanks] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.assetAccounts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//       }
//   );

//   // Filter, Real-time 0ms Search, Per-Column Filter/Sort & Client Pagination
//   const [statusFilter, setStatusFilter] = useState("");
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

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
//   } = useTableColumnControls<AssetTextCol, AssetSortCol>(ASSET_TEXT_COLS);

//   // Loading & Feedback
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [depreciatingId, setDepreciatingId] = useState<number | null>(null);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Create Modal State
//   const [showModal, setShowModal] = useState(false);
//   const [name, setName] = useState("");
//   const [purchaseDate, setPurchaseDate] = useState(todayStr());
//   const [usefulLife, setUsefulLife] = useState<number>(48);
//   const [purchasePrice, setPurchasePrice] = useState<number>(0);
//   const [assetAccount, setAssetAccount] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");

//   // Tarik seluruh data aset ke memori (SWR) agar search & filter kolom 0ms lintas semua halaman
//   const fetchAssets = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const baseParams: Record<string, string | number> = { page: 1 };
//         if (forceRefresh) baseParams.refresh = 1;

//         const firstRes = await api.get("/fixed-assets", { params: baseParams });
//         const d = firstRes.data?.data;

//         let allAssets: FixedAssetRow[] = d?.assets ?? [];
//         const nextBanks: AccountOption[] = d?.banks ?? [];
//         const nextAssetAccounts: AccountOption[] = d?.assetAccounts ?? [];
//         const nextPermissions = d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//         };
//         const lastPage = Number(d?.pagination?.last_page ?? 1);

//         // Tampilkan halaman 1 segera
//         setAssets(allAssets);
//         setBanks(nextBanks);
//         setAssetAccounts(nextAssetAccounts);
//         setPermissions(nextPermissions);
//         setLoading(false);

//         // Jika backend memaginasi lebih dari 1 halaman, gabungkan halaman sisanya secara paralel
//         if (lastPage > 1) {
//           const cappedLast = Math.min(lastPage, 25);
//           const pageNumbers = Array.from(
//             { length: cappedLast - 1 },
//             (_, i) => i + 2
//           );
//           const restResponses = await Promise.all(
//             pageNumbers.map((p) =>
//               api.get("/fixed-assets", {
//                 params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//               })
//             )
//           );

//           const seen = new Set(allAssets.map((a) => a.id));
//           const merged = [...allAssets];
//           for (const r of restResponses) {
//             const rows: FixedAssetRow[] = r.data?.data?.assets ?? [];
//             for (const row of rows) {
//               if (!seen.has(row.id)) {
//                 seen.add(row.id);
//                 merged.push(row);
//               }
//             }
//           }
//           allAssets = merged;
//           setAssets(allAssets);
//         }

//         writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
//           assets: allAssets,
//           banks: nextBanks,
//           assetAccounts: nextAssetAccounts,
//           permissions: nextPermissions,
//         });
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("fixedAssets.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchAssets(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchAssets(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAssets]);

//   // Reset ke halaman 1 setiap kali filter/search/sortir berubah
//   useEffect(() => {
//     setPage(1);
//   }, [search, statusFilter, columnFilters, sortConfig]);

//   const extractTextCol = useCallback(
//     (ast: FixedAssetRow, col: AssetTextCol): string => {
//       switch (col) {
//         case "name":
//           return ast.name || "";
//         case "status":
//           return getStatusLabel(ast.status);
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(assets, ASSET_TEXT_COLS, extractTextCol),
//     [assets, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedAssets = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = assets.filter((ast) => {
//       if (statusFilter && ast.status !== statusFilter) return false;
//       const statusText = getStatusLabel(ast.status);

//       if (q !== "") {
//         const haystack = [
//           ast.name,
//           ast.status,
//           statusText,
//           formatDate(ast.purchase_date),
//           `${ast.useful_life} ${t("fixedAssets.unitMonth")}`,
//           String(ast.purchase_price ?? ""),
//           String(ast.book_value ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(ast.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "purchase_date") {
//         cmp = compareDateStrings(a.purchase_date, b.purchase_date);
//       } else if (
//         key === "purchase_price" ||
//         key === "accum_depreciation" ||
//         key === "book_value"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     assets,
//     statusFilter,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//     t,
//   ]);

//   // Paginasi Client-Side 0ms
//   const totalFiltered = displayedAssets.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedAssets = displayedAssets.slice(startIdx, startIdx + PER_PAGE);
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" ||
//     statusFilter !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setStatusFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setName("");
//     setPurchaseDate(todayStr());
//     setUsefulLife(48);
//     setPurchasePrice(0);
//     setAssetAccount("");
//     setPaymentAccount("");
//     setShowModal(true);
//   };

//   const handleCreateSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.post("/fixed-assets", {
//         name: name.trim(),
//         purchase_date: purchaseDate,
//         purchase_price: purchasePrice,
//         useful_life: usefulLife,
//         asset_account: assetAccount,
//         payment_account: paymentAccount,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("fixedAssets.createSuccess"),
//       });
//       setShowModal(false);
//       setPage(1);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchAssets(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("fixedAssets.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDepreciate = async (ast: FixedAssetRow) => {
//     const confirmed = window.confirm(
//       t("fixedAssets.confirmDepreciate", { name: ast.name })
//     );
//     if (!confirmed) return;

//     setDepreciatingId(ast.id);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/fixed-assets/${ast.id}/depreciate`);
//       const updatedAsset: FixedAssetRow | undefined = res.data?.data;

//       if (updatedAsset) {
//         const nextAssets = assets.map((item) =>
//           item.id === updatedAsset.id ? updatedAsset : item
//         );
//         setAssets(nextAssets);
//         writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
//           assets: nextAssets,
//           banks,
//           assetAccounts,
//           permissions,
//         });
//       } else {
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchAssets(true);
//       }

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("fixedAssets.depreciateSuccess"),
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("fixedAssets.errDepreciate")),
//       });
//     } finally {
//       setDepreciatingId(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (statusFilter) params.status = statusFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/fixed-assets/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `AsetTetap_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/fixed-assets/export", { params });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printFixedAssetReportDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             defaultTitle: t("fixedAssets.printDefaultTitle"),
//             printedAt: t("fixedAssets.printedAt"),
//             empty: t("fixedAssets.printEmpty"),
//             colName: t("fixedAssets.printColName"),
//             colDate: t("fixedAssets.colPurchaseDate"),
//             colLife: t("fixedAssets.printColLife"),
//             colInitialPrice: t("fixedAssets.printColInitialPrice"),
//             colAccumDep: t("fixedAssets.colAccumDep"),
//             colBookValue: t("fixedAssets.printColBookValue"),
//             grandTotal: t("fixedAssets.printGrandTotal"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("fixedAssets.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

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
//             <Briefcase className="text-slate-700 dark:text-slate-400 w-7 h-7" />{" "}
//             {t("fixedAssets.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("fixedAssets.subtitle")}
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               disabled={exporting}
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting
//                 ? t("fixedAssets.preparing")
//                 : t("fixedAssets.exportData")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("fixedAssets.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("fixedAssets.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("fixedAssets.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("fixedAssets.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("fixedAssets.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("fixedAssets.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> {t("fixedAssets.buyNewBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR ASET */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         {/* FILTER & PENCARIAN REAL-TIME 0ms */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-slate-500"
//               >
//                 <option value="">{t("fixedAssets.allStatus")}</option>
//                 <option value="Aktif">{t("fixedAssets.statusActive")}</option>
//                 <option value="Lunas Disusutkan">
//                   {t("fixedAssets.statusDepreciated")}
//                 </option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder={t("fixedAssets.searchPlaceholder")}
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500 font-medium"
//                 />
//                 {search && (
//                   <button
//                     type="button"
//                     onClick={() => setSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={handleResetFilters}
//                   className="px-3 py-2 bg-slate-200/80 dark:bg-slate-700 hover:bg-slate-300/80 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" />{" "}
//                   {t("fixedAssets.resetFilter")}
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("fixedAssets.showingCount", {
//                   shown: totalFiltered,
//                   total: assets.length,
//                 })}
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {ASSET_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("fixedAssets.startsWith")} "${f.firstLetter}"`}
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
//                   })}
//                   {sortConfig && (
//                     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                       {t("fixedAssets.sortPrefix")} {colLabels[sortConfig.key]}{" "}
//                       ({sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                       <button
//                         type="button"
//                         onClick={() => setSortConfig(null)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   )}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.name}
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.purchase_date}
//                     colKey="purchase_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.purchase_price}
//                     colKey="purchase_price"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.accum_depreciation}
//                     colKey="accum_depreciation"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.book_value}
//                     colKey="book_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center w-48">
//                   <TextColumnHeader
//                     label={t("fixedAssets.colStatusAction")}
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
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44 mb-1.5" />
//                       <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-32 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedAssets.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("fixedAssets.emptyFiltered")
//                       : t("fixedAssets.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedAssets.map((ast) => (
//                   <tr
//                     key={ast.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {ast.name}
//                       <div className="text-xs font-normal text-slate-400 mt-0.5">
//                         {t("fixedAssets.lifeInfo", {
//                           months: ast.useful_life,
//                         })}
//                       </div>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {formatDate(ast.purchase_date)}
//                     </td>
//                     <td className="p-4 text-sm text-right font-medium text-slate-800 dark:text-slate-200">
//                       {formatRp(ast.purchase_price)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-red-600 dark:text-red-400 font-medium">
//                       {formatRp(ast.accum_depreciation)}
//                     </td>
//                     <td className="p-4 text-sm text-right text-emerald-700 dark:text-emerald-400 font-bold">
//                       {formatRp(ast.book_value)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {ast.status === "Aktif" ? (
//                         permissions.can_update ? (
//                           <button
//                             type="button"
//                             disabled={depreciatingId === ast.id}
//                             onClick={() => handleDepreciate(ast)}
//                             className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 disabled:opacity-60 text-orange-700 dark:text-orange-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full shadow-sm transition-colors"
//                           >
//                             <TrendingDown className="w-3.5 h-3.5" />
//                             {depreciatingId === ast.id
//                               ? t("fixedAssets.processing")
//                               : t("fixedAssets.depreciateBtn")}
//                           </button>
//                         ) : (
//                           <span
//                             className="bg-slate-100 dark:bg-slate-700 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full cursor-not-allowed"
//                             title={t("fixedAssets.lockedTitle")}
//                           >
//                             <Lock className="w-3.5 h-3.5" />{" "}
//                             {t("fixedAssets.locked")}
//                           </span>
//                         )
//                       ) : (
//                         <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-slate-200 dark:border-slate-600">
//                           <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
//                           {t("fixedAssets.statusDepreciated")}
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* PAGINATION (0ms CLIENT-SIDE) */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               {t("fixedAssets.paginationInfo", {
//                 from: fromItem,
//                 to: toItem,
//                 total: totalFiltered,
//               })}
//             </span>
//             <div className="flex items-center gap-2">
//               <button
//                 type="button"
//                 disabled={safePage <= 1}
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 <ChevronLeft className="w-4 h-4" /> {t("fixedAssets.prev")}
//               </button>
//               <span className="px-3 py-1.5 font-bold">
//                 {safePage} / {lastPage}
//               </span>
//               <button
//                 type="button"
//                 disabled={safePage >= lastPage}
//                 onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
//                 className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
//               >
//                 {t("fixedAssets.next")} <ChevronRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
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

//       {/* MODAL FORM BELI ASET BARU */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800 dark:border-slate-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {t("fixedAssets.modalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("fixedAssets.labelName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder={t("fixedAssets.namePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-medium outline-none focus:ring-2 focus:ring-slate-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("fixedAssets.labelPurchaseDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={purchaseDate}
//                     onChange={(e) => setPurchaseDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("fixedAssets.labelUsefulLife")}
//                   </label>
//                   <div className="relative">
//                     <input
//                       type="number"
//                       required
//                       min={1}
//                       value={usefulLife}
//                       onChange={(e) =>
//                         setUsefulLife(Number(e.target.value) || 1)
//                       }
//                       className="w-full pr-14 pl-4 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold text-center outline-none focus:ring-2 focus:ring-slate-500"
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
//                       {t("fixedAssets.unitMonth")}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("fixedAssets.labelPrice")}
//                 </label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
//                     Rp
//                   </span>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={purchasePrice || ""}
//                     onChange={(e) =>
//                       setPurchasePrice(Number(e.target.value) || 0)
//                     }
//                     placeholder="0"
//                     className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-black text-lg outline-none focus:ring-2 focus:ring-slate-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("fixedAssets.labelAssetAcc")}
//                   </label>
//                   <select
//                     required
//                     value={assetAccount}
//                     onChange={(e) => setAssetAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       {t("fixedAssets.selectAssetAcc")}
//                     </option>
//                     {assetAccounts.map((a) => (
//                       <option key={a.code} value={a.code}>
//                         [{a.code}] {a.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("fixedAssets.labelPaymentAcc")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
//                   >
//                     <option value="" disabled>
//                       {t("fixedAssets.selectPaymentAcc")}
//                     </option>
//                     {banks.map((b) => (
//                       <option key={b.code} value={b.code}>
//                         [{b.code}] {b.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
//                 >
//                   {t("fixedAssets.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("fixedAssets.saving")
//                     : t("fixedAssets.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/FixedAssetPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  Briefcase,
  Printer,
  Plus,
  Filter,
  Search,
  X,
  TrendingDown,
  Lock,
  CheckCircle,
  Save,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Layers,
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

type AccountOption = {
  code: string;
  name: string;
};

type FixedAssetRow = {
  id: number;
  name: string;
  purchase_date: string;
  purchase_price: number;
  useful_life: number;
  accum_depreciation: number;
  book_value: number;
  status: string;
  depreciated_this_month?: boolean;
};

type ExportPrintPayload = {
  reportName: string;
  assets: FixedAssetRow[];
  totals: {
    purchase_price: number;
    accum_depreciation: number;
    book_value: number;
  };
};

type FixedAssetPrintLabels = {
  lang: string;
  dateLocale: string;
  defaultTitle: string;
  printedAt: string;
  empty: string;
  colName: string;
  colDate: string;
  colLife: string;
  colInitialPrice: string;
  colAccumDep: string;
  colBookValue: string;
  grandTotal: string;
};

type FixedAssetCache = {
  assets: FixedAssetRow[];
  banks: AccountOption[];
  assetAccounts: AccountOption[];
  currentMonth: string;
  pendingDepreciationCount: number;
  permissions: {
    can_create: boolean;
    can_update: boolean;
  };
};

type AssetTextCol = "name" | "status";
type AssetSortCol =
  | AssetTextCol
  | "purchase_date"
  | "purchase_price"
  | "accum_depreciation"
  | "book_value";

const ASSET_TEXT_COLS: readonly AssetTextCol[] = ["name", "status"];

const CACHE_PREFIX = "bmp_fixed_assets_v2_";
const ALL_ASSETS_CACHE_KEY = `${CACHE_PREFIX}all`;
const PER_PAGE = 15;

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const todayStr = () => new Date().toISOString().split("T")[0];
const currentYearMonthStr = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
};

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildFixedAssetReportHtml = (
  data: ExportPrintPayload,
  labels: FixedAssetPrintLabels
): string => {
  const fmtDate = (s?: string) =>
    s ? new Date(s).toLocaleDateString(labels.dateLocale) : "-";

  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const rowsHtml =
    data.assets.length === 0
      ? `<tr><td colspan="7" class="center" style="padding: 16px;">${escapeHtml(
          labels.empty
        )}</td></tr>`
      : data.assets
          .map(
            (ast, idx) => `
              <tr>
                <td class="center">${idx + 1}</td>
                <td class="bold">${escapeHtml(ast.name)}</td>
                <td class="center">${escapeHtml(
                  fmtDate(ast.purchase_date)
                )}</td>
                <td class="center">${Number(ast.useful_life ?? 0)}</td>
                <td class="right">${formatRp(
                  Number(ast.purchase_price ?? 0)
                )}</td>
                <td class="right text-red">${formatRp(
                  Number(ast.accum_depreciation ?? 0)
                )}</td>
                <td class="right bold text-emerald">${formatRp(
                  Number(ast.book_value ?? 0)
                )}</td>
              </tr>`
          )
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.reportName || labels.defaultTitle)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
    .header { text-align: center; margin-bottom: 18px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
    .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
    .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
    .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tfoot { display: table-row-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #1e293b; padding: 7px 8px; }
    th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; }
    tfoot tr { background-color: #f8fafc; font-weight: bold; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .text-red { color: #dc2626; }
    .text-emerald { color: #047857; }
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
        <th class="center" style="width: 40px;">No.</th>
        <th class="center">${escapeHtml(labels.colName)}</th>
        <th class="center" style="width: 95px;">${escapeHtml(
          labels.colDate
        )}</th>
        <th class="center" style="width: 80px;">${escapeHtml(
          labels.colLife
        )}</th>
        <th class="center" style="width: 130px;">${escapeHtml(
          labels.colInitialPrice
        )}</th>
        <th class="center" style="width: 130px;">${escapeHtml(
          labels.colAccumDep
        )}</th>
        <th class="center" style="width: 130px;">${escapeHtml(
          labels.colBookValue
        )}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="4" class="right">${escapeHtml(labels.grandTotal)}</td>
        <td class="right">${formatRp(
          Number(data.totals?.purchase_price ?? 0)
        )}</td>
        <td class="right text-red">${formatRp(
          Number(data.totals?.accum_depreciation ?? 0)
        )}</td>
        <td class="right text-emerald">${formatRp(
          Number(data.totals?.book_value ?? 0)
        )}</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;
};

const printFixedAssetReportDirect = (
  data: ExportPrintPayload,
  labels: FixedAssetPrintLabels
) => {
  const html = buildFixedAssetReportHtml(data, labels);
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
    if (iframe.parentNode) {
      iframe.parentNode.removeChild(iframe);
    }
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

export default function FixedAssetPage() {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const getStatusLabel = useCallback(
    (status: string) =>
      status === "Aktif"
        ? t("fixedAssets.statusActive")
        : t("fixedAssets.statusDepreciated"),
    [t]
  );

  const colLabels = useMemo<Record<AssetSortCol, string>>(
    () => ({
      name: t("fixedAssets.colName"),
      purchase_date: t("fixedAssets.colPurchaseDate"),
      purchase_price: t("fixedAssets.colPurchasePrice"),
      accum_depreciation: t("fixedAssets.colAccumDep"),
      book_value: t("fixedAssets.colBookValue"),
      status: t("fixedAssets.colStatus"),
    }),
    [t]
  );

  const initialCacheRef = useRef<FixedAssetCache | null>(
    readSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY)
  );

  const [assets, setAssets] = useState<FixedAssetRow[]>(
    () => initialCacheRef.current?.assets ?? []
  );
  const [banks, setBanks] = useState<AccountOption[]>(
    () => initialCacheRef.current?.banks ?? []
  );
  const [assetAccounts, setAssetAccounts] = useState<AccountOption[]>(
    () => initialCacheRef.current?.assetAccounts ?? []
  );
  const [currentMonth, setCurrentMonth] = useState<string>(
    () => initialCacheRef.current?.currentMonth ?? currentYearMonthStr()
  );
  const [permissions, setPermissions] = useState(
    () =>
      initialCacheRef.current?.permissions ?? {
        can_create: true,
        can_update: true,
      }
  );

  // Filter, Real-time 0ms Search, Per-Column Filter/Sort & Client Pagination
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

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
  } = useTableColumnControls<AssetTextCol, AssetSortCol>(ASSET_TEXT_COLS);

  // Loading & Feedback
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [depreciatingId, setDepreciatingId] = useState<number | null>(null);
  const [bulkDepreciating, setBulkDepreciating] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  // Create Modal State
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [purchaseDate, setPurchaseDate] = useState(todayStr());
  const [usefulLife, setUsefulLife] = useState<number>(48);
  const [purchasePrice, setPurchasePrice] = useState<number>(0);
  const [assetAccount, setAssetAccount] = useState("");
  const [paymentAccount, setPaymentAccount] = useState("");

  // Hitung live jumlah aset aktif yang belum disusutkan bulan ini
  const pendingDepreciationCount = useMemo(
    () =>
      assets.filter(
        (ast) =>
          ast.status === "Aktif" &&
          !ast.depreciated_this_month &&
          (ast.purchase_date || "").slice(0, 7) <= currentMonth
      ).length,
    [assets, currentMonth]
  );

  // Tarik seluruh data aset ke memori (SWR) agar search & filter kolom 0ms lintas semua halaman
  const fetchAssets = useCallback(
    async (forceRefresh = false) => {
      try {
        const baseParams: Record<string, string | number> = { page: 1 };
        if (forceRefresh) baseParams.refresh = 1;

        const firstRes = await api.get("/fixed-assets", { params: baseParams });
        const d = firstRes.data?.data;

        let allAssets: FixedAssetRow[] = d?.assets ?? [];
        const nextBanks: AccountOption[] = d?.banks ?? [];
        const nextAssetAccounts: AccountOption[] = d?.assetAccounts ?? [];
        const nextMonth: string = d?.current_month ?? currentYearMonthStr();
        const nextPermissions = d?.permissions ?? {
          can_create: true,
          can_update: true,
        };
        const lastPage = Number(d?.pagination?.last_page ?? 1);

        setAssets(allAssets);
        setBanks(nextBanks);
        setAssetAccounts(nextAssetAccounts);
        setCurrentMonth(nextMonth);
        setPermissions(nextPermissions);
        setLoading(false);

        if (lastPage > 1) {
          const cappedLast = Math.min(lastPage, 25);
          const pageNumbers = Array.from(
            { length: cappedLast - 1 },
            (_, i) => i + 2
          );
          const restResponses = await Promise.all(
            pageNumbers.map((p) =>
              api.get("/fixed-assets", {
                params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
              })
            )
          );

          const seen = new Set(allAssets.map((a) => a.id));
          const merged = [...allAssets];
          for (const r of restResponses) {
            const rows: FixedAssetRow[] = r.data?.data?.assets ?? [];
            for (const row of rows) {
              if (!seen.has(row.id)) {
                seen.add(row.id);
                merged.push(row);
              }
            }
          }
          allAssets = merged;
          setAssets(allAssets);
        }

        const pendingCount = allAssets.filter(
          (ast) =>
            ast.status === "Aktif" &&
            !ast.depreciated_this_month &&
            (ast.purchase_date || "").slice(0, 7) <= nextMonth
        ).length;

        writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
          assets: allAssets,
          banks: nextBanks,
          assetAccounts: nextAssetAccounts,
          currentMonth: nextMonth,
          pendingDepreciationCount: pendingCount,
          permissions: nextPermissions,
        });
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("fixedAssets.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchAssets(false);
    const handleUpdated = () => {
      clearSwrCacheByPrefix(CACHE_PREFIX);
      fetchAssets(true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchAssets]);

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, columnFilters, sortConfig]);

  const extractTextCol = useCallback(
    (ast: FixedAssetRow, col: AssetTextCol): string => {
      switch (col) {
        case "name":
          return ast.name || "";
        case "status":
          return getStatusLabel(ast.status);
      }
    },
    [getStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(assets, ASSET_TEXT_COLS, extractTextCol),
    [assets, extractTextCol]
  );

  const displayedAssets = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = assets.filter((ast) => {
      if (statusFilter && ast.status !== statusFilter) return false;
      const statusText = getStatusLabel(ast.status);

      if (q !== "") {
        const haystack = [
          ast.name,
          ast.status,
          statusText,
          formatDate(ast.purchase_date),
          `${ast.useful_life} ${t("fixedAssets.unitMonth")}`,
          String(ast.purchase_price ?? ""),
          String(ast.book_value ?? ""),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(ast.name, columnFilters.name)) return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
        return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "purchase_date") {
        cmp = compareDateStrings(a.purchase_date, b.purchase_date);
      } else if (
        key === "purchase_price" ||
        key === "accum_depreciation" ||
        key === "book_value"
      ) {
        cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    assets,
    statusFilter,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    getStatusLabel,
    t,
  ]);

  const totalFiltered = displayedAssets.length;
  const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
  const safePage = Math.min(page, lastPage);
  const startIdx = (safePage - 1) * PER_PAGE;
  const paginatedAssets = displayedAssets.slice(startIdx, startIdx + PER_PAGE);
  const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
  const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

  const hasAnyFilterOrSort =
    search.trim() !== "" ||
    statusFilter !== "" ||
    hasActiveColumnFilters ||
    sortConfig !== null;

  const handleResetFilters = () => {
    setStatusFilter("");
    setSearch("");
    resetAllColumnControls();
    setPage(1);
  };

  const openCreateModal = () => {
    setName("");
    setPurchaseDate(todayStr());
    setUsefulLife(48);
    setPurchasePrice(0);
    setAssetAccount("");
    setPaymentAccount("");
    setShowModal(true);
  };

  const handleCreateSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await api.post("/fixed-assets", {
        name: name.trim(),
        purchase_date: purchaseDate,
        purchase_price: purchasePrice,
        useful_life: usefulLife,
        asset_account: assetAccount,
        payment_account: paymentAccount,
      });

      setFeedback({
        type: "success",
        msg: res.data?.message || t("fixedAssets.createSuccess"),
      });
      setShowModal(false);
      setPage(1);
      clearSwrCacheByPrefix(CACHE_PREFIX);
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchAssets(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("fixedAssets.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDepreciate = async (ast: FixedAssetRow) => {
    if (ast.depreciated_this_month) return;
    const confirmed = window.confirm(
      t("fixedAssets.confirmDepreciate", { name: ast.name })
    );
    if (!confirmed) return;

    setDepreciatingId(ast.id);
    setFeedback(null);
    try {
      const res = await api.post(`/fixed-assets/${ast.id}/depreciate`);
      const updatedAsset: FixedAssetRow | undefined = res.data?.data;

      if (updatedAsset) {
        const nextAssets = assets.map((item) =>
          item.id === updatedAsset.id ? updatedAsset : item
        );
        const nextPending = nextAssets.filter(
          (item) =>
            item.status === "Aktif" &&
            !item.depreciated_this_month &&
            (item.purchase_date || "").slice(0, 7) <= currentMonth
        ).length;

        setAssets(nextAssets);
        writeSwrCache<FixedAssetCache>(ALL_ASSETS_CACHE_KEY, {
          assets: nextAssets,
          banks,
          assetAccounts,
          currentMonth,
          pendingDepreciationCount: nextPending,
          permissions,
        });
      } else {
        clearSwrCacheByPrefix(CACHE_PREFIX);
        await fetchAssets(true);
      }

      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      setFeedback({
        type: "success",
        msg: res.data?.message || t("fixedAssets.depreciateSuccess"),
      });
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("fixedAssets.errDepreciate")),
      });
    } finally {
      setDepreciatingId(null);
    }
  };

  const handleBulkDepreciate = async () => {
    if (bulkDepreciating || pendingDepreciationCount <= 0) return;

    const confirmed = window.confirm(
      t("fixedAssets.bulkConfirm", {
        count: pendingDepreciationCount,
        month: currentMonth,
      })
    );
    if (!confirmed) return;

    setBulkDepreciating(true);
    setFeedback(null);
    try {
      const res = await api.post("/fixed-assets/depreciate-all", {
        month: currentMonth,
      });

      clearSwrCacheByPrefix(CACHE_PREFIX);
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchAssets(true);

      setFeedback({
        type: "success",
        msg: res.data?.message || t("fixedAssets.bulkSuccess"),
      });
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("fixedAssets.errBulk")),
      });
    } finally {
      setBulkDepreciating(false);
    }
  };

  const handleExport = async (
    type: "internal" | "pajak",
    format: "csv" | "pdf"
  ) => {
    if (exporting) return;
    setExporting(true);
    setFeedback(null);
    const params: Record<string, string> = {
      type,
      format: format === "csv" ? "csv" : "json",
    };
    if (statusFilter) params.status = statusFilter;
    if (search.trim()) params.search = search.trim();

    try {
      if (format === "csv") {
        const res = await api.get("/fixed-assets/export", {
          params,
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `AsetTetap_${type}.xls`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        const res = await api.get("/fixed-assets/export", { params });
        const d: ExportPrintPayload | undefined = res.data?.data;
        if (d) {
          printFixedAssetReportDirect(d, {
            lang: locale === "en" ? "en" : "id",
            dateLocale,
            defaultTitle: t("fixedAssets.printDefaultTitle"),
            printedAt: t("fixedAssets.printedAt"),
            empty: t("fixedAssets.printEmpty"),
            colName: t("fixedAssets.printColName"),
            colDate: t("fixedAssets.colPurchaseDate"),
            colLife: t("fixedAssets.printColLife"),
            colInitialPrice: t("fixedAssets.printColInitialPrice"),
            colAccumDep: t("fixedAssets.colAccumDep"),
            colBookValue: t("fixedAssets.printColBookValue"),
            grandTotal: t("fixedAssets.printGrandTotal"),
          });
        }
      }
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("fixedAssets.errExport")),
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
      {/* FEEDBACK */}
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
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Briefcase className="text-slate-700 dark:text-slate-400 w-7 h-7" />{" "}
            {t("fixedAssets.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("fixedAssets.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
          {/* TOMBOL PENYUSUTAN MASSAL BULAN INI (ANTI-DOBEL) */}
          {permissions.can_update && (
            <button
              type="button"
              disabled={
                loading || bulkDepreciating || pendingDepreciationCount === 0
              }
              onClick={handleBulkDepreciate}
              className={`px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors flex-1 sm:flex-none ${
                pendingDepreciationCount > 0
                  ? "bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-60"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-600 cursor-not-allowed"
              }`}
            >
              {pendingDepreciationCount > 0 ? (
                <Layers className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
              <span>
                {bulkDepreciating
                  ? t("fixedAssets.bulkProcessing")
                  : pendingDepreciationCount > 0
                  ? t("fixedAssets.bulkBtn")
                  : t("fixedAssets.bulkAllDoneBtn")}
              </span>
              {pendingDepreciationCount > 0 && !bulkDepreciating && (
                <span className="px-2 py-0.5 rounded-full text-xs font-black bg-white/20 text-white">
                  {pendingDepreciationCount}
                </span>
              )}
            </button>
          )}

          {/* DROPDOWN EKSPOR */}
          <div className="relative group z-20">
            <button
              type="button"
              disabled={exporting}
              className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />{" "}
              {exporting
                ? t("fixedAssets.preparing")
                : t("fixedAssets.exportData")}
            </button>
            <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
                  {t("fixedAssets.internalReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("fixedAssets.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
                >
                  {t("fixedAssets.printPdf")}
                </button>

                <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
                  {t("fixedAssets.taxReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("fixedAssets.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("fixedAssets.printPdf")}
                </button>
              </div>
            </div>
          </div>

          {permissions.can_create && (
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
            >
              <Plus className="w-4 h-4" /> {t("fixedAssets.buyNewBtn")}
            </button>
          )}
        </div>
      </div>

      {/* TABEL DAFTAR ASET */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-slate-500"
              >
                <option value="">{t("fixedAssets.allStatus")}</option>
                <option value="Aktif">{t("fixedAssets.statusActive")}</option>
                <option value="Lunas Disusutkan">
                  {t("fixedAssets.statusDepreciated")}
                </option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("fixedAssets.searchPlaceholder")}
                  className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-500 font-medium"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {hasAnyFilterOrSort && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-3 py-2 bg-slate-200/80 dark:bg-slate-700 hover:bg-slate-300/80 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />{" "}
                  {t("fixedAssets.resetFilter")}
                </button>
              )}
            </div>
          </div>

          {!loading && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {t("fixedAssets.showingCount", {
                  shown: totalFiltered,
                  total: assets.length,
                })}
              </span>

              {hasAnyFilterOrSort && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {ASSET_TEXT_COLS.map((col) => {
                    const f = columnFilters[col];
                    if (!f.text.trim() && !f.firstLetter) return null;
                    return (
                      <span
                        key={col}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-semibold"
                      >
                        {colLabels[col]}:
                        {f.firstLetter &&
                          ` ${t("fixedAssets.startsWith")} "${f.firstLetter}"`}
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
                      {t("fixedAssets.sortPrefix")} {colLabels[sortConfig.key]}{" "}
                      ({sortConfig.direction === "asc" ? "Asc" : "Desc"})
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.name}
                    colKey="name"
                    sortConfig={sortConfig}
                    filter={columnFilters.name}
                    isOpen={openFilterCol?.key === "name"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-36">
                  <NumericColumnHeader
                    label={colLabels.purchase_date}
                    colKey="purchase_date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.purchase_price}
                    colKey="purchase_price"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.accum_depreciation}
                    colKey="accum_depreciation"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.book_value}
                    colKey="book_value"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-center w-52">
                  <TextColumnHeader
                    label={t("fixedAssets.colStatusAction")}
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
                Array.from({ length: 5 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44 mb-1.5" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-32 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : paginatedAssets.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-10 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("fixedAssets.emptyFiltered")
                      : t("fixedAssets.empty")}
                  </td>
                </tr>
              ) : (
                paginatedAssets.map((ast) => (
                  <tr
                    key={ast.id}
                    className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {ast.name}
                      <div className="text-xs font-normal text-slate-400 mt-0.5">
                        {t("fixedAssets.lifeInfo", {
                          months: ast.useful_life,
                        })}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                      {formatDate(ast.purchase_date)}
                    </td>
                    <td className="p-4 text-sm text-right font-medium text-slate-800 dark:text-slate-200">
                      {formatRp(ast.purchase_price)}
                    </td>
                    <td className="p-4 text-sm text-right text-red-600 dark:text-red-400 font-medium">
                      {formatRp(ast.accum_depreciation)}
                    </td>
                    <td className="p-4 text-sm text-right text-emerald-700 dark:text-emerald-400 font-bold">
                      {formatRp(ast.book_value)}
                    </td>
                    <td className="p-4 text-center">
                      {ast.status === "Aktif" ? (
                        ast.depreciated_this_month ? (
                          <span
                            className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-emerald-200 dark:border-emerald-800/40"
                            title={t("fixedAssets.depreciatedThisMonthTitle")}
                          >
                            <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                            {t("fixedAssets.depreciatedThisMonth")}
                          </span>
                        ) : permissions.can_update ? (
                          <button
                            type="button"
                            disabled={
                              depreciatingId === ast.id || bulkDepreciating
                            }
                            onClick={() => handleDepreciate(ast)}
                            className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 disabled:opacity-60 text-orange-700 dark:text-orange-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full shadow-sm transition-colors"
                          >
                            <TrendingDown className="w-3.5 h-3.5" />
                            {depreciatingId === ast.id
                              ? t("fixedAssets.processing")
                              : t("fixedAssets.depreciateBtn")}
                          </button>
                        ) : (
                          <span
                            className="bg-slate-100 dark:bg-slate-700 text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full cursor-not-allowed"
                            title={t("fixedAssets.lockedTitle")}
                          >
                            <Lock className="w-3.5 h-3.5" />{" "}
                            {t("fixedAssets.locked")}
                          </span>
                        )
                      ) : (
                        <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 w-full border border-slate-200 dark:border-slate-600">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />{" "}
                          {t("fixedAssets.statusDepreciated")}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION (0ms CLIENT-SIDE) */}
        {lastPage > 1 && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              {t("fixedAssets.paginationInfo", {
                from: fromItem,
                to: toItem,
                total: totalFiltered,
              })}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> {t("fixedAssets.prev")}
              </button>
              <span className="px-3 py-1.5 font-bold">
                {safePage} / {lastPage}
              </span>
              <button
                type="button"
                disabled={safePage >= lastPage}
                onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 disabled:opacity-40 font-semibold flex items-center gap-1"
              >
                {t("fixedAssets.next")} <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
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

      {/* MODAL FORM BELI ASET BARU */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-slate-800 dark:border-slate-500 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {t("fixedAssets.modalTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("fixedAssets.labelName")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("fixedAssets.namePlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-medium outline-none focus:ring-2 focus:ring-slate-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("fixedAssets.labelPurchaseDate")}
                  </label>
                  <input
                    type="date"
                    required
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("fixedAssets.labelUsefulLife")}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      min={1}
                      value={usefulLife}
                      onChange={(e) =>
                        setUsefulLife(Number(e.target.value) || 1)
                      }
                      className="w-full pr-14 pl-4 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold text-center outline-none focus:ring-2 focus:ring-slate-500"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
                      {t("fixedAssets.unitMonth")}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("fixedAssets.labelPrice")}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">
                    Rp
                  </span>
                  <input
                    type="number"
                    required
                    min={1}
                    value={purchasePrice || ""}
                    onChange={(e) =>
                      setPurchasePrice(Number(e.target.value) || 0)
                    }
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-black text-lg outline-none focus:ring-2 focus:ring-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("fixedAssets.labelAssetAcc")}
                  </label>
                  <select
                    required
                    value={assetAccount}
                    onChange={(e) => setAssetAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
                  >
                    <option value="" disabled>
                      {t("fixedAssets.selectAssetAcc")}
                    </option>
                    {assetAccounts.map((a) => (
                      <option key={a.code} value={a.code}>
                        [{a.code}] {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t("fixedAssets.labelPaymentAcc")}
                  </label>
                  <select
                    required
                    value={paymentAccount}
                    onChange={(e) => setPaymentAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold text-sm outline-none focus:ring-2 focus:ring-slate-500"
                  >
                    <option value="" disabled>
                      {t("fixedAssets.selectPaymentAcc")}
                    </option>
                    {banks.map((b) => (
                      <option key={b.code} value={b.code}>
                        [{b.code}] {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
                >
                  {t("fixedAssets.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting
                    ? t("fixedAssets.saving")
                    : t("fixedAssets.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}