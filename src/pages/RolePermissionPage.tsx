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

// src/pages/RolePermissionPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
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
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

type ActionKey = "C" | "R" | "U" | "D";
type PermissionMatrix = Record<string, Record<string, ActionKey[]>>;

type RoleMatrixCache = {
  roles: string[];
  menus: string[];
  permissions: PermissionMatrix;
};

const CACHE_KEY = "bmp_settings_roles_v1";

export default function RolePermissionPage() {
  const { t } = useLanguage();

  const actionConfig = useMemo<
    {
      key: ActionKey;
      title: string;
      activeClass: string;
    }[]
  >(
    () => [
      {
        key: "C",
        title: t("rolePerms.actionCreate"),
        activeClass:
          "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800",
      },
      {
        key: "R",
        title: t("rolePerms.actionRead"),
        activeClass:
          "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-300 dark:border-blue-800",
      },
      {
        key: "U",
        title: t("rolePerms.actionUpdate"),
        activeClass:
          "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-300 dark:border-orange-800",
      },
      {
        key: "D",
        title: t("rolePerms.actionDelete"),
        activeClass:
          "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-300 dark:border-red-800",
      },
    ],
    [t]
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
  const [permissions, setPermissions] = useState<PermissionMatrix>(
    () => initialCacheRef.current?.permissions ?? {}
  );

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const fetchMatrix = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/settings/roles", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: RoleMatrixCache = {
          roles: d?.roles ?? [],
          menus: d?.menus ?? [],
          permissions: d?.permissions ?? {},
        };
        setRoles(fresh.roles);
        setMenus(fresh.menus);
        setPermissions(fresh.permissions);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("rolePerms.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchMatrix(false);
  }, [fetchMatrix]);

  const togglePermission = (role: string, menu: string, action: ActionKey) => {
    setPermissions((prev) => {
      const roleObj = { ...(prev[role] ?? {}) };
      const currentActions = roleObj[menu] ?? [];
      const exists = currentActions.includes(action);

      const nextActions = exists
        ? currentActions.filter((a) => a !== action)
        : [...currentActions, action];

      if (nextActions.length === 0) {
        delete roleObj[menu];
      } else {
        roleObj[menu] = nextActions;
      }

      return { ...prev, [role]: roleObj };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await api.put("/settings/roles", { permissions });

      // 1. Perbarui cache lokal halaman Matrix Role
      writeSwrCache<RoleMatrixCache>(CACHE_KEY, { roles, menus, permissions });

      // 2. Bersihkan cache SWR modul yang menyimpan flag permissions (C/U/D)
      clearSwrCacheByPrefix("bmp_accounts_");
      clearSwrCacheByPrefix("bmp_contacts_");
      clearSwrCacheByPrefix("bmp_fixed_assets_");
      clearSwrCacheByPrefix("bmp_payroll_");
      clearSwrCacheByPrefix("bmp_journals_recon_");

      // 3. Picu AuthContext agar segera refresh /auth/me?refresh=1 & perbarui Sidebar real-time
      window.dispatchEvent(new CustomEvent("settings-updated"));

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

  return (
    <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200 transition-colors">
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
            <Shield className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
            {t("rolePerms.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("rolePerms.subtitle")}
          </p>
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

      {/* TABEL MATRIKS RBAC */}
      <form onSubmit={handleSubmit}>
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead className="bg-slate-800 dark:bg-slate-900/70 text-white">
                <tr>
                  <th className="p-4 text-sm font-bold uppercase w-56 tracking-wider">
                    {t("rolePerms.colModule")}
                  </th>
                  {loading
                    ? Array.from({ length: 6 }).map((_, i) => (
                        <th
                          key={i}
                          className="p-4 text-center border-l border-slate-700 w-32"
                        >
                          <div className="h-4 bg-slate-600 rounded w-16 mx-auto animate-pulse" />
                        </th>
                      ))
                    : roles.map((role) => (
                        <th
                          key={role}
                          className="p-4 text-sm font-bold text-center border-l border-slate-700 w-32 tracking-wider"
                        >
                          {role}
                        </th>
                      ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {loading
                  ? Array.from({ length: 8 }).map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td className="p-4">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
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
                  : menus.map((menu) => (
                      <tr
                        key={menu}
                        className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="p-4 text-sm font-bold text-slate-700 dark:text-slate-300">
                          <div className="flex items-center gap-2">
                            <Grid className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>{menu}</span>
                          </div>
                        </td>

                        {roles.map((role) => {
                          const menuPerms = permissions[role]?.[menu] ?? [];
                          return (
                            <td
                              key={`${role}-${menu}`}
                              className="p-3 text-center border-l border-slate-100 dark:border-slate-700/50"
                            >
                              <div className="flex items-center justify-center gap-1.5">
                                {actionConfig.map((act) => {
                                  const checked = menuPerms.includes(act.key);
                                  return (
                                    <button
                                      key={act.key}
                                      type="button"
                                      title={act.title}
                                      onClick={() =>
                                        togglePermission(role, menu, act.key)
                                      }
                                      className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all ${
                                        checked
                                          ? act.activeClass
                                          : "text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600"
                                      }`}
                                    >
                                      {act.key}
                                    </button>
                                  );
                                })}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
            <button
              type="submit"
              disabled={submitting || loading}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm"
            >
              <Save className="w-4 h-4" />{" "}
              {submitting ? t("rolePerms.saving") : t("rolePerms.saveBtn")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}