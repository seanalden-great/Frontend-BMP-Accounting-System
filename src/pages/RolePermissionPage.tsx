// // src/pages/RolePermissionsPage.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import { ArrowLeft, Shield, Grid, Save, Loader2 } from "lucide-react";

// type PermissionAction = "C" | "R" | "U" | "D";
// type PermissionsMatrix = Record<string, Record<string, PermissionAction[]>>;

// const ACTIONS: Array<{
//   key: PermissionAction;
//   title: string;
//   activeClass: string;
// }> = [
//   {
//     key: "C",
//     title: "Create (Tambah Data)",
//     activeClass: "bg-emerald-100 text-emerald-700 border-emerald-300",
//   },
//   {
//     key: "R",
//     title: "Read (Lihat/Buka Menu)",
//     activeClass: "bg-blue-100 text-blue-700 border-blue-300",
//   },
//   {
//     key: "U",
//     title: "Update (Ubah Data)",
//     activeClass: "bg-orange-100 text-orange-700 border-orange-300",
//   },
//   {
//     key: "D",
//     title: "Delete (Hapus Data)",
//     activeClass: "bg-red-100 text-red-700 border-red-300",
//   },
// ];

// export default function RolePermissionsPage() {
//   const [roles, setRoles] = useState<string[]>([]);
//   const [menus, setMenus] = useState<string[]>([]);
//   const [permissions, setPermissions] = useState<PermissionsMatrix>({});
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     const fetchMatrix = async () => {
//       setLoading(true);
//       try {
//         const res = await api.get("/settings/roles");
//         setRoles(res.data.roles || []);
//         setMenus(res.data.menus || []);
//         setPermissions(res.data.permissions || {});
//       } catch (error) {
//         console.error("Gagal mengambil matriks hak akses:", error);
//         Swal.fire({
//           icon: "error",
//           title: "Gagal Memuat",
//           text: "Tidak dapat memuat matriks hak akses (RBAC).",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchMatrix();
//   }, []);

//   const hasPermission = (
//     role: string,
//     menu: string,
//     action: PermissionAction
//   ): boolean => {
//     return Boolean(permissions[role]?.[menu]?.includes(action));
//   };

//   const togglePermission = (
//     role: string,
//     menu: string,
//     action: PermissionAction
//   ) => {
//     setPermissions((prev) => {
//       const roleObj = { ...(prev[role] || {}) };
//       const currentActions = [...(roleObj[menu] || [])];
//       const idx = currentActions.indexOf(action);

//       if (idx >= 0) {
//         currentActions.splice(idx, 1);
//       } else {
//         currentActions.push(action);
//       }

//       if (currentActions.length > 0) {
//         roleObj[menu] = currentActions;
//       } else {
//         delete roleObj[menu];
//       }

//       return {
//         ...prev,
//         [role]: roleObj,
//       };
//     });
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const res = await api.put("/settings/roles", { permissions });
//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           "Matriks Hak Akses (Role) berhasil diperbarui dan diterapkan!",
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal menyimpan matriks hak akses.";
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Memuat matriks hak akses...
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800">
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
//             <Shield className="text-indigo-600 w-7 h-7" /> Matriks Hak Akses
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Tentukan menu dan izin aksi (C / R / U / D) untuk masing-masing
//             jabatan.
//           </p>
//         </div>
//       </div>

//       {/* TABEL MATRIKS RBAC */}
//       <form onSubmit={handleSubmit}>
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//           <div className="overflow-x-auto custom-scrollbar">
//             <table className="w-full text-left border-collapse">
//               <thead className="bg-slate-800 text-white">
//                 <tr>
//                   <th className="p-4 text-sm font-bold uppercase w-1/4 tracking-wider">
//                     Modul / Menu ERP
//                   </th>
//                   {roles.map((role) => (
//                     <th
//                       key={role}
//                       className="p-4 text-sm font-bold text-center border-l border-slate-700 min-w-[135px] tracking-wider"
//                     >
//                       {role}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {menus.map((menu) => (
//                   <tr
//                     key={menu}
//                     className="hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-700 whitespace-nowrap">
//                       <div className="flex items-center gap-2">
//                         <Grid className="w-4 h-4 text-slate-400 shrink-0" />
//                         <span>{menu}</span>
//                       </div>
//                     </td>

//                     {roles.map((role) => (
//                       <td
//                         key={`${role}-${menu}`}
//                         className="p-3 text-center border-l border-slate-100"
//                       >
//                         <div className="flex items-center justify-center gap-1.5">
//                           {ACTIONS.map((act) => {
//                             const active = hasPermission(role, menu, act.key);
//                             return (
//                               <button
//                                 key={act.key}
//                                 type="button"
//                                 title={act.title}
//                                 onClick={() =>
//                                   togglePermission(role, menu, act.key)
//                                 }
//                                 className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all cursor-pointer ${
//                                   active
//                                     ? act.activeClass
//                                     : "text-slate-400 bg-slate-100 border-slate-200 hover:bg-slate-200"
//                                 }`}
//                               >
//                                 {act.key}
//                               </button>
//                             );
//                           })}
//                         </div>
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//             <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
//               <span>
//                 <b className="text-emerald-700">C</b> = Create
//               </span>
//               <span>
//                 <b className="text-blue-700">R</b> = Read
//               </span>
//               <span>
//                 <b className="text-orange-700">U</b> = Update
//               </span>
//               <span>
//                 <b className="text-red-700">D</b> = Delete
//               </span>
//             </div>

//             <button
//               type="submit"
//               disabled={saving}
//               className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
//             >
//               {saving ? (
//                 <Loader2 className="w-4 h-4 animate-spin" />
//               ) : (
//                 <Save className="w-4 h-4" />
//               )}
//               {saving ? "Menyimpan..." : "Terapkan & Simpan Akses"}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// // src/pages/RolePermissionPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowLeft,
//   Shield,
//   Grid,
//   Save,
//   CheckCircle,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ActionKey = "C" | "R" | "U" | "D";
// type PermissionMatrix = Record<string, Record<string, ActionKey[]>>;

// const ACTION_CONFIG: {
//   key: ActionKey;
//   title: string;
//   activeClass: string;
// }[] = [
//   {
//     key: "C",
//     title: "Create (Tambah Data)",
//     activeClass:
//       "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
//   },
//   {
//     key: "R",
//     title: "Read (Lihat / Buka Menu)",
//     activeClass:
//       "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800",
//   },
//   {
//     key: "U",
//     title: "Update (Ubah Data)",
//     activeClass:
//       "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-300 dark:border-orange-800",
//   },
//   {
//     key: "D",
//     title: "Delete (Hapus Data)",
//     activeClass:
//       "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-300 dark:border-red-800",
//   },
// ];

// export default function RolePermissionPage() {
//   const [roles, setRoles] = useState<string[]>([]);
//   const [menus, setMenus] = useState<string[]>([]);
//   const [permissions, setPermissions] = useState<PermissionMatrix>({});

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const fetchMatrix = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/settings/roles");
//       const d = res.data?.data;
//       setRoles(d?.roles ?? []);
//       setMenus(d?.menus ?? []);
//       setPermissions(d?.permissions ?? {});
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat matriks hak akses."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchMatrix();
//   }, [fetchMatrix]);

//   const togglePermission = (role: string, menu: string, action: ActionKey) => {
//     setPermissions((prev) => {
//       const roleObj = { ...(prev[role] ?? {}) };
//       const currentActions = roleObj[menu] ?? [];
//       const exists = currentActions.includes(action);

//       const nextActions = exists
//         ? currentActions.filter((a) => a !== action)
//         : [...currentActions, action];

//       if (nextActions.length === 0) {
//         delete roleObj[menu];
//       } else {
//         roleObj[menu] = nextActions;
//       }

//       return { ...prev, [role]: roleObj };
//     });
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.put("/settings/roles", { permissions });
//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           "Matriks Hak Akses (Role) berhasil diperbarui dan diterapkan!",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan matriks hak akses."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200">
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
//             <Shield className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Matriks Hak Akses
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Tentukan menu dan hak aksi (C/R/U/D) untuk masing-masing jabatan.
//           </p>
//         </div>
//       </div>

//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm ${
//             feedback.type === "success"
//               ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/30"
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

//       {/* TABEL MATRIKS RBAC */}
//       <form onSubmit={handleSubmit}>
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse min-w-[900px]">
//               <thead className="bg-slate-800 dark:bg-slate-900/70 text-white">
//                 <tr>
//                   <th className="p-4 text-sm font-bold uppercase w-56 tracking-wider">
//                     Modul / Menu ERP
//                   </th>
//                   {loading
//                     ? Array.from({ length: 6 }).map((_, i) => (
//                         <th
//                           key={i}
//                           className="p-4 text-center border-l border-slate-700 w-32"
//                         >
//                           <div className="h-4 bg-slate-600 rounded w-16 mx-auto animate-pulse" />
//                         </th>
//                       ))
//                     : roles.map((role) => (
//                         <th
//                           key={role}
//                           className="p-4 text-sm font-bold text-center border-l border-slate-700 w-32 tracking-wider"
//                         >
//                           {role}
//                         </th>
//                       ))}
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
//                 {loading
//                   ? Array.from({ length: 8 }).map((_, i) => (
//                       <tr key={i} className="animate-pulse">
//                         <td className="p-4">
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                         </td>
//                         {Array.from({ length: 6 }).map((__, c) => (
//                           <td
//                             key={c}
//                             className="p-3 border-l border-slate-100 dark:border-slate-700/50"
//                           >
//                             <div className="flex justify-center gap-1.5">
//                               {Array.from({ length: 4 }).map((___, k) => (
//                                 <div
//                                   key={k}
//                                   className="w-6 h-6 rounded bg-slate-200 dark:bg-slate-700"
//                                 />
//                               ))}
//                             </div>
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   : menus.map((menu) => (
//                       <tr
//                         key={menu}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 text-sm font-bold text-slate-700 dark:text-slate-300">
//                           <div className="flex items-center gap-2">
//                             <Grid className="w-4 h-4 text-slate-400 shrink-0" />
//                             <span>{menu}</span>
//                           </div>
//                         </td>

//                         {roles.map((role) => {
//                           const menuPerms = permissions[role]?.[menu] ?? [];
//                           return (
//                             <td
//                               key={`${role}-${menu}`}
//                               className="p-3 text-center border-l border-slate-100 dark:border-slate-700/50"
//                             >
//                               <div className="flex items-center justify-center gap-1.5">
//                                 {ACTION_CONFIG.map((act) => {
//                                   const checked = menuPerms.includes(act.key);
//                                   return (
//                                     <button
//                                       key={act.key}
//                                       type="button"
//                                       title={act.title}
//                                       onClick={() =>
//                                         togglePermission(role, menu, act.key)
//                                       }
//                                       className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all ${
//                                         checked
//                                           ? act.activeClass
//                                           : "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600"
//                                       }`}
//                                     >
//                                       {act.key}
//                                     </button>
//                                   );
//                                 })}
//                               </div>
//                             </td>
//                           );
//                         })}
//                       </tr>
//                     ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
//             <button
//               type="submit"
//               disabled={submitting || loading}
//               className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm"
//             >
//               <Save className="w-4 h-4" />{" "}
//               {submitting ? "Menyimpan..." : "Terapkan & Simpan Akses"}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// src/pages/RolePermissionPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowLeft,
//   Shield,
//   Grid,
//   Save,
//   CheckCircle,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type ActionKey = "C" | "R" | "U" | "D";
// type PermissionMatrix = Record<string, Record<string, ActionKey[]>>;

// type RoleMatrixCache = {
//   roles: string[];
//   menus: string[];
//   permissions: PermissionMatrix;
// };

// const CACHE_KEY = "bmp_settings_roles_v1";

// const ACTION_CONFIG: {
//   key: ActionKey;
//   title: string;
//   activeClass: string;
// }[] = [
//   {
//     key: "C",
//     title: "Create (Tambah Data)",
//     activeClass:
//       "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
//   },
//   {
//     key: "R",
//     title: "Read (Lihat / Buka Menu)",
//     activeClass:
//       "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800",
//   },
//   {
//     key: "U",
//     title: "Update (Ubah Data)",
//     activeClass:
//       "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-300 dark:border-orange-800",
//   },
//   {
//     key: "D",
//     title: "Delete (Hapus Data)",
//     activeClass:
//       "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-300 dark:border-red-800",
//   },
// ];

// export default function RolePermissionPage() {
//   const initialCacheRef = useRef<RoleMatrixCache | null>(
//     readSwrCache<RoleMatrixCache>(CACHE_KEY)
//   );

//   const [roles, setRoles] = useState<string[]>(
//     () => initialCacheRef.current?.roles ?? []
//   );
//   const [menus, setMenus] = useState<string[]>(
//     () => initialCacheRef.current?.menus ?? []
//   );
//   const [permissions, setPermissions] = useState<PermissionMatrix>(
//     () => initialCacheRef.current?.permissions ?? {}
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const fetchMatrix = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/settings/roles", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: RoleMatrixCache = {
//         roles: d?.roles ?? [],
//         menus: d?.menus ?? [],
//         permissions: d?.permissions ?? {},
//       };
//       setRoles(fresh.roles);
//       setMenus(fresh.menus);
//       setPermissions(fresh.permissions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat matriks hak akses."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchMatrix(false);
//   }, [fetchMatrix]);

//   const togglePermission = (role: string, menu: string, action: ActionKey) => {
//     setPermissions((prev) => {
//       const roleObj = { ...(prev[role] ?? {}) };
//       const currentActions = roleObj[menu] ?? [];
//       const exists = currentActions.includes(action);

//       const nextActions = exists
//         ? currentActions.filter((a) => a !== action)
//         : [...currentActions, action];

//       if (nextActions.length === 0) {
//         delete roleObj[menu];
//       } else {
//         roleObj[menu] = nextActions;
//       }

//       return { ...prev, [role]: roleObj };
//     });
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.put("/settings/roles", { permissions });

//       // 1. Perbarui cache lokal halaman Matrix Role
//       writeSwrCache<RoleMatrixCache>(CACHE_KEY, { roles, menus, permissions });

//       // 2. Bersihkan cache SWR modul yang menyimpan flag permissions (C/U/D)
//       clearSwrCacheByPrefix("bmp_accounts_");
//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_fixed_assets_");
//       clearSwrCacheByPrefix("bmp_payroll_");
//       clearSwrCacheByPrefix("bmp_journals_recon_");

//       // 3. Picu AuthContext agar segera refresh /auth/me?refresh=1 & perbarui Sidebar real-time
//       window.dispatchEvent(new CustomEvent("settings-updated"));

//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           "Matriks Hak Akses (Role) berhasil diperbarui dan diterapkan!",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan matriks hak akses."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200 transition-colors">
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
//             <Shield className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Matriks Hak Akses
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Tentukan menu dan hak aksi (C/R/U/D) untuk masing-masing jabatan.
//           </p>
//         </div>
//       </div>

//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/30"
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

//       {/* TABEL MATRIKS RBAC */}
//       <form onSubmit={handleSubmit}>
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse min-w-[900px]">
//               <thead className="bg-slate-800 dark:bg-slate-900/70 text-white">
//                 <tr>
//                   <th className="p-4 text-sm font-bold uppercase w-56 tracking-wider">
//                     Modul / Menu ERP
//                   </th>
//                   {loading
//                     ? Array.from({ length: 6 }).map((_, i) => (
//                         <th
//                           key={i}
//                           className="p-4 text-center border-l border-slate-700 w-32"
//                         >
//                           <div className="h-4 bg-slate-600 rounded w-16 mx-auto animate-pulse" />
//                         </th>
//                       ))
//                     : roles.map((role) => (
//                         <th
//                           key={role}
//                           className="p-4 text-sm font-bold text-center border-l border-slate-700 w-32 tracking-wider"
//                         >
//                           {role}
//                         </th>
//                       ))}
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
//                 {loading
//                   ? Array.from({ length: 8 }).map((_, i) => (
//                       <tr key={i} className="animate-pulse">
//                         <td className="p-4">
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                         </td>
//                         {Array.from({ length: 6 }).map((__, c) => (
//                           <td
//                             key={c}
//                             className="p-3 border-l border-slate-100 dark:border-slate-700/50"
//                           >
//                             <div className="flex justify-center gap-1.5">
//                               {Array.from({ length: 4 }).map((___, k) => (
//                                 <div
//                                   key={k}
//                                   className="w-6 h-6 rounded bg-slate-200 dark:bg-slate-700"
//                                 />
//                               ))}
//                             </div>
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   : menus.map((menu) => (
//                       <tr
//                         key={menu}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 text-sm font-bold text-slate-700 dark:text-slate-300">
//                           <div className="flex items-center gap-2">
//                             <Grid className="w-4 h-4 text-slate-400 shrink-0" />
//                             <span>{menu}</span>
//                           </div>
//                         </td>

//                         {roles.map((role) => {
//                           const menuPerms = permissions[role]?.[menu] ?? [];
//                           return (
//                             <td
//                               key={`${role}-${menu}`}
//                               className="p-3 text-center border-l border-slate-100 dark:border-slate-700/50"
//                             >
//                               <div className="flex items-center justify-center gap-1.5">
//                                 {ACTION_CONFIG.map((act) => {
//                                   const checked = menuPerms.includes(act.key);
//                                   return (
//                                     <button
//                                       key={act.key}
//                                       type="button"
//                                       title={act.title}
//                                       onClick={() =>
//                                         togglePermission(role, menu, act.key)
//                                       }
//                                       className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all ${
//                                         checked
//                                           ? act.activeClass
//                                           : "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600"
//                                       }`}
//                                     >
//                                       {act.key}
//                                     </button>
//                                   );
//                                 })}
//                               </div>
//                             </td>
//                           );
//                         })}
//                       </tr>
//                     ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
//             <button
//               type="submit"
//               disabled={submitting || loading}
//               className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm"
//             >
//               <Save className="w-4 h-4" />{" "}
//               {submitting ? "Menyimpan..." : "Terapkan & Simpan Akses"}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// // src/pages/RolePermissionPage.tsx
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
//   ArrowLeft,
//   Shield,
//   Grid,
//   Save,
//   CheckCircle,
//   AlertCircle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type ActionKey = "C" | "R" | "U" | "D";
// type PermissionMatrix = Record<string, Record<string, ActionKey[]>>;

// type RoleMatrixCache = {
//   roles: string[];
//   menus: string[];
//   permissions: PermissionMatrix;
// };

// const CACHE_KEY = "bmp_settings_roles_v1";

// export default function RolePermissionPage() {
//   const { t } = useLanguage();

//   const actionConfig = useMemo<
//     {
//       key: ActionKey;
//       title: string;
//       activeClass: string;
//     }[]
//   >(
//     () => [
//       {
//         key: "C",
//         title: t("rolePerms.actionCreate"),
//         activeClass:
//           "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
//       },
//       {
//         key: "R",
//         title: t("rolePerms.actionRead"),
//         activeClass:
//           "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800",
//       },
//       {
//         key: "U",
//         title: t("rolePerms.actionUpdate"),
//         activeClass:
//           "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-300 dark:border-orange-800",
//       },
//       {
//         key: "D",
//         title: t("rolePerms.actionDelete"),
//         activeClass:
//           "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-300 dark:border-red-800",
//       },
//     ],
//     [t]
//   );

//   const initialCacheRef = useRef<RoleMatrixCache | null>(
//     readSwrCache<RoleMatrixCache>(CACHE_KEY)
//   );

//   const [roles, setRoles] = useState<string[]>(
//     () => initialCacheRef.current?.roles ?? []
//   );
//   const [menus, setMenus] = useState<string[]>(
//     () => initialCacheRef.current?.menus ?? []
//   );
//   const [permissions, setPermissions] = useState<PermissionMatrix>(
//     () => initialCacheRef.current?.permissions ?? {}
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const fetchMatrix = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/settings/roles", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: RoleMatrixCache = {
//           roles: d?.roles ?? [],
//           menus: d?.menus ?? [],
//           permissions: d?.permissions ?? {},
//         };
//         setRoles(fresh.roles);
//         setMenus(fresh.menus);
//         setPermissions(fresh.permissions);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("rolePerms.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchMatrix(false);
//   }, [fetchMatrix]);

//   const togglePermission = (role: string, menu: string, action: ActionKey) => {
//     setPermissions((prev) => {
//       const roleObj = { ...(prev[role] ?? {}) };
//       const currentActions = roleObj[menu] ?? [];
//       const exists = currentActions.includes(action);

//       const nextActions = exists
//         ? currentActions.filter((a) => a !== action)
//         : [...currentActions, action];

//       if (nextActions.length === 0) {
//         delete roleObj[menu];
//       } else {
//         roleObj[menu] = nextActions;
//       }

//       return { ...prev, [role]: roleObj };
//     });
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.put("/settings/roles", { permissions });

//       // 1. Perbarui cache lokal halaman Matrix Role
//       writeSwrCache<RoleMatrixCache>(CACHE_KEY, { roles, menus, permissions });

//       // 2. Bersihkan cache SWR modul yang menyimpan flag permissions (C/U/D)
//       clearSwrCacheByPrefix("bmp_accounts_");
//       clearSwrCacheByPrefix("bmp_contacts_");
//       clearSwrCacheByPrefix("bmp_fixed_assets_");
//       clearSwrCacheByPrefix("bmp_payroll_");
//       clearSwrCacheByPrefix("bmp_journals_recon_");

//       // 3. Picu AuthContext agar segera refresh /auth/me?refresh=1 & perbarui Sidebar real-time
//       window.dispatchEvent(new CustomEvent("settings-updated"));

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("rolePerms.saveSuccess"),
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("rolePerms.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200 transition-colors">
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
//             <Shield className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("rolePerms.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("rolePerms.subtitle")}
//           </p>
//         </div>
//       </div>

//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm transition-colors ${
//             feedback.type === "success"
//               ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/30"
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

//       {/* TABEL MATRIKS RBAC */}
//       <form onSubmit={handleSubmit}>
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse min-w-[900px]">
//               <thead className="bg-slate-800 dark:bg-slate-900/70 text-white">
//                 <tr>
//                   <th className="p-4 text-sm font-bold uppercase w-56 tracking-wider">
//                     {t("rolePerms.colModule")}
//                   </th>
//                   {loading
//                     ? Array.from({ length: 6 }).map((_, i) => (
//                         <th
//                           key={i}
//                           className="p-4 text-center border-l border-slate-700 w-32"
//                         >
//                           <div className="h-4 bg-slate-600 rounded w-16 mx-auto animate-pulse" />
//                         </th>
//                       ))
//                     : roles.map((role) => (
//                         <th
//                           key={role}
//                           className="p-4 text-sm font-bold text-center border-l border-slate-700 w-32 tracking-wider"
//                         >
//                           {role}
//                         </th>
//                       ))}
//                 </tr>
//               </thead>

//               <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
//                 {loading
//                   ? Array.from({ length: 8 }).map((_, i) => (
//                       <tr key={i} className="animate-pulse">
//                         <td className="p-4">
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                         </td>
//                         {Array.from({ length: 6 }).map((__, c) => (
//                           <td
//                             key={c}
//                             className="p-3 border-l border-slate-100 dark:border-slate-700/50"
//                           >
//                             <div className="flex justify-center gap-1.5">
//                               {Array.from({ length: 4 }).map((___, k) => (
//                                 <div
//                                   key={k}
//                                   className="w-6 h-6 rounded bg-slate-200 dark:bg-slate-700"
//                                 />
//                               ))}
//                             </div>
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   : menus.map((menu) => (
//                       <tr
//                         key={menu}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-4 text-sm font-bold text-slate-700 dark:text-slate-300">
//                           <div className="flex items-center gap-2">
//                             <Grid className="w-4 h-4 text-slate-400 shrink-0" />
//                             <span>{menu}</span>
//                           </div>
//                         </td>

//                         {roles.map((role) => {
//                           const menuPerms = permissions[role]?.[menu] ?? [];
//                           return (
//                             <td
//                               key={`${role}-${menu}`}
//                               className="p-3 text-center border-l border-slate-100 dark:border-slate-700/50"
//                             >
//                               <div className="flex items-center justify-center gap-1.5">
//                                 {actionConfig.map((act) => {
//                                   const checked = menuPerms.includes(act.key);
//                                   return (
//                                     <button
//                                       key={act.key}
//                                       type="button"
//                                       title={act.title}
//                                       onClick={() =>
//                                         togglePermission(role, menu, act.key)
//                                       }
//                                       className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all ${
//                                         checked
//                                           ? act.activeClass
//                                           : "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600"
//                                       }`}
//                                     >
//                                       {act.key}
//                                     </button>
//                                   );
//                                 })}
//                               </div>
//                             </td>
//                           );
//                         })}
//                       </tr>
//                     ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
//             <button
//               type="submit"
//               disabled={submitting || loading}
//               className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm"
//             >
//               <Save className="w-4 h-4" />{" "}
//               {submitting ? t("rolePerms.saving") : t("rolePerms.saveBtn")}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// src/pages/RolePermissionPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  Fragment,
  type FormEvent,
} from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Grid,
  Save,
  CheckCircle,
  AlertCircle,
  X,
  Search,
  RotateCcw,
  Sparkles,
  Lock,
  CheckSquare,
  Square,
  RefreshCw,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

type ActionKey = "C" | "R" | "U" | "D";
type PermissionMatrix = Record<string, Record<string, ActionKey[]>>;

type ModuleMeta = {
  group: string;
  allowed_actions: ActionKey[];
  description: string;
};

type RoleMatrixCache = {
  roles: string[];
  menus: string[];
  moduleMeta: Record<string, ModuleMeta>;
  permissions: PermissionMatrix;
  defaultPermissions: PermissionMatrix;
};

const CACHE_KEY = "bmp_settings_roles_v2";
const ACTION_ORDER: readonly ActionKey[] = ["C", "R", "U", "D"];

const FALLBACK_MODULE_META: Record<string, ModuleMeta> = {
  Dashboard: {
    group: "Utama & Kolaborasi",
    allowed_actions: ["R"],
    description: "Ringkasan KPI, grafik arus kas, dan notifikasi ERP",
  },
  Persetujuan: {
    group: "Utama & Kolaborasi",
    allowed_actions: ["R", "U"],
    description: "Lihat antrean (R) serta Setujui / Tolak SO & PO (U)",
  },
  Workspace: {
    group: "Utama & Kolaborasi",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Board Kanban, kartu, upload file (*.*), link URL & Activity Log",
  },
  Penjualan: {
    group: "Transaksi & Operasional",
    allowed_actions: ["C", "R", "U", "D"],
    description: "SO, Surat Jalan, Invoice, pembayaran multi-bank, edit & hapus",
  },
  Pembelian: {
    group: "Transaksi & Operasional",
    allowed_actions: ["C", "R", "U", "D"],
    description: "PO/RFQ, penerimaan & batal terima gudang, tagihan, edit & hapus",
  },
  Biaya: {
    group: "Transaksi & Operasional",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Pengajuan KBD, pelunasan langsung Kas/Bank, edit & hapus biaya",
  },
  Produk: {
    group: "Gudang & Master Data",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Master produk, kategori, kartu stok & ekspor laporan stok",
  },
  Inventori: {
    group: "Gudang & Master Data",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Barang masuk/keluar (satuan Sak/Kg, supir, plat) & stock opname",
  },
  Kontak: {
    group: "Gudang & Master Data",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Master Customer, Supplier, NIK/NPWP & quick-add kontak",
  },
  "Kas & Bank": {
    group: "Keuangan & Akuntansi",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Mutasi bank, jurnal memorial, duplikat, edit/hapus jurnal & rekonsiliasi",
  },
  "Akun CoA": {
    group: "Keuangan & Akuntansi",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Daftar akun CoA, tambah akun & ubah kode akun tersinkronisasi",
  },
  "Aset Tetap": {
    group: "Keuangan & Akuntansi",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Registrasi aset tetap, penyusutan bulanan & penghapusan aset",
  },
  "Laporan Keuangan": {
    group: "Keuangan & Akuntansi",
    allowed_actions: ["R"],
    description: "Laba Rugi, Neraca, Arus Kas, Buku Besar & cetak/ekspor",
  },
  Penggajian: {
    group: "SDM & Sistem",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Data karyawan, potongan absensi, slip & jurnal penggajian",
  },
  Pengaturan: {
    group: "SDM & Sistem",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Profil perusahaan, manajemen user & Matriks Hak Akses (RBAC)",
  },
  FAQ: {
    group: "SDM & Sistem",
    allowed_actions: ["C", "R", "U", "D"],
    description: "Panduan penggunaan sistem ERP & pengelolaan daftar FAQ",
  },
};

const cloneMatrix = (matrix: PermissionMatrix): PermissionMatrix => {
  const out: PermissionMatrix = {};
  for (const [role, roleMenus] of Object.entries(matrix)) {
    out[role] = {};
    for (const [menu, actions] of Object.entries(roleMenus || {})) {
      out[role][menu] = [...actions];
    }
  }
  return out;
};

const serializeMatrix = (
  matrix: PermissionMatrix,
  roles: string[],
  menus: string[]
): string => {
  const stable: PermissionMatrix = {};
  for (const role of roles) {
    stable[role] = {};
    for (const menu of menus) {
      const acts = matrix[role]?.[menu];
      if (acts && acts.length > 0) {
        stable[role][menu] = ACTION_ORDER.filter((a) => acts.includes(a));
      }
    }
  }
  return JSON.stringify(stable);
};

export default function RolePermissionPage() {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const currentUserRole = user?.role ?? "";

  const tr = useCallback(
    (key: string, idFallback: string, enFallback: string) => {
      const translated = t(key);
      if (translated && translated !== key) return translated;
      return isEn ? enFallback : idFallback;
    },
    [t, isEn]
  );

  const actionConfig = useMemo<
    {
      key: ActionKey;
      title: string;
      shortLabel: string;
      activeClass: string;
    }[]
  >(
    () => [
      {
        key: "C",
        title: t("rolePerms.actionCreate"),
        shortLabel: isEn ? "Create" : "Tambah",
        activeClass:
          "bg-emerald-100 dark:bg-emerald-900/35 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700",
      },
      {
        key: "R",
        title: t("rolePerms.actionRead"),
        shortLabel: isEn ? "Read" : "Lihat",
        activeClass:
          "bg-blue-100 dark:bg-blue-900/35 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700",
      },
      {
        key: "U",
        title: t("rolePerms.actionUpdate"),
        shortLabel: isEn ? "Update" : "Ubah",
        activeClass:
          "bg-orange-100 dark:bg-orange-900/35 text-orange-700 dark:text-orange-300 border-orange-300 dark:border-orange-700",
      },
      {
        key: "D",
        title: t("rolePerms.actionDelete"),
        shortLabel: isEn ? "Delete" : "Hapus",
        activeClass:
          "bg-red-100 dark:bg-red-900/35 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700",
      },
    ],
    [t, isEn]
  );

  const initialCacheRef = useRef<RoleMatrixCache | null>(
    readSwrCache<RoleMatrixCache>(CACHE_KEY)
  );

  const [roles, setRoles] = useState<string[]>(
    () => initialCacheRef.current?.roles ?? []
  );
  const [menus, setMenus] = useState<string[]>(
    () => initialCacheRef.current?.menus ?? []
  );
  const [moduleMeta, setModuleMeta] = useState<Record<string, ModuleMeta>>(
    () => initialCacheRef.current?.moduleMeta ?? FALLBACK_MODULE_META
  );
  const [permissions, setPermissions] = useState<PermissionMatrix>(
    () => initialCacheRef.current?.permissions ?? {}
  );
  const [savedPermissions, setSavedPermissions] = useState<PermissionMatrix>(
    () => cloneMatrix(initialCacheRef.current?.permissions ?? {})
  );
  const [defaultPermissions, setDefaultPermissions] = useState<PermissionMatrix>(
    () => initialCacheRef.current?.defaultPermissions ?? {}
  );

  const [searchMenu, setSearchMenu] = useState("");
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [refreshing, setRefreshing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const getAllowedActions = useCallback(
    (menu: string): ActionKey[] =>
      moduleMeta[menu]?.allowed_actions ??
      FALLBACK_MODULE_META[menu]?.allowed_actions ?? ["C", "R", "U", "D"],
    [moduleMeta]
  );

  const isLockedAction = useCallback(
    (role: string, menu: string, action: ActionKey): boolean => {
      if (menu !== "Pengaturan") return false;
      if (role === "Developer") return true;
      if (role === currentUserRole && (action === "R" || action === "U")) {
        return true;
      }
      return false;
    },
    [currentUserRole]
  );

  const fetchMatrix = useCallback(
    async (forceRefresh = false) => {
      if (forceRefresh) setRefreshing(true);
      try {
        const res = await api.get("/settings/roles", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: RoleMatrixCache = {
          roles: d?.roles ?? [],
          menus: d?.menus ?? [],
          moduleMeta: d?.moduleMeta ?? FALLBACK_MODULE_META,
          permissions: d?.permissions ?? {},
          defaultPermissions: d?.defaultPermissions ?? {},
        };
        setRoles(fresh.roles);
        setMenus(fresh.menus);
        setModuleMeta(fresh.moduleMeta);
        setPermissions(fresh.permissions);
        setSavedPermissions(cloneMatrix(fresh.permissions));
        setDefaultPermissions(fresh.defaultPermissions);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("rolePerms.errLoad")),
        });
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchMatrix(false);
  }, [fetchMatrix]);

  const hasUnsavedChanges = useMemo(() => {
    if (loading || roles.length === 0) return false;
    return (
      serializeMatrix(permissions, roles, menus) !==
      serializeMatrix(savedPermissions, roles, menus)
    );
  }, [loading, permissions, savedPermissions, roles, menus]);

  // Toggle 1 tombol izin dengan aturan dependensi otomatis (C/U/D <-> R) & Anti-Lockout
  const togglePermission = (role: string, menu: string, action: ActionKey) => {
    const allowed = getAllowedActions(menu);
    if (!allowed.includes(action)) return;
    if (isLockedAction(role, menu, action)) return;

    setPermissions((prev) => {
      const roleObj = { ...(prev[role] ?? {}) };
      const current = roleObj[menu] ?? [];
      const isChecked = current.includes(action);

      let next: ActionKey[];
      if (isChecked) {
        if (action === "R") {
          // Matikan R -> otomatis matikan C, U, D (kecuali aksi terkunci anti-lockout)
          next = current.filter((a) => isLockedAction(role, menu, a));
        } else {
          next = current.filter((a) => a !== action);
        }
      } else {
        // Nyalakan C / U / D -> otomatis nyalakan R jika tersedia
        const set = new Set<ActionKey>([...current, action]);
        if (allowed.includes("R")) {
          set.add("R");
        }
        next = ACTION_ORDER.filter((a) => set.has(a));
      }

      if (next.length === 0) {
        delete roleObj[menu];
      } else {
        roleObj[menu] = next;
      }

      return { ...prev, [role]: roleObj };
    });
  };

  // Toggle seluruh aksi yang valid untuk 1 kolom Role
  const toggleAllForRole = (role: string) => {
    const allEnabled = menus.every((menu) => {
      const allowed = getAllowedActions(menu);
      const curr = permissions[role]?.[menu] ?? [];
      return allowed.every((a) => curr.includes(a));
    });

    setPermissions((prev) => {
      const nextRoleObj: Record<string, ActionKey[]> = {};
      for (const menu of menus) {
        const allowed = getAllowedActions(menu);
        if (allEnabled) {
          const kept = allowed.filter((a) => isLockedAction(role, menu, a));
          if (kept.length > 0) nextRoleObj[menu] = kept;
        } else {
          nextRoleObj[menu] = [...allowed];
        }
      }
      return { ...prev, [role]: nextRoleObj };
    });
  };

  // Toggle seluruh aksi yang valid untuk 1 baris Modul across semua Role
  const toggleAllForMenu = (menu: string) => {
    const allowed = getAllowedActions(menu);
    const allEnabled = roles.every((role) => {
      const curr = permissions[role]?.[menu] ?? [];
      return allowed.every((a) => curr.includes(a));
    });

    setPermissions((prev) => {
      const copy = cloneMatrix(prev);
      for (const role of roles) {
        if (!copy[role]) copy[role] = {};
        if (allEnabled) {
          const kept = allowed.filter((a) => isLockedAction(role, menu, a));
          if (kept.length > 0) copy[role][menu] = kept;
          else delete copy[role][menu];
        } else {
          copy[role][menu] = [...allowed];
        }
      }
      return copy;
    });
  };

  const handleApplyDefaultPreset = () => {
    if (Object.keys(defaultPermissions).length === 0) return;
    if (
      !window.confirm(
        tr(
          "rolePerms.confirmPreset",
          "Terapkan preset rekomendasi hak akses standar ERP? Perubahan baru akan aktif setelah Anda klik Simpan.",
          "Apply recommended ERP default role preset? Changes take effect after you click Save."
        )
      )
    ) {
      return;
    }

    const next = cloneMatrix(defaultPermissions);
    // Pertahankan proteksi anti-lockout untuk role akun yang sedang login
    if (currentUserRole && roles.includes(currentUserRole)) {
      const curr = next[currentUserRole]?.Pengaturan ?? [];
      const merged = new Set<ActionKey>([...curr, "R", "U"]);
      if (!next[currentUserRole]) next[currentUserRole] = {};
      next[currentUserRole].Pengaturan = ACTION_ORDER.filter((a) =>
        merged.has(a)
      );
    }
    setPermissions(next);
    setFeedback({
      type: "success",
      msg: tr(
        "rolePerms.presetApplied",
        "Preset standar diterapkan ke draf matriks. Klik Simpan untuk memberlakukan.",
        "Default preset loaded into draft. Click Save to apply."
      ),
    });
  };

  const handleRevertDraft = () => {
    setPermissions(cloneMatrix(savedPermissions));
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await api.put("/settings/roles", { permissions });
      const applied: PermissionMatrix = res.data?.data ?? permissions;

      setPermissions(applied);
      setSavedPermissions(cloneMatrix(applied));

      // 1. Perbarui cache lokal halaman Matrix Role
      writeSwrCache<RoleMatrixCache>(CACHE_KEY, {
        roles,
        menus,
        moduleMeta,
        permissions: applied,
        defaultPermissions,
      });

      // 2. Bersihkan seluruh cache SWR modul agar hak akses C/R/U/D langsung sinkron
      [
        "bmp_settings_roles_",
        "bmp_accounts_",
        "bmp_contacts_",
        "bmp_fixed_assets_",
        "bmp_payroll_",
        "bmp_journals_",
        "bmp_sales_",
        "bmp_purchase_",
        "bmp_products_",
        "bmp_expenses_",
        "bmp_inventory_",
        "bmp_reports_",
      ].forEach((prefix) => clearSwrCacheByPrefix(prefix));

      // 3. Picu AuthContext & modul aktif agar refresh /auth/me & Sidebar real-time
      window.dispatchEvent(new CustomEvent("settings-updated"));
      window.dispatchEvent(new CustomEvent("finance-updated"));

      setFeedback({
        type: "success",
        msg: res.data?.message || t("rolePerms.saveSuccess"),
      });
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("rolePerms.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Pengelompokan modul berdasarkan grup + filter pencarian 0ms
  const groupedMenus = useMemo(() => {
    const q = searchMenu.trim().toLowerCase();
    const groups: { name: string; items: string[] }[] = [];
    const groupMap = new Map<string, string[]>();

    for (const menu of menus) {
      const meta = moduleMeta[menu] ?? FALLBACK_MODULE_META[menu];
      const desc = meta?.description ?? "";
      const groupName = meta?.group ?? "Lainnya";

      if (q && !`${menu} ${desc} ${groupName}`.toLowerCase().includes(q)) {
        continue;
      }

      if (!groupMap.has(groupName)) {
        const arr: string[] = [];
        groupMap.set(groupName, arr);
        groups.push({ name: groupName, items: arr });
      }
      groupMap.get(groupName)!.push(menu);
    }

    return groups;
  }, [menus, moduleMeta, searchMenu]);

  // Statistik jumlah modul aktif per Role
  const roleActiveCounts = useMemo(() => {
    const counts: Record<string, { activeMenus: number; isFull: boolean }> = {};
    for (const role of roles) {
      let activeMenus = 0;
      let fullCount = 0;
      for (const menu of menus) {
        const curr = permissions[role]?.[menu] ?? [];
        const allowed = getAllowedActions(menu);
        if (curr.length > 0) activeMenus++;
        if (allowed.every((a) => curr.includes(a))) fullCount++;
      }
      counts[role] = {
        activeMenus,
        isFull: menus.length > 0 && fullCount === menus.length,
      };
    }
    return counts;
  }, [roles, menus, permissions, getAllowedActions]);

  return (
    <div className="space-y-6 pb-10 max-w-7xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/settings"
            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
              <Shield className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
              {t("rolePerms.title")}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
              {t("rolePerms.subtitle")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <button
            type="button"
            onClick={() => fetchMatrix(true)}
            disabled={refreshing || loading}
            title={isEn ? "Refresh matrix" : "Segarkan matriks"}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>{isEn ? "Refresh" : "Segarkan"}</span>
          </button>

          <button
            type="button"
            onClick={handleApplyDefaultPreset}
            disabled={loading || Object.keys(defaultPermissions).length === 0}
            className="px-3.5 py-2 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {tr(
                "rolePerms.presetBtn",
                "Preset Standar",
                "Apply Default Preset"
              )}
            </span>
          </button>
        </div>
      </div>

      {/* FEEDBACK */}
      {feedback && (
        <div
          className={`p-4 rounded-lg font-bold border flex items-center justify-between gap-2 text-sm transition-colors ${
            feedback.type === "success"
              ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/30"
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

      {/* TOOLBAR: LEGENDA CRUD + PENCARIAN MODUL */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 transition-colors">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {actionConfig.map((act) => (
            <span
              key={act.key}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold border ${act.activeClass}`}
            >
              <span className="font-black">{act.key}</span>
              <span className="font-semibold opacity-90">{act.shortLabel}</span>
            </span>
          ))}
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 ml-1">
            <Lock className="w-3.5 h-3.5 text-amber-500" />
            {tr(
              "rolePerms.autoReadHint",
              "Aktifkan C/U/D otomatis mengaktifkan R",
              "Enabling C/U/D automatically enables R"
            )}
          </span>
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchMenu}
            onChange={(e) => setSearchMenu(e.target.value)}
            placeholder={tr(
              "rolePerms.searchPh",
              "Cari modul atau fitur...",
              "Search module or feature..."
            )}
            className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {searchMenu && (
            <button
              type="button"
              onClick={() => setSearchMenu("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* TABEL MATRIKS RBAC */}
      <form onSubmit={handleSubmit}>
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead className="bg-slate-800 dark:bg-slate-900/80 text-white">
                <tr>
                  <th className="p-4 text-sm font-bold uppercase w-72 tracking-wider">
                    {t("rolePerms.colModule")}
                  </th>
                  {loading
                    ? Array.from({ length: 6 }).map((_, i) => (
                        <th
                          key={i}
                          className="p-4 text-center border-l border-slate-700 w-36"
                        >
                          <div className="h-4 bg-slate-600 rounded w-16 mx-auto animate-pulse" />
                        </th>
                      ))
                    : roles.map((role) => {
                        const stats = roleActiveCounts[role];
                        const isSelfRole = role === currentUserRole;
                        return (
                          <th
                            key={role}
                            className="p-3 text-center border-l border-slate-700 w-36 align-top"
                          >
                            <div className="flex flex-col items-center gap-1.5">
                              <span className="text-sm font-bold tracking-wide inline-flex items-center gap-1">
                                {role}
                                {isSelfRole && (
                                  <span
                                    title={
                                      isEn ? "Your active role" : "Role Anda"
                                    }
                                    className="w-2 h-2 rounded-full bg-emerald-400"
                                  />
                                )}
                              </span>
                              <span className="text-[10px] font-semibold text-slate-300">
                                {stats?.activeMenus ?? 0}/{menus.length}{" "}
                                {isEn ? "modules" : "modul"}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleAllForRole(role)}
                                title={
                                  stats?.isFull
                                    ? isEn
                                      ? `Clear all permissions for ${role}`
                                      : `Kosongkan semua izin ${role}`
                                    : isEn
                                    ? `Grant all permissions for ${role}`
                                    : `Centang penuh semua izin ${role}`
                                }
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] font-bold text-slate-200 transition-colors"
                              >
                                {stats?.isFull ? (
                                  <>
                                    <CheckSquare className="w-3 h-3 text-emerald-400" />{" "}
                                    {isEn ? "Full" : "Penuh"}
                                  </>
                                ) : (
                                  <>
                                    <Square className="w-3 h-3 text-slate-300" />{" "}
                                    {isEn ? "All" : "Semua"}
                                  </>
                                )}
                              </button>
                            </div>
                          </th>
                        );
                      })}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {loading ? (
                  Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="p-4">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40 mb-1.5" />
                        <div className="h-3 bg-slate-100 dark:bg-slate-700/60 rounded w-56" />
                      </td>
                      {Array.from({ length: 6 }).map((__, c) => (
                        <td
                          key={c}
                          className="p-3 border-l border-slate-100 dark:border-slate-700/50"
                        >
                          <div className="flex justify-center gap-1.5">
                            {Array.from({ length: 4 }).map((___, k) => (
                              <div
                                key={k}
                                className="w-6 h-6 rounded bg-slate-200 dark:bg-slate-700"
                              />
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))
                ) : groupedMenus.length === 0 ? (
                  <tr>
                    <td
                      colSpan={roles.length + 1}
                      className="p-10 text-center text-sm text-slate-500 dark:text-slate-400"
                    >
                      {tr(
                        "rolePerms.emptySearch",
                        "Tidak ada modul yang cocok dengan pencarian Anda.",
                        "No modules match your search."
                      )}
                    </td>
                  </tr>
                ) : (
                  groupedMenus.map((group) => (
                    <Fragment key={group.name}>
                      <tr className="bg-slate-100/80 dark:bg-slate-900/50">
                        <td
                          colSpan={roles.length + 1}
                          className="px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                          {group.name}
                        </td>
                      </tr>

                      {group.items.map((menu) => {
                        const meta =
                          moduleMeta[menu] ?? FALLBACK_MODULE_META[menu];
                        const allowed = getAllowedActions(menu);

                        return (
                          <tr
                            key={menu}
                            className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
                          >
                            <td className="p-3.5 align-top">
                              <button
                                type="button"
                                onClick={() => toggleAllForMenu(menu)}
                                title={
                                  isEn
                                    ? `Toggle all roles for ${menu}`
                                    : `Toggle semua role untuk modul ${menu}`
                                }
                                className="text-left group w-full"
                              >
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                  <Grid className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 shrink-0" />
                                  <span>{menu}</span>
                                </div>
                                {meta?.description && (
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 pl-6 leading-snug">
                                    {meta.description}
                                  </p>
                                )}
                              </button>
                            </td>

                            {roles.map((role) => {
                              const menuPerms = permissions[role]?.[menu] ?? [];
                              return (
                                <td
                                  key={`${role}-${menu}`}
                                  className="p-3 text-center border-l border-slate-100 dark:border-slate-700/50 align-middle"
                                >
                                  <div className="flex items-center justify-center gap-1.5">
                                    {actionConfig.map((act) => {
                                      const isAllowed = allowed.includes(
                                        act.key
                                      );
                                      if (!isAllowed) {
                                        return (
                                          <span
                                            key={act.key}
                                            title={
                                              isEn
                                                ? `${act.shortLabel} does not apply to ${menu}`
                                                : `Aksi ${act.shortLabel} tidak berlaku pada modul ${menu}`
                                            }
                                            className="w-7 h-7 rounded flex items-center justify-center text-[11px] font-bold text-slate-300 dark:text-slate-600 bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 select-none cursor-not-allowed"
                                          >
                                            &mdash;
                                          </span>
                                        );
                                      }

                                      const checked = menuPerms.includes(
                                        act.key
                                      );
                                      const locked = isLockedAction(
                                        role,
                                        menu,
                                        act.key
                                      );

                                      return (
                                        <button
                                          key={act.key}
                                          type="button"
                                          disabled={locked}
                                          title={
                                            locked
                                              ? tr(
                                                  "rolePerms.lockedTooltip",
                                                  "Dikunci (Anti-Lockout agar akses Pengaturan tetap terjaga)",
                                                  "Locked (Anti-Lockout protection)"
                                                )
                                              : act.title
                                          }
                                          onClick={() =>
                                            togglePermission(
                                              role,
                                              menu,
                                              act.key
                                            )
                                          }
                                          className={`relative w-7 h-7 rounded flex items-center justify-center text-xs font-black border transition-all ${
                                            checked
                                              ? act.activeClass
                                              : "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-400"
                                          } ${
                                            locked
                                              ? "opacity-80 cursor-not-allowed ring-1 ring-amber-400/60"
                                              : "cursor-pointer"
                                          }`}
                                        >
                                          {act.key}
                                          {locked && (
                                            <Lock className="w-2.5 h-2.5 text-amber-500 absolute -top-1 -right-1 bg-white dark:bg-slate-800 rounded-full" />
                                          )}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* FOOTER SIMPAN + STATUS PERUBAHAN */}
          <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs font-semibold">
              {hasUnsavedChanges ? (
                <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {tr(
                    "rolePerms.unsavedNotice",
                    "Ada perubahan matriks yang belum disimpan.",
                    "You have unsaved permission changes."
                  )}
                </span>
              ) : (
                <span className="text-slate-500 dark:text-slate-400">
                  {tr(
                    "rolePerms.syncedNotice",
                    "Seluruh hak akses sinkron dengan server.",
                    "All role permissions are synced with the server."
                  )}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              {hasUnsavedChanges && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleRevertDraft}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {tr("rolePerms.revertBtn", "Batalkan", "Revert")}
                </button>
              )}

              <button
                type="submit"
                disabled={submitting || loading}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-7 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
              >
                <Save className="w-4 h-4" />{" "}
                {submitting ? t("rolePerms.saving") : t("rolePerms.saveBtn")}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}