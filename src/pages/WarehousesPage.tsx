// // src/pages/WarehousesPage.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import { Database, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type Warehouse = {
//   id: number;
//   code: string;
//   name: string;
//   location: string;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function WarehousesPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [code, setCode] = useState("");
//   const [name, setName] = useState("");
//   const [location, setLocation] = useState("");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchWarehouses = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/warehouses`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data gudang.");
//       }
//       setWarehouses(json.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal memuat data gudang.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchWarehouses();
//   }, [fetchWarehouses]);

//   const openModal = (mode: "create" | "edit", wh?: Warehouse) => {
//     if (mode === "edit" && wh) {
//       setModalMode("edit");
//       setEditingId(wh.id);
//       setCode(wh.code);
//       setName(wh.name);
//       setLocation(wh.location || "");
//     } else {
//       setModalMode("create");
//       setEditingId(null);
//       setCode("");
//       setName("");
//       setLocation("");
//     }
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);

//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses data master gudang.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/warehouses/${editingId}`
//         : `${API_BASE}/warehouses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: code.trim().toUpperCase(),
//           name: name.trim(),
//           location: location.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan data gudang.");
//       }

//       setModalMode(null);
//       await fetchWarehouses();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Data gudang berhasil disimpan.",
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
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (wh: Warehouse) => {
//     if (wh.id === 1) return;

//     const result = await Swal.fire({
//       title: "Hapus Gudang?",
//       html: `Anda yakin ingin menghapus <b>"${escapeHtml(
//         wh.name
//       )}"</b> secara permanen?<br><br><span class="text-sm text-red-500 font-medium">Perhatian: Pastikan tidak ada sisa stok barang di dalam gudang ini sebelum menghapusnya!</span>`,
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
//       title: "Menghapus Gudang...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/warehouses/${wh.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus gudang.");
//       }

//       await fetchWarehouses();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Gudang berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal menghapus gudang.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Database className="w-7 h-7 text-indigo-600" /> Master Data Gudang
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola lokasi gudang dan cabang penyimpanan barang
//           </p>
//         </div>

//         {canAction("C", "Inventori") && (
//           <button
//             type="button"
//             onClick={() => openModal("create")}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Tambah Gudang
//           </button>
//         )}
//       </div>

//       {/* TABEL GUDANG */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[700px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">
//                   No
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-32">
//                   Kode Gudang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Nama Gudang / Cabang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-64">
//                   Lokasi / Alamat Lengkap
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
//                     colSpan={5}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data gudang...
//                   </td>
//                 </tr>
//               ) : warehouses.length > 0 ? (
//                 warehouses.map((wh, index) => (
//                   <tr
//                     key={wh.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-600 font-mono">
//                       {wh.code}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800">
//                       {wh.name}
//                       {wh.id === 1 && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
//                           BAWAAN
//                         </span>
//                       )}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 truncate max-w-xs"
//                       title={wh.location || ""}
//                     >
//                       {wh.location || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {canAction("U", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => openModal("edit", wh)}
//                             title="Edit Data Gudang"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}

//                         {canAction("D", "Inventori") &&
//                           (wh.id !== 1 ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(wh)}
//                               title="Hapus Gudang"
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               title="Gudang Bawaan tidak dapat dihapus"
//                               className="text-slate-300 p-2 cursor-not-allowed"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ))}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-8 text-center text-slate-500">
//                     Belum ada data gudang tercatat.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM TAMBAH / EDIT GUDANG */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? "Edit Data Gudang"
//                   : "Tambah Gudang Baru"}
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
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={code}
//                   onChange={(e) => setCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase bg-slate-50 text-slate-800"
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
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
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
//                   value={location}
//                   onChange={(e) => setLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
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
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/WarehousesPage.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import { Database, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Warehouse = {
//   id: number;
//   code: string;
//   name: string;
//   location: string;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function WarehousesPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [code, setCode] = useState("");
//   const [name, setName] = useState("");
//   const [location, setLocation] = useState("");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchWarehouses = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/warehouses`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data gudang.");
//       }
//       setWarehouses(json.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal memuat data gudang.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders, t]);

//   useEffect(() => {
//     fetchWarehouses();
//   }, [fetchWarehouses]);

//   const openModal = (mode: "create" | "edit", wh?: Warehouse) => {
//     if (mode === "edit" && wh) {
//       setModalMode("edit");
//       setEditingId(wh.id);
//       setCode(wh.code);
//       setName(wh.name);
//       setLocation(wh.location || "");
//     } else {
//       setModalMode("create");
//       setEditingId(null);
//       setCode("");
//       setName("");
//       setLocation("");
//     }
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);

//     Swal.fire({
//       title: t("product.swalSavingTitle"),
//       text: t("warehouse.swalSavingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/warehouses/${editingId}`
//         : `${API_BASE}/warehouses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: code.trim().toUpperCase(),
//           name: name.trim(),
//           location: location.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan data gudang.");
//       }

//       setModalMode(null);
//       await fetchWarehouses();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Data gudang berhasil disimpan.",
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
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (wh: Warehouse) => {
//     if (wh.id === 1) return;

//     const result = await Swal.fire({
//       title: t("warehouse.swalDeleteTitle"),
//       html: `${escapeHtml(
//         t("warehouse.swalDeleteBody", { name: wh.name })
//       )}<br><br><span class="text-sm text-red-500 font-medium">${escapeHtml(
//         t("warehouse.swalDeleteWarn")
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
//       title: t("warehouse.swalDeletingTitle"),
//       text: t("expense.swalDeletingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/warehouses/${wh.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus gudang.");
//       }

//       await fetchWarehouses();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Gudang berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal menghapus gudang.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Database className="w-7 h-7 text-indigo-600" />{" "}
//             {t("warehouse.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("warehouse.subtitle")}</p>
//         </div>

//         {canAction("C", "Inventori") && (
//           <button
//             type="button"
//             onClick={() => openModal("create")}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> {t("warehouse.addBtn")}
//           </button>
//         )}
//       </div>

//       {/* TABEL GUDANG */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[700px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">
//                   {t("warehouse.colNo")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-32">
//                   {t("warehouse.colCode")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("warehouse.colName")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-64">
//                   {t("warehouse.colLocation")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   {t("warehouse.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={5}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("warehouse.loading")}
//                   </td>
//                 </tr>
//               ) : warehouses.length > 0 ? (
//                 warehouses.map((wh, index) => (
//                   <tr
//                     key={wh.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-600 font-mono">
//                       {wh.code}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800">
//                       {wh.name}
//                       {wh.id === 1 && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
//                           {t("warehouse.defaultBadge")}
//                         </span>
//                       )}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 truncate max-w-xs"
//                       title={wh.location || ""}
//                     >
//                       {wh.location || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {canAction("U", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => openModal("edit", wh)}
//                             title={t("warehouse.editTitle")}
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}

//                         {canAction("D", "Inventori") &&
//                           (wh.id !== 1 ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(wh)}
//                               title={t("warehouse.deleteTitle")}
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               title={t("warehouse.cantDeleteDefault")}
//                               className="text-slate-300 p-2 cursor-not-allowed"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ))}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-8 text-center text-slate-500">
//                     {t("warehouse.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM TAMBAH / EDIT GUDANG */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? t("warehouse.modalEditTitle")
//                   : t("warehouse.modalCreateTitle")}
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
//                   {t("warehouse.colCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={code}
//                   onChange={(e) => setCode(e.target.value)}
//                   placeholder={t("warehouse.codePlaceholder")}
//                   className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase bg-slate-50 text-slate-800"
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
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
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
//                   value={location}
//                   onChange={(e) => setLocation(e.target.value)}
//                   placeholder={t("warehouse.locationPlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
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
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? t("expense.saving") : t("warehouse.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/inventory/WarehousesPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Database, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type WarehouseRow = {
//   id: number;
//   code: string;
//   name: string;
//   location?: string | null;
//   pic_name?: string | null;
// };

// export default function WarehousesPage() {
//   const [warehouses, setWarehouses] = useState<WarehouseRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [code, setCode] = useState("");
//   const [name, setName] = useState("");
//   const [location, setLocation] = useState("");
//   const [picName, setPicName] = useState("");

//   const fetchWarehouses = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/warehouses");
//       setWarehouses(res.data?.data ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data gudang."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchWarehouses();
//   }, [fetchWarehouses]);

//   const openCreateModal = () => {
//     setEditingId(null);
//     setCode("");
//     setName("");
//     setLocation("");
//     setPicName("");
//     setShowModal(true);
//   };

//   const openEditModal = (wh: WarehouseRow) => {
//     setEditingId(wh.id);
//     setCode(wh.code);
//     setName(wh.name);
//     setLocation(wh.location || "");
//     setPicName(wh.pic_name || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       code: code.trim().toUpperCase(),
//       name: name.trim(),
//       location: location.trim() || null,
//       pic_name: picName.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/warehouses/${editingId}`, payload)
//         : await api.post("/warehouses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data gudang berhasil disimpan.",
//       });
//       setShowModal(false);
//       await fetchWarehouses();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data gudang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (wh: WarehouseRow) => {
//     if (wh.id === 1) return;
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus gudang "${wh.name}" secara permanen? Pastikan tidak ada sisa stok di gudang ini.`
//       )
//     )
//       return;

//     setFeedback(null);
//     try {
//       const res = await api.delete(`/warehouses/${wh.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Gudang berhasil dihapus.",
//       });
//       await fetchWarehouses();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus gudang."),
//       });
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
//           <button onClick={() => setFeedback(null)}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Database className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Master Data Gudang
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola lokasi gudang dan cabang penyimpanan barang
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm"
//         >
//           <Plus className="w-4 h-4" /> Tambah Gudang
//         </button>
//       </div>

//       {/* TABEL GUDANG */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-16 text-center font-semibold">No</th>
//                 <th className="p-4 w-32 font-semibold">Kode Gudang</th>
//                 <th className="p-4 font-semibold">Nama Gudang / Cabang</th>
//                 <th className="p-4 w-64 font-semibold">
//                   Lokasi / Alamat Lengkap
//                 </th>
//                 <th className="p-4 w-56 font-semibold">Penanggung Jawab</th>
//                 <th className="p-4 text-center w-28 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : warehouses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada data gudang tercatat.
//                   </td>
//                 </tr>
//               ) : (
//                 warehouses.map((wh, index) => (
//                   <tr
//                     key={wh.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400">
//                       {wh.code}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {wh.name}
//                       {wh.id === 1 && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400">
//                           BAWAAN
//                         </span>
//                       )}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={wh.location || ""}
//                     >
//                       {wh.location || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {wh.pic_name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(wh)}
//                           className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Edit Data Gudang"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         {wh.id !== 1 ? (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(wh)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus Gudang"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         ) : (
//                           <button
//                             type="button"
//                             disabled
//                             className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
//                             title="Gudang Bawaan tidak dapat dihapus"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL TAMBAH / EDIT GUDANG */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Gudang" : "Tambah Gudang Baru"}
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
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={code}
//                   onChange={(e) => setCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono uppercase bg-slate-50 dark:bg-slate-700"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Gudang / Cabang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Misal: Gudang Transit Jakarta"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Alamat Lokasi (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={location}
//                   onChange={(e) => setLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm resize-none"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Penanggung Jawab (PIC)
//                 </label>
//                 <input
//                   type="text"
//                   value={picName}
//                   onChange={(e) => setPicName(e.target.value)}
//                   placeholder="Nama Kepala Gudang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                 />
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
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/WarehousesPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Database, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type WarehouseRow = {
//   id: number;
//   code: string;
//   name: string;
//   location?: string | null;
//   pic_name?: string | null;
// };

// const CACHE_KEY = "bmp_warehouses_v1";

// export default function WarehousesPage() {
//   const initialCacheRef = useRef<WarehouseRow[] | null>(
//     readSwrCache<WarehouseRow[]>(CACHE_KEY)
//   );

//   const [warehouses, setWarehouses] = useState<WarehouseRow[]>(
//     () => initialCacheRef.current ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [code, setCode] = useState("");
//   const [name, setName] = useState("");
//   const [location, setLocation] = useState("");
//   const [picName, setPicName] = useState("");

//   const fetchWarehouses = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/warehouses", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const list: WarehouseRow[] = res.data?.data ?? [];
//       setWarehouses(list);
//       writeSwrCache(CACHE_KEY, list);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data gudang."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchWarehouses(false);
//   }, [fetchWarehouses]);

//   const openCreateModal = () => {
//     setEditingId(null);
//     setCode("");
//     setName("");
//     setLocation("");
//     setPicName("");
//     setShowModal(true);
//   };

//   const openEditModal = (wh: WarehouseRow) => {
//     setEditingId(wh.id);
//     setCode(wh.code);
//     setName(wh.name);
//     setLocation(wh.location || "");
//     setPicName(wh.pic_name || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       code: code.trim().toUpperCase(),
//       name: name.trim(),
//       location: location.trim() || null,
//       pic_name: picName.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/warehouses/${editingId}`, payload)
//         : await api.post("/warehouses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data gudang berhasil disimpan.",
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix("bmp_inventory_");
//       await fetchWarehouses(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data gudang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (wh: WarehouseRow) => {
//     if (wh.id === 1) return;
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus gudang "${wh.name}" secara permanen? Pastikan tidak ada sisa stok di gudang ini.`
//       )
//     )
//       return;

//     const prevList = warehouses;
//     const nextList = warehouses.filter((w) => w.id !== wh.id);

//     setFeedback(null);
//     setWarehouses(nextList);
//     writeSwrCache(CACHE_KEY, nextList);

//     try {
//       const res = await api.delete(`/warehouses/${wh.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Gudang berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_inventory_");
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setWarehouses(prevList);
//       writeSwrCache(CACHE_KEY, prevList);
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus gudang."),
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
//             <Database className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Master Data Gudang
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola lokasi gudang dan cabang penyimpanan barang
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <Plus className="w-4 h-4" /> Tambah Gudang
//         </button>
//       </div>

//       {/* TABEL GUDANG */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-16 text-center font-semibold">No</th>
//                 <th className="p-4 w-32 font-semibold">Kode Gudang</th>
//                 <th className="p-4 font-semibold">Nama Gudang / Cabang</th>
//                 <th className="p-4 w-64 font-semibold">
//                   Lokasi / Alamat Lengkap
//                 </th>
//                 <th className="p-4 w-56 font-semibold">Penanggung Jawab</th>
//                 <th className="p-4 text-center w-28 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : warehouses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada data gudang tercatat.
//                   </td>
//                 </tr>
//               ) : (
//                 warehouses.map((wh, index) => (
//                   <tr
//                     key={wh.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400">
//                       {wh.code}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {wh.name}
//                       {wh.id === 1 && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400">
//                           BAWAAN
//                         </span>
//                       )}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={wh.location || ""}
//                     >
//                       {wh.location || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {wh.pic_name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(wh)}
//                           className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Edit Data Gudang"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         {wh.id !== 1 ? (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(wh)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus Gudang"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         ) : (
//                           <button
//                             type="button"
//                             disabled
//                             className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
//                             title="Gudang Bawaan tidak dapat dihapus"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL TAMBAH / EDIT GUDANG */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Gudang" : "Tambah Gudang Baru"}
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
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={code}
//                   onChange={(e) => setCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono uppercase bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Gudang / Cabang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Misal: Gudang Transit Jakarta"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Alamat Lokasi (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={location}
//                   onChange={(e) => setLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Penanggung Jawab (PIC)
//                 </label>
//                 <input
//                   type="text"
//                   value={picName}
//                   onChange={(e) => setPicName(e.target.value)}
//                   placeholder="Nama Kepala Gudang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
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
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/WarehousesPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Database,
//   Plus,
//   Edit,
//   Trash2,
//   X,
//   Save,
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
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type WarehouseRow = {
//   id: number;
//   code: string;
//   name: string;
//   location?: string | null;
//   pic_name?: string | null;
// };

// type WhTextCol = "code" | "name" | "location" | "pic_name";

// const WH_TEXT_COLS: readonly WhTextCol[] = [
//   "code",
//   "name",
//   "location",
//   "pic_name",
// ];

// const WH_COL_LABELS: Record<WhTextCol, string> = {
//   code: "Kode Gudang",
//   name: "Nama Gudang / Cabang",
//   location: "Lokasi / Alamat",
//   pic_name: "Penanggung Jawab",
// };

// const CACHE_KEY = "bmp_warehouses_v1";

// export default function WarehousesPage() {
//   const initialCacheRef = useRef<WarehouseRow[] | null>(
//     readSwrCache<WarehouseRow[]>(CACHE_KEY)
//   );

//   const [warehouses, setWarehouses] = useState<WarehouseRow[]>(
//     () => initialCacheRef.current ?? []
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
//   } = useTableColumnControls<WhTextCol, WhTextCol>(WH_TEXT_COLS);

//   // Modal Create / Edit
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [code, setCode] = useState("");
//   const [name, setName] = useState("");
//   const [location, setLocation] = useState("");
//   const [picName, setPicName] = useState("");

//   const fetchWarehouses = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/warehouses", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const list: WarehouseRow[] = res.data?.data ?? [];
//       setWarehouses(list);
//       writeSwrCache(CACHE_KEY, list);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data gudang."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchWarehouses(false);
//   }, [fetchWarehouses]);

//   const extractTextCol = useCallback(
//     (wh: WarehouseRow, col: WhTextCol): string => String(wh[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(warehouses, WH_TEXT_COLS, extractTextCol),
//     [warehouses, extractTextCol]
//   );

//   const displayedWarehouses = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = warehouses.filter((wh) => {
//       if (q !== "") {
//         const haystack = [
//           wh.code,
//           wh.name,
//           wh.location || "",
//           wh.pic_name || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       for (const col of WH_TEXT_COLS) {
//         if (!matchesTextColumnFilter(wh[col], columnFilters[col])) {
//           return false;
//         }
//       }
//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       const cmp = compareStringsId(
//         extractTextCol(a, key),
//         extractTextCol(b, key)
//       );
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [warehouses, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const openCreateModal = () => {
//     setEditingId(null);
//     setCode("");
//     setName("");
//     setLocation("");
//     setPicName("");
//     setShowModal(true);
//   };

//   const openEditModal = (wh: WarehouseRow) => {
//     setEditingId(wh.id);
//     setCode(wh.code);
//     setName(wh.name);
//     setLocation(wh.location || "");
//     setPicName(wh.pic_name || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       code: code.trim().toUpperCase(),
//       name: name.trim(),
//       location: location.trim() || null,
//       pic_name: picName.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/warehouses/${editingId}`, payload)
//         : await api.post("/warehouses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data gudang berhasil disimpan.",
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix("bmp_inventory_");
//       await fetchWarehouses(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data gudang."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (wh: WarehouseRow) => {
//     if (wh.id === 1) return;
//     if (
//       !window.confirm(
//         `Anda yakin ingin menghapus gudang "${wh.name}" secara permanen? Pastikan tidak ada sisa stok di gudang ini.`
//       )
//     )
//       return;

//     const prevList = warehouses;
//     const nextList = warehouses.filter((w) => w.id !== wh.id);

//     setFeedback(null);
//     setWarehouses(nextList);
//     writeSwrCache(CACHE_KEY, nextList);

//     try {
//       const res = await api.delete(`/warehouses/${wh.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Gudang berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_inventory_");
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setWarehouses(prevList);
//       writeSwrCache(CACHE_KEY, prevList);
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus gudang."),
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
//             <Database className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Master Data Gudang
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola lokasi gudang dan cabang penyimpanan barang
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <Plus className="w-4 h-4" /> Tambah Gudang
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
//               placeholder="Cari kode gudang, nama cabang, alamat, atau PIC (real-time)..."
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
//                 {displayedWarehouses.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {warehouses.length}
//               </b>{" "}
//               gudang
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {WH_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                     >
//                       {WH_COL_LABELS[col]}:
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
//                     Urut: {WH_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL GUDANG */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-16 text-center font-semibold">No</th>
//                 <th className="p-4 w-36">
//                   <TextColumnHeader
//                     label="Kode Gudang"
//                     colKey="code"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.code}
//                     isOpen={openFilterCol?.key === "code"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Gudang / Cabang"
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-64">
//                   <TextColumnHeader
//                     label="Lokasi / Alamat Lengkap"
//                     colKey="location"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.location}
//                     isOpen={openFilterCol?.key === "location"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-56">
//                   <TextColumnHeader
//                     label="Penanggung Jawab"
//                     colKey="pic_name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.pic_name}
//                     isOpen={openFilterCol?.key === "pic_name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-28 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedWarehouses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada data gudang yang cocok dengan pencarian atau filter."
//                       : "Belum ada data gudang tercatat."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedWarehouses.map((wh, index) => (
//                   <tr
//                     key={wh.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400">
//                       {wh.code}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {wh.name}
//                       {wh.id === 1 && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400">
//                           BAWAAN
//                         </span>
//                       )}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={wh.location || ""}
//                     >
//                       {wh.location || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {wh.pic_name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(wh)}
//                           className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Edit Data Gudang"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         {wh.id !== 1 ? (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(wh)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus Gudang"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         ) : (
//                           <button
//                             type="button"
//                             disabled
//                             className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
//                             title="Gudang Bawaan tidak dapat dihapus"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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
//         columnLabels={WH_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL TAMBAH / EDIT GUDANG */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Gudang" : "Tambah Gudang Baru"}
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
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={code}
//                   onChange={(e) => setCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono uppercase bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Gudang / Cabang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Misal: Gudang Transit Jakarta"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Alamat Lokasi (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={location}
//                   onChange={(e) => setLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Penanggung Jawab (PIC)
//                 </label>
//                 <input
//                   type="text"
//                   value={picName}
//                   onChange={(e) => setPicName(e.target.value)}
//                   placeholder="Nama Kepala Gudang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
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
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/WarehousesPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  Database,
  Plus,
  Edit,
  Trash2,
  X,
  Save,
  Search,
  RotateCcw,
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
  ColumnFilterPopover,
  matchesTextColumnFilter,
  collectFirstLetters,
  compareStringsId,
} from "../components/TableColumnTools";

type WarehouseRow = {
  id: number;
  code: string;
  name: string;
  location?: string | null;
  pic_name?: string | null;
};

type WhTextCol = "code" | "name" | "location" | "pic_name";

const WH_TEXT_COLS: readonly WhTextCol[] = [
  "code",
  "name",
  "location",
  "pic_name",
];

const CACHE_KEY = "bmp_warehouses_v1";

export default function WarehousesPage() {
  const { t } = useLanguage();

  const colLabels = useMemo<Record<WhTextCol, string>>(
    () => ({
      code: t("warehouses.colCode"),
      name: t("warehouses.colName"),
      location: t("warehouses.colLocation"),
      pic_name: t("warehouses.colPic"),
    }),
    [t]
  );

  const initialCacheRef = useRef<WarehouseRow[] | null>(
    readSwrCache<WarehouseRow[]>(CACHE_KEY)
  );

  const [warehouses, setWarehouses] = useState<WarehouseRow[]>(
    () => initialCacheRef.current ?? []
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
  } = useTableColumnControls<WhTextCol, WhTextCol>(WH_TEXT_COLS);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [picName, setPicName] = useState("");

  const fetchWarehouses = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/warehouses", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const list: WarehouseRow[] = res.data?.data ?? [];
        setWarehouses(list);
        writeSwrCache(CACHE_KEY, list);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("warehouses.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchWarehouses(false);
  }, [fetchWarehouses]);

  const extractTextCol = useCallback(
    (wh: WarehouseRow, col: WhTextCol): string => String(wh[col] ?? ""),
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(warehouses, WH_TEXT_COLS, extractTextCol),
    [warehouses, extractTextCol]
  );

  const displayedWarehouses = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = warehouses.filter((wh) => {
      if (q !== "") {
        const haystack = [
          wh.code,
          wh.name,
          wh.location || "",
          wh.pic_name || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      for (const col of WH_TEXT_COLS) {
        if (!matchesTextColumnFilter(wh[col], columnFilters[col])) {
          return false;
        }
      }
      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      const cmp = compareStringsId(
        extractTextCol(a, key),
        extractTextCol(b, key)
      );
      return direction === "asc" ? cmp : -cmp;
    });
  }, [warehouses, search, columnFilters, sortConfig, extractTextCol]);

  const hasAnyFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const openCreateModal = () => {
    setEditingId(null);
    setCode("");
    setName("");
    setLocation("");
    setPicName("");
    setShowModal(true);
  };

  const openEditModal = (wh: WarehouseRow) => {
    setEditingId(wh.id);
    setCode(wh.code);
    setName(wh.name);
    setLocation(wh.location || "");
    setPicName(wh.pic_name || "");
    setShowModal(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const payload = {
      code: code.trim().toUpperCase(),
      name: name.trim(),
      location: location.trim() || null,
      pic_name: picName.trim() || null,
    };

    try {
      const res = editingId
        ? await api.put(`/warehouses/${editingId}`, payload)
        : await api.post("/warehouses", payload);

      setFeedback({
        type: "success",
        msg: res.data?.message || t("warehouses.saveSuccess"),
      });
      setShowModal(false);
      clearSwrCacheByPrefix("bmp_inventory_");
      await fetchWarehouses(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("warehouses.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (wh: WarehouseRow) => {
    if (wh.id === 1) return;
    if (!window.confirm(t("warehouses.confirmDelete", { name: wh.name }))) {
      return;
    }

    const prevList = warehouses;
    const nextList = warehouses.filter((w) => w.id !== wh.id);

    setFeedback(null);
    setWarehouses(nextList);
    writeSwrCache(CACHE_KEY, nextList);

    try {
      const res = await api.delete(`/warehouses/${wh.id}`);
      setFeedback({
        type: "success",
        msg: res.data?.message || t("warehouses.deleteSuccess"),
      });
      clearSwrCacheByPrefix("bmp_inventory_");
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setWarehouses(prevList);
      writeSwrCache(CACHE_KEY, prevList);
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("warehouses.errDelete")),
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
            <Database className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
            {t("warehouses.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("warehouses.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> {t("warehouses.addBtn")}
        </button>
      </div>

      {/* LIVE SEARCH 0ms + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("warehouses.searchPlaceholder")}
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
              {t("warehouses.showingCount", {
                shown: displayedWarehouses.length,
                total: warehouses.length,
              })}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {WH_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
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
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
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

      {/* TABEL GUDANG */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-16 text-center font-semibold">
                  {t("warehouses.colNo")}
                </th>
                <th className="p-4 w-36">
                  <TextColumnHeader
                    label={colLabels.code}
                    colKey="code"
                    sortConfig={sortConfig}
                    filter={columnFilters.code}
                    isOpen={openFilterCol?.key === "code"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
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
                <th className="p-4 w-64">
                  <TextColumnHeader
                    label={t("warehouses.colLocationFull")}
                    colKey="location"
                    sortConfig={sortConfig}
                    filter={columnFilters.location}
                    isOpen={openFilterCol?.key === "location"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-56">
                  <TextColumnHeader
                    label={colLabels.pic_name}
                    colKey="pic_name"
                    sortConfig={sortConfig}
                    filter={columnFilters.pic_name}
                    isOpen={openFilterCol?.key === "pic_name"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-28 font-semibold">
                  {t("inv.colAction")}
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
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedWarehouses.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("warehouses.emptyFiltered")
                      : t("warehouses.empty")}
                  </td>
                </tr>
              ) : (
                displayedWarehouses.map((wh, index) => (
                  <tr
                    key={wh.id}
                    className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
                      {index + 1}
                    </td>
                    <td className="p-4 text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400">
                      {wh.code}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {wh.name}
                      {wh.id === 1 && (
                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400">
                          {t("warehouses.badgeDefault")}
                        </span>
                      )}
                    </td>
                    <td
                      className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
                      title={wh.location || ""}
                    >
                      {wh.location || "-"}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
                      {wh.pic_name || "-"}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(wh)}
                          className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          title={t("warehouses.editTitle")}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {wh.id !== 1 ? (
                          <button
                            type="button"
                            onClick={() => handleDelete(wh)}
                            className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                            title={t("warehouses.deleteTitle")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
                            title={t("warehouses.deleteDisabledTitle")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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

      {/* MODAL TAMBAH / EDIT GUDANG */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {editingId
                  ? t("warehouses.modalEditTitle")
                  : t("warehouses.modalCreateTitle")}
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
                <label className="block text-sm font-semibold mb-1">
                  {t("warehouses.colCode")}
                </label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={t("warehouses.codePh")}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono uppercase bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("warehouses.colName")}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("warehouses.namePh")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("warehouses.locationLabel")}
                </label>
                <textarea
                  rows={3}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t("warehouses.locationPh")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("warehouses.picLabel")}
                </label>
                <input
                  type="text"
                  value={picName}
                  onChange={(e) => setPicName(e.target.value)}
                  placeholder={t("warehouses.picPh")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm transition-colors"
                >
                  {t("inv.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("warehouses.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}