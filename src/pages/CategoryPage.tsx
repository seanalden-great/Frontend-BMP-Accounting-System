// // src/pages/Categories.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { Plus, Edit, Trash2, Tags, X, Loader2 } from "lucide-react";

// type Category = {
//   id: number;
//   name: string;
//   description: string;
// };

// export default function CategoryPage() {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [modalMode, setModalMode] = useState<"create" | "edit">("create");
//   const [editId, setEditId] = useState<number | null>(null);
//   const [formData, setFormData] = useState({ name: "", description: "" });

//   const fetchCategories = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const response = await api.get('/categories');
//       setCategories(response.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil kategori:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCategories();
//   }, [fetchCategories]);

//   const handleOpenModal = (mode: "create" | "edit", cat?: Category) => {
//     setModalMode(mode);
//     if (mode === "edit" && cat) {
//       setEditId(cat.id);
//       setFormData({ name: cat.name, description: cat.description });
//     } else {
//       setEditId(null);
//       setFormData({ name: "", description: "" });
//     }
//     setIsModalOpen(true);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       if (modalMode === "create") {
//         await api.post('/categories', formData);
//       } else {
//         await api.put(`/categories/${editId}`, formData);
//       }
//       setIsModalOpen(false);
//       fetchCategories();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan kategori");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number, name: string) => {
//     if (window.confirm(`Yakin ingin menghapus kategori "${name}"?`)) {
//       try {
//         await api.delete(`/categories/${id}`);
//         fetchCategories();
//       } catch (error) {
//         alert("Gagal menghapus kategori");
//       }
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Tags className="text-purple-600" size={28} /> Kategori Produk
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola pengelompokan barang dan jasa</p>
//         </div>
//         <button 
//           onClick={() => handleOpenModal("create")}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Tambah Kategori
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">No</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Nama Kategori</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Keterangan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-24">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={4} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : categories.length === 0 ? (
//                 <tr><td colSpan={4} className="p-8 text-center text-slate-500">Belum ada kategori.</td></tr>
//               ) : (
//                 categories.map((cat, index) => (
//                   <tr key={cat.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">{index + 1}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{cat.name}</td>
//                     <td className="p-4 text-sm text-slate-600">{cat.description || '-'}</td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button onClick={() => handleOpenModal("edit", cat)} className="text-blue-500 hover:bg-blue-100 p-1.5 rounded transition-colors" title="Edit"><Edit size={16} /></button>
//                         <button onClick={() => handleDelete(cat.id, cat.name)} className="text-red-500 hover:bg-red-100 p-1.5 rounded transition-colors" title="Hapus"><Trash2 size={16} /></button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden flex flex-col">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800">{modalMode === "create" ? "Tambah Kategori" : "Edit Kategori"}</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors"><X size={20} /></button>
//             </div>
//             <form onSubmit={handleSubmit} className="p-5">
//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Kategori</label>
//                   <input type="text" required placeholder="Misal: Barang Jadi" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
//                     value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Keterangan (Opsional)</label>
//                   <textarea rows={3} className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-purple-500 text-sm resize-none"
//                     value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
//                 </div>
//               </div>
//               <div className="mt-8 flex justify-end gap-3">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center justify-center min-w-[100px]">
//                   {isSaving ? <Loader2 size={16} className="animate-spin" /> : "Simpan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/CategoryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Tag, Plus, Edit, Trash2, X } from "lucide-react";

// type Category = {
//   id: number;
//   name: string;
//   description: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// export default function CategoryPage() {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchCategories = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/categories`, { headers: authHeaders() });
//       const json = await res.json();
//       setCategories(json.data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCategories();
//   }, [fetchCategories]);

//   const openCreate = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setName("");
//     setDescription("");
//   };

//   const openEdit = (cat: Category) => {
//     setModalMode("edit");
//     setEditingId(cat.id);
//     setName(cat.name);
//     setDescription(cat.description || "");
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit ? `${API_BASE}/categories/${editingId}` : `${API_BASE}/categories`;
//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({ name: name.trim(), description: description.trim() }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || "Gagal menyimpan kategori");
//       alert(json.message);
//       setModalMode(null);
//       await fetchCategories();
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Terjadi kesalahan");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (cat: Category) => {
//     if (!window.confirm(`Yakin ingin menghapus kategori ${cat.name}?`)) return;
//     const res = await fetch(`${API_BASE}/categories/${cat.id}`, {
//       method: "DELETE",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal menghapus kategori");
//     alert(json.message);
//     await fetchCategories();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Tag className="text-purple-600 w-7 h-7" /> Kategori Produk
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola pengelompokan barang dan jasa</p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreate}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center gap-2"
//         >
//           <Plus className="w-4 h-4" /> Tambah Kategori
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">No</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Nama Kategori</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Keterangan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-24">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={4} className="p-8 text-center text-slate-500 animate-pulse">
//                     Memuat data kategori...
//                   </td>
//                 </tr>
//               ) : categories.length > 0 ? (
//                 categories.map((cat, idx) => (
//                   <tr key={cat.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">{idx + 1}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{cat.name}</td>
//                     <td className="p-4 text-sm text-slate-600">{cat.description || "-"}</td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => openEdit(cat)}
//                           title="Edit"
//                           className="text-blue-500 hover:bg-blue-100 p-1.5 rounded"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(cat)}
//                           title="Hapus"
//                           className="text-red-500 hover:bg-red-100 p-1.5 rounded"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-8 text-center text-slate-500">
//                     Belum ada kategori.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM KATEGORI */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit" ? "Edit Kategori" : "Tambah Kategori"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-slate-700"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Kategori
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Misal: Barang Jadi"
//                   className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Keterangan (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 resize-none"
//                 />
//               </div>
//               <div className="pt-4 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-medium"
//                 >
//                   {saving ? "Menyimpan..." : "Simpan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/CategoryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Tag, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type CategoryRow = {
//   id: number;
//   name: string;
//   description?: string | null;
// };

// export default function CategoryPage() {
//   const [categories, setCategories] = useState<CategoryRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const fetchCategories = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/categories");
//       const raw = res.data?.data?.categories ?? res.data?.data ?? [];
//       setCategories(Array.isArray(raw) ? raw : []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data kategori."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCategories();
//   }, [fetchCategories]);

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setName("");
//     setDescription("");
//   };

//   const openEditModal = (cat: CategoryRow) => {
//     setModalMode("edit");
//     setEditingId(cat.id);
//     setName(cat.name);
//     setDescription(cat.description || "");
//   };

//   const closeModal = () => {
//     if (saving) return;
//     setModalMode(null);
//     setEditingId(null);
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     setFeedback(null);

//     const payload = {
//       name: name.trim(),
//       description: description.trim() || null,
//     };

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const res = isEdit
//         ? await api.put(`/categories/${editingId}`, payload)
//         : await api.post("/categories", payload);

//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           (isEdit
//             ? "Kategori berhasil diperbarui."
//             : "Kategori berhasil disimpan."),
//       });
//       setModalMode(null);
//       setEditingId(null);
//       await fetchCategories();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan kategori."),
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (cat: CategoryRow) => {
//     if (!window.confirm(`Yakin ingin menghapus kategori ${cat.name}?`)) return;

//     setFeedback(null);
//     try {
//       const res = await api.delete(`/categories/${cat.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kategori berhasil dihapus.",
//       });
//       await fetchCategories();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(
//           err,
//           "Gagal menghapus kategori. Data ini mungkin terikat dengan tabel produk."
//         ),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* FEEDBACK BANNER */}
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
//             <Tag className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             Kategori Produk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola pengelompokan barang dan jasa
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//         >
//           <Plus className="w-4 h-4" /> Tambah Kategori
//         </button>
//       </div>

//       {/* TABEL KATEGORI */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[600px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 transition-colors">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-16 text-center">
//                   No
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   Nama Kategori
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   Keterangan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center w-24">
//                   Aksi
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
//                     <td className="p-4 text-center">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-72" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : categories.length > 0 ? (
//                 categories.map((cat, idx) => (
//                   <tr
//                     key={cat.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {idx + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {cat.name}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {cat.description || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(cat)}
//                           title="Edit"
//                           className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-1.5 rounded transition-colors"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(cat)}
//                           title="Hapus"
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1.5 rounded transition-colors"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada kategori.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM KATEGORI */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {modalMode === "edit" ? "Edit Kategori" : "Tambah Kategori"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Kategori
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Misal: Barang Jadi"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Keterangan (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   placeholder="Tambahkan deskripsi kategori..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/CategoryPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Tag, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type CategoryRow = {
//   id: number;
//   name: string;
//   description?: string | null;
// };

// const CACHE_KEY = "bmp_categories_v1";

// export default function CategoryPage() {
//   const initialCacheRef = useRef<CategoryRow[] | null>(
//     readSwrCache<CategoryRow[]>(CACHE_KEY)
//   );

//   const [categories, setCategories] = useState<CategoryRow[]>(
//     () => initialCacheRef.current ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [saving, setSaving] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const fetchCategories = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/categories", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const raw = res.data?.data?.categories ?? res.data?.data ?? [];
//       const list: CategoryRow[] = Array.isArray(raw) ? raw : [];
//       setCategories(list);
//       writeSwrCache(CACHE_KEY, list);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data kategori."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCategories(false);
//   }, [fetchCategories]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix("bmp_products_list_");
//     clearSwrCacheByPrefix("bmp_inventory_report_");
//   };

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setName("");
//     setDescription("");
//   };

//   const openEditModal = (cat: CategoryRow) => {
//     setModalMode("edit");
//     setEditingId(cat.id);
//     setName(cat.name);
//     setDescription(cat.description || "");
//   };

//   const closeModal = () => {
//     if (saving) return;
//     setModalMode(null);
//     setEditingId(null);
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     setFeedback(null);

//     const payload = {
//       name: name.trim(),
//       description: description.trim() || null,
//     };

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const res = isEdit
//         ? await api.put(`/categories/${editingId}`, payload)
//         : await api.post("/categories", payload);

//       const savedRow: CategoryRow | undefined = res.data?.data;
//       if (savedRow) {
//         const nextList = (
//           isEdit
//             ? categories.map((c) => (c.id === savedRow.id ? savedRow : c))
//             : [...categories, savedRow]
//         ).sort((a, b) => a.name.localeCompare(b.name, "id"));

//         setCategories(nextList);
//         writeSwrCache(CACHE_KEY, nextList);
//       } else {
//         await fetchCategories(true);
//       }

//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           (isEdit
//             ? "Kategori berhasil diperbarui."
//             : "Kategori berhasil disimpan."),
//       });
//       setModalMode(null);
//       setEditingId(null);
//       invalidateDependentSwr();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan kategori."),
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika kategori masih terikat produk)
//   const handleDelete = async (cat: CategoryRow) => {
//     if (!window.confirm(`Yakin ingin menghapus kategori ${cat.name}?`)) return;

//     const prevCategories = categories;
//     const nextCategories = categories.filter((c) => c.id !== cat.id);

//     setFeedback(null);
//     setCategories(nextCategories);
//     writeSwrCache(CACHE_KEY, nextCategories);

//     try {
//       const res = await api.delete(`/categories/${cat.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kategori berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setCategories(prevCategories);
//       writeSwrCache(CACHE_KEY, prevCategories);
//       setFeedback({
//         type: "error",
//         msg: extractApiError(
//           err,
//           "Gagal menghapus kategori. Data ini mungkin terikat dengan tabel produk."
//         ),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* FEEDBACK BANNER */}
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
//             <Tag className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
//             Kategori Produk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Kelola pengelompokan barang dan jasa
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={openCreateModal}
//           className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//         >
//           <Plus className="w-4 h-4" /> Tambah Kategori
//         </button>
//       </div>

//       {/* TABEL KATEGORI */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[600px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 transition-colors">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-16 text-center">
//                   No
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   Nama Kategori
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   Keterangan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center w-24">
//                   Aksi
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
//                     <td className="p-4 text-center">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-72" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : categories.length > 0 ? (
//                 categories.map((cat, idx) => (
//                   <tr
//                     key={cat.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {idx + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {cat.name}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {cat.description || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(cat)}
//                           title="Edit"
//                           className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-1.5 rounded transition-colors"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(cat)}
//                           title="Hapus"
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1.5 rounded transition-colors"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada kategori.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM KATEGORI */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {modalMode === "edit" ? "Edit Kategori" : "Tambah Kategori"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Kategori
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Misal: Barang Jadi"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Keterangan (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   placeholder="Tambahkan deskripsi kategori..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/CategoryPage.tsx
import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
import { Tag, Plus, Edit, Trash2, X, Save } from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

type CategoryRow = {
  id: number;
  name: string;
  description?: string | null;
};

const CACHE_KEY = "bmp_categories_v1";

export default function CategoryPage() {
  const { t, locale } = useLanguage();

  const initialCacheRef = useRef<CategoryRow[] | null>(
    readSwrCache<CategoryRow[]>(CACHE_KEY)
  );

  const [categories, setCategories] = useState<CategoryRow[]>(
    () => initialCacheRef.current ?? []
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const fetchCategories = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/categories", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const raw = res.data?.data?.categories ?? res.data?.data ?? [];
        const list: CategoryRow[] = Array.isArray(raw) ? raw : [];
        setCategories(list);
        writeSwrCache(CACHE_KEY, list);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("categories.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchCategories(false);
  }, [fetchCategories]);

  const invalidateDependentSwr = () => {
    clearSwrCacheByPrefix("bmp_products_list_");
    clearSwrCacheByPrefix("bmp_inventory_report_");
  };

  const openCreateModal = () => {
    setModalMode("create");
    setEditingId(null);
    setName("");
    setDescription("");
  };

  const openEditModal = (cat: CategoryRow) => {
    setModalMode("edit");
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || "");
  };

  const closeModal = () => {
    if (saving) return;
    setModalMode(null);
    setEditingId(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      name: name.trim(),
      description: description.trim() || null,
    };

    try {
      const isEdit = modalMode === "edit" && editingId !== null;
      const res = isEdit
        ? await api.put(`/categories/${editingId}`, payload)
        : await api.post("/categories", payload);

      const savedRow: CategoryRow | undefined = res.data?.data;
      if (savedRow) {
        const nextList = (
          isEdit
            ? categories.map((c) => (c.id === savedRow.id ? savedRow : c))
            : [...categories, savedRow]
        ).sort((a, b) =>
          a.name.localeCompare(b.name, locale === "en" ? "en" : "id")
        );

        setCategories(nextList);
        writeSwrCache(CACHE_KEY, nextList);
      } else {
        await fetchCategories(true);
      }

      setFeedback({
        type: "success",
        msg:
          res.data?.message ||
          (isEdit
            ? t("categories.updateSuccess")
            : t("categories.saveSuccess")),
      });
      setModalMode(null);
      setEditingId(null);
      invalidateDependentSwr();
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("categories.errSave")),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat: CategoryRow) => {
    if (!window.confirm(t("categories.confirmDelete", { name: cat.name }))) {
      return;
    }

    const prevCategories = categories;
    const nextCategories = categories.filter((c) => c.id !== cat.id);

    setFeedback(null);
    setCategories(nextCategories);
    writeSwrCache(CACHE_KEY, nextCategories);

    try {
      const res = await api.delete(`/categories/${cat.id}`);
      setFeedback({
        type: "success",
        msg: res.data?.message || t("categories.deleteSuccess"),
      });
      invalidateDependentSwr();
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setCategories(prevCategories);
      writeSwrCache(CACHE_KEY, prevCategories);
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("categories.errDelete")),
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
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <Tag className="text-purple-600 dark:text-purple-400 w-7 h-7" />{" "}
            {t("categories.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("categories.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> {t("categories.addBtn")}
        </button>
      </div>

      {/* TABEL KATEGORI */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 transition-colors">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-16 text-center">
                  {t("categories.colNo")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("categories.colName")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("categories.colDesc")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center w-24">
                  {t("categories.colAction")}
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
                    <td className="p-4 text-center">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-72" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : categories.length > 0 ? (
                categories.map((cat, idx) => (
                  <tr
                    key={cat.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
                      {idx + 1}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {cat.name}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                      {cat.description || "-"}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(cat)}
                          title={t("categories.editTitle")}
                          className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-1.5 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(cat)}
                          title={t("categories.deleteTitle")}
                          className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1.5 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {t("categories.empty")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FORM KATEGORI */}
      {modalMode && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-purple-600 dark:border-purple-500 transition-colors"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {modalMode === "edit"
                  ? t("categories.modalEditTitle")
                  : t("categories.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("categories.labelName")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("categories.namePlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("categories.labelDesc")}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t("categories.descPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-purple-500 resize-none transition-colors"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
                >
                  {t("categories.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Save className="w-4 h-4" />{" "}
                  {saving ? t("categories.saving") : t("categories.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}