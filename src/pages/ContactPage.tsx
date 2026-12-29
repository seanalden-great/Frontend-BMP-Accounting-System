// // src/pages/Contacts.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { 
//   Plus, Search, Filter, Edit, Trash2, Users, X, Loader2 
// } from "lucide-react";

// type Contact = {
//   id: number;
//   name: string;
//   type: string;
//   phone: string;
//   email: string;
//   address: string;
// };

// const initialFormState = {
//   name: "",
//   type: "Customer", // Default value
//   phone: "",
//   email: "",
//   address: ""
// };

// export default function ContactPage() {
//   const [contacts, setContacts] = useState<Contact[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterType, setFilterType] = useState("All");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [modalMode, setModalMode] = useState<"create" | "edit">("create");
//   const [editId, setEditId] = useState<number | null>(null);
//   const [formData, setFormData] = useState(initialFormState);

//   const fetchContacts = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const response = await api.get('/contacts');
//       setContacts(response.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data kontak:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchContacts();
//   }, [fetchContacts]);

//   const handleOpenModal = (mode: "create" | "edit", contact?: Contact) => {
//     setModalMode(mode);
//     if (mode === "edit" && contact) {
//       setEditId(contact.id);
//       setFormData({
//         name: contact.name,
//         type: contact.type,
//         phone: contact.phone,
//         email: contact.email,
//         address: contact.address
//       });
//     } else {
//       setEditId(null);
//       setFormData(initialFormState);
//     }
//     setIsModalOpen(true);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       if (modalMode === "create") {
//         await api.post('/contacts', formData);
//       } else {
//         await api.put(`/contacts/${editId}`, formData);
//       }
//       setIsModalOpen(false);
//       fetchContacts();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan kontak");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number, name: string) => {
//     if (window.confirm(`Yakin ingin menghapus kontak "${name}"?`)) {
//       try {
//         await api.delete(`/contacts/${id}`);
//         fetchContacts();
//       } catch (error) {
//         alert("Gagal menghapus kontak");
//       }
//     }
//   };

//   // Filter gabungan: Pencarian teks & Dropdown Tipe
//   const filteredContacts = contacts.filter(c => {
//     const matchSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                         c.phone.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchType = filterType === "All" || c.type === filterType;
//     return matchSearch && matchType;
//   });

//   return (
//     <div className="space-y-6 pb-10 relative">
//       {/* --- HEADER --- */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Users className="text-blue-600" size={28} /> Buku Kontak
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola data Pelanggan (Customer) dan Pemasok (Supplier)</p>
//         </div>
//         <button 
//           onClick={() => handleOpenModal("create")}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Tambah Kontak
//         </button>
//       </div>

//       {/* --- TABEL --- */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         {/* TOOLBAR */}
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari nama atau no telp..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <div className="flex items-center gap-2">
//             <Filter size={16} className="text-slate-400" />
//             <select 
//               className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
//               value={filterType} onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="All">Semua Tipe</option>
//               <option value="Customer">Customer</option>
//               <option value="Supplier">Supplier</option>
//             </select>
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-12 text-center">No</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Nama Kontak</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-32">Tipe</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Telepon</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Email</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-64">Alamat</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-24">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={7} className="p-8 text-center text-slate-500">Memuat data kontak...</td></tr>
//               ) : filteredContacts.length === 0 ? (
//                 <tr><td colSpan={7} className="p-8 text-center text-slate-500">Kontak tidak ditemukan.</td></tr>
//               ) : (
//                 filteredContacts.map((contact, index) => (
//                   <tr key={contact.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">{index + 1}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{contact.name}</td>
//                     <td className="p-4 text-sm">
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         contact.type === 'Customer' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
//                       }`}>
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 font-medium">{contact.phone || '-'}</td>
//                     <td className="p-4 text-sm text-slate-600">{contact.email || '-'}</td>
//                     <td className="p-4 text-sm text-slate-600 truncate max-w-xs" title={contact.address}>{contact.address || '-'}</td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button onClick={() => handleOpenModal("edit", contact)} className="text-blue-500 hover:bg-blue-100 p-1.5 rounded transition-colors" title="Edit"><Edit size={16} /></button>
//                         <button onClick={() => handleDelete(contact.id, contact.name)} className="text-red-500 hover:bg-red-100 p-1.5 rounded transition-colors" title="Hapus"><Trash2 size={16} /></button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* --- MODAL FORM KONTAK --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-lg w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800">{modalMode === "create" ? "Tambah Kontak Baru" : "Edit Kontak"}</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors"><X size={20} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-5 overflow-y-auto custom-scrollbar">
//               <div className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Kontak</label>
//                     <input type="text" required placeholder="Nama Perusahaan / Perorangan" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
//                   </div>
//                   <div className="col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tipe Kontak</label>
//                     <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                       value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
//                       <option value="Customer">Customer (Pelanggan)</option>
//                       <option value="Supplier">Supplier (Pemasok)</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">No. Telepon / WA</label>
//                     <input type="text" placeholder="08..." className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
//                     <input type="email" placeholder="email@contoh.com" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
//                   </div>
//                   <div className="col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Alamat Lengkap</label>
//                     <textarea rows={3} placeholder="Alamat jalan, kota, provinsi..." className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
//                       value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
//                   </div>
//                 </div>
//               </div>
//               <div className="mt-8 flex justify-end gap-3">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center justify-center min-w-[100px] transition-colors">
//                   {isSaving ? <Loader2 size={16} className="animate-spin" /> : "Simpan Kontak"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/Contacts.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import {
//   Plus,
//   Search,
//   Filter,
//   Edit,
//   Trash2,
//   Users,
//   X,
//   Loader2,
// } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Contact = {
//   id: number;
//   name: string;
//   type: string;
//   phone: string;
//   email: string;
//   address: string;
// };

// const initialFormState = {
//   name: "",
//   type: "Customer",
//   phone: "",
//   email: "",
//   address: "",
// };

// export default function ContactPage() {
//   const { t } = useLanguage();
//   const [contacts, setContacts] = useState<Contact[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterType, setFilterType] = useState("All");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [modalMode, setModalMode] = useState<"create" | "edit">("create");
//   const [editId, setEditId] = useState<number | null>(null);
//   const [formData, setFormData] = useState(initialFormState);

//   const fetchContacts = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const response = await api.get("/contacts");
//       setContacts(response.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data kontak:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchContacts();
//   }, [fetchContacts]);

//   const handleOpenModal = (mode: "create" | "edit", contact?: Contact) => {
//     setModalMode(mode);
//     if (mode === "edit" && contact) {
//       setEditId(contact.id);
//       setFormData({
//         name: contact.name,
//         type: contact.type,
//         phone: contact.phone,
//         email: contact.email,
//         address: contact.address,
//       });
//     } else {
//       setEditId(null);
//       setFormData(initialFormState);
//     }
//     setIsModalOpen(true);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       if (modalMode === "create") {
//         await api.post("/contacts", formData);
//       } else {
//         await api.put(`/contacts/${editId}`, formData);
//       }
//       setIsModalOpen(false);
//       fetchContacts();
//     } catch (error: any) {
//       alert(error.response?.data?.error || t("contact.errSave"));
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number, name: string) => {
//     if (window.confirm(t("contact.confirmDelete", { name }))) {
//       try {
//         await api.delete(`/contacts/${id}`);
//         fetchContacts();
//       } catch {
//         alert(t("contact.errDelete"));
//       }
//     }
//   };

//   const filteredContacts = contacts.filter((c) => {
//     const matchSearch =
//       c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.phone.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchType = filterType === "All" || c.type === filterType;
//     return matchSearch && matchType;
//   });

//   return (
//     <div className="space-y-6 pb-10 relative">
//       {/* --- HEADER --- */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Users className="text-blue-600" size={28} /> {t("contact.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("contact.subtitle")}</p>
//         </div>
//         <button
//           onClick={() => handleOpenModal("create")}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> {t("contact.addBtn")}
//         </button>
//       </div>

//       {/* --- TABEL --- */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         {/* TOOLBAR */}
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search
//               size={16}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//             />
//             <input
//               type="text"
//               placeholder={t("contact.searchPlaceholder")}
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <div className="flex items-center gap-2">
//             <Filter size={16} className="text-slate-400" />
//             <select
//               className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 font-medium"
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="All">{t("contact.allTypes")}</option>
//               <option value="Customer">{t("contact.customer")}</option>
//               <option value="Supplier">{t("contact.supplier")}</option>
//             </select>
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-12 text-center">
//                   {t("contact.colNo")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("contact.colName")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-32">
//                   {t("contact.colType")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("contact.colPhone")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("contact.colEmail")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-64">
//                   {t("contact.colAddress")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-24">
//                   {t("contact.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr>
//                   <td colSpan={7} className="p-8 text-center text-slate-500">
//                     {t("contact.loading")}
//                   </td>
//                 </tr>
//               ) : filteredContacts.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="p-8 text-center text-slate-500">
//                     {t("contact.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 filteredContacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 text-blue-700"
//                             : "bg-orange-100 text-orange-700"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 font-medium">
//                       {contact.phone || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 truncate max-w-xs"
//                       title={contact.address}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           onClick={() => handleOpenModal("edit", contact)}
//                           className="text-blue-500 hover:bg-blue-100 p-1.5 rounded transition-colors"
//                           title={t("contact.editTitle")}
//                         >
//                           <Edit size={16} />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(contact.id, contact.name)}
//                           className="text-red-500 hover:bg-red-100 p-1.5 rounded transition-colors"
//                           title={t("contact.deleteTitle")}
//                         >
//                           <Trash2 size={16} />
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

//       {/* --- MODAL FORM KONTAK --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-lg w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "create"
//                   ? t("contact.modalCreateTitle")
//                   : t("contact.modalEditTitle")}
//               </h3>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="p-5 overflow-y-auto custom-scrollbar"
//             >
//               <div className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("contact.nameLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       placeholder={t("contact.namePlaceholder")}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.name}
//                       onChange={(e) =>
//                         setFormData({ ...formData, name: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div className="col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("contact.typeLabel")}
//                     </label>
//                     <select
//                       required
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                       value={formData.type}
//                       onChange={(e) =>
//                         setFormData({ ...formData, type: e.target.value })
//                       }
//                     >
//                       <option value="Customer">
//                         {t("contact.customerOption")}
//                       </option>
//                       <option value="Supplier">
//                         {t("contact.supplierOption")}
//                       </option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("contact.phoneLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="08..."
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.phone}
//                       onChange={(e) =>
//                         setFormData({ ...formData, phone: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("contact.emailLabel")}
//                     </label>
//                     <input
//                       type="email"
//                       placeholder={t("contact.emailPlaceholder")}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.email}
//                       onChange={(e) =>
//                         setFormData({ ...formData, email: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div className="col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("contact.addressLabel")}
//                     </label>
//                     <textarea
//                       rows={3}
//                       placeholder={t("contact.addressPlaceholder")}
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
//                       value={formData.address}
//                       onChange={(e) =>
//                         setFormData({ ...formData, address: e.target.value })
//                       }
//                     />
//                   </div>
//                 </div>
//               </div>
//               <div className="mt-8 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
//                 >
//                   {t("contact.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center justify-center min-w-[100px] transition-colors"
//                 >
//                   {isSaving ? (
//                     <Loader2 size={16} className="animate-spin" />
//                   ) : (
//                     t("contact.saveBtn")
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ContactPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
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
//   contacts: ContactRow[];
// };

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// export default function ContactPage() {
//   const [contacts, setContacts] = useState<ContactRow[]>([]);
//   const [permissions, setPermissions] = useState({
//     can_create: true,
//     can_update: true,
//     can_delete: true,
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
//   const [typeFilter, setTypeFilter] = useState("");
//   const [searchInput, setSearchInput] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [page, setPage] = useState(1);

//   // Loading & Feedback
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   // Print Preview Overlay (Pengganti contacts/export_print.blade.php)
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchContacts = useCallback(
//     async (
//       targetPage = page,
//       targetType = typeFilter,
//       targetSearch = activeSearch
//     ) => {
//       setLoading(true);
//       try {
//         const params: Record<string, string | number> = { page: targetPage };
//         if (targetType) params.type = targetType;
//         if (targetSearch.trim()) params.search = targetSearch.trim();

//         const res = await api.get("/contacts", { params });
//         const d = res.data?.data;
//         setContacts(d?.contacts ?? []);
//         if (d?.pagination) setPagination(d.pagination);
//         if (d?.permissions) setPermissions(d.permissions);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data kontak."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [page, typeFilter, activeSearch]
//   );

//   useEffect(() => {
//     fetchContacts(page, typeFilter, activeSearch);
//   }, [page, typeFilter, activeSearch, fetchContacts]);

//   const handleSearchSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setPage(1);
//     setActiveSearch(searchInput);
//   };

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearchInput("");
//     setActiveSearch("");
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil disimpan.",
//       });
//       setShowModal(false);
//       await fetchContacts(page, typeFilter, activeSearch);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data kontak."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = window.confirm(
//       `Yakin ingin menghapus "${contact.name}" dari Buku Kontak?\nTransaksi lampau (SO/PO) atas nama kontak ini tidak akan ikut terhapus.`
//     );
//     if (!confirmed) return;

//     setFeedback(null);
//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil dihapus.",
//       });
//       await fetchContacts(page, typeFilter, activeSearch);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus kontak."),
//       });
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
//     if (typeFilter) params.contact_type = typeFilter;
//     if (activeSearch.trim()) params.search = activeSearch.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data kontak."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative">
//       {/* FEEDBACK BANNER */}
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
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Buku
//             Kontak
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data Pelanggan (Customer) dan Pemasok (Supplier)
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center"
//             >
//               <Plus className="w-4 h-4" /> Tambah Kontak
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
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
//                 value={typeFilter}
//                 onChange={(e) => {
//                   setTypeFilter(e.target.value);
//                   setPage(1);
//                 }}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">Semua Tipe</option>
//                 <option value="Customer">Customer</option>
//                 <option value="Supplier">Supplier</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-72">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder="Cari nama, telp, email, alamat..."
//                   className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm"
//               >
//                 Cari
//               </button>
//               {(activeSearch || typeFilter) && (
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
//                 <th className="p-4 w-12 text-center font-semibold">No</th>
//                 <th className="p-4 font-semibold">Nama Kontak</th>
//                 <th className="p-4 w-32 font-semibold">Tipe</th>
//                 <th className="p-4 font-semibold">No. Telepon</th>
//                 <th className="p-4 font-semibold">Email</th>
//                 <th className="p-4 w-64 font-semibold">Alamat</th>
//                 <th className="p-4 text-center w-24 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : contacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Kontak tidak ditemukan.
//                   </td>
//                 </tr>
//               ) : (
//                 contacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {(pagination.from ?? 1) + index}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title="Hubungi via WhatsApp"
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg"
//                             title="Hapus"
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

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{pagination.from ?? 0}</b>–
//               <b>{pagination.to ?? 0}</b> dari <b>{pagination.total}</b> kontak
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

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Kontak" : "Tambah Kontak Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold mb-1">
//                       Nama Kontak
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder="Nama Perusahaan / Perorangan"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-bold"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold mb-1">
//                       Tipe Kontak
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                     >
//                       <option value="Customer">Customer (Pelanggan)</option>
//                       <option value="Supplier">Supplier (Pemasok)</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       No. Telepon / WA (Opsional)
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       Email (Opsional)
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder="email@contoh.com"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold mb-1">
//                       Alamat Lengkap
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder="Alamat jalan, kota, provinsi..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm resize-none"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Kontak"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR KONTAK (Pengganti contacts/export_print.blade.php) */}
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
//                     <th className="border border-slate-800 p-2 text-center w-48">
//                       Nama Kontak
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-24">
//                       Tipe
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       No. Telepon
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-40">
//                       Email
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center">
//                       Alamat Lengkap
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.contacts.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data kontak ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.contacts.map((c, idx) => (
//                       <tr key={c.id}>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-2 font-bold">
//                           {c.name}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {c.type}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.phone || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.email || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.address || "-"}
//                         </td>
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

// // src/pages/ContactPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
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

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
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
//   contacts: ContactRow[];
// };

// type ContactPageCache = {
//   contacts: ContactRow[];
//   pagination: PaginationMeta;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// const CACHE_PREFIX = "bmp_contacts_v1_";
// const buildCacheKey = (page: number, type: string, search: string) =>
//   `${CACHE_PREFIX}p${page}_${type || "all"}_${search.trim().toLowerCase() || "all"}`;

// const DEFAULT_PAGINATION: PaginationMeta = {
//   current_page: 1,
//   last_page: 1,
//   per_page: 15,
//   total: 0,
//   from: null,
//   to: null,
// };

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// export default function ContactPage() {
//   const initialCacheRef = useRef<ContactPageCache | null>(
//     readSwrCache<ContactPageCache>(buildCacheKey(1, "", ""))
//   );

//   const [contacts, setContacts] = useState<ContactRow[]>(
//     () => initialCacheRef.current?.contacts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );
//   const [pagination, setPagination] = useState<PaginationMeta>(
//     () => initialCacheRef.current?.pagination ?? DEFAULT_PAGINATION
//   );

//   // Filter & Search
//   const [typeFilter, setTypeFilter] = useState("");
//   const [searchInput, setSearchInput] = useState("");
//   const [activeSearch, setActiveSearch] = useState("");
//   const [page, setPage] = useState(1);

//   // Loading & Feedback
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
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchContacts = useCallback(
//     async (
//       targetPage: number,
//       targetType: string,
//       targetSearch: string,
//       forceRefresh = false
//     ) => {
//       const key = buildCacheKey(targetPage, targetType, targetSearch);
//       const cached = !forceRefresh
//         ? readSwrCache<ContactPageCache>(key)
//         : null;

//       if (cached) {
//         setContacts(cached.contacts);
//         setPagination(cached.pagination);
//         setPermissions(cached.permissions);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = { page: targetPage };
//         if (targetType) params.type = targetType;
//         if (targetSearch.trim()) params.search = targetSearch.trim();
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/contacts", { params });
//         const d = res.data?.data;
//         const fresh: ContactPageCache = {
//           contacts: d?.contacts ?? [],
//           pagination: d?.pagination ?? DEFAULT_PAGINATION,
//           permissions: d?.permissions ?? {
//             can_create: true,
//             can_update: true,
//             can_delete: true,
//           },
//         };

//         setContacts(fresh.contacts);
//         setPagination(fresh.pagination);
//         setPermissions(fresh.permissions);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data kontak."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchContacts(page, typeFilter, activeSearch, false);
//   }, [page, typeFilter, activeSearch, fetchContacts]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchContacts(page, typeFilter, activeSearch, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [page, typeFilter, activeSearch, fetchContacts]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_inventory_");
//   };

//   const handleSearchSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setPage(1);
//     setActiveSearch(searchInput);
//   };

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearchInput("");
//     setActiveSearch("");
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil disimpan.",
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchContacts(page, typeFilter, activeSearch, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data kontak."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika kontak masih terikat transaksi SO/PO)
//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = window.confirm(
//       `Yakin ingin menghapus "${contact.name}" dari Buku Kontak?\nTransaksi lampau (SO/PO) atas nama kontak ini tidak akan ikut terhapus.`
//     );
//     if (!confirmed) return;

//     const prevContacts = contacts;
//     const prevPagination = pagination;
//     const nextContacts = contacts.filter((c) => c.id !== contact.id);
//     const nextTotal = Math.max(0, pagination.total - 1);
//     const nextPagination: PaginationMeta = {
//       ...pagination,
//       total: nextTotal,
//       to:
//         pagination.to !== null ? Math.max(0, pagination.to - 1) : pagination.to,
//     };
//     const currentKey = buildCacheKey(page, typeFilter, activeSearch);

//     setFeedback(null);
//     setContacts(nextContacts);
//     setPagination(nextPagination);
//     writeSwrCache(currentKey, {
//       contacts: nextContacts,
//       pagination: nextPagination,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       writeSwrCache(currentKey, {
//         contacts: nextContacts,
//         pagination: nextPagination,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setContacts(prevContacts);
//       setPagination(prevPagination);
//       writeSwrCache(currentKey, {
//         contacts: prevContacts,
//         pagination: prevPagination,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus kontak."),
//       });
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
//     if (typeFilter) params.contact_type = typeFilter;
//     if (activeSearch.trim()) params.search = activeSearch.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data kontak."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Buku
//             Kontak
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data Pelanggan (Customer) dan Pemasok (Supplier)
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Tambah Kontak
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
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
//                 value={typeFilter}
//                 onChange={(e) => {
//                   setTypeFilter(e.target.value);
//                   setPage(1);
//                 }}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">Semua Tipe</option>
//                 <option value="Customer">Customer</option>
//                 <option value="Supplier">Supplier</option>
//               </select>
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-72">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchInput}
//                   onChange={(e) => setSearchInput(e.target.value)}
//                   placeholder="Cari nama, telp, email, alamat..."
//                   className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors"
//               >
//                 Cari
//               </button>
//               {(activeSearch || typeFilter) && (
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
//                 <th className="p-4 w-12 text-center font-semibold">No</th>
//                 <th className="p-4 font-semibold">Nama Kontak</th>
//                 <th className="p-4 w-32 font-semibold">Tipe</th>
//                 <th className="p-4 font-semibold">No. Telepon</th>
//                 <th className="p-4 font-semibold">Email</th>
//                 <th className="p-4 w-64 font-semibold">Alamat</th>
//                 <th className="p-4 text-center w-24 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : contacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Kontak tidak ditemukan.
//                   </td>
//                 </tr>
//               ) : (
//                 contacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {(pagination.from ?? 1) + index}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title="Hubungi via WhatsApp"
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus"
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

//         {/* PAGINATION */}
//         {pagination.last_page > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{pagination.from ?? 0}</b>–
//               <b>{pagination.to ?? 0}</b> dari <b>{pagination.total}</b> kontak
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

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Kontak" : "Tambah Kontak Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Nama Kontak
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder="Nama Perusahaan / Perorangan"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tipe Kontak
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option value="Customer">Customer (Pelanggan)</option>
//                       <option value="Supplier">Supplier (Pemasok)</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       No. Telepon / WA (Opsional)
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Email (Opsional)
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder="email@contoh.com"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Alamat Lengkap
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder="Alamat jalan, kota, provinsi..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Kontak"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR KONTAK */}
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
//                     <th className="border border-slate-800 p-2 text-center w-48">
//                       Nama Kontak
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-24">
//                       Tipe
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       No. Telepon
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-40">
//                       Email
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center">
//                       Alamat Lengkap
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.contacts.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data kontak ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.contacts.map((c, idx) => (
//                       <tr key={c.id}>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-2 font-bold">
//                           {c.name}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {c.type}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.phone || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.email || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.address || "-"}
//                         </td>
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

// // src/pages/ContactPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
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
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   contacts: ContactRow[];
// };

// type ContactPageCache = {
//   contacts: ContactRow[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContactTextCol = "name" | "type" | "phone" | "email" | "address";

// const CONTACT_TEXT_COLS: readonly ContactTextCol[] = [
//   "name",
//   "type",
//   "phone",
//   "email",
//   "address",
// ];

// const CONTACT_COL_LABELS: Record<ContactTextCol, string> = {
//   name: "Nama Kontak",
//   type: "Tipe",
//   phone: "No. Telepon",
//   email: "Email",
//   address: "Alamat",
// };

// const CACHE_PREFIX = "bmp_contacts_v1_";
// const ALL_CONTACTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// export default function ContactPage() {
//   const initialCacheRef = useRef<ContactPageCache | null>(
//     readSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY)
//   );

//   const [contacts, setContacts] = useState<ContactRow[]>(
//     () => initialCacheRef.current?.contacts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   // Filter, Real-time 0ms Search, Per-Column Filter/Sort & Client Pagination
//   const [typeFilter, setTypeFilter] = useState("");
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
//   } = useTableColumnControls<ContactTextCol, ContactTextCol>(CONTACT_TEXT_COLS);

//   // Loading & Feedback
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
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   // Tarik seluruh kontak ke memori (SWR) agar search & filter kolom 0ms lintas semua halaman
//   const fetchContacts = useCallback(async (forceRefresh = false) => {
//     try {
//       const firstParams: Record<string, string | number> = { page: 1 };
//       if (forceRefresh) firstParams.refresh = 1;

//       const firstRes = await api.get("/contacts", { params: firstParams });
//       const d = firstRes.data?.data;

//       let allContacts: ContactRow[] = d?.contacts ?? [];
//       const nextPermissions = d?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       };
//       const lastPage = Number(d?.pagination?.last_page ?? 1);

//       // Tampilkan halaman 1 segera
//       setContacts(allContacts);
//       setPermissions(nextPermissions);
//       setLoading(false);

//       // Jika backend memaginasi lebih dari 1 halaman, gabungkan sisanya secara paralel
//       if (lastPage > 1) {
//         const cappedLast = Math.min(lastPage, 25);
//         const pageNumbers = Array.from(
//           { length: cappedLast - 1 },
//           (_, i) => i + 2
//         );
//         const restResponses = await Promise.all(
//           pageNumbers.map((p) =>
//             api.get("/contacts", {
//               params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//             })
//           )
//         );

//         const seen = new Set(allContacts.map((c) => c.id));
//         const merged = [...allContacts];
//         for (const r of restResponses) {
//           const rows: ContactRow[] = r.data?.data?.contacts ?? [];
//           for (const row of rows) {
//             if (!seen.has(row.id)) {
//               seen.add(row.id);
//               merged.push(row);
//             }
//           }
//         }
//         allContacts = merged;
//         setContacts(allContacts);
//       }

//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: allContacts,
//         permissions: nextPermissions,
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data kontak."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchContacts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchContacts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchContacts]);

//   useEffect(() => {
//     setPage(1);
//   }, [typeFilter, search, columnFilters, sortConfig]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_inventory_");
//   };

//   const extractTextCol = useCallback(
//     (c: ContactRow, col: ContactTextCol): string => String(c[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(contacts, CONTACT_TEXT_COLS, extractTextCol),
//     [contacts, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedContacts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = contacts.filter((c) => {
//       if (typeFilter && c.type !== typeFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           c.name,
//           c.type,
//           c.phone || "",
//           c.email || "",
//           c.address || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       for (const col of CONTACT_TEXT_COLS) {
//         if (!matchesTextColumnFilter(c[col], columnFilters[col])) return false;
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
//   }, [contacts, typeFilter, search, columnFilters, sortConfig, extractTextCol]);

//   // Paginasi Client-Side 0ms
//   const totalFiltered = displayedContacts.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedContacts = displayedContacts.slice(
//     startIdx,
//     startIdx + PER_PAGE
//   );
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     typeFilter !== "" ||
//     search.trim() !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil disimpan.",
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchContacts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data kontak."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika kontak masih terikat transaksi SO/PO)
//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = window.confirm(
//       `Yakin ingin menghapus "${contact.name}" dari Buku Kontak?\nTransaksi lampau (SO/PO) atas nama kontak ini tidak akan ikut terhapus.`
//     );
//     if (!confirmed) return;

//     const prevContacts = contacts;
//     const nextContacts = contacts.filter((c) => c.id !== contact.id);

//     setFeedback(null);
//     setContacts(nextContacts);
//     writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//       contacts: nextContacts,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: nextContacts,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setContacts(prevContacts);
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: prevContacts,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus kontak."),
//       });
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
//     if (typeFilter) params.contact_type = typeFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data kontak."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Buku
//             Kontak
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data Pelanggan (Customer) dan Pemasok (Supplier)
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Tambah Kontak
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         {/* FILTER & PENCARIAN REAL-TIME 0ms */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={typeFilter}
//                 onChange={(e) => setTypeFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">Semua Tipe</option>
//                 <option value="Customer">Customer</option>
//                 <option value="Supplier">Supplier</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Cari nama, telp, email, alamat (real-time)..."
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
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
//                   {contacts.length}
//                 </b>{" "}
//                 kontak
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {CONTACT_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {CONTACT_COL_LABELS[col]}:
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
//                       Urut: {CONTACT_COL_LABELS[sortConfig.key]} (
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
//                 <th className="p-4 w-12 text-center font-semibold">No</th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Kontak"
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <TextColumnHeader
//                     label="Tipe"
//                     colKey="type"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.type}
//                     isOpen={openFilterCol?.key === "type"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="No. Telepon"
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Email"
//                     colKey="email"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.email}
//                     isOpen={openFilterCol?.key === "email"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-64">
//                   <TextColumnHeader
//                     label="Alamat"
//                     colKey="address"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.address}
//                     isOpen={openFilterCol?.key === "address"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-24 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedContacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada kontak yang cocok dengan pencarian atau filter."
//                       : "Kontak tidak ditemukan."}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedContacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {startIdx + index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title="Hubungi via WhatsApp"
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus"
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

//         {/* PAGINATION (0ms CLIENT-SIDE) */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{fromItem}</b>–<b>{toItem}</b> dari{" "}
//               <b>{totalFiltered}</b> kontak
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
//         columnLabels={CONTACT_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Kontak" : "Tambah Kontak Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Nama Kontak
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder="Nama Perusahaan / Perorangan"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tipe Kontak
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option value="Customer">Customer (Pelanggan)</option>
//                       <option value="Supplier">Supplier (Pemasok)</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       No. Telepon / WA (Opsional)
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Email (Opsional)
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder="email@contoh.com"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Alamat Lengkap
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder="Alamat jalan, kota, provinsi..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Kontak"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW DAFTAR KONTAK */}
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
//                     <th className="border border-slate-800 p-2 text-center w-48">
//                       Nama Kontak
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-24">
//                       Tipe
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-32">
//                       No. Telepon
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center w-40">
//                       Email
//                     </th>
//                     <th className="border border-slate-800 p-2 text-center">
//                       Alamat Lengkap
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.contacts.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="border border-slate-800 p-4 text-center"
//                       >
//                         Tidak ada data kontak ditemukan.
//                       </td>
//                     </tr>
//                   ) : (
//                     printData.contacts.map((c, idx) => (
//                       <tr key={c.id}>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {idx + 1}
//                         </td>
//                         <td className="border border-slate-800 p-2 font-bold">
//                           {c.name}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-center">
//                           {c.type}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.phone || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.email || "-"}
//                         </td>
//                         <td className="border border-slate-800 p-2">
//                           {c.address || "-"}
//                         </td>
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

// // src/pages/ContactPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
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
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   contacts: ContactRow[];
// };

// type ContactPageCache = {
//   contacts: ContactRow[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContactTextCol = "name" | "type" | "phone" | "email" | "address";

// const CONTACT_TEXT_COLS: readonly ContactTextCol[] = [
//   "name",
//   "type",
//   "phone",
//   "email",
//   "address",
// ];

// const CONTACT_COL_LABELS: Record<ContactTextCol, string> = {
//   name: "Nama Kontak",
//   type: "Tipe",
//   phone: "No. Telepon",
//   email: "Email",
//   address: "Alamat",
// };

// const CACHE_PREFIX = "bmp_contacts_v1_";
// const ALL_CONTACTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildContactReportHtml = (data: ExportPrintPayload): string => {
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const rowsHtml =
//     data.contacts.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px;">Tidak ada data kontak ditemukan.</td></tr>`
//       : data.contacts
//           .map(
//             (c, idx) => `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="bold">${escapeHtml(c.name)}</td>
//                 <td class="center">${escapeHtml(c.type)}</td>
//                 <td>${escapeHtml(c.phone || "-")}</td>
//                 <td>${escapeHtml(c.email || "-")}</td>
//                 <td>${escapeHtml(c.address || "-")}</td>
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
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 6px 8px; vertical-align: top; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; text-align: center; }
//     .center { text-align: center; }
//     .bold { font-weight: bold; }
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
//         <th style="width: 38px;">No.</th>
//         <th style="width: 190px;">Nama Kontak</th>
//         <th style="width: 85px;">Tipe</th>
//         <th style="width: 120px;">No. Telepon</th>
//         <th style="width: 160px;">Email</th>
//         <th>Alamat Lengkap</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printContactReportDirect = (data: ExportPrintPayload) => {
//   const html = buildContactReportHtml(data);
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
//   document.title = data.reportName || "Daftar Buku Kontak";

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

// export default function ContactPage() {
//   const initialCacheRef = useRef<ContactPageCache | null>(
//     readSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY)
//   );

//   const [contacts, setContacts] = useState<ContactRow[]>(
//     () => initialCacheRef.current?.contacts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   // Filter, Real-time 0ms Search, Per-Column Filter/Sort & Client Pagination
//   const [typeFilter, setTypeFilter] = useState("");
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
//   } = useTableColumnControls<ContactTextCol, ContactTextCol>(CONTACT_TEXT_COLS);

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

//   // Modal Create / Edit
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   // Tarik seluruh kontak ke memori (SWR) agar search & filter kolom 0ms lintas semua halaman
//   const fetchContacts = useCallback(async (forceRefresh = false) => {
//     try {
//       const firstParams: Record<string, string | number> = { page: 1 };
//       if (forceRefresh) firstParams.refresh = 1;

//       const firstRes = await api.get("/contacts", { params: firstParams });
//       const d = firstRes.data?.data;

//       let allContacts: ContactRow[] = d?.contacts ?? [];
//       const nextPermissions = d?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       };
//       const lastPage = Number(d?.pagination?.last_page ?? 1);

//       // Tampilkan halaman 1 segera
//       setContacts(allContacts);
//       setPermissions(nextPermissions);
//       setLoading(false);

//       // Jika backend memaginasi lebih dari 1 halaman, gabungkan sisanya secara paralel
//       if (lastPage > 1) {
//         const cappedLast = Math.min(lastPage, 25);
//         const pageNumbers = Array.from(
//           { length: cappedLast - 1 },
//           (_, i) => i + 2
//         );
//         const restResponses = await Promise.all(
//           pageNumbers.map((p) =>
//             api.get("/contacts", {
//               params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//             })
//           )
//         );

//         const seen = new Set(allContacts.map((c) => c.id));
//         const merged = [...allContacts];
//         for (const r of restResponses) {
//           const rows: ContactRow[] = r.data?.data?.contacts ?? [];
//           for (const row of rows) {
//             if (!seen.has(row.id)) {
//               seen.add(row.id);
//               merged.push(row);
//             }
//           }
//         }
//         allContacts = merged;
//         setContacts(allContacts);
//       }

//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: allContacts,
//         permissions: nextPermissions,
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data kontak."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchContacts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchContacts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchContacts]);

//   useEffect(() => {
//     setPage(1);
//   }, [typeFilter, search, columnFilters, sortConfig]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_inventory_");
//   };

//   const extractTextCol = useCallback(
//     (c: ContactRow, col: ContactTextCol): string => String(c[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(contacts, CONTACT_TEXT_COLS, extractTextCol),
//     [contacts, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedContacts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = contacts.filter((c) => {
//       if (typeFilter && c.type !== typeFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           c.name,
//           c.type,
//           c.phone || "",
//           c.email || "",
//           c.address || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       for (const col of CONTACT_TEXT_COLS) {
//         if (!matchesTextColumnFilter(c[col], columnFilters[col])) return false;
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
//   }, [contacts, typeFilter, search, columnFilters, sortConfig, extractTextCol]);

//   // Paginasi Client-Side 0ms
//   const totalFiltered = displayedContacts.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedContacts = displayedContacts.slice(
//     startIdx,
//     startIdx + PER_PAGE
//   );
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     typeFilter !== "" ||
//     search.trim() !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil disimpan.",
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchContacts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data kontak."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika kontak masih terikat transaksi SO/PO)
//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = window.confirm(
//       `Yakin ingin menghapus "${contact.name}" dari Buku Kontak?\nTransaksi lampau (SO/PO) atas nama kontak ini tidak akan ikut terhapus.`
//     );
//     if (!confirmed) return;

//     const prevContacts = contacts;
//     const nextContacts = contacts.filter((c) => c.id !== contact.id);

//     setFeedback(null);
//     setContacts(nextContacts);
//     writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//       contacts: nextContacts,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Kontak berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: nextContacts,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setContacts(prevContacts);
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: prevContacts,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus kontak."),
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
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (typeFilter) params.contact_type = typeFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printContactReportDirect(d);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor data kontak."),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Buku
//             Kontak
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data Pelanggan (Customer) dan Pemasok (Supplier)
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Tambah Kontak
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         {/* FILTER & PENCARIAN REAL-TIME 0ms */}
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={typeFilter}
//                 onChange={(e) => setTypeFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">Semua Tipe</option>
//                 <option value="Customer">Customer</option>
//                 <option value="Supplier">Supplier</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Cari nama, telp, email, alamat (real-time)..."
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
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
//                   {contacts.length}
//                 </b>{" "}
//                 kontak
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {CONTACT_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {CONTACT_COL_LABELS[col]}:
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
//                       Urut: {CONTACT_COL_LABELS[sortConfig.key]} (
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
//                 <th className="p-4 w-12 text-center font-semibold">No</th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Kontak"
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <TextColumnHeader
//                     label="Tipe"
//                     colKey="type"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.type}
//                     isOpen={openFilterCol?.key === "type"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="No. Telepon"
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Email"
//                     colKey="email"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.email}
//                     isOpen={openFilterCol?.key === "email"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-64">
//                   <TextColumnHeader
//                     label="Alamat"
//                     colKey="address"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.address}
//                     isOpen={openFilterCol?.key === "address"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-24 font-semibold">Aksi</th>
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedContacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada kontak yang cocok dengan pencarian atau filter."
//                       : "Kontak tidak ditemukan."}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedContacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {startIdx + index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title="Hubungi via WhatsApp"
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Edit"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title="Hapus"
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

//         {/* PAGINATION (0ms CLIENT-SIDE) */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               Menampilkan <b>{fromItem}</b>–<b>{toItem}</b> dari{" "}
//               <b>{totalFiltered}</b> kontak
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
//         columnLabels={CONTACT_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Kontak" : "Tambah Kontak Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Nama Kontak
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder="Nama Perusahaan / Perorangan"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Tipe Kontak
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option value="Customer">Customer (Pelanggan)</option>
//                       <option value="Supplier">Supplier (Pemasok)</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       No. Telepon / WA (Opsional)
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Email (Opsional)
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder="email@contoh.com"
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       Alamat Lengkap
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder="Alamat jalan, kota, provinsi..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Kontak"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ContactPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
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
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   contacts: ContactRow[];
// };

// type ContactPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   defaultTitle: string;
//   printedAt: string;
//   printEmpty: string;
//   colNo: string;
//   colName: string;
//   colType: string;
//   colPhone: string;
//   colEmail: string;
//   colFullAddress: string;
// };

// type ContactPageCache = {
//   contacts: ContactRow[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContactTextCol = "name" | "type" | "phone" | "email" | "address";

// const CONTACT_TEXT_COLS: readonly ContactTextCol[] = [
//   "name",
//   "type",
//   "phone",
//   "email",
//   "address",
// ];

// const CACHE_PREFIX = "bmp_contacts_v1_";
// const ALL_CONTACTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildContactReportHtml = (
//   data: ExportPrintPayload,
//   labels: ContactPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const rowsHtml =
//     data.contacts.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px;">${escapeHtml(
//           labels.printEmpty
//         )}</td></tr>`
//       : data.contacts
//           .map(
//             (c, idx) => `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="bold">${escapeHtml(c.name)}</td>
//                 <td class="center">${escapeHtml(c.type)}</td>
//                 <td>${escapeHtml(c.phone || "-")}</td>
//                 <td>${escapeHtml(c.email || "-")}</td>
//                 <td>${escapeHtml(c.address || "-")}</td>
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
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 6px 8px; vertical-align: top; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; text-align: center; }
//     .center { text-align: center; }
//     .bold { font-weight: bold; }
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
//         <th style="width: 38px;">${escapeHtml(labels.colNo)}.</th>
//         <th style="width: 190px;">${escapeHtml(labels.colName)}</th>
//         <th style="width: 85px;">${escapeHtml(labels.colType)}</th>
//         <th style="width: 120px;">${escapeHtml(labels.colPhone)}</th>
//         <th style="width: 160px;">${escapeHtml(labels.colEmail)}</th>
//         <th>${escapeHtml(labels.colFullAddress)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printContactReportDirect = (
//   data: ExportPrintPayload,
//   labels: ContactPrintLabels
// ) => {
//   const html = buildContactReportHtml(data, labels);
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

// export default function ContactPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const colLabels = useMemo<Record<ContactTextCol, string>>(
//     () => ({
//       name: t("contacts.colName"),
//       type: t("contacts.colType"),
//       phone: t("contacts.colPhone"),
//       email: t("contacts.colEmail"),
//       address: t("contacts.colAddress"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ContactPageCache | null>(
//     readSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY)
//   );

//   const [contacts, setContacts] = useState<ContactRow[]>(
//     () => initialCacheRef.current?.contacts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [typeFilter, setTypeFilter] = useState("");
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
//   } = useTableColumnControls<ContactTextCol, ContactTextCol>(CONTACT_TEXT_COLS);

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
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   const fetchContacts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const firstParams: Record<string, string | number> = { page: 1 };
//         if (forceRefresh) firstParams.refresh = 1;

//         const firstRes = await api.get("/contacts", { params: firstParams });
//         const d = firstRes.data?.data;

//         let allContacts: ContactRow[] = d?.contacts ?? [];
//         const nextPermissions = d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         };
//         const lastPage = Number(d?.pagination?.last_page ?? 1);

//         setContacts(allContacts);
//         setPermissions(nextPermissions);
//         setLoading(false);

//         if (lastPage > 1) {
//           const cappedLast = Math.min(lastPage, 25);
//           const pageNumbers = Array.from(
//             { length: cappedLast - 1 },
//             (_, i) => i + 2
//           );
//           const restResponses = await Promise.all(
//             pageNumbers.map((p) =>
//               api.get("/contacts", {
//                 params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//               })
//             )
//           );

//           const seen = new Set(allContacts.map((c) => c.id));
//           const merged = [...allContacts];
//           for (const r of restResponses) {
//             const rows: ContactRow[] = r.data?.data?.contacts ?? [];
//             for (const row of rows) {
//               if (!seen.has(row.id)) {
//                 seen.add(row.id);
//                 merged.push(row);
//               }
//             }
//           }
//           allContacts = merged;
//           setContacts(allContacts);
//         }

//         writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//           contacts: allContacts,
//           permissions: nextPermissions,
//         });
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("contacts.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchContacts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchContacts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchContacts]);

//   useEffect(() => {
//     setPage(1);
//   }, [typeFilter, search, columnFilters, sortConfig]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_inventory_");
//   };

//   const extractTextCol = useCallback(
//     (c: ContactRow, col: ContactTextCol): string => String(c[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(contacts, CONTACT_TEXT_COLS, extractTextCol),
//     [contacts, extractTextCol]
//   );

//   const displayedContacts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = contacts.filter((c) => {
//       if (typeFilter && c.type !== typeFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           c.name,
//           c.type,
//           c.phone || "",
//           c.email || "",
//           c.address || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       for (const col of CONTACT_TEXT_COLS) {
//         if (!matchesTextColumnFilter(c[col], columnFilters[col])) return false;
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
//   }, [contacts, typeFilter, search, columnFilters, sortConfig, extractTextCol]);

//   const totalFiltered = displayedContacts.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedContacts = displayedContacts.slice(
//     startIdx,
//     startIdx + PER_PAGE
//   );
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     typeFilter !== "" ||
//     search.trim() !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("contacts.saveSuccess"),
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchContacts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("contacts.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = window.confirm(
//       t("contacts.confirmDelete", { name: contact.name })
//     );
//     if (!confirmed) return;

//     const prevContacts = contacts;
//     const nextContacts = contacts.filter((c) => c.id !== contact.id);

//     setFeedback(null);
//     setContacts(nextContacts);
//     writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//       contacts: nextContacts,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("contacts.deleteSuccess"),
//       });
//       invalidateDependentSwr();
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: nextContacts,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setContacts(prevContacts);
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: prevContacts,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("contacts.errDelete")),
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
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (typeFilter) params.contact_type = typeFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printContactReportDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             defaultTitle: t("contacts.printDefaultTitle"),
//             printedAt: t("contacts.printedAt"),
//             printEmpty: t("contacts.printEmpty"),
//             colNo: t("contacts.colNo"),
//             colName: t("contacts.colName"),
//             colType: t("contacts.colType"),
//             colPhone: t("contacts.colPhone"),
//             colEmail: t("contacts.colEmail"),
//             colFullAddress: t("contacts.colFullAddress"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("contacts.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("contacts.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("contacts.subtitle")}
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
//               {exporting ? t("contacts.preparing") : t("contacts.exportBtn")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("contacts.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("contacts.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("contacts.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> {t("contacts.addBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={typeFilter}
//                 onChange={(e) => setTypeFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">{t("contacts.allTypes")}</option>
//                 <option value="Customer">{t("contacts.typeCustomer")}</option>
//                 <option value="Supplier">{t("contacts.typeSupplier")}</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder={t("contacts.searchPlaceholder")}
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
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
//                   {t("contacts.resetFilter")}
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("contacts.showingCount", {
//                   shown: totalFiltered,
//                   total: contacts.length,
//                 })}
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {CONTACT_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("contacts.startsWith")} "${f.firstLetter}"`}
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
//                       {t("contacts.sortPrefix")} {colLabels[sortConfig.key]} (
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
//                 <th className="p-4 w-12 text-center font-semibold">
//                   {t("contacts.colNo")}
//                 </th>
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
//                   <TextColumnHeader
//                     label={colLabels.type}
//                     colKey="type"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.type}
//                     isOpen={openFilterCol?.key === "type"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.phone}
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.email}
//                     colKey="email"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.email}
//                     isOpen={openFilterCol?.key === "email"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-64">
//                   <TextColumnHeader
//                     label={colLabels.address}
//                     colKey="address"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.address}
//                     isOpen={openFilterCol?.key === "address"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-24 font-semibold">
//                   {t("contacts.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedContacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("contacts.emptyFiltered")
//                       : t("contacts.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedContacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {startIdx + index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title={t("contacts.whatsappTitle")}
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("contacts.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("contacts.deleteTitle")}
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

//         {/* PAGINATION */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               {t("contacts.paginationInfo", {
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
//                 <ChevronLeft className="w-4 h-4" /> {t("contacts.prev")}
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
//                 {t("contacts.next")} <ChevronRight className="w-4 h-4" />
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

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("contacts.modalEditTitle")
//                   : t("contacts.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelName")}
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder={t("contacts.namePlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelType")}
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option value="Customer">
//                         {t("contacts.typeCustomerOpt")}
//                       </option>
//                       <option value="Supplier">
//                         {t("contacts.typeSupplierOpt")}
//                       </option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelPhone")}
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelEmail")}
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder={t("contacts.emailPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelAddress")}
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder={t("contacts.addressPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("contacts.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("contacts.saving") : t("contacts.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ContactPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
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
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type TaxIdType = "NIK" | "NPWP";

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   tax_id_type?: TaxIdType | null;
//   tax_id_number?: string | null;
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   contacts: ContactRow[];
// };

// type ContactPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   defaultTitle: string;
//   printedAt: string;
//   printEmpty: string;
//   colNo: string;
//   colName: string;
//   colType: string;
//   colTaxId: string;
//   colPhone: string;
//   colEmail: string;
//   colFullAddress: string;
// };

// type ContactPageCache = {
//   contacts: ContactRow[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContactTextCol = "name" | "type" | "tax_id" | "phone" | "email" | "address";

// const CONTACT_TEXT_COLS: readonly ContactTextCol[] = [
//   "name",
//   "type",
//   "tax_id",
//   "phone",
//   "email",
//   "address",
// ];

// const CACHE_PREFIX = "bmp_contacts_v2_";
// const ALL_CONTACTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const formatTaxIdDisplay = (c: ContactRow): string => {
//   const num = (c.tax_id_number || "").trim();
//   if (!num) return "";
//   const label = c.tax_id_type === "NIK" ? "NIK" : "NPWP";
//   return `${label}: ${num}`;
// };

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildContactReportHtml = (
//   data: ExportPrintPayload,
//   labels: ContactPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const rowsHtml =
//     data.contacts.length === 0
//       ? `<tr><td colspan="7" class="center" style="padding: 16px;">${escapeHtml(
//           labels.printEmpty
//         )}</td></tr>`
//       : data.contacts
//           .map(
//             (c, idx) => `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="bold">${escapeHtml(c.name)}</td>
//                 <td class="center">${escapeHtml(c.type)}</td>
//                 <td>${escapeHtml(formatTaxIdDisplay(c) || "-")}</td>
//                 <td>${escapeHtml(c.phone || "-")}</td>
//                 <td>${escapeHtml(c.email || "-")}</td>
//                 <td>${escapeHtml(c.address || "-")}</td>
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
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 6px 8px; vertical-align: top; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; text-align: center; }
//     .center { text-align: center; }
//     .bold { font-weight: bold; }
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
//         <th style="width: 36px;">${escapeHtml(labels.colNo)}.</th>
//         <th style="width: 175px;">${escapeHtml(labels.colName)}</th>
//         <th style="width: 78px;">${escapeHtml(labels.colType)}</th>
//         <th style="width: 155px;">${escapeHtml(labels.colTaxId)}</th>
//         <th style="width: 110px;">${escapeHtml(labels.colPhone)}</th>
//         <th style="width: 145px;">${escapeHtml(labels.colEmail)}</th>
//         <th>${escapeHtml(labels.colFullAddress)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printContactReportDirect = (
//   data: ExportPrintPayload,
//   labels: ContactPrintLabels
// ) => {
//   const html = buildContactReportHtml(data, labels);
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

// export default function ContactPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const colLabels = useMemo<Record<ContactTextCol, string>>(
//     () => ({
//       name: t("contacts.colName"),
//       type: t("contacts.colType"),
//       tax_id: t("contacts.colTaxId"),
//       phone: t("contacts.colPhone"),
//       email: t("contacts.colEmail"),
//       address: t("contacts.colAddress"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ContactPageCache | null>(
//     readSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY)
//   );

//   const [contacts, setContacts] = useState<ContactRow[]>(
//     () => initialCacheRef.current?.contacts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [typeFilter, setTypeFilter] = useState("");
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
//   } = useTableColumnControls<ContactTextCol, ContactTextCol>(CONTACT_TEXT_COLS);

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
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formTaxIdType, setFormTaxIdType] = useState<TaxIdType>("NPWP");
//   const [formTaxIdNumber, setFormTaxIdNumber] = useState("");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   const fetchContacts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const firstParams: Record<string, string | number> = { page: 1 };
//         if (forceRefresh) firstParams.refresh = 1;

//         const firstRes = await api.get("/contacts", { params: firstParams });
//         const d = firstRes.data?.data;

//         let allContacts: ContactRow[] = d?.contacts ?? [];
//         const nextPermissions = d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         };
//         const lastPage = Number(d?.pagination?.last_page ?? 1);

//         setContacts(allContacts);
//         setPermissions(nextPermissions);
//         setLoading(false);

//         if (lastPage > 1) {
//           const cappedLast = Math.min(lastPage, 25);
//           const pageNumbers = Array.from(
//             { length: cappedLast - 1 },
//             (_, i) => i + 2
//           );
//           const restResponses = await Promise.all(
//             pageNumbers.map((p) =>
//               api.get("/contacts", {
//                 params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//               })
//             )
//           );

//           const seen = new Set(allContacts.map((c) => c.id));
//           const merged = [...allContacts];
//           for (const r of restResponses) {
//             const rows: ContactRow[] = r.data?.data?.contacts ?? [];
//             for (const row of rows) {
//               if (!seen.has(row.id)) {
//                 seen.add(row.id);
//                 merged.push(row);
//               }
//             }
//           }
//           allContacts = merged;
//           setContacts(allContacts);
//         }

//         writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//           contacts: allContacts,
//           permissions: nextPermissions,
//         });
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("contacts.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchContacts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchContacts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchContacts]);

//   useEffect(() => {
//     setPage(1);
//   }, [typeFilter, search, columnFilters, sortConfig]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_inventory_");
//   };

//   const extractTextCol = useCallback(
//     (c: ContactRow, col: ContactTextCol): string => {
//       if (col === "tax_id") return formatTaxIdDisplay(c);
//       return String(c[col] ?? "");
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(contacts, CONTACT_TEXT_COLS, extractTextCol),
//     [contacts, extractTextCol]
//   );

//   const displayedContacts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = contacts.filter((c) => {
//       if (typeFilter && c.type !== typeFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           c.name,
//           c.type,
//           formatTaxIdDisplay(c),
//           c.tax_id_number || "",
//           c.phone || "",
//           c.email || "",
//           c.address || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       for (const col of CONTACT_TEXT_COLS) {
//         const val = extractTextCol(c, col);
//         if (!matchesTextColumnFilter(val, columnFilters[col])) return false;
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
//   }, [contacts, typeFilter, search, columnFilters, sortConfig, extractTextCol]);

//   const totalFiltered = displayedContacts.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedContacts = displayedContacts.slice(
//     startIdx,
//     startIdx + PER_PAGE
//   );
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     typeFilter !== "" ||
//     search.trim() !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormTaxIdType("NPWP");
//     setFormTaxIdNumber("");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormTaxIdType(contact.tax_id_type === "NIK" ? "NIK" : "NPWP");
//     setFormTaxIdNumber(contact.tax_id_number || "");
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const trimmedTaxNum = formTaxIdNumber.trim();
//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       tax_id_type: trimmedTaxNum ? formTaxIdType : null,
//       tax_id_number: trimmedTaxNum || null,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("contacts.saveSuccess"),
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchContacts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("contacts.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = window.confirm(
//       t("contacts.confirmDelete", { name: contact.name })
//     );
//     if (!confirmed) return;

//     const prevContacts = contacts;
//     const nextContacts = contacts.filter((c) => c.id !== contact.id);

//     setFeedback(null);
//     setContacts(nextContacts);
//     writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//       contacts: nextContacts,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("contacts.deleteSuccess"),
//       });
//       invalidateDependentSwr();
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: nextContacts,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setContacts(prevContacts);
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: prevContacts,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("contacts.errDelete")),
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
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (typeFilter) params.contact_type = typeFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printContactReportDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             defaultTitle: t("contacts.printDefaultTitle"),
//             printedAt: t("contacts.printedAt"),
//             printEmpty: t("contacts.printEmpty"),
//             colNo: t("contacts.colNo"),
//             colName: t("contacts.colName"),
//             colType: t("contacts.colType"),
//             colTaxId: t("contacts.colTaxId"),
//             colPhone: t("contacts.colPhone"),
//             colEmail: t("contacts.colEmail"),
//             colFullAddress: t("contacts.colFullAddress"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("contacts.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("contacts.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("contacts.subtitle")}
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
//               {exporting ? t("contacts.preparing") : t("contacts.exportBtn")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("contacts.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("contacts.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("contacts.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> {t("contacts.addBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={typeFilter}
//                 onChange={(e) => setTypeFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">{t("contacts.allTypes")}</option>
//                 <option value="Customer">{t("contacts.typeCustomer")}</option>
//                 <option value="Supplier">{t("contacts.typeSupplier")}</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder={t("contacts.searchPlaceholder")}
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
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
//                   {t("contacts.resetFilter")}
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("contacts.showingCount", {
//                   shown: totalFiltered,
//                   total: contacts.length,
//                 })}
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {CONTACT_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("contacts.startsWith")} "${f.firstLetter}"`}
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
//                       {t("contacts.sortPrefix")} {colLabels[sortConfig.key]} (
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
//           <table className="w-full text-left border-collapse min-w-[1040px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-12 text-center font-semibold">
//                   {t("contacts.colNo")}
//                 </th>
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
//                 <th className="p-4 w-32">
//                   <TextColumnHeader
//                     label={colLabels.type}
//                     colKey="type"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.type}
//                     isOpen={openFilterCol?.key === "type"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-52">
//                   <TextColumnHeader
//                     label={colLabels.tax_id}
//                     colKey="tax_id"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.tax_id}
//                     isOpen={openFilterCol?.key === "tax_id"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.phone}
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.email}
//                     colKey="email"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.email}
//                     isOpen={openFilterCol?.key === "email"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-60">
//                   <TextColumnHeader
//                     label={colLabels.address}
//                     colKey="address"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.address}
//                     isOpen={openFilterCol?.key === "address"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-24 font-semibold">
//                   {t("contacts.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedContacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("contacts.emptyFiltered")
//                       : t("contacts.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedContacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {startIdx + index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-xs whitespace-nowrap">
//                       {contact.tax_id_number ? (
//                         <div className="inline-flex items-center gap-1.5">
//                           <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[10px] border border-slate-200 dark:border-slate-600">
//                             {contact.tax_id_type === "NIK" ? "NIK" : "NPWP"}
//                           </span>
//                           <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
//                             {contact.tax_id_number}
//                           </span>
//                         </div>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title={t("contacts.whatsappTitle")}
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("contacts.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("contacts.deleteTitle")}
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

//         {/* PAGINATION */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               {t("contacts.paginationInfo", {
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
//                 <ChevronLeft className="w-4 h-4" /> {t("contacts.prev")}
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
//                 {t("contacts.next")} <ChevronRight className="w-4 h-4" />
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

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("contacts.modalEditTitle")
//                   : t("contacts.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelName")}
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder={t("contacts.namePlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelType")}
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option value="Customer">
//                         {t("contacts.typeCustomerOpt")}
//                       </option>
//                       <option value="Supplier">
//                         {t("contacts.typeSupplierOpt")}
//                       </option>
//                     </select>
//                   </div>

//                   {/* INPUT BEBAS NIK ATAU NPWP */}
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelTaxId")}
//                     </label>
//                     <div className="flex gap-2">
//                       <select
//                         value={formTaxIdType}
//                         onChange={(e) =>
//                           setFormTaxIdType(e.target.value as TaxIdType)
//                         }
//                         className="w-28 shrink-0 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-3 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                       >
//                         <option value="NPWP">NPWP</option>
//                         <option value="NIK">NIK</option>
//                       </select>
//                       <input
//                         type="text"
//                         maxLength={30}
//                         value={formTaxIdNumber}
//                         onChange={(e) => setFormTaxIdNumber(e.target.value)}
//                         placeholder={
//                           formTaxIdType === "NIK"
//                             ? t("contacts.nikPlaceholder")
//                             : t("contacts.npwpPlaceholder")
//                         }
//                         className="flex-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelPhone")}
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelEmail")}
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder={t("contacts.emailPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelAddress")}
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder={t("contacts.addressPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("contacts.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("contacts.saving") : t("contacts.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ContactPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Users,
//   Printer,
//   Plus,
//   Filter,
//   Search,
//   X,
//   Edit,
//   Trash2,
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
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";
// import {
//   swalSuccess,
//   swalError,
//   swalConfirmDelete,
// } from "../lib/swal";

// type TaxIdType = "NIK" | "NPWP";

// type ContactRow = {
//   id: number;
//   name: string;
//   type: "Customer" | "Supplier";
//   tax_id_type?: TaxIdType | null;
//   tax_id_number?: string | null;
//   phone?: string | null;
//   email?: string | null;
//   address?: string | null;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   contacts: ContactRow[];
// };

// type ContactPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   defaultTitle: string;
//   printedAt: string;
//   printEmpty: string;
//   colNo: string;
//   colName: string;
//   colType: string;
//   colTaxId: string;
//   colPhone: string;
//   colEmail: string;
//   colFullAddress: string;
// };

// type ContactPageCache = {
//   contacts: ContactRow[];
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContactTextCol = "name" | "type" | "tax_id" | "phone" | "email" | "address";

// const CONTACT_TEXT_COLS: readonly ContactTextCol[] = [
//   "name",
//   "type",
//   "tax_id",
//   "phone",
//   "email",
//   "address",
// ];

// const CACHE_PREFIX = "bmp_contacts_v2_";
// const ALL_CONTACTS_CACHE_KEY = `${CACHE_PREFIX}all`;
// const PER_PAGE = 15;

// const formatTaxIdDisplay = (c: ContactRow): string => {
//   const num = (c.tax_id_number || "").trim();
//   if (!num) return "";
//   const label = c.tax_id_type === "NIK" ? "NIK" : "NPWP";
//   return `${label}: ${num}`;
// };

// const toWhatsAppUrl = (phone: string) => {
//   let clean = phone.replace(/[^0-9]/g, "");
//   if (clean.startsWith("0")) {
//     clean = "62" + clean.slice(1);
//   }
//   return `https://wa.me/${clean}`;
// };

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildContactReportHtml = (
//   data: ExportPrintPayload,
//   labels: ContactPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const rowsHtml =
//     data.contacts.length === 0
//       ? `<tr><td colspan="7" class="center" style="padding: 16px;">${escapeHtml(
//           labels.printEmpty
//         )}</td></tr>`
//       : data.contacts
//           .map(
//             (c, idx) => `
//               <tr>
//                 <td class="center">${idx + 1}</td>
//                 <td class="bold">${escapeHtml(c.name)}</td>
//                 <td class="center">${escapeHtml(c.type)}</td>
//                 <td>${escapeHtml(formatTaxIdDisplay(c) || "-")}</td>
//                 <td>${escapeHtml(c.phone || "-")}</td>
//                 <td>${escapeHtml(c.email || "-")}</td>
//                 <td>${escapeHtml(c.address || "-")}</td>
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
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 6px 8px; vertical-align: top; }
//     th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; text-align: center; }
//     .center { text-align: center; }
//     .bold { font-weight: bold; }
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
//         <th style="width: 36px;">${escapeHtml(labels.colNo)}.</th>
//         <th style="width: 175px;">${escapeHtml(labels.colName)}</th>
//         <th style="width: 78px;">${escapeHtml(labels.colType)}</th>
//         <th style="width: 155px;">${escapeHtml(labels.colTaxId)}</th>
//         <th style="width: 110px;">${escapeHtml(labels.colPhone)}</th>
//         <th style="width: 145px;">${escapeHtml(labels.colEmail)}</th>
//         <th>${escapeHtml(labels.colFullAddress)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printContactReportDirect = (
//   data: ExportPrintPayload,
//   labels: ContactPrintLabels
// ) => {
//   const html = buildContactReportHtml(data, labels);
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

// export default function ContactPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const colLabels = useMemo<Record<ContactTextCol, string>>(
//     () => ({
//       name: t("contacts.colName"),
//       type: t("contacts.colType"),
//       tax_id: t("contacts.colTaxId"),
//       phone: t("contacts.colPhone"),
//       email: t("contacts.colEmail"),
//       address: t("contacts.colAddress"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ContactPageCache | null>(
//     readSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY)
//   );

//   const [contacts, setContacts] = useState<ContactRow[]>(
//     () => initialCacheRef.current?.contacts ?? []
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [typeFilter, setTypeFilter] = useState("");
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
//   } = useTableColumnControls<ContactTextCol, ContactTextCol>(CONTACT_TEXT_COLS);

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);

//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formName, setFormName] = useState("");
//   const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
//   const [formTaxIdType, setFormTaxIdType] = useState<TaxIdType>("NPWP");
//   const [formTaxIdNumber, setFormTaxIdNumber] = useState("");
//   const [formPhone, setFormPhone] = useState("");
//   const [formEmail, setFormEmail] = useState("");
//   const [formAddress, setFormAddress] = useState("");

//   const fetchContacts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const firstParams: Record<string, string | number> = { page: 1 };
//         if (forceRefresh) firstParams.refresh = 1;

//         const firstRes = await api.get("/contacts", { params: firstParams });
//         const d = firstRes.data?.data;

//         let allContacts: ContactRow[] = d?.contacts ?? [];
//         const nextPermissions = d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         };
//         const lastPage = Number(d?.pagination?.last_page ?? 1);

//         setContacts(allContacts);
//         setPermissions(nextPermissions);
//         setLoading(false);

//         if (lastPage > 1) {
//           const cappedLast = Math.min(lastPage, 25);
//           const pageNumbers = Array.from(
//             { length: cappedLast - 1 },
//             (_, i) => i + 2
//           );
//           const restResponses = await Promise.all(
//             pageNumbers.map((p) =>
//               api.get("/contacts", {
//                 params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
//               })
//             )
//           );

//           const seen = new Set(allContacts.map((c) => c.id));
//           const merged = [...allContacts];
//           for (const r of restResponses) {
//             const rows: ContactRow[] = r.data?.data?.contacts ?? [];
//             for (const row of rows) {
//               if (!seen.has(row.id)) {
//                 seen.add(row.id);
//                 merged.push(row);
//               }
//             }
//           }
//           allContacts = merged;
//           setContacts(allContacts);
//         }

//         writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//           contacts: allContacts,
//           permissions: nextPermissions,
//         });
//       } catch (err) {
//         void swalError(extractApiError(err, t("contacts.errLoad")), { isEn });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t, isEn]
//   );

//   useEffect(() => {
//     fetchContacts(false);
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchContacts(true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchContacts]);

//   useEffect(() => {
//     setPage(1);
//   }, [typeFilter, search, columnFilters, sortConfig]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix(CACHE_PREFIX);
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_inventory_");
//   };

//   const extractTextCol = useCallback(
//     (c: ContactRow, col: ContactTextCol): string => {
//       if (col === "tax_id") return formatTaxIdDisplay(c);
//       return String(c[col] ?? "");
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(contacts, CONTACT_TEXT_COLS, extractTextCol),
//     [contacts, extractTextCol]
//   );

//   const displayedContacts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = contacts.filter((c) => {
//       if (typeFilter && c.type !== typeFilter) return false;

//       if (q !== "") {
//         const haystack = [
//           c.name,
//           c.type,
//           formatTaxIdDisplay(c),
//           c.tax_id_number || "",
//           c.phone || "",
//           c.email || "",
//           c.address || "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       for (const col of CONTACT_TEXT_COLS) {
//         const val = extractTextCol(c, col);
//         if (!matchesTextColumnFilter(val, columnFilters[col])) return false;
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
//   }, [contacts, typeFilter, search, columnFilters, sortConfig, extractTextCol]);

//   const totalFiltered = displayedContacts.length;
//   const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
//   const safePage = Math.min(page, lastPage);
//   const startIdx = (safePage - 1) * PER_PAGE;
//   const paginatedContacts = displayedContacts.slice(
//     startIdx,
//     startIdx + PER_PAGE
//   );
//   const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
//   const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

//   const hasAnyFilterOrSort =
//     typeFilter !== "" ||
//     search.trim() !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const handleResetFilters = () => {
//     setTypeFilter("");
//     setSearch("");
//     resetAllColumnControls();
//     setPage(1);
//   };

//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormName("");
//     setFormType("Customer");
//     setFormTaxIdType("NPWP");
//     setFormTaxIdNumber("");
//     setFormPhone("");
//     setFormEmail("");
//     setFormAddress("");
//     setShowModal(true);
//   };

//   const openEditModal = (contact: ContactRow) => {
//     setEditingId(contact.id);
//     setFormName(contact.name);
//     setFormType(contact.type);
//     setFormTaxIdType(contact.tax_id_type === "NIK" ? "NIK" : "NPWP");
//     setFormTaxIdNumber(contact.tax_id_number || "");
//     setFormPhone(contact.phone || "");
//     setFormEmail(contact.email || "");
//     setFormAddress(contact.address || "");
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);

//     const trimmedTaxNum = formTaxIdNumber.trim();
//     const payload = {
//       name: formName.trim(),
//       type: formType,
//       tax_id_type: trimmedTaxNum ? formTaxIdType : null,
//       tax_id_number: trimmedTaxNum || null,
//       phone: formPhone.trim() || null,
//       email: formEmail.trim() || null,
//       address: formAddress.trim() || null,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/contacts/${editingId}`, payload)
//         : await api.post("/contacts", payload);

//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchContacts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("contacts.saveSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       void swalError(extractApiError(err, t("contacts.errSave")), { isEn });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (contact: ContactRow) => {
//     const confirmed = await swalConfirmDelete({
//       title: isEn ? "Delete Contact?" : "Hapus Kontak?",
//       text: t("contacts.confirmDelete", { name: contact.name }),
//       isEn,
//     });
//     if (!confirmed) return;

//     const prevContacts = contacts;
//     const nextContacts = contacts.filter((c) => c.id !== contact.id);

//     setContacts(nextContacts);
//     writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//       contacts: nextContacts,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/contacts/${contact.id}`);
//       invalidateDependentSwr();
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: nextContacts,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));

//       void swalSuccess(res.data?.message || t("contacts.deleteSuccess"), {
//         isEn,
//       });
//     } catch (err) {
//       setContacts(prevContacts);
//       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
//         contacts: prevContacts,
//         permissions,
//       });
//       void swalError(extractApiError(err, t("contacts.errDelete")), { isEn });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     const params: Record<string, string> = {
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (typeFilter) params.contact_type = typeFilter;
//     if (search.trim()) params.search = search.trim();

//     try {
//       if (format === "csv") {
//         const res = await api.get("/contacts/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kontak_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);

//         void swalSuccess(
//           isEn
//             ? "Contacts Excel file downloaded."
//             : "File Excel daftar kontak berhasil diunduh.",
//           { isEn }
//         );
//       } else {
//         const res = await api.get("/contacts/export", { params });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printContactReportDirect(d, {
//             lang: isEn ? "en" : "id",
//             dateLocale,
//             defaultTitle: t("contacts.printDefaultTitle"),
//             printedAt: t("contacts.printedAt"),
//             printEmpty: t("contacts.printEmpty"),
//             colNo: t("contacts.colNo"),
//             colName: t("contacts.colName"),
//             colType: t("contacts.colType"),
//             colTaxId: t("contacts.colTaxId"),
//             colPhone: t("contacts.colPhone"),
//             colEmail: t("contacts.colEmail"),
//             colFullAddress: t("contacts.colFullAddress"),
//           });
//         }
//       }
//     } catch (err) {
//       void swalError(extractApiError(err, t("contacts.errExport")), { isEn });
//     } finally {
//       setExporting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("contacts.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("contacts.subtitle")}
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
//               {exporting ? t("contacts.preparing") : t("contacts.exportBtn")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("contacts.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("contacts.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("contacts.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("contacts.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> {t("contacts.addBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL KONTAK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
//             <div className="flex items-center gap-2">
//               <Filter className="w-4 h-4 text-slate-400 shrink-0" />
//               <select
//                 value={typeFilter}
//                 onChange={(e) => setTypeFilter(e.target.value)}
//                 className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="">{t("contacts.allTypes")}</option>
//                 <option value="Customer">{t("contacts.typeCustomer")}</option>
//                 <option value="Supplier">{t("contacts.typeSupplier")}</option>
//               </select>
//             </div>

//             <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
//               <div className="relative flex-1">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder={t("contacts.searchPlaceholder")}
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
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
//                   {t("contacts.resetFilter")}
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("contacts.showingCount", {
//                   shown: totalFiltered,
//                   total: contacts.length,
//                 })}
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {CONTACT_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("contacts.startsWith")} "${f.firstLetter}"`}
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
//                       {t("contacts.sortPrefix")} {colLabels[sortConfig.key]} (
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
//           <table className="w-full text-left border-collapse min-w-[1040px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-12 text-center font-semibold">
//                   {t("contacts.colNo")}
//                 </th>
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
//                 <th className="p-4 w-32">
//                   <TextColumnHeader
//                     label={colLabels.type}
//                     colKey="type"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.type}
//                     isOpen={openFilterCol?.key === "type"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-52">
//                   <TextColumnHeader
//                     label={colLabels.tax_id}
//                     colKey="tax_id"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.tax_id}
//                     isOpen={openFilterCol?.key === "tax_id"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.phone}
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.email}
//                     colKey="email"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.email}
//                     isOpen={openFilterCol?.key === "email"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-60">
//                   <TextColumnHeader
//                     label={colLabels.address}
//                     colKey="address"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.address}
//                     isOpen={openFilterCol?.key === "address"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-24 font-semibold">
//                   {t("contacts.colAction")}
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
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : paginatedContacts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("contacts.emptyFiltered")
//                       : t("contacts.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedContacts.map((contact, index) => (
//                   <tr
//                     key={contact.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
//                       {startIdx + index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {contact.name}
//                     </td>
//                     <td className="p-4 text-sm">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium border ${
//                           contact.type === "Customer"
//                             ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
//                             : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
//                         }`}
//                       >
//                         {contact.type}
//                       </span>
//                     </td>
//                     <td className="p-4 text-xs whitespace-nowrap">
//                       {contact.tax_id_number ? (
//                         <div className="inline-flex items-center gap-1.5">
//                           <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[10px] border border-slate-200 dark:border-slate-600">
//                             {contact.tax_id_type === "NIK" ? "NIK" : "NPWP"}
//                           </span>
//                           <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
//                             {contact.tax_id_number}
//                           </span>
//                         </div>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                       {contact.phone ? (
//                         <a
//                           href={toWhatsAppUrl(contact.phone)}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
//                           title={t("contacts.whatsappTitle")}
//                         >
//                           {contact.phone}
//                         </a>
//                       ) : (
//                         "-"
//                       )}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {contact.email || "-"}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
//                       title={contact.address || ""}
//                     >
//                       {contact.address || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1.5">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(contact)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title={t("contacts.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(contact)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                             title={t("contacts.deleteTitle")}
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

//         {/* PAGINATION */}
//         {lastPage > 1 && (
//           <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
//             <span className="text-slate-500 dark:text-slate-400">
//               {t("contacts.paginationInfo", {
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
//                 <ChevronLeft className="w-4 h-4" /> {t("contacts.prev")}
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
//                 {t("contacts.next")} <ChevronRight className="w-4 h-4" />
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

//       {/* MODAL TAMBAH / EDIT KONTAK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("contacts.modalEditTitle")
//                   : t("contacts.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSave}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-4">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelName")}
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       maxLength={150}
//                       value={formName}
//                       onChange={(e) => setFormName(e.target.value)}
//                       placeholder={t("contacts.namePlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelType")}
//                     </label>
//                     <select
//                       value={formType}
//                       onChange={(e) =>
//                         setFormType(e.target.value as "Customer" | "Supplier")
//                       }
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                       <option value="Customer">
//                         {t("contacts.typeCustomerOpt")}
//                       </option>
//                       <option value="Supplier">
//                         {t("contacts.typeSupplierOpt")}
//                       </option>
//                     </select>
//                   </div>

//                   {/* INPUT BEBAS NIK ATAU NPWP */}
//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelTaxId")}
//                     </label>
//                     <div className="flex gap-2">
//                       <select
//                         value={formTaxIdType}
//                         onChange={(e) =>
//                           setFormTaxIdType(e.target.value as TaxIdType)
//                         }
//                         className="w-28 shrink-0 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-3 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                       >
//                         <option value="NPWP">NPWP</option>
//                         <option value="NIK">NIK</option>
//                       </select>
//                       <input
//                         type="text"
//                         maxLength={30}
//                         value={formTaxIdNumber}
//                         onChange={(e) => setFormTaxIdNumber(e.target.value)}
//                         placeholder={
//                           formTaxIdType === "NIK"
//                             ? t("contacts.nikPlaceholder")
//                             : t("contacts.npwpPlaceholder")
//                         }
//                         className="flex-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelPhone")}
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={20}
//                       value={formPhone}
//                       onChange={(e) => setFormPhone(e.target.value)}
//                       placeholder="08..."
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelEmail")}
//                     </label>
//                     <input
//                       type="email"
//                       maxLength={100}
//                       value={formEmail}
//                       onChange={(e) => setFormEmail(e.target.value)}
//                       placeholder={t("contacts.emailPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>

//                   <div className="sm:col-span-2">
//                     <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("contacts.labelAddress")}
//                     </label>
//                     <textarea
//                       rows={3}
//                       value={formAddress}
//                       onChange={(e) => setFormAddress(e.target.value)}
//                       placeholder={t("contacts.addressPlaceholder")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("contacts.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("contacts.saving") : t("contacts.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ContactPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  Users,
  Printer,
  Plus,
  Filter,
  Search,
  X,
  Edit,
  Trash2,
  Save,
  ChevronLeft,
  ChevronRight,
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
import {
  swalSuccess,
  swalError,
  swalConfirmDelete,
} from "../lib/swal";

type TaxIdType = "NIK" | "NPWP";

type ContactRow = {
  id: number;
  name: string;
  type: "Customer" | "Supplier";
  tax_id_type?: TaxIdType | null;
  tax_id_number?: string | null;
  bank_account_number?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
};

type ExportPrintPayload = {
  reportName: string;
  contacts: ContactRow[];
};

type ContactPrintLabels = {
  lang: string;
  dateLocale: string;
  defaultTitle: string;
  printedAt: string;
  printEmpty: string;
  colNo: string;
  colName: string;
  colType: string;
  colTaxId: string;
  colBankAccount: string;
  colPhone: string;
  colEmail: string;
  colFullAddress: string;
};

type ContactPageCache = {
  contacts: ContactRow[];
  permissions: {
    can_create: boolean;
    can_update: boolean;
    can_delete: boolean;
  };
};

type ContactTextCol =
  | "name"
  | "type"
  | "tax_id"
  | "bank_account_number"
  | "phone"
  | "email"
  | "address";

const CONTACT_TEXT_COLS: readonly ContactTextCol[] = [
  "name",
  "type",
  "tax_id",
  "bank_account_number",
  "phone",
  "email",
  "address",
];

const CACHE_PREFIX = "bmp_contacts_v3_";
const ALL_CONTACTS_CACHE_KEY = `${CACHE_PREFIX}all`;
const PER_PAGE = 15;

const formatTaxIdDisplay = (c: ContactRow): string => {
  const num = (c.tax_id_number || "").trim();
  if (!num) return "";
  const label = c.tax_id_type === "NIK" ? "NIK" : "NPWP";
  return `${label}: ${num}`;
};

const toWhatsAppUrl = (phone: string) => {
  let clean = phone.replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) {
    clean = "62" + clean.slice(1);
  }
  return `https://wa.me/${clean}`;
};

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildContactReportHtml = (
  data: ExportPrintPayload,
  labels: ContactPrintLabels
): string => {
  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const rowsHtml =
    data.contacts.length === 0
      ? `<tr><td colspan="8" class="center" style="padding: 16px;">${escapeHtml(
          labels.printEmpty
        )}</td></tr>`
      : data.contacts
          .map(
            (c, idx) => `
              <tr>
                <td class="center">${idx + 1}</td>
                <td class="bold">${escapeHtml(c.name)}</td>
                <td class="center">${escapeHtml(c.type)}</td>
                <td>${escapeHtml(formatTaxIdDisplay(c) || "-")}</td>
                <td>${escapeHtml(c.bank_account_number || "-")}</td>
                <td>${escapeHtml(c.phone || "-")}</td>
                <td>${escapeHtml(c.email || "-")}</td>
                <td>${escapeHtml(c.address || "-")}</td>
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
    .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 10px; }
    .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
    .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
    .print-meta { font-size: 10px; color: #64748b; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #1e293b; padding: 6px 8px; vertical-align: top; }
    th { background-color: #f1f5f9; font-size: 10px; text-transform: uppercase; font-weight: bold; text-align: center; }
    .center { text-align: center; }
    .bold { font-weight: bold; }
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
        <th style="width: 34px;">${escapeHtml(labels.colNo)}.</th>
        <th style="width: 155px;">${escapeHtml(labels.colName)}</th>
        <th style="width: 72px;">${escapeHtml(labels.colType)}</th>
        <th style="width: 140px;">${escapeHtml(labels.colTaxId)}</th>
        <th style="width: 140px;">${escapeHtml(labels.colBankAccount)}</th>
        <th style="width: 105px;">${escapeHtml(labels.colPhone)}</th>
        <th style="width: 135px;">${escapeHtml(labels.colEmail)}</th>
        <th>${escapeHtml(labels.colFullAddress)}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>
</body>
</html>`;
};

const printContactReportDirect = (
  data: ExportPrintPayload,
  labels: ContactPrintLabels
) => {
  const html = buildContactReportHtml(data, labels);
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

export default function ContactPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const colLabels = useMemo<Record<ContactTextCol, string>>(
    () => ({
      name: t("contacts.colName"),
      type: t("contacts.colType"),
      tax_id: t("contacts.colTaxId"),
      bank_account_number: isEn ? "Bank Account No." : "No. Rekening",
      phone: t("contacts.colPhone"),
      email: t("contacts.colEmail"),
      address: t("contacts.colAddress"),
    }),
    [t, isEn]
  );

  const initialCacheRef = useRef<ContactPageCache | null>(
    readSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY)
  );

  const inFlightFetchRef = useRef<Promise<void> | null>(null);
  const skipNextFinanceEventRef = useRef(false);

  const [contacts, setContacts] = useState<ContactRow[]>(
    () => initialCacheRef.current?.contacts ?? []
  );
  const [permissions, setPermissions] = useState(
    () =>
      initialCacheRef.current?.permissions ?? {
        can_create: true,
        can_update: true,
        can_delete: true,
      }
  );

  const [typeFilter, setTypeFilter] = useState("");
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
  } = useTableColumnControls<ContactTextCol, ContactTextCol>(CONTACT_TEXT_COLS);

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState<"Customer" | "Supplier">("Customer");
  const [formTaxIdType, setFormTaxIdType] = useState<TaxIdType>("NPWP");
  const [formTaxIdNumber, setFormTaxIdNumber] = useState("");
  const [formBankAccountNumber, setFormBankAccountNumber] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formAddress, setFormAddress] = useState("");

  // const fetchContacts = useCallback(
  //   async (forceRefresh = false) => {
  //     try {
  //       const firstParams: Record<string, string | number> = { page: 1 };
  //       if (forceRefresh) firstParams.refresh = 1;

  //       const firstRes = await api.get("/contacts", { params: firstParams });
  //       const d = firstRes.data?.data;

  //       let allContacts: ContactRow[] = d?.contacts ?? [];
  //       const nextPermissions = d?.permissions ?? {
  //         can_create: true,
  //         can_update: true,
  //         can_delete: true,
  //       };
  //       const lastPage = Number(d?.pagination?.last_page ?? 1);

  //       setContacts(allContacts);
  //       setPermissions(nextPermissions);
  //       setLoading(false);

  //       if (lastPage > 1) {
  //         const cappedLast = Math.min(lastPage, 25);
  //         const pageNumbers = Array.from(
  //           { length: cappedLast - 1 },
  //           (_, i) => i + 2
  //         );
  //         const restResponses = await Promise.all(
  //           pageNumbers.map((p) =>
  //             api.get("/contacts", {
  //               params: forceRefresh ? { page: p, refresh: 1 } : { page: p },
  //             })
  //           )
  //         );

  //         const seen = new Set(allContacts.map((c) => c.id));
  //         const merged = [...allContacts];
  //         for (const r of restResponses) {
  //           const rows: ContactRow[] = r.data?.data?.contacts ?? [];
  //           for (const row of rows) {
  //             if (!seen.has(row.id)) {
  //               seen.add(row.id);
  //               merged.push(row);
  //             }
  //           }
  //         }
  //         allContacts = merged;
  //         setContacts(allContacts);
  //       }

  //       writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
  //         contacts: allContacts,
  //         permissions: nextPermissions,
  //       });
  //     } catch (err) {
  //       void swalError(extractApiError(err, t("contacts.errLoad")), { isEn });
  //     } finally {
  //       setLoading(false);
  //     }
  //   },
  //   [t, isEn]
  // );

  // useEffect(() => {
  //   fetchContacts(false);
  //   const handleUpdated = () => {
  //     clearSwrCacheByPrefix(CACHE_PREFIX);
  //     fetchContacts(true);
  //   };
  //   window.addEventListener("finance-updated", handleUpdated);
  //   return () => window.removeEventListener("finance-updated", handleUpdated);
  // }, [fetchContacts]);

  const fetchContacts = useCallback(
    async (forceRefresh = false) => {
      if (!forceRefresh && inFlightFetchRef.current) {
        return inFlightFetchRef.current;
      }

      const task = (async () => {
        try {
          const baseParams: Record<string, string | number> = {
            page: 1,
            per_page: 1000,
          };
          if (forceRefresh) baseParams.refresh = 1;

          const firstRes = await api.get("/contacts", { params: baseParams });
          const d = firstRes.data?.data;

          let allContacts: ContactRow[] = d?.contacts ?? [];
          const nextPermissions = d?.permissions ?? {
            can_create: true,
            can_update: true,
            can_delete: true,
          };
          const lastPage = Number(d?.pagination?.last_page ?? 1);

          setContacts(allContacts);
          setPermissions(nextPermissions);
          setLoading(false);

          // Jika kontak > 1000, muat sisa halaman secara berurutan (maks 1 koneksi aktif)
          if (lastPage > 1) {
            const cappedLast = Math.min(lastPage, 10);
            const seen = new Set(allContacts.map((c) => c.id));
            const merged = [...allContacts];

            for (let p = 2; p <= cappedLast; p++) {
              const res = await api.get("/contacts", {
                params: forceRefresh
                  ? { page: p, per_page: 1000, refresh: 1 }
                  : { page: p, per_page: 1000 },
              });
              const rows: ContactRow[] = res.data?.data?.contacts ?? [];
              for (const row of rows) {
                if (!seen.has(row.id)) {
                  seen.add(row.id);
                  merged.push(row);
                }
              }
            }

            allContacts = merged;
            setContacts(allContacts);
          }

          writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
            contacts: allContacts,
            permissions: nextPermissions,
          });
        } catch (err) {
          void swalError(extractApiError(err, t("contacts.errLoad")), { isEn });
        } finally {
          setLoading(false);
        }
      })();

      inFlightFetchRef.current = task;

      return task.finally(() => {
        if (inFlightFetchRef.current === task) {
          inFlightFetchRef.current = null;
        }
      });
    },
    [t, isEn]
  );

  useEffect(() => {
    void fetchContacts(false);
    const handleUpdated = () => {
      if (skipNextFinanceEventRef.current) {
        skipNextFinanceEventRef.current = false;
        return;
      }
      clearSwrCacheByPrefix(CACHE_PREFIX);
      void fetchContacts(true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchContacts]);

  useEffect(() => {
    setPage(1);
  }, [typeFilter, search, columnFilters, sortConfig]);

  const invalidateDependentSwr = () => {
    clearSwrCacheByPrefix(CACHE_PREFIX);
    clearSwrCacheByPrefix("bmp_sales_");
    clearSwrCacheByPrefix("bmp_purchase_");
    clearSwrCacheByPrefix("bmp_expenses_");
    clearSwrCacheByPrefix("bmp_inventory_");
  };

  const extractTextCol = useCallback(
    (c: ContactRow, col: ContactTextCol): string => {
      if (col === "tax_id") return formatTaxIdDisplay(c);
      return String(c[col] ?? "");
    },
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(contacts, CONTACT_TEXT_COLS, extractTextCol),
    [contacts, extractTextCol]
  );

  const displayedContacts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = contacts.filter((c) => {
      if (typeFilter && c.type !== typeFilter) return false;

      if (q !== "") {
        const haystack = [
          c.name,
          c.type,
          formatTaxIdDisplay(c),
          c.tax_id_number || "",
          c.bank_account_number || "",
          c.phone || "",
          c.email || "",
          c.address || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      for (const col of CONTACT_TEXT_COLS) {
        const val = extractTextCol(c, col);
        if (!matchesTextColumnFilter(val, columnFilters[col])) return false;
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
  }, [contacts, typeFilter, search, columnFilters, sortConfig, extractTextCol]);

  const totalFiltered = displayedContacts.length;
  const lastPage = Math.max(1, Math.ceil(totalFiltered / PER_PAGE));
  const safePage = Math.min(page, lastPage);
  const startIdx = (safePage - 1) * PER_PAGE;
  const paginatedContacts = displayedContacts.slice(
    startIdx,
    startIdx + PER_PAGE
  );
  const fromItem = totalFiltered === 0 ? 0 : startIdx + 1;
  const toItem = Math.min(startIdx + PER_PAGE, totalFiltered);

  const hasAnyFilterOrSort =
    typeFilter !== "" ||
    search.trim() !== "" ||
    hasActiveColumnFilters ||
    sortConfig !== null;

  const handleResetFilters = () => {
    setTypeFilter("");
    setSearch("");
    resetAllColumnControls();
    setPage(1);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormName("");
    setFormType("Customer");
    setFormTaxIdType("NPWP");
    setFormTaxIdNumber("");
    setFormBankAccountNumber("");
    setFormPhone("");
    setFormEmail("");
    setFormAddress("");
    setShowModal(true);
  };

  const openEditModal = (contact: ContactRow) => {
    setEditingId(contact.id);
    setFormName(contact.name);
    setFormType(contact.type);
    setFormTaxIdType(contact.tax_id_type === "NIK" ? "NIK" : "NPWP");
    setFormTaxIdNumber(contact.tax_id_number || "");
    setFormBankAccountNumber(contact.bank_account_number || "");
    setFormPhone(contact.phone || "");
    setFormEmail(contact.email || "");
    setFormAddress(contact.address || "");
    setShowModal(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const trimmedTaxNum = formTaxIdNumber.trim();
    const payload = {
      name: formName.trim(),
      type: formType,
      tax_id_type: trimmedTaxNum ? formTaxIdType : null,
      tax_id_number: trimmedTaxNum || null,
      bank_account_number: formBankAccountNumber.trim() || null,
      phone: formPhone.trim() || null,
      email: formEmail.trim() || null,
      address: formAddress.trim() || null,
    };

    try {
      const res = editingId
        ? await api.put(`/contacts/${editingId}`, payload)
        : await api.post("/contacts", payload);

      setShowModal(false);
      invalidateDependentSwr();
      await fetchContacts(true);
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("contacts.saveSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("contacts.errSave")), { isEn });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (contact: ContactRow) => {
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Contact?" : "Hapus Kontak?",
      text: t("contacts.confirmDelete", { name: contact.name }),
      isEn,
    });
    if (!confirmed) return;

    const prevContacts = contacts;
    const nextContacts = contacts.filter((c) => c.id !== contact.id);

    setContacts(nextContacts);
    writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
      contacts: nextContacts,
      permissions,
    });

    try {
      const res = await api.delete(`/contacts/${contact.id}`);
      invalidateDependentSwr();
      writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
        contacts: nextContacts,
        permissions,
      });
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("contacts.deleteSuccess"), {
        isEn,
      });
    } catch (err) {
      setContacts(prevContacts);
      writeSwrCache<ContactPageCache>(ALL_CONTACTS_CACHE_KEY, {
        contacts: prevContacts,
        permissions,
      });
      void swalError(extractApiError(err, t("contacts.errDelete")), { isEn });
    }
  };

  const handleExport = async (
    type: "internal" | "pajak",
    format: "csv" | "pdf"
  ) => {
    if (exporting) return;
    setExporting(true);
    const params: Record<string, string> = {
      type,
      format: format === "csv" ? "csv" : "json",
    };
    if (typeFilter) params.contact_type = typeFilter;
    if (search.trim()) params.search = search.trim();

    try {
      if (format === "csv") {
        const res = await api.get("/contacts/export", {
          params,
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `Kontak_${type}.xls`;
        a.click();
        window.URL.revokeObjectURL(url);

        void swalSuccess(
          isEn
            ? "Contacts Excel file downloaded."
            : "File Excel daftar kontak berhasil diunduh.",
          { isEn }
        );
      } else {
        const res = await api.get("/contacts/export", { params });
        const d: ExportPrintPayload | undefined = res.data?.data;
        if (d) {
          printContactReportDirect(d, {
            lang: isEn ? "en" : "id",
            dateLocale,
            defaultTitle: t("contacts.printDefaultTitle"),
            printedAt: t("contacts.printedAt"),
            printEmpty: t("contacts.printEmpty"),
            colNo: t("contacts.colNo"),
            colName: t("contacts.colName"),
            colType: t("contacts.colType"),
            colTaxId: t("contacts.colTaxId"),
            colBankAccount: isEn ? "Bank Account No." : "No. Rekening",
            colPhone: t("contacts.colPhone"),
            colEmail: t("contacts.colEmail"),
            colFullAddress: t("contacts.colFullAddress"),
          });
        }
      }
    } catch (err) {
      void swalError(extractApiError(err, t("contacts.errExport")), { isEn });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Users className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
            {t("contacts.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("contacts.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* DROPDOWN EKSPOR */}
          <div className="relative group z-20">
            <button
              type="button"
              disabled={exporting}
              className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />{" "}
              {exporting ? t("contacts.preparing") : t("contacts.exportBtn")}
            </button>
            <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
                  {t("contacts.internalReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("contacts.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
                >
                  {t("contacts.printPdf")}
                </button>

                <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
                  {t("contacts.taxReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("contacts.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("contacts.printPdf")}
                </button>
              </div>
            </div>
          </div>

          {permissions.can_create && (
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
            >
              <Plus className="w-4 h-4" /> {t("contacts.addBtn")}
            </button>
          )}
        </div>
      </div>

      {/* TABEL KONTAK */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 w-full">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">{t("contacts.allTypes")}</option>
                <option value="Customer">{t("contacts.typeCustomer")}</option>
                <option value="Supplier">{t("contacts.typeSupplier")}</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-1 sm:max-w-md">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("contacts.searchPlaceholder")}
                  className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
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
                  {t("contacts.resetFilter")}
                </button>
              )}
            </div>
          </div>

          {!loading && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {t("contacts.showingCount", {
                  shown: totalFiltered,
                  total: contacts.length,
                })}
              </span>

              {hasAnyFilterOrSort && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {CONTACT_TEXT_COLS.map((col) => {
                    const f = columnFilters[col];
                    if (!f.text.trim() && !f.firstLetter) return null;
                    return (
                      <span
                        key={col}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
                      >
                        {colLabels[col]}:
                        {f.firstLetter &&
                          ` ${t("contacts.startsWith")} "${f.firstLetter}"`}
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
                      {t("contacts.sortPrefix")} {colLabels[sortConfig.key]} (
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1180px]">
            <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-12 text-center font-semibold">
                  {t("contacts.colNo")}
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
                <th className="p-4 w-32">
                  <TextColumnHeader
                    label={colLabels.type}
                    colKey="type"
                    sortConfig={sortConfig}
                    filter={columnFilters.type}
                    isOpen={openFilterCol?.key === "type"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-52">
                  <TextColumnHeader
                    label={colLabels.tax_id}
                    colKey="tax_id"
                    sortConfig={sortConfig}
                    filter={columnFilters.tax_id}
                    isOpen={openFilterCol?.key === "tax_id"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-48">
                  <TextColumnHeader
                    label={colLabels.bank_account_number}
                    colKey="bank_account_number"
                    sortConfig={sortConfig}
                    filter={columnFilters.bank_account_number}
                    isOpen={openFilterCol?.key === "bank_account_number"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.phone}
                    colKey="phone"
                    sortConfig={sortConfig}
                    filter={columnFilters.phone}
                    isOpen={openFilterCol?.key === "phone"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.email}
                    colKey="email"
                    sortConfig={sortConfig}
                    filter={columnFilters.email}
                    isOpen={openFilterCol?.key === "email"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 w-60">
                  <TextColumnHeader
                    label={colLabels.address}
                    colKey="address"
                    sortConfig={sortConfig}
                    filter={columnFilters.address}
                    isOpen={openFilterCol?.key === "address"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-24 font-semibold">
                  {t("contacts.colAction")}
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
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-6 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : paginatedContacts.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="p-10 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("contacts.emptyFiltered")
                      : t("contacts.empty")}
                  </td>
                </tr>
              ) : (
                paginatedContacts.map((contact, index) => (
                  <tr
                    key={contact.id}
                    className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm text-center font-medium text-slate-500 dark:text-slate-400">
                      {startIdx + index + 1}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {contact.name}
                    </td>
                    <td className="p-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          contact.type === "Customer"
                            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/30"
                            : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800/30"
                        }`}
                      >
                        {contact.type}
                      </span>
                    </td>
                    <td className="p-4 text-xs whitespace-nowrap">
                      {contact.tax_id_number ? (
                        <div className="inline-flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[10px] border border-slate-200 dark:border-slate-600">
                            {contact.tax_id_type === "NIK" ? "NIK" : "NPWP"}
                          </span>
                          <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                            {contact.tax_id_number}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="p-4 text-xs whitespace-nowrap">
                      {contact.bank_account_number ? (
                        <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                          {contact.bank_account_number}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
                      {contact.phone ? (
                        <a
                          href={toWhatsAppUrl(contact.phone)}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
                          title={t("contacts.whatsappTitle")}
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                      {contact.email || "-"}
                    </td>
                    <td
                      className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs"
                      title={contact.address || ""}
                    >
                      {contact.address || "-"}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {permissions.can_update && (
                          <button
                            type="button"
                            onClick={() => openEditModal(contact)}
                            className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                            title={t("contacts.editTitle")}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        {permissions.can_delete && (
                          <button
                            type="button"
                            onClick={() => handleDelete(contact)}
                            className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                            title={t("contacts.deleteTitle")}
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

        {/* PAGINATION */}
        {lastPage > 1 && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              {t("contacts.paginationInfo", {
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
                <ChevronLeft className="w-4 h-4" /> {t("contacts.prev")}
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
                {t("contacts.next")} <ChevronRight className="w-4 h-4" />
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

      {/* MODAL TAMBAH / EDIT KONTAK */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {editingId
                  ? t("contacts.modalEditTitle")
                  : t("contacts.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="flex flex-col flex-1 overflow-hidden"
            >
              <div className="p-6 overflow-y-auto space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("contacts.labelName")}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={150}
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={t("contacts.namePlaceholder")}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("contacts.labelType")}
                    </label>
                    <select
                      value={formType}
                      onChange={(e) =>
                        setFormType(e.target.value as "Customer" | "Supplier")
                      }
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Customer">
                        {t("contacts.typeCustomerOpt")}
                      </option>
                      <option value="Supplier">
                        {t("contacts.typeSupplierOpt")}
                      </option>
                    </select>
                  </div>

                  {/* INPUT BEBAS NIK ATAU NPWP */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("contacts.labelTaxId")}
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={formTaxIdType}
                        onChange={(e) =>
                          setFormTaxIdType(e.target.value as TaxIdType)
                        }
                        className="w-28 shrink-0 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-3 py-2.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="NPWP">NPWP</option>
                        <option value="NIK">NIK</option>
                      </select>
                      <input
                        type="text"
                        maxLength={30}
                        value={formTaxIdNumber}
                        onChange={(e) => setFormTaxIdNumber(e.target.value)}
                        placeholder={
                          formTaxIdType === "NIK"
                            ? t("contacts.nikPlaceholder")
                            : t("contacts.npwpPlaceholder")
                        }
                        className="flex-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono font-medium outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* INPUT NOMOR REKENING */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {isEn ? "Bank Account Number" : "Nomor Rekening"}
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      value={formBankAccountNumber}
                      onChange={(e) => setFormBankAccountNumber(e.target.value)}
                      placeholder={
                        isEn
                          ? "e.g., BCA 1234567890 a.n. PT ..."
                          : "Contoh: BCA 1234567890 a.n. PT ..."
                      }
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono font-medium outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("contacts.labelPhone")}
                    </label>
                    <input
                      type="text"
                      maxLength={20}
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="08..."
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("contacts.labelEmail")}
                    </label>
                    <input
                      type="email"
                      maxLength={100}
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder={t("contacts.emailPlaceholder")}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t("contacts.labelAddress")}
                    </label>
                    <textarea
                      rows={3}
                      value={formAddress}
                      onChange={(e) => setFormAddress(e.target.value)}
                      placeholder={t("contacts.addressPlaceholder")}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm resize-none outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
                >
                  {t("contacts.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("contacts.saving") : t("contacts.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}