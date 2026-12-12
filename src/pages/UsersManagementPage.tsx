// // src/pages/UsersManagementPage.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   ArrowLeft,
//   Users,
//   Shield,
//   Edit,
//   Trash2,
//   X,
//   Loader2,
// } from "lucide-react";

// type ManagedUser = {
//   id: number;
//   name: string;
//   full_name?: string;
//   email: string;
//   role: string;
// };

// type AuthUserShape = {
//   user?: {
//     id?: number;
//     email?: string;
//     role?: string;
//   } | null;
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function UsersManagementPage() {
//   const auth = useAuth() as AuthUserShape;
//   const currentUser = auth?.user;

//   const [users, setUsers] = useState<ManagedUser[]>([]);
//   const [roles, setRoles] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Modal Ubah Jabatan (Role)
//   const [editingUser, setEditingUser] = useState<ManagedUser | null>(null);
//   const [selectedRole, setSelectedRole] = useState("");
//   const [savingRole, setSavingRole] = useState(false);

//   const fetchUsers = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/settings/users");
//       setUsers(res.data.users || []);
//       setRoles(res.data.roles || []);
//     } catch (error) {
//       console.error("Gagal mengambil daftar pengguna:", error);
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Memuat",
//         text: "Tidak dapat mengambil daftar pengguna dari server.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   const isCurrentUser = (u: ManagedUser): boolean => {
//     if (!currentUser) return false;
//     if (currentUser.id !== undefined && currentUser.id === u.id) return true;
//     if (currentUser.email && currentUser.email === u.email) return true;
//     return false;
//   };

//   const openRoleModal = (u: ManagedUser) => {
//     setEditingUser(u);
//     setSelectedRole(u.role || "Staff");
//   };

//   const handleUpdateRole = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editingUser) return;

//     // Validasi Anti-Lockout juga di sisi client
//     if (
//       isCurrentUser(editingUser) &&
//       selectedRole !== "Admin" &&
//       selectedRole !== "Direktur"
//     ) {
//       Swal.fire({
//         icon: "error",
//         title: "Akses Ditolak",
//         text: "Anda tidak diizinkan menurunkan jabatan akun Anda sendiri (Anti-Lockout).",
//         confirmButtonColor: "#ef4444",
//       });
//       return;
//     }

//     setSavingRole(true);
//     try {
//       const res = await api.put(`/settings/users/${editingUser.id}`, {
//         role: selectedRole,
//       });
//       setEditingUser(null);
//       await fetchUsers();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           `Hak akses untuk ${editingUser.name} berhasil diperbarui!`,
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal memperbarui jabatan pengguna.";
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingRole(false);
//     }
//   };

//   const handleDeleteUser = async (u: ManagedUser) => {
//     if (isCurrentUser(u)) return;

//     const confirm = await Swal.fire({
//       title: "Hapus Akun Pengguna?",
//       html: `PERINGATAN: Yakin ingin menghapus permanen akun <b>"${escapeHtml(
//         u.name || u.full_name || "-"
//       )}"</b>?`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Hapus Permanen!",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       const res = await api.delete(`/settings/users/${u.id}`);
//       await fetchUsers();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           "Akun pengguna berhasil dihapus permanen dari sistem ERP.",
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal menghapus akun pengguna.";
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800">
//       {/* HEADER */}
//       <div className="flex items-center gap-4">
//         <Link
//           to="/settings"
//           className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5" />
//         </Link>
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Users className="text-blue-600 w-7 h-7" /> Daftar Pengguna
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola akun staf yang terdaftar dan tentukan otoritas jabatannya.
//           </p>
//         </div>
//       </div>

//       {/* TABEL DAFTAR PENGGUNA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Nama Pengguna
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Alamat Email (Login)
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Jabatan / Role Aktif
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
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat daftar pengguna...
//                   </td>
//                 </tr>
//               ) : users.length > 0 ? (
//                 users.map((u) => {
//                   const displayName = u.name || u.full_name || "-";
//                   const isMe = isCurrentUser(u);
//                   const isExecutive =
//                     u.role === "Admin" || u.role === "Direktur";

//                   return (
//                     <tr
//                       key={u.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         <div className="flex items-center gap-3">
//                           <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs uppercase shrink-0">
//                             {displayName.slice(0, 2)}
//                           </div>
//                           <span>{displayName}</span>
//                           {isMe && (
//                             <span className="px-2 py-0.5 bg-slate-800 text-white text-[10px] rounded-full font-bold">
//                               ANDA
//                             </span>
//                           )}
//                         </div>
//                       </td>

//                       <td className="p-4 text-sm text-slate-600 font-medium">
//                         {u.email}
//                       </td>

//                       <td className="p-4 text-center">
//                         <span
//                           className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
//                             isExecutive
//                               ? "bg-indigo-100 text-indigo-700"
//                               : "bg-slate-100 text-slate-700"
//                           }`}
//                         >
//                           <Shield className="w-3 h-3" /> {u.role || "Staff"}
//                         </span>
//                       </td>

//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() => openRoleModal(u)}
//                             title="Ubah Jabatan (Role)"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors cursor-pointer"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>

//                           {!isMe ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteUser(u)}
//                               title="Hapus Akun"
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors cursor-pointer"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               title="Anda tidak dapat menghapus diri sendiri"
//                               className="text-slate-300 p-2 cursor-not-allowed"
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
//                   <td colSpan={4} className="p-8 text-center text-slate-500">
//                     Belum ada pengguna terdaftar.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL UBAH ROLE PENGGUNA */}
//       {editingUser && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setEditingUser(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 Ubah Jabatan (Role)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleUpdateRole} className="p-5 space-y-4">
//               <p className="text-sm font-medium text-slate-600 mb-2">
//                 Pilih jabatan baru untuk{" "}
//                 <b className="text-slate-800">
//                   {editingUser.name || editingUser.full_name}
//                 </b>
//                 :
//               </p>

//               <div>
//                 <select
//                   required
//                   value={selectedRole}
//                   onChange={(e) => setSelectedRole(e.target.value)}
//                   className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//                 >
//                   {roles.map((r) => (
//                     <option key={r} value={r}>
//                       {r}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="pt-2 flex justify-end gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingUser(null)}
//                   className="px-4 py-2 text-slate-600 font-bold bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingRole}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
//                 >
//                   {savingRole && <Loader2 className="w-4 h-4 animate-spin" />}
//                   Terapkan Jabatan
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/UsersManagementPage.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   ArrowLeft,
//   Users,
//   Shield,
//   Edit,
//   Trash2,
//   X,
//   Loader2,
// } from "lucide-react";

// type ManagedUser = {
//   id: number;
//   name: string;
//   full_name?: string;
//   email: string;
//   role: string;
// };

// type AuthUserShape = {
//   user?: {
//     id?: number;
//     email?: string;
//     role?: string;
//   } | null;
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function UsersManagementPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthUserShape;
//   const currentUser = auth?.user;

//   const [users, setUsers] = useState<ManagedUser[]>([]);
//   const [roles, setRoles] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [editingUser, setEditingUser] = useState<ManagedUser | null>(null);
//   const [selectedRole, setSelectedRole] = useState("");
//   const [savingRole, setSavingRole] = useState(false);

//   const fetchUsers = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/settings/users");
//       setUsers(res.data.users || []);
//       setRoles(res.data.roles || []);
//     } catch (error) {
//       console.error("Gagal mengambil daftar pengguna:", error);
//       Swal.fire({
//         icon: "error",
//         title: t("settings.swalLoadFailTitle"),
//         text: t("usersMgmt.swalLoadFailText"),
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [t]);

//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   const isCurrentUser = (u: ManagedUser): boolean => {
//     if (!currentUser) return false;
//     if (currentUser.id !== undefined && currentUser.id === u.id) return true;
//     if (currentUser.email && currentUser.email === u.email) return true;
//     return false;
//   };

//   const openRoleModal = (u: ManagedUser) => {
//     setEditingUser(u);
//     setSelectedRole(u.role || "Staff");
//   };

//   const handleUpdateRole = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editingUser) return;

//     if (
//       isCurrentUser(editingUser) &&
//       selectedRole !== "Admin" &&
//       selectedRole !== "Direktur"
//     ) {
//       Swal.fire({
//         icon: "error",
//         title: t("usersMgmt.swalDeniedTitle"),
//         text: t("usersMgmt.swalAntiLockoutText"),
//         confirmButtonColor: "#ef4444",
//       });
//       return;
//     }

//     setSavingRole(true);
//     try {
//       const res = await api.put(`/settings/users/${editingUser.id}`, {
//         role: selectedRole,
//       });
//       const targetName = editingUser.name || editingUser.full_name || "";
//       setEditingUser(null);
//       await fetchUsers();

//       Swal.fire({
//         icon: "success",
//         title: t("settings.swalSuccessTitle"),
//         text:
//           res.data.message ||
//           t("usersMgmt.swalRoleUpdated", { name: targetName }),
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || t("usersMgmt.swalRoleUpdateFail");
//       Swal.fire({
//         icon: "error",
//         title: t("settings.swalErrorTitle"),
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingRole(false);
//     }
//   };

//   const handleDeleteUser = async (u: ManagedUser) => {
//     if (isCurrentUser(u)) return;

//     const confirm = await Swal.fire({
//       title: t("usersMgmt.swalDeleteTitle"),
//       html: t("usersMgmt.swalDeleteHtml", {
//         name: escapeHtml(u.name || u.full_name || "-"),
//       }),
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t("usersMgmt.swalDeleteConfirm"),
//       cancelButtonText: t("usersMgmt.cancel"),
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       const res = await api.delete(`/settings/users/${u.id}`);
//       await fetchUsers();

//       Swal.fire({
//         icon: "success",
//         title: t("settings.swalSuccessTitle"),
//         text: res.data.message || t("usersMgmt.swalDeleteSuccess"),
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || t("usersMgmt.swalDeleteFail");
//       Swal.fire({
//         icon: "error",
//         title: t("settings.swalErrorTitle"),
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800">
//       {/* HEADER */}
//       <div className="flex items-center gap-4">
//         <Link
//           to="/settings"
//           className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5" />
//         </Link>
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Users className="text-blue-600 w-7 h-7" /> {t("usersMgmt.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("usersMgmt.subtitle")}</p>
//         </div>
//       </div>

//       {/* TABEL DAFTAR PENGGUNA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("usersMgmt.colName")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("usersMgmt.colEmail")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   {t("usersMgmt.colRole")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   {t("usersMgmt.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("usersMgmt.loading")}
//                   </td>
//                 </tr>
//               ) : users.length > 0 ? (
//                 users.map((u) => {
//                   const displayName = u.name || u.full_name || "-";
//                   const isMe = isCurrentUser(u);
//                   const isExecutive =
//                     u.role === "Admin" || u.role === "Direktur";

//                   return (
//                     <tr
//                       key={u.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         <div className="flex items-center gap-3">
//                           <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs uppercase shrink-0">
//                             {displayName.slice(0, 2)}
//                           </div>
//                           <span>{displayName}</span>
//                           {isMe && (
//                             <span className="px-2 py-0.5 bg-slate-800 text-white text-[10px] rounded-full font-bold">
//                               {t("usersMgmt.youBadge")}
//                             </span>
//                           )}
//                         </div>
//                       </td>

//                       <td className="p-4 text-sm text-slate-600 font-medium">
//                         {u.email}
//                       </td>

//                       <td className="p-4 text-center">
//                         <span
//                           className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
//                             isExecutive
//                               ? "bg-indigo-100 text-indigo-700"
//                               : "bg-slate-100 text-slate-700"
//                           }`}
//                         >
//                           <Shield className="w-3 h-3" /> {u.role || "Staff"}
//                         </span>
//                       </td>

//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() => openRoleModal(u)}
//                             title={t("usersMgmt.editRoleTitle")}
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors cursor-pointer"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>

//                           {!isMe ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteUser(u)}
//                               title={t("usersMgmt.deleteAccountTitle")}
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors cursor-pointer"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               title={t("usersMgmt.cantDeleteSelf")}
//                               className="text-slate-300 p-2 cursor-not-allowed"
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
//                   <td colSpan={4} className="p-8 text-center text-slate-500">
//                     {t("usersMgmt.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL UBAH ROLE PENGGUNA */}
//       {editingUser && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setEditingUser(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {t("usersMgmt.modalRoleTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleUpdateRole} className="p-5 space-y-4">
//               <p className="text-sm font-medium text-slate-600 mb-2">
//                 {t("usersMgmt.selectNewRoleFor")}{" "}
//                 <b className="text-slate-800">
//                   {editingUser.name || editingUser.full_name}
//                 </b>
//                 :
//               </p>

//               <div>
//                 <select
//                   required
//                   value={selectedRole}
//                   onChange={(e) => setSelectedRole(e.target.value)}
//                   className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//                 >
//                   {roles.map((r) => (
//                     <option key={r} value={r}>
//                       {r}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="pt-2 flex justify-end gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingUser(null)}
//                   className="px-4 py-2 text-slate-600 font-bold bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
//                 >
//                   {t("usersMgmt.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingRole}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
//                 >
//                   {savingRole && <Loader2 className="w-4 h-4 animate-spin" />}
//                   {t("usersMgmt.applyRoleBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/UsersManagementPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowLeft,
//   Users,
//   Shield,
//   Edit,
//   Trash2,
//   CheckCircle,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";

// type UserItem = {
//   id: number;
//   name?: string | null;
//   full_name?: string | null;
//   username?: string | null;
//   email: string;
//   role: string;
// };

// export default function UsersManagementPage() {
//   const { user: currentUser } = useAuth();

//   const [users, setUsers] = useState<UserItem[]>([]);
//   const [roles, setRoles] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Ubah Role
//   const [editingUser, setEditingUser] = useState<UserItem | null>(null);
//   const [selectedRole, setSelectedRole] = useState("");

//   const fetchUsers = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/settings/users");
//       const d = res.data?.data;
//       setUsers(d?.users ?? []);
//       setRoles(d?.roles ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat daftar pengguna."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   const getDisplayName = (u: UserItem) =>
//     u.full_name || u.name || u.username || `User #${u.id}`;

//   const openRoleModal = (u: UserItem) => {
//     setEditingUser(u);
//     setSelectedRole(u.role || roles[0] || "Admin");
//   };

//   const handleUpdateRole = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editingUser) return;

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.put(`/settings/users/${editingUser.id}`, {
//         role: selectedRole,
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Jabatan pengguna berhasil diperbarui.",
//       });
//       setEditingUser(null);
//       await fetchUsers();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui jabatan pengguna."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteUser = async (u: UserItem) => {
//     const label = getDisplayName(u);
//     if (
//       !window.confirm(
//         `PERINGATAN: Yakin ingin menghapus permanen akun "${label}"?`
//       )
//     )
//       return;

//     setFeedback(null);
//     try {
//       const res = await api.delete(`/settings/users/${u.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun pengguna berhasil dihapus.",
//       });
//       await fetchUsers();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus akun pengguna."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200">
//       {/* HEADER */}
//       <div className="flex items-center gap-4">
//         <Link
//           to="/settings"
//           className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//         >
//           <ArrowLeft className="w-6 h-6" />
//         </Link>
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Users className="text-blue-600 dark:text-blue-400 w-7 h-7" /> Daftar
//             Pengguna
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola akun staf yang terdaftar dan tentukan otoritas jabatannya.
//           </p>
//         </div>
//       </div>

//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm ${
//             feedback.type === "success"
//               ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30"
//               : "bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/30"
//           }`}
//         >
//           <div className="flex items-center gap-2">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5 shrink-0" />
//             ) : (
//               <AlertCircle className="w-5 h-5 shrink-0" />
//             )}
//             <span>{feedback.msg}</span>
//           </div>
//           <button type="button" onClick={() => setFeedback(null)}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* TABEL PENGGUNA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[680px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Nama Pengguna</th>
//                 <th className="p-4 font-semibold">Alamat Email (Login)</th>
//                 <th className="p-4 font-semibold text-center">
//                   Jabatan / Role Aktif
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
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
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : users.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada pengguna terdaftar.
//                   </td>
//                 </tr>
//               ) : (
//                 users.map((u) => {
//                   const displayName = getDisplayName(u);
//                   const isSelf = currentUser?.id === u.id;
//                   const isExecutive =
//                     u.role === "Admin" || u.role === "Direktur";

//                   return (
//                     <tr
//                       key={u.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0 uppercase">
//                             {displayName.slice(0, 2)}
//                           </div>
//                           <span>{displayName}</span>
//                           {isSelf && (
//                             <span className="px-2 py-0.5 bg-slate-800 dark:bg-slate-600 text-white text-[10px] rounded-full font-bold">
//                               ANDA
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                         {u.email}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
//                             isExecutive
//                               ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400"
//                               : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
//                           }`}
//                         >
//                           <Shield className="w-3 h-3" /> {u.role || "Staff"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() => openRoleModal(u)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Ubah Jabatan (Role)"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>

//                           {!isSelf ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteUser(u)}
//                               className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Hapus Akun"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
//                               title="Anda tidak dapat menghapus diri sendiri"
//                             >
//                               <Trash2 className="w-4 h-4" />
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

//       {/* MODAL UBAH JABATAN (ROLE) */}
//       {editingUser && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setEditingUser(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col border-t-4 border-blue-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 Ubah Jabatan (Role)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleUpdateRole} className="p-5 space-y-4">
//               <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
//                 Pilih jabatan baru untuk{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {getDisplayName(editingUser)}
//                 </b>
//                 :
//               </p>

//               <select
//                 required
//                 value={selectedRole}
//                 onChange={(e) => setSelectedRole(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//               >
//                 {roles.map((r) => (
//                   <option key={r} value={r}>
//                     {r}
//                   </option>
//                 ))}
//               </select>

//               <div className="pt-2 flex justify-end gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingUser(null)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold shadow-sm"
//                 >
//                   {submitting ? "Menyimpan..." : "Terapkan Jabatan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/UsersManagementPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowLeft,
//   Users,
//   Shield,
//   Edit,
//   Trash2,
//   CheckCircle,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type UserItem = {
//   id: number;
//   name?: string | null;
//   full_name?: string | null;
//   username?: string | null;
//   email?: string | null;
//   role: string;
// };

// type UsersManagementCache = {
//   users: UserItem[];
//   roles: string[];
// };

// const CACHE_KEY = "bmp_settings_users_v1";

// export default function UsersManagementPage() {
//   const { user: currentUser } = useAuth();

//   const initialCacheRef = useRef<UsersManagementCache | null>(
//     readSwrCache<UsersManagementCache>(CACHE_KEY)
//   );

//   const [users, setUsers] = useState<UserItem[]>(
//     () => initialCacheRef.current?.users ?? []
//   );
//   const [roles, setRoles] = useState<string[]>(
//     () => initialCacheRef.current?.roles ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Ubah Role
//   const [editingUser, setEditingUser] = useState<UserItem | null>(null);
//   const [selectedRole, setSelectedRole] = useState("");

//   const fetchUsers = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/settings/users", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: UsersManagementCache = {
//         users: d?.users ?? [],
//         roles: d?.roles ?? [],
//       };
//       setUsers(fresh.users);
//       setRoles(fresh.roles);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat daftar pengguna."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchUsers(false);

//     const handleUpdated = () => fetchUsers(true);
//     window.addEventListener("settings-updated", handleUpdated);
//     return () => window.removeEventListener("settings-updated", handleUpdated);
//   }, [fetchUsers]);

//   const getDisplayName = (u: UserItem) =>
//     u.full_name || u.name || u.username || `User #${u.id}`;

//   const openRoleModal = (u: UserItem) => {
//     setEditingUser(u);
//     setSelectedRole(u.role || roles[0] || "Admin");
//   };

//   // Optimistic Update Role + otomatis rollback jika ditolak server (Anti-Lockout)
//   const handleUpdateRole = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editingUser) return;

//     const target = editingUser;
//     const prevUsers = users;
//     const nextUsers = users.map((u) =>
//       u.id === target.id ? { ...u, role: selectedRole } : u
//     );

//     setSubmitting(true);
//     setFeedback(null);
//     setUsers(nextUsers);
//     writeSwrCache<UsersManagementCache>(CACHE_KEY, { users: nextUsers, roles });

//     try {
//       const res = await api.put(`/settings/users/${target.id}`, {
//         role: selectedRole,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Jabatan pengguna berhasil diperbarui.",
//       });
//       setEditingUser(null);
//       clearSwrCacheByPrefix("bmp_settings_general_");
//       window.dispatchEvent(new CustomEvent("settings-updated"));
//     } catch (err) {
//       // Rollback state & cache jika gagal
//       setUsers(prevUsers);
//       writeSwrCache<UsersManagementCache>(CACHE_KEY, {
//         users: prevUsers,
//         roles,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui jabatan pengguna."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete User + rollback otomatis jika gagal
//   const handleDeleteUser = async (u: UserItem) => {
//     const label = getDisplayName(u);
//     if (
//       !window.confirm(
//         `PERINGATAN: Yakin ingin menghapus permanen akun "${label}"?`
//       )
//     )
//       return;

//     const prevUsers = users;
//     const nextUsers = users.filter((item) => item.id !== u.id);

//     setFeedback(null);
//     setUsers(nextUsers);
//     writeSwrCache<UsersManagementCache>(CACHE_KEY, { users: nextUsers, roles });

//     try {
//       const res = await api.delete(`/settings/users/${u.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun pengguna berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix("bmp_settings_general_");
//       window.dispatchEvent(new CustomEvent("settings-updated"));
//     } catch (err) {
//       setUsers(prevUsers);
//       writeSwrCache<UsersManagementCache>(CACHE_KEY, {
//         users: prevUsers,
//         roles,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus akun pengguna."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex items-center gap-4">
//         <Link
//           to="/settings"
//           className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//         >
//           <ArrowLeft className="w-6 h-6" />
//         </Link>
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <Users className="text-blue-600 dark:text-blue-400 w-7 h-7" /> Daftar
//             Pengguna
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola akun staf yang terdaftar dan tentukan otoritas jabatannya.
//           </p>
//         </div>
//       </div>

//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm transition-colors ${
//             feedback.type === "success"
//               ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30"
//               : "bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/30"
//           }`}
//         >
//           <div className="flex items-center gap-2">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5 shrink-0" />
//             ) : (
//               <AlertCircle className="w-5 h-5 shrink-0" />
//             )}
//             <span>{feedback.msg}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setFeedback(null)}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* TABEL PENGGUNA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[680px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Nama Pengguna</th>
//                 <th className="p-4 font-semibold">Alamat Email (Login)</th>
//                 <th className="p-4 font-semibold text-center">
//                   Jabatan / Role Aktif
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">Aksi</th>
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
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700" />
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                       </div>
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : users.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada pengguna terdaftar.
//                   </td>
//                 </tr>
//               ) : (
//                 users.map((u) => {
//                   const displayName = getDisplayName(u);
//                   const isSelf = currentUser?.id === u.id;
//                   const isExecutive =
//                     u.role === "Admin" || u.role === "Direktur";

//                   return (
//                     <tr
//                       key={u.id}
//                       className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         <div className="flex items-center gap-3">
//                           <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0 uppercase">
//                             {displayName.slice(0, 2)}
//                           </div>
//                           <span>{displayName}</span>
//                           {isSelf && (
//                             <span className="px-2 py-0.5 bg-slate-800 dark:bg-slate-600 text-white text-[10px] rounded-full font-bold">
//                               ANDA
//                             </span>
//                           )}
//                         </div>
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
//                         {u.email || "-"}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
//                             isExecutive
//                               ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400"
//                               : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
//                           }`}
//                         >
//                           <Shield className="w-3 h-3" /> {u.role || "Staff"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() => openRoleModal(u)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                             title="Ubah Jabatan (Role)"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>

//                           {!isSelf ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDeleteUser(u)}
//                               className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                               title="Hapus Akun"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
//                               title="Anda tidak dapat menghapus diri sendiri"
//                             >
//                               <Trash2 className="w-4 h-4" />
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

//       {/* MODAL UBAH JABATAN (ROLE) */}
//       {editingUser && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setEditingUser(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 Ubah Jabatan (Role)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setEditingUser(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleUpdateRole} className="p-5 space-y-4">
//               <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
//                 Pilih jabatan baru untuk{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {getDisplayName(editingUser)}
//                 </b>
//                 :
//               </p>

//               <select
//                 required
//                 value={selectedRole}
//                 onChange={(e) => setSelectedRole(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//               >
//                 {roles.map((r) => (
//                   <option key={r} value={r}>
//                     {r}
//                   </option>
//                 ))}
//               </select>

//               <div className="pt-2 flex justify-end gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setEditingUser(null)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold shadow-sm transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Terapkan Jabatan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/UsersManagementPage.tsx
import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Shield,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

type UserItem = {
  id: number;
  name?: string | null;
  full_name?: string | null;
  username?: string | null;
  email?: string | null;
  role: string;
};

type UsersManagementCache = {
  users: UserItem[];
  roles: string[];
};

const CACHE_KEY = "bmp_settings_users_v1";

export default function UsersManagementPage() {
  const { user: currentUser } = useAuth();
  const { t } = useLanguage();

  const initialCacheRef = useRef<UsersManagementCache | null>(
    readSwrCache<UsersManagementCache>(CACHE_KEY)
  );

  const [users, setUsers] = useState<UserItem[]>(
    () => initialCacheRef.current?.users ?? []
  );
  const [roles, setRoles] = useState<string[]>(
    () => initialCacheRef.current?.roles ?? []
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  // Modal Ubah Role
  const [editingUser, setEditingUser] = useState<UserItem | null>(null);
  const [selectedRole, setSelectedRole] = useState("");

  const fetchUsers = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/settings/users", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: UsersManagementCache = {
          users: d?.users ?? [],
          roles: d?.roles ?? [],
        };
        setUsers(fresh.users);
        setRoles(fresh.roles);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("usersMgmt.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchUsers(false);

    const handleUpdated = () => fetchUsers(true);
    window.addEventListener("settings-updated", handleUpdated);
    return () => window.removeEventListener("settings-updated", handleUpdated);
  }, [fetchUsers]);

  const getDisplayName = (u: UserItem) =>
    u.full_name || u.name || u.username || `User #${u.id}`;

  const openRoleModal = (u: UserItem) => {
    setEditingUser(u);
    setSelectedRole(u.role || roles[0] || "Admin");
  };

  // Optimistic Update Role + otomatis rollback jika ditolak server (Anti-Lockout)
  const handleUpdateRole = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    const target = editingUser;
    const prevUsers = users;
    const nextUsers = users.map((u) =>
      u.id === target.id ? { ...u, role: selectedRole } : u
    );

    setSubmitting(true);
    setFeedback(null);
    setUsers(nextUsers);
    writeSwrCache<UsersManagementCache>(CACHE_KEY, { users: nextUsers, roles });

    try {
      const res = await api.put(`/settings/users/${target.id}`, {
        role: selectedRole,
      });

      setFeedback({
        type: "success",
        msg: res.data?.message || t("usersMgmt.updateRoleSuccess"),
      });
      setEditingUser(null);
      clearSwrCacheByPrefix("bmp_settings_general_");
      window.dispatchEvent(new CustomEvent("settings-updated"));
    } catch (err) {
      // Rollback state & cache jika gagal
      setUsers(prevUsers);
      writeSwrCache<UsersManagementCache>(CACHE_KEY, {
        users: prevUsers,
        roles,
      });
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("usersMgmt.errUpdateRole")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Optimistic Delete User + rollback otomatis jika gagal
  const handleDeleteUser = async (u: UserItem) => {
    const label = getDisplayName(u);
    if (!window.confirm(t("usersMgmt.confirmDelete", { name: label }))) return;

    const prevUsers = users;
    const nextUsers = users.filter((item) => item.id !== u.id);

    setFeedback(null);
    setUsers(nextUsers);
    writeSwrCache<UsersManagementCache>(CACHE_KEY, { users: nextUsers, roles });

    try {
      const res = await api.delete(`/settings/users/${u.id}`);
      setFeedback({
        type: "success",
        msg: res.data?.message || t("usersMgmt.deleteSuccess"),
      });
      clearSwrCacheByPrefix("bmp_settings_general_");
      window.dispatchEvent(new CustomEvent("settings-updated"));
    } catch (err) {
      setUsers(prevUsers);
      writeSwrCache<UsersManagementCache>(CACHE_KEY, {
        users: prevUsers,
        roles,
      });
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("usersMgmt.errDelete")),
      });
    }
  };

  return (
    <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex items-center gap-4">
        <Link
          to="/settings"
          className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Users className="text-blue-600 dark:text-blue-400 w-7 h-7" />{" "}
            {t("usersMgmt.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("usersMgmt.subtitle")}
          </p>
        </div>
      </div>

      {/* FEEDBACK */}
      {feedback && (
        <div
          className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm transition-colors ${
            feedback.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30"
              : "bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/30"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{feedback.msg}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-1 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* TABEL PENGGUNA */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 font-semibold">{t("usersMgmt.colName")}</th>
                <th className="p-4 font-semibold">{t("usersMgmt.colEmail")}</th>
                <th className="p-4 font-semibold text-center">
                  {t("usersMgmt.colRole")}
                </th>
                <th className="p-4 font-semibold text-center w-28">
                  {t("usersMgmt.colAction")}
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
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700" />
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-48" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {t("usersMgmt.empty")}
                  </td>
                </tr>
              ) : (
                users.map((u) => {
                  const displayName = getDisplayName(u);
                  const isSelf = currentUser?.id === u.id;
                  const isExecutive =
                    u.role === "Admin" || u.role === "Direktur";

                  return (
                    <tr
                      key={u.id}
                      className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0 uppercase">
                            {displayName.slice(0, 2)}
                          </div>
                          <span>{displayName}</span>
                          {isSelf && (
                            <span className="px-2 py-0.5 bg-slate-800 dark:bg-slate-600 text-white text-[10px] rounded-full font-bold">
                              {t("usersMgmt.badgeSelf")}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-400 font-medium">
                        {u.email || "-"}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                            isExecutive
                              ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400"
                              : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <Shield className="w-3 h-3" /> {u.role || "Staff"}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => openRoleModal(u)}
                            className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                            title={t("usersMgmt.editRoleTitle")}
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          {!isSelf ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(u)}
                              className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                              title={t("usersMgmt.deleteTitle")}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className="text-slate-300 dark:text-slate-600 p-2 cursor-not-allowed"
                              title={t("usersMgmt.deleteSelfDisabled")}
                            >
                              <Trash2 className="w-4 h-4" />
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
      </div>

      {/* MODAL UBAH JABATAN (ROLE) */}
      {editingUser && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setEditingUser(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {t("usersMgmt.modalTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateRole} className="p-5 space-y-4">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {t("usersMgmt.modalPromptPrefix")}{" "}
                <b className="text-slate-800 dark:text-white">
                  {getDisplayName(editingUser)}
                </b>
                :
              </p>

              <select
                required
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
              >
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 font-bold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
                >
                  {t("usersMgmt.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold shadow-sm transition-colors"
                >
                  {submitting
                    ? t("usersMgmt.saving")
                    : t("usersMgmt.applyRoleBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}