// // src/pages/ProfilePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import {
//   User as UserIcon,
//   Mail,
//   AlertCircle,
//   Activity,
//   Smartphone,
//   Monitor,
//   Info,
//   Save,
//   Loader2,
// } from "lucide-react";

// type ProfileUser = {
//   id: number;
//   name: string;
//   full_name: string;
//   username: string;
//   email: string;
//   phone: string;
//   role: string;
//   email_notifications: boolean;
// };

// type LoginActivityLog = {
//   id: number;
//   user_id: number;
//   ip_address: string;
//   user_agent: string;
//   created_at: string;
// };

// const formatDateTimeWIB = (isoString: string): string => {
//   if (!isoString) return "-";
//   const d = new Date(isoString);
//   if (Number.isNaN(d.getTime())) return isoString;
//   const formatted = d.toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     timeZone: "Asia/Jakarta",
//   });
//   return `${formatted.replace(".", ":")} WIB`;
// };

// const isMobileUserAgent = (ua: string): boolean => {
//   const lower = (ua || "").toLowerCase();
//   return (
//     lower.includes("mobile") ||
//     lower.includes("android") ||
//     lower.includes("iphone")
//   );
// };

// export default function ProfilePage() {
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [role, setRole] = useState("Staff");
//   const [fullName, setFullName] = useState("");
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [emailNotifications, setEmailNotifications] = useState(true);

//   const [password, setPassword] = useState("");
//   const [passwordConfirmation, setPasswordConfirmation] = useState("");
//   const [validationErrors, setValidationErrors] = useState<string[]>([]);

//   const [loginLogs, setLoginLogs] = useState<LoginActivityLog[]>([]);

//   const fetchProfile = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/profile");
//       const u: ProfileUser | undefined = res.data.user;
//       if (u) {
//         setRole(u.role || "Staff");
//         setFullName(u.full_name || "");
//         setName(u.name || "");
//         setPhone(u.phone || "");
//         setEmail(u.email || "");
//         setUsername(u.username || "");
//         setEmailNotifications(
//           u.email_notifications !== undefined ? Boolean(u.email_notifications) : true
//         );
//       }
//       setLoginLogs(res.data.login_logs || []);
//     } catch (err) {
//       console.error("Gagal memuat profil:", err);
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Memuat Profil",
//         text: "Tidak dapat mengambil data profil dari server.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();

//     // Validasi sisi client agar sama dengan aturan Laravel
//     const errs: string[] = [];
//     if (!name.trim()) errs.push("Nama Panggilan (Display) wajib diisi.");
//     if (!username.trim()) errs.push("Username wajib diisi.");
//     if (password) {
//       if (password.length < 6) {
//         errs.push("Kata sandi baru minimal 6 karakter.");
//       }
//       if (password !== passwordConfirmation) {
//         errs.push("Konfirmasi kata sandi baru tidak cocok.");
//       }
//     }

//     if (errs.length > 0) {
//       setValidationErrors(errs);
//       return;
//     }

//     setValidationErrors([]);
//     setSaving(true);

//     try {
//       const res = await api.put("/profile", {
//         full_name: fullName.trim(),
//         name: name.trim(),
//         username: username.trim(),
//         email: email.trim(),
//         phone: phone.trim(),
//         email_notifications: emailNotifications,
//         password: password || "",
//         password_confirmation: passwordConfirmation || "",
//       });

//       // Sinkronkan token (jika username berubah) & data user di localStorage
//       if (res.data.token) {
//         localStorage.setItem("token", res.data.token);
//       }
//       if (res.data.user) {
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//       }

//       setPassword("");
//       setPasswordConfirmation("");

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           "Data profil dan keamanan berhasil diperbarui!",
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errData = (
//         error as {
//           response?: { data?: { error?: string; errors?: string[] } };
//         }
//       )?.response?.data;

//       if (errData?.errors && errData.errors.length > 0) {
//         setValidationErrors(errData.errors);
//       } else if (errData?.error) {
//         setValidationErrors([errData.error]);
//       } else {
//         setValidationErrors(["Gagal memperbarui profil. Coba lagi."]);
//       }

//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errData?.error || "Gagal menyimpan perubahan profil.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Memuat pengaturan profil...
//       </div>
//     );
//   }

//   const displayName = fullName || name || username || "User";
//   const avatarInitial = displayName.charAt(0).toUpperCase();

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//           <UserIcon className="w-7 h-7 text-blue-600" /> Pengaturan Profil
//         </h1>
//         <p className="text-slate-500 mt-1">
//           Kelola data personal, akses, dan kata sandi akun Anda
//         </p>
//       </div>

//       {/* KARTU UTAMA PROFIL */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl">
//         {/* Identitas Header */}
//         <div className="flex items-center gap-4 p-6 border-b border-slate-200 bg-slate-50">
//           <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
//             {avatarInitial}
//           </div>
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">{displayName}</h2>
//             <p className="text-sm font-semibold text-slate-500">
//               {role || "Staff"} / {username}
//             </p>
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="p-6 md:p-8">
//           {/* Bagian Data Personal */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
//             Informasi Personal
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Nama Lengkap
//               </label>
//               <input
//                 type="text"
//                 maxLength={255}
//                 value={fullName}
//                 onChange={(e) => setFullName(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Nama Panggilan (Display)
//               </label>
//               <input
//                 type="text"
//                 required
//                 maxLength={255}
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Nomor Telepon / WA
//               </label>
//               <input
//                 type="text"
//                 maxLength={50}
//                 placeholder="08..."
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Alamat Email
//               </label>
//               <input
//                 type="email"
//                 maxLength={255}
//                 placeholder="email@contoh.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>
//           </div>

//           {/* Bagian Data Kredensial */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
//             Kredensial &amp; Keamanan
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Username (Untuk Login)
//               </label>
//               <input
//                 type="text"
//                 required
//                 maxLength={255}
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50 text-slate-800 font-bold"
//               />
//             </div>
//           </div>

//           {/* Bagian Preferensi Sistem & Notifikasi */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-8">
//             Preferensi Sistem
//           </h3>

//           <div className="bg-white border border-slate-200 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 transition-colors">
//             <div>
//               <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
//                 <Mail className="w-4 h-4 text-blue-600" /> Terima Notifikasi
//                 Email
//               </h4>
//               <p className="text-xs text-slate-500 mt-1 max-w-lg">
//                 Izinkan sistem ERP mengirimkan pengingat (seperti tagihan jatuh
//                 tempo, butuh persetujuan, atau peringatan keamanan) langsung ke
//                 kotak masuk email Anda.
//               </p>
//             </div>

//             {/* Toggle Switch */}
//             <label className="relative inline-flex items-center cursor-pointer shrink-0">
//               <input
//                 type="checkbox"
//                 checked={emailNotifications}
//                 onChange={(e) => setEmailNotifications(e.target.checked)}
//                 className="sr-only peer"
//               />
//               <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
//             </label>
//           </div>

//           {/* Ganti Kata Sandi */}
//           <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
//             <p className="text-sm text-yellow-800 font-semibold mb-3 flex items-center gap-2">
//               <AlertCircle className="w-4 h-4 shrink-0" /> Ganti Kata Sandi
//               (Kosongkan jika tidak ingin mengubah sandi)
//             </p>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <input
//                   type="password"
//                   autoComplete="new-password"
//                   placeholder="Kata Sandi Baru (Min. 6 Karakter)"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="password"
//                   autoComplete="new-password"
//                   placeholder="Ulangi Kata Sandi Baru"
//                   value={passwordConfirmation}
//                   onChange={(e) => setPasswordConfirmation(e.target.value)}
//                   className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Validasi Error Form */}
//           {validationErrors.length > 0 && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
//               <ul className="list-disc list-inside text-sm font-medium space-y-1">
//                 {validationErrors.map((err, idx) => (
//                   <li key={idx}>{err}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* RIWAYAT AKTIVITAS LOGIN TERAKHIR */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-10 flex items-center gap-2">
//             <Activity className="w-5 h-5 text-slate-500" /> Aktivitas Login
//             Anda Terakhir
//           </h3>

//           <div className="bg-white border border-slate-200 rounded-lg overflow-hidden mb-4 shadow-sm">
//             <div className="overflow-x-auto">
//               <table className="w-full text-left border-collapse">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       Waktu &amp; Tanggal
//                     </th>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       Alamat IP (Jaringan)
//                     </th>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       Perangkat &amp; Browser
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {loginLogs.length > 0 ? (
//                     loginLogs.map((log) => (
//                       <tr
//                         key={log.id}
//                         className="hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-4 text-sm font-semibold text-slate-700 whitespace-nowrap">
//                           {formatDateTimeWIB(log.created_at)}
//                         </td>
//                         <td className="p-4 text-sm font-mono text-slate-600 bg-slate-50/50 whitespace-nowrap">
//                           {log.ip_address || "-"}
//                         </td>
//                         <td
//                           className="p-4 text-xs text-slate-500 max-w-xs"
//                           title={log.user_agent || ""}
//                         >
//                           <div className="flex items-center gap-2">
//                             {isMobileUserAgent(log.user_agent) ? (
//                               <Smartphone className="w-4 h-4 text-blue-500 shrink-0" />
//                             ) : (
//                               <Monitor className="w-4 h-4 text-slate-400 shrink-0" />
//                             )}
//                             <span className="truncate">
//                               {log.user_agent || "Perangkat Tidak Dikenal"}
//                             </span>
//                           </div>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={3}
//                         className="p-6 text-center text-sm text-slate-500 font-medium bg-slate-50/50"
//                       >
//                         Mulai sesi berikutnya, aktivitas masuk Anda akan terekam
//                         di sini demi keamanan.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <p className="text-xs text-slate-400 italic mb-8 flex gap-1.5 items-start">
//             <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500" />
//             <span>
//               Sistem secara otomatis mendeteksi jaringan dan perangkat. Jika
//               Anda melihat Alamat IP atau Perangkat asing yang mencurigakan di
//               tabel ini, segera ganti kata sandi Anda pada kolom di atas!
//             </span>
//           </p>

//           {/* Tombol Simpan */}
//           <div className="flex justify-end border-t border-slate-100 pt-6">
//             <button
//               type="submit"
//               disabled={saving}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
//             >
//               {saving ? (
//                 <Loader2 className="w-5 h-5 animate-spin" />
//               ) : (
//                 <Save className="w-5 h-5" />
//               )}
//               {saving ? "Menyimpan..." : "Simpan Perubahan Profil"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// src/pages/ProfilePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   User as UserIcon,
//   Mail,
//   AlertCircle,
//   Activity,
//   Smartphone,
//   Monitor,
//   Info,
//   Save,
//   Loader2,
// } from "lucide-react";

// type ProfileUser = {
//   id: number;
//   name: string;
//   full_name: string;
//   username: string;
//   email: string;
//   phone: string;
//   role: string;
//   email_notifications: boolean;
// };

// type LoginActivityLog = {
//   id: number;
//   user_id: number;
//   ip_address: string;
//   user_agent: string;
//   created_at: string;
// };

// const isMobileUserAgent = (ua: string): boolean => {
//   const lower = (ua || "").toLowerCase();
//   return (
//     lower.includes("mobile") ||
//     lower.includes("android") ||
//     lower.includes("iphone")
//   );
// };

// export default function ProfilePage() {
//   const { locale, t } = useLanguage();

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [role, setRole] = useState("Staff");
//   const [fullName, setFullName] = useState("");
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [emailNotifications, setEmailNotifications] = useState(true);

//   const [password, setPassword] = useState("");
//   const [passwordConfirmation, setPasswordConfirmation] = useState("");
//   const [validationErrors, setValidationErrors] = useState<string[]>([]);

//   const [loginLogs, setLoginLogs] = useState<LoginActivityLog[]>([]);

//   const formatDateTimeWIB = (isoString: string): string => {
//     if (!isoString) return "-";
//     const d = new Date(isoString);
//     if (Number.isNaN(d.getTime())) return isoString;
//     const formatted = d.toLocaleString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//       timeZone: "Asia/Jakarta",
//     });
//     return `${formatted.replace(".", ":")} WIB`;
//   };

//   const fetchProfile = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/profile");
//       const u: ProfileUser | undefined = res.data.user;
//       if (u) {
//         setRole(u.role || "Staff");
//         setFullName(u.full_name || "");
//         setName(u.name || "");
//         setPhone(u.phone || "");
//         setEmail(u.email || "");
//         setUsername(u.username || "");
//         setEmailNotifications(
//           u.email_notifications !== undefined
//             ? Boolean(u.email_notifications)
//             : true
//         );
//       }
//       setLoginLogs(res.data.login_logs || []);
//     } catch (err) {
//       console.error("Gagal memuat profil:", err);
//       Swal.fire({
//         icon: "error",
//         title: t("profile.swalLoadFailTitle"),
//         text: t("profile.swalLoadFailText"),
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [t]);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();

//     const errs: string[] = [];
//     if (!name.trim()) errs.push(t("profile.errDisplayNameRequired"));
//     if (!username.trim()) errs.push(t("profile.errUsernameRequired"));
//     if (password) {
//       if (password.length < 6) {
//         errs.push(t("profile.errPassMin"));
//       }
//       if (password !== passwordConfirmation) {
//         errs.push(t("profile.errPassMismatch"));
//       }
//     }

//     if (errs.length > 0) {
//       setValidationErrors(errs);
//       return;
//     }

//     setValidationErrors([]);
//     setSaving(true);

//     try {
//       const res = await api.put("/profile", {
//         full_name: fullName.trim(),
//         name: name.trim(),
//         username: username.trim(),
//         email: email.trim(),
//         phone: phone.trim(),
//         email_notifications: emailNotifications,
//         password: password || "",
//         password_confirmation: passwordConfirmation || "",
//       });

//       if (res.data.token) {
//         localStorage.setItem("token", res.data.token);
//       }
//       if (res.data.user) {
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//       }

//       setPassword("");
//       setPasswordConfirmation("");

//       Swal.fire({
//         icon: "success",
//         title: t("profile.swalSuccessTitle"),
//         text: res.data.message || t("profile.swalSuccessText"),
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errData = (
//         error as {
//           response?: { data?: { error?: string; errors?: string[] } };
//         }
//       )?.response?.data;

//       if (errData?.errors && errData.errors.length > 0) {
//         setValidationErrors(errData.errors);
//       } else if (errData?.error) {
//         setValidationErrors([errData.error]);
//       } else {
//         setValidationErrors([t("profile.errUpdateGeneric")]);
//       }

//       Swal.fire({
//         icon: "error",
//         title: t("profile.swalErrorTitle"),
//         text: errData?.error || t("profile.swalSaveFailText"),
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         {t("profile.loading")}
//       </div>
//     );
//   }

//   const displayName = fullName || name || username || "User";
//   const avatarInitial = displayName.charAt(0).toUpperCase();

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//           <UserIcon className="w-7 h-7 text-blue-600" /> {t("profile.title")}
//         </h1>
//         <p className="text-slate-500 mt-1">{t("profile.subtitle")}</p>
//       </div>

//       {/* KARTU UTAMA PROFIL */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl">
//         {/* Identitas Header */}
//         <div className="flex items-center gap-4 p-6 border-b border-slate-200 bg-slate-50">
//           <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
//             {avatarInitial}
//           </div>
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">{displayName}</h2>
//             <p className="text-sm font-semibold text-slate-500">
//               {role || "Staff"} / {username}
//             </p>
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="p-6 md:p-8">
//           {/* Bagian Data Personal */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
//             {t("profile.personalInfo")}
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 {t("profile.fullNameLabel")}
//               </label>
//               <input
//                 type="text"
//                 maxLength={255}
//                 value={fullName}
//                 onChange={(e) => setFullName(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 {t("profile.displayNameLabel")}
//               </label>
//               <input
//                 type="text"
//                 required
//                 maxLength={255}
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 {t("profile.phoneLabel")}
//               </label>
//               <input
//                 type="text"
//                 maxLength={50}
//                 placeholder="08..."
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 {t("profile.emailLabel")}
//               </label>
//               <input
//                 type="email"
//                 maxLength={255}
//                 placeholder={t("profile.emailPlaceholder")}
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>
//           </div>

//           {/* Bagian Data Kredensial */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
//             {t("profile.credentialsTitle")}
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 {t("profile.usernameLabel")}
//               </label>
//               <input
//                 type="text"
//                 required
//                 maxLength={255}
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50 text-slate-800 font-bold"
//               />
//             </div>
//           </div>

//           {/* Bagian Preferensi Sistem & Notifikasi */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-8">
//             {t("profile.preferencesTitle")}
//           </h3>

//           <div className="bg-white border border-slate-200 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 transition-colors">
//             <div>
//               <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
//                 <Mail className="w-4 h-4 text-blue-600" />{" "}
//                 {t("profile.emailNotifTitle")}
//               </h4>
//               <p className="text-xs text-slate-500 mt-1 max-w-lg">
//                 {t("profile.emailNotifDesc")}
//               </p>
//             </div>

//             {/* Toggle Switch */}
//             <label className="relative inline-flex items-center cursor-pointer shrink-0">
//               <input
//                 type="checkbox"
//                 checked={emailNotifications}
//                 onChange={(e) => setEmailNotifications(e.target.checked)}
//                 className="sr-only peer"
//               />
//               <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
//             </label>
//           </div>

//           {/* Ganti Kata Sandi */}
//           <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
//             <p className="text-sm text-yellow-800 font-semibold mb-3 flex items-center gap-2">
//               <AlertCircle className="w-4 h-4 shrink-0" />{" "}
//               {t("profile.changePassTitle")}
//             </p>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <input
//                   type="password"
//                   autoComplete="new-password"
//                   placeholder={t("profile.newPassPlaceholder")}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="password"
//                   autoComplete="new-password"
//                   placeholder={t("profile.confirmPassPlaceholder")}
//                   value={passwordConfirmation}
//                   onChange={(e) => setPasswordConfirmation(e.target.value)}
//                   className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Validasi Error Form */}
//           {validationErrors.length > 0 && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
//               <ul className="list-disc list-inside text-sm font-medium space-y-1">
//                 {validationErrors.map((err, idx) => (
//                   <li key={idx}>{err}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* RIWAYAT AKTIVITAS LOGIN TERAKHIR */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-10 flex items-center gap-2">
//             <Activity className="w-5 h-5 text-slate-500" />{" "}
//             {t("profile.loginHistoryTitle")}
//           </h3>

//           <div className="bg-white border border-slate-200 rounded-lg overflow-hidden mb-4 shadow-sm">
//             <div className="overflow-x-auto">
//               <table className="w-full text-left border-collapse">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       {t("profile.colDateTime")}
//                     </th>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       {t("profile.colIpAddress")}
//                     </th>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       {t("profile.colDevice")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {loginLogs.length > 0 ? (
//                     loginLogs.map((log) => (
//                       <tr
//                         key={log.id}
//                         className="hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-4 text-sm font-semibold text-slate-700 whitespace-nowrap">
//                           {formatDateTimeWIB(log.created_at)}
//                         </td>
//                         <td className="p-4 text-sm font-mono text-slate-600 bg-slate-50/50 whitespace-nowrap">
//                           {log.ip_address || "-"}
//                         </td>
//                         <td
//                           className="p-4 text-xs text-slate-500 max-w-xs"
//                           title={log.user_agent || ""}
//                         >
//                           <div className="flex items-center gap-2">
//                             {isMobileUserAgent(log.user_agent) ? (
//                               <Smartphone className="w-4 h-4 text-blue-500 shrink-0" />
//                             ) : (
//                               <Monitor className="w-4 h-4 text-slate-400 shrink-0" />
//                             )}
//                             <span className="truncate">
//                               {log.user_agent || t("profile.unknownDevice")}
//                             </span>
//                           </div>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={3}
//                         className="p-6 text-center text-sm text-slate-500 font-medium bg-slate-50/50"
//                       >
//                         {t("profile.emptyLogs")}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <p className="text-xs text-slate-400 italic mb-8 flex gap-1.5 items-start">
//             <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500" />
//             <span>{t("profile.securityNote")}</span>
//           </p>

//           {/* Tombol Simpan */}
//           <div className="flex justify-end border-t border-slate-100 pt-6">
//             <button
//               type="submit"
//               disabled={saving}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
//             >
//               {saving ? (
//                 <Loader2 className="w-5 h-5 animate-spin" />
//               ) : (
//                 <Save className="w-5 h-5" />
//               )}
//               {saving ? t("profile.saving") : t("profile.saveBtn")}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// // src/pages/ProfilePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   User,
//   Mail,
//   AlertCircle,
//   Activity,
//   Smartphone,
//   Monitor,
//   Info,
//   Save,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type UserProfile = {
//   id: number;
//   full_name?: string | null;
//   name: string;
//   username: string;
//   email?: string | null;
//   phone?: string | null;
//   role: string;
//   email_notifications: boolean;
// };

// type LoginLogRow = {
//   id: number;
//   ip_address?: string | null;
//   user_agent?: string | null;
//   created_at?: string | null;
//   formatted_time?: string;
// };

// const isMobileUserAgent = (ua?: string | null): boolean => {
//   if (!ua) return false;
//   const lower = ua.toLowerCase();
//   return (
//     lower.includes("mobile") ||
//     lower.includes("android") ||
//     lower.includes("iphone")
//   );
// };

// export default function ProfilePage() {
//   const [profile, setProfile] = useState<UserProfile | null>(null);
//   const [loginLogs, setLoginLogs] = useState<LoginLogRow[]>([]);

//   // Form State
//   const [fullName, setFullName] = useState("");
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [emailNotifications, setEmailNotifications] = useState(true);
//   const [password, setPassword] = useState("");
//   const [passwordConfirmation, setPasswordConfirmation] = useState("");

//   // UI State
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const fetchProfile = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/profile");
//       const d = res.data?.data;
//       const u: UserProfile | undefined = d?.user;

//       if (u) {
//         setProfile(u);
//         setFullName(u.full_name || "");
//         setName(u.name || "");
//         setPhone(u.phone || "");
//         setEmail(u.email || "");
//         setUsername(u.username || "");
//         setEmailNotifications(Boolean(u.email_notifications));
//       }
//       setLoginLogs(d?.loginLogs ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data profil pengguna."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setFeedback(null);

//     if (password && password.length < 6) {
//       setFeedback({
//         type: "error",
//         msg: "Kata sandi baru minimal harus terdiri dari 6 karakter.",
//       });
//       return;
//     }

//     if (password && password !== passwordConfirmation) {
//       setFeedback({
//         type: "error",
//         msg: "Konfirmasi kata sandi baru tidak cocok.",
//       });
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const payload: Record<string, unknown> = {
//         full_name: fullName.trim() || null,
//         name: name.trim(),
//         phone: phone.trim() || null,
//         email: email.trim() || null,
//         username: username.trim(),
//         email_notifications: emailNotifications,
//       };

//       if (password) {
//         payload.password = password;
//         payload.password_confirmation = passwordConfirmation;
//       }

//       const res = await api.put("/profile", payload);
//       const updatedUser: UserProfile | undefined = res.data?.data;
//       if (updatedUser) {
//         setProfile(updatedUser);
//       }

//       setPassword("");
//       setPasswordConfirmation("");
//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           "Data profil dan keamanan berhasil diperbarui!",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui data profil."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const displayTitle =
//     profile?.full_name || profile?.name || profile?.username || "User";
//   const avatarInitial = displayTitle.charAt(0).toUpperCase();

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//           <User className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//           Pengaturan Profil
//         </h1>
//         <p className="text-slate-500 dark:text-slate-400 mt-1">
//           Kelola data personal, akses, dan kata sandi akun Anda
//         </p>
//       </div>

//       {/* FEEDBACK BANNER */}
//       {feedback && (
//         <div
//           className={`max-w-4xl px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <span>{feedback.msg}</span>
//           <button type="button" onClick={() => setFeedback(null)}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* KARTU UTAMA PROFIL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden max-w-4xl">
//         {/* Banner Identitas Atas */}
//         {loading ? (
//           <div className="flex items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 animate-pulse">
//             <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
//             <div className="space-y-2">
//               <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//             </div>
//           </div>
//         ) : (
//           <div className="flex items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//             <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
//               {avatarInitial}
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {displayTitle}
//               </h2>
//               <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
//                 {profile?.role || "Staff"} / {profile?.username || "-"}
//               </p>
//             </div>
//           </div>
//         )}

//         {/* Form & Riwayat */}
//         {loading ? (
//           <div className="p-6 md:p-8 space-y-6 animate-pulse">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="space-y-2">
//                   <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                   <div className="h-11 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//                 </div>
//               ))}
//             </div>
//             <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit} className="p-6 md:p-8">
//             {/* Informasi Personal */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
//               Informasi Personal
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Nama Lengkap
//                 </label>
//                 <input
//                   type="text"
//                   maxLength={255}
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Nama Panggilan (Display)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={255}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Nomor Telepon / WA
//                 </label>
//                 <input
//                   type="text"
//                   maxLength={50}
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                   placeholder="08..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Alamat Email
//                 </label>
//                 <input
//                   type="email"
//                   maxLength={255}
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="email@contoh.com"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//             </div>

//             {/* Kredensial & Keamanan */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
//               Kredensial &amp; Keamanan
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Username (Untuk Login)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={255}
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white font-bold"
//                 />
//               </div>
//             </div>

//             {/* Preferensi Sistem */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 mt-8">
//               Preferensi Sistem
//             </h3>
//             <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 dark:hover:border-blue-500 transition-colors">
//               <div>
//                 <h4 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
//                   <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
//                   Terima Notifikasi Email
//                 </h4>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-lg">
//                   Izinkan sistem ERP mengirimkan pengingat (seperti tagihan
//                   jatuh tempo, butuh persetujuan, atau peringatan keamanan)
//                   langsung ke kotak masuk email Anda.
//                 </p>
//               </div>

//               <label className="relative inline-flex items-center cursor-pointer shrink-0">
//                 <input
//                   type="checkbox"
//                   checked={emailNotifications}
//                   onChange={(e) => setEmailNotifications(e.target.checked)}
//                   className="sr-only peer"
//                 />
//                 <div className="w-11 h-6 bg-slate-200 dark:bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 dark:peer-checked:bg-blue-500" />
//               </label>
//             </div>

//             {/* Ganti Kata Sandi */}
//             <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/30 p-4 rounded-lg mb-6">
//               <p className="text-sm text-yellow-800 dark:text-yellow-400 font-semibold mb-3 flex items-center gap-2">
//                 <AlertCircle className="w-4 h-4 shrink-0" /> Ganti Kata Sandi
//                 (Kosongkan jika tidak ingin mengubah sandi)
//               </p>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Kata Sandi Baru (Min. 6 Karakter)"
//                   className="w-full border border-yellow-300 dark:border-yellow-700/50 bg-white dark:bg-slate-800/50 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//                 />
//                 <input
//                   type="password"
//                   value={passwordConfirmation}
//                   onChange={(e) => setPasswordConfirmation(e.target.value)}
//                   placeholder="Ulangi Kata Sandi Baru"
//                   className="w-full border border-yellow-300 dark:border-yellow-700/50 bg-white dark:bg-slate-800/50 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//                 />
//               </div>
//             </div>

//             {/* Riwayat Aktivitas Login Terakhir */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 mt-10 flex items-center gap-2">
//               <Activity className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
//               Aktivitas Login Anda Terakhir
//             </h3>

//             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden mb-4 shadow-sm">
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
//                         Waktu &amp; Tanggal
//                       </th>
//                       <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
//                         Alamat IP (Jaringan)
//                       </th>
//                       <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
//                         Perangkat &amp; Browser
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                     {loginLogs.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="p-6 text-center text-sm text-slate-500 dark:text-slate-400 font-medium bg-slate-50/50 dark:bg-slate-800/50"
//                         >
//                           Mulai sesi berikutnya, aktivitas masuk Anda akan
//                           terekam di sini demi keamanan.
//                         </td>
//                       </tr>
//                     ) : (
//                       loginLogs.map((log) => (
//                         <tr
//                           key={log.id}
//                           className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                         >
//                           <td className="p-4 text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                             {log.formatted_time || "-"}
//                           </td>
//                           <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-700/30">
//                             {log.ip_address || "-"}
//                           </td>
//                           <td
//                             className="p-4 text-xs text-slate-500 dark:text-slate-400 max-w-xs"
//                             title={log.user_agent || ""}
//                           >
//                             <div className="flex items-center gap-2">
//                               {isMobileUserAgent(log.user_agent) ? (
//                                 <Smartphone className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0" />
//                               ) : (
//                                 <Monitor className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
//                               )}
//                               <span className="truncate">
//                                 {log.user_agent || "Perangkat Tidak Dikenal"}
//                               </span>
//                             </div>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             <p className="text-xs text-slate-400 dark:text-slate-500 italic mb-8 flex gap-1.5 items-start">
//               <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500 dark:text-blue-400" />
//               <span>
//                 Sistem secara otomatis mendeteksi jaringan dan perangkat. Jika
//                 Anda melihat Alamat IP atau Perangkat asing yang mencurigakan di
//                 tabel ini, segera ganti kata sandi Anda pada kolom di atas!
//               </span>
//             </p>

//             <div className="flex justify-end border-t border-slate-100 dark:border-slate-700 pt-6">
//               <button
//                 type="submit"
//                 disabled={submitting}
//                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 dark:shadow-none transition-all flex items-center gap-2"
//               >
//                 <Save className="w-5 h-5" />{" "}
//                 {submitting ? "Menyimpan..." : "Simpan Perubahan Profil"}
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

// // src/pages/ProfilePage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   User,
//   Mail,
//   AlertCircle,
//   Activity,
//   Smartphone,
//   Monitor,
//   Info,
//   Save,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";

// type UserProfile = {
//   id: number;
//   full_name?: string | null;
//   name: string;
//   username: string;
//   email?: string | null;
//   phone?: string | null;
//   role: string;
//   email_notifications: boolean;
// };

// type LoginLogRow = {
//   id: number;
//   ip_address?: string | null;
//   user_agent?: string | null;
//   created_at?: string | null;
//   formatted_time?: string;
// };

// type ProfileCache = {
//   user: UserProfile;
//   loginLogs: LoginLogRow[];
// };

// const buildCacheKey = (userId?: number) =>
//   `bmp_profile_v1_u${userId ?? "guest"}`;

// const isMobileUserAgent = (ua?: string | null): boolean => {
//   if (!ua) return false;
//   const lower = ua.toLowerCase();
//   return (
//     lower.includes("mobile") ||
//     lower.includes("android") ||
//     lower.includes("iphone")
//   );
// };

// export default function ProfilePage() {
//   const { user: authUser } = useAuth();
//   const cacheKey = buildCacheKey(authUser?.id);

//   const initialCacheRef = useRef<ProfileCache | null>(
//     readSwrCache<ProfileCache>(cacheKey)
//   );
//   const isDirtyRef = useRef(false);

//   const [profile, setProfile] = useState<UserProfile | null>(
//     () => initialCacheRef.current?.user ?? null
//   );
//   const [loginLogs, setLoginLogs] = useState<LoginLogRow[]>(
//     () => initialCacheRef.current?.loginLogs ?? []
//   );

//   // Form State (langsung terisi dari cache jika tersedia)
//   const [fullName, setFullName] = useState(
//     () => initialCacheRef.current?.user.full_name || ""
//   );
//   const [name, setName] = useState(
//     () => initialCacheRef.current?.user.name || ""
//   );
//   const [phone, setPhone] = useState(
//     () => initialCacheRef.current?.user.phone || ""
//   );
//   const [email, setEmail] = useState(
//     () => initialCacheRef.current?.user.email || ""
//   );
//   const [username, setUsername] = useState(
//     () => initialCacheRef.current?.user.username || ""
//   );
//   const [emailNotifications, setEmailNotifications] = useState<boolean>(() =>
//     initialCacheRef.current
//       ? Boolean(initialCacheRef.current.user.email_notifications)
//       : true
//   );
//   const [password, setPassword] = useState("");
//   const [passwordConfirmation, setPasswordConfirmation] = useState("");

//   // UI State
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   const applyUserToForm = (u: UserProfile) => {
//     setFullName(u.full_name || "");
//     setName(u.name || "");
//     setPhone(u.phone || "");
//     setEmail(u.email || "");
//     setUsername(u.username || "");
//     setEmailNotifications(Boolean(u.email_notifications));
//   };

//   const fetchProfile = useCallback(
//     async (forceRefresh = false) => {
//       const cached = !forceRefresh
//         ? readSwrCache<ProfileCache>(cacheKey)
//         : null;

//       if (cached) {
//         setProfile(cached.user);
//         setLoginLogs(cached.loginLogs);
//         if (!isDirtyRef.current) {
//           applyUserToForm(cached.user);
//         }
//         setLoading(false);
//       } else if (!forceRefresh && !profile) {
//         setLoading(true);
//       }

//       try {
//         const res = await api.get("/profile", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const u: UserProfile | undefined = d?.user;
//         const logs: LoginLogRow[] = d?.loginLogs ?? [];

//         if (u) {
//           setProfile(u);
//           if (!isDirtyRef.current) {
//             applyUserToForm(u);
//           }
//           writeSwrCache<ProfileCache>(cacheKey, { user: u, loginLogs: logs });
//         }
//         setLoginLogs(logs);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data profil pengguna."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//     [cacheKey]
//   );

//   useEffect(() => {
//     fetchProfile(false);
//   }, [fetchProfile]);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setFeedback(null);

//     if (password && password.length < 6) {
//       setFeedback({
//         type: "error",
//         msg: "Kata sandi baru minimal harus terdiri dari 6 karakter.",
//       });
//       return;
//     }

//     if (password && password !== passwordConfirmation) {
//       setFeedback({
//         type: "error",
//         msg: "Konfirmasi kata sandi baru tidak cocok.",
//       });
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const payload: Record<string, unknown> = {
//         full_name: fullName.trim() || null,
//         name: name.trim(),
//         phone: phone.trim() || null,
//         email: email.trim() || null,
//         username: username.trim(),
//         email_notifications: emailNotifications,
//       };

//       if (password) {
//         payload.password = password;
//         payload.password_confirmation = passwordConfirmation;
//       }

//       const res = await api.put("/profile", payload);
//       const updatedUser: UserProfile | undefined = res.data?.data;
//       if (updatedUser) {
//         isDirtyRef.current = false;
//         setProfile(updatedUser);
//         applyUserToForm(updatedUser);
//         writeSwrCache<ProfileCache>(cacheKey, {
//           user: updatedUser,
//           loginLogs,
//         });
//       }

//       setPassword("");
//       setPasswordConfirmation("");
//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message || "Data profil dan keamanan berhasil diperbarui!",
//       });

//       // Sinkronkan nama & username terbaru ke AuthContext (Sidebar & Header)
//       window.dispatchEvent(new CustomEvent("settings-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memperbarui data profil."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const displayTitle =
//     profile?.full_name || profile?.name || profile?.username || "User";
//   const avatarInitial = displayTitle.charAt(0).toUpperCase();

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//           <User className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//           Pengaturan Profil
//         </h1>
//         <p className="text-slate-500 dark:text-slate-400 mt-1">
//           Kelola data personal, akses, dan kata sandi akun Anda
//         </p>
//       </div>

//       {/* FEEDBACK BANNER */}
//       {feedback && (
//         <div
//           className={`max-w-4xl px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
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

//       {/* KARTU UTAMA PROFIL */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden max-w-4xl transition-colors">
//         {/* Banner Identitas Atas */}
//         {loading ? (
//           <div className="flex items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 animate-pulse">
//             <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
//             <div className="space-y-2">
//               <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-48" />
//               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//             </div>
//           </div>
//         ) : (
//           <div className="flex items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//             <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
//               {avatarInitial}
//             </div>
//             <div>
//               <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {displayTitle}
//               </h2>
//               <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
//                 {profile?.role || "Staff"} / {profile?.username || "-"}
//               </p>
//             </div>
//           </div>
//         )}

//         {/* Form & Riwayat */}
//         {loading ? (
//           <div className="p-6 md:p-8 space-y-6 animate-pulse">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <div key={i} className="space-y-2">
//                   <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                   <div className="h-11 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//                 </div>
//               ))}
//             </div>
//             <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit} className="p-6 md:p-8">
//             {/* Informasi Personal */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
//               Informasi Personal
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Nama Lengkap
//                 </label>
//                 <input
//                   type="text"
//                   maxLength={255}
//                   value={fullName}
//                   onChange={(e) => {
//                     isDirtyRef.current = true;
//                     setFullName(e.target.value);
//                   }}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Nama Panggilan (Display)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={255}
//                   value={name}
//                   onChange={(e) => {
//                     isDirtyRef.current = true;
//                     setName(e.target.value);
//                   }}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Nomor Telepon / WA
//                 </label>
//                 <input
//                   type="text"
//                   maxLength={50}
//                   value={phone}
//                   onChange={(e) => {
//                     isDirtyRef.current = true;
//                     setPhone(e.target.value);
//                   }}
//                   placeholder="08..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Alamat Email
//                 </label>
//                 <input
//                   type="email"
//                   maxLength={255}
//                   value={email}
//                   onChange={(e) => {
//                     isDirtyRef.current = true;
//                     setEmail(e.target.value);
//                   }}
//                   placeholder="email@contoh.com"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//             </div>

//             {/* Kredensial & Keamanan */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
//               Kredensial &amp; Keamanan
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
//                   Username (Untuk Login)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={255}
//                   value={username}
//                   onChange={(e) => {
//                     isDirtyRef.current = true;
//                     setUsername(e.target.value);
//                   }}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white font-bold"
//                 />
//               </div>
//             </div>

//             {/* Preferensi Sistem */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 mt-8">
//               Preferensi Sistem
//             </h3>
//             <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 dark:hover:border-blue-500 transition-colors">
//               <div>
//                 <h4 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
//                   <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
//                   Terima Notifikasi Email
//                 </h4>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-lg">
//                   Izinkan sistem ERP mengirimkan pengingat (seperti tagihan
//                   jatuh tempo, butuh persetujuan, atau peringatan keamanan)
//                   langsung ke kotak masuk email Anda.
//                 </p>
//               </div>

//               <label className="relative inline-flex items-center cursor-pointer shrink-0">
//                 <input
//                   type="checkbox"
//                   checked={emailNotifications}
//                   onChange={(e) => {
//                     isDirtyRef.current = true;
//                     setEmailNotifications(e.target.checked);
//                   }}
//                   className="sr-only peer"
//                 />
//                 <div className="w-11 h-6 bg-slate-200 dark:bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 dark:peer-checked:bg-blue-500" />
//               </label>
//             </div>

//             {/* Ganti Kata Sandi */}
//             <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/30 p-4 rounded-lg mb-6">
//               <p className="text-sm text-yellow-800 dark:text-yellow-400 font-semibold mb-3 flex items-center gap-2">
//                 <AlertCircle className="w-4 h-4 shrink-0" /> Ganti Kata Sandi
//                 (Kosongkan jika tidak ingin mengubah sandi)
//               </p>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Kata Sandi Baru (Min. 6 Karakter)"
//                   className="w-full border border-yellow-300 dark:border-yellow-700/50 bg-white dark:bg-slate-800/50 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//                 />
//                 <input
//                   type="password"
//                   value={passwordConfirmation}
//                   onChange={(e) => setPasswordConfirmation(e.target.value)}
//                   placeholder="Ulangi Kata Sandi Baru"
//                   className="w-full border border-yellow-300 dark:border-yellow-700/50 bg-white dark:bg-slate-800/50 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
//                 />
//               </div>
//             </div>

//             {/* Riwayat Aktivitas Login Terakhir */}
//             <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 mt-10 flex items-center gap-2">
//               <Activity className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
//               Aktivitas Login Anda Terakhir
//             </h3>

//             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden mb-4 shadow-sm">
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
//                     <tr>
//                       <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
//                         Waktu &amp; Tanggal
//                       </th>
//                       <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
//                         Alamat IP (Jaringan)
//                       </th>
//                       <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
//                         Perangkat &amp; Browser
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                     {loginLogs.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="p-6 text-center text-sm text-slate-500 dark:text-slate-400 font-medium bg-slate-50/50 dark:bg-slate-800/50"
//                         >
//                           Mulai sesi berikutnya, aktivitas masuk Anda akan
//                           terekam di sini demi keamanan.
//                         </td>
//                       </tr>
//                     ) : (
//                       loginLogs.map((log) => (
//                         <tr
//                           key={log.id}
//                           className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                         >
//                           <td className="p-4 text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                             {log.formatted_time || "-"}
//                           </td>
//                           <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-700/30">
//                             {log.ip_address || "-"}
//                           </td>
//                           <td
//                             className="p-4 text-xs text-slate-500 dark:text-slate-400 max-w-xs"
//                             title={log.user_agent || ""}
//                           >
//                             <div className="flex items-center gap-2">
//                               {isMobileUserAgent(log.user_agent) ? (
//                                 <Smartphone className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0" />
//                               ) : (
//                                 <Monitor className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
//                               )}
//                               <span className="truncate">
//                                 {log.user_agent || "Perangkat Tidak Dikenal"}
//                               </span>
//                             </div>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             <p className="text-xs text-slate-400 dark:text-slate-500 italic mb-8 flex gap-1.5 items-start">
//               <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500 dark:text-blue-400" />
//               <span>
//                 Sistem secara otomatis mendeteksi jaringan dan perangkat. Jika
//                 Anda melihat Alamat IP atau Perangkat asing yang mencurigakan di
//                 tabel ini, segera ganti kata sandi Anda pada kolom di atas!
//               </span>
//             </p>

//             <div className="flex justify-end border-t border-slate-100 dark:border-slate-700 pt-6">
//               <button
//                 type="submit"
//                 disabled={submitting}
//                 className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 dark:shadow-none transition-all flex items-center gap-2"
//               >
//                 <Save className="w-5 h-5" />{" "}
//                 {submitting ? "Menyimpan..." : "Simpan Perubahan Profil"}
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

// src/pages/ProfilePage.tsx
import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
import {
  User,
  Mail,
  AlertCircle,
  Activity,
  Smartphone,
  Monitor,
  Info,
  Save,
  X,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { readSwrCache, writeSwrCache } from "../lib/swrCache";

type UserProfile = {
  id: number;
  full_name?: string | null;
  name: string;
  username: string;
  email?: string | null;
  phone?: string | null;
  role: string;
  email_notifications: boolean;
};

type LoginLogRow = {
  id: number;
  ip_address?: string | null;
  user_agent?: string | null;
  created_at?: string | null;
  formatted_time?: string;
};

type ProfileCache = {
  user: UserProfile;
  loginLogs: LoginLogRow[];
};

const buildCacheKey = (userId?: number) =>
  `bmp_profile_v1_u${userId ?? "guest"}`;

const isMobileUserAgent = (ua?: string | null): boolean => {
  if (!ua) return false;
  const lower = ua.toLowerCase();
  return (
    lower.includes("mobile") ||
    lower.includes("android") ||
    lower.includes("iphone")
  );
};

export default function ProfilePage() {
  const { user: authUser } = useAuth();
  const { t } = useLanguage();
  const cacheKey = buildCacheKey(authUser?.id);

  const initialCacheRef = useRef<ProfileCache | null>(
    readSwrCache<ProfileCache>(cacheKey)
  );
  const isDirtyRef = useRef(false);

  const [profile, setProfile] = useState<UserProfile | null>(
    () => initialCacheRef.current?.user ?? null
  );
  const [loginLogs, setLoginLogs] = useState<LoginLogRow[]>(
    () => initialCacheRef.current?.loginLogs ?? []
  );

  // Form State (langsung terisi dari cache jika tersedia)
  const [fullName, setFullName] = useState(
    () => initialCacheRef.current?.user.full_name || ""
  );
  const [name, setName] = useState(
    () => initialCacheRef.current?.user.name || ""
  );
  const [phone, setPhone] = useState(
    () => initialCacheRef.current?.user.phone || ""
  );
  const [email, setEmail] = useState(
    () => initialCacheRef.current?.user.email || ""
  );
  const [username, setUsername] = useState(
    () => initialCacheRef.current?.user.username || ""
  );
  const [emailNotifications, setEmailNotifications] = useState<boolean>(() =>
    initialCacheRef.current
      ? Boolean(initialCacheRef.current.user.email_notifications)
      : true
  );
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  // UI State
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const applyUserToForm = (u: UserProfile) => {
    setFullName(u.full_name || "");
    setName(u.name || "");
    setPhone(u.phone || "");
    setEmail(u.email || "");
    setUsername(u.username || "");
    setEmailNotifications(Boolean(u.email_notifications));
  };

  const fetchProfile = useCallback(
    async (forceRefresh = false) => {
      const cached = !forceRefresh
        ? readSwrCache<ProfileCache>(cacheKey)
        : null;

      if (cached) {
        setProfile(cached.user);
        setLoginLogs(cached.loginLogs);
        if (!isDirtyRef.current) {
          applyUserToForm(cached.user);
        }
        setLoading(false);
      } else if (!forceRefresh && !profile) {
        setLoading(true);
      }

      try {
        const res = await api.get("/profile", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const u: UserProfile | undefined = d?.user;
        const logs: LoginLogRow[] = d?.loginLogs ?? [];

        if (u) {
          setProfile(u);
          if (!isDirtyRef.current) {
            applyUserToForm(u);
          }
          writeSwrCache<ProfileCache>(cacheKey, { user: u, loginLogs: logs });
        }
        setLoginLogs(logs);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("profile.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cacheKey, t]
  );

  useEffect(() => {
    fetchProfile(false);
  }, [fetchProfile]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (password && password.length < 6) {
      setFeedback({
        type: "error",
        msg: t("profile.errPassMin"),
      });
      return;
    }

    if (password && password !== passwordConfirmation) {
      setFeedback({
        type: "error",
        msg: t("profile.errPassMismatch"),
      });
      return;
    }

    setSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        full_name: fullName.trim() || null,
        name: name.trim(),
        phone: phone.trim() || null,
        email: email.trim() || null,
        username: username.trim(),
        email_notifications: emailNotifications,
      };

      if (password) {
        payload.password = password;
        payload.password_confirmation = passwordConfirmation;
      }

      const res = await api.put("/profile", payload);
      const updatedUser: UserProfile | undefined = res.data?.data;
      if (updatedUser) {
        isDirtyRef.current = false;
        setProfile(updatedUser);
        applyUserToForm(updatedUser);
        writeSwrCache<ProfileCache>(cacheKey, {
          user: updatedUser,
          loginLogs,
        });
      }

      setPassword("");
      setPasswordConfirmation("");
      setFeedback({
        type: "success",
        msg: res.data?.message || t("profile.saveSuccess"),
      });

      // Sinkronkan nama & username terbaru ke AuthContext (Sidebar & Header)
      window.dispatchEvent(new CustomEvent("settings-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("profile.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const displayTitle =
    profile?.full_name || profile?.name || profile?.username || "User";
  const avatarInitial = displayTitle.charAt(0).toUpperCase();

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
          <User className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
          {t("profile.title")}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          {t("profile.subtitle")}
        </p>
      </div>

      {/* FEEDBACK BANNER */}
      {feedback && (
        <div
          className={`max-w-4xl px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${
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

      {/* KARTU UTAMA PROFIL */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden max-w-4xl transition-colors">
        {/* Banner Identitas Atas */}
        {loading ? (
          <div className="flex items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 animate-pulse">
            <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
            <div className="space-y-2">
              <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-48" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4 p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
            <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
              {avatarInitial}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                {displayTitle}
              </h2>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {profile?.role || "Staff"} / {profile?.username || "-"}
              </p>
            </div>
          </div>
        )}

        {/* Form & Riwayat */}
        {loading ? (
          <div className="p-6 md:p-8 space-y-6 animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                  <div className="h-11 bg-slate-200 dark:bg-slate-700 rounded-lg" />
                </div>
              ))}
            </div>
            <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded-lg" />
            <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-lg" />
            <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8">
            {/* Informasi Personal */}
            <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
              {t("profile.personalInfo")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {t("profile.labelFullName")}
                </label>
                <input
                  type="text"
                  maxLength={255}
                  value={fullName}
                  onChange={(e) => {
                    isDirtyRef.current = true;
                    setFullName(e.target.value);
                  }}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {t("profile.labelDisplayName")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={255}
                  value={name}
                  onChange={(e) => {
                    isDirtyRef.current = true;
                    setName(e.target.value);
                  }}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {t("profile.labelPhone")}
                </label>
                <input
                  type="text"
                  maxLength={50}
                  value={phone}
                  onChange={(e) => {
                    isDirtyRef.current = true;
                    setPhone(e.target.value);
                  }}
                  placeholder="08..."
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {t("profile.labelEmail")}
                </label>
                <input
                  type="email"
                  maxLength={255}
                  value={email}
                  onChange={(e) => {
                    isDirtyRef.current = true;
                    setEmail(e.target.value);
                  }}
                  placeholder={t("profile.emailPlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Kredensial & Keamanan */}
            <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4">
              {t("profile.credentialsSecurity")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {t("profile.labelUsername")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={255}
                  value={username}
                  onChange={(e) => {
                    isDirtyRef.current = true;
                    setUsername(e.target.value);
                  }}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white font-bold"
                />
              </div>
            </div>

            {/* Preferensi Sistem */}
            <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 mt-8">
              {t("profile.systemPreferences")}
            </h3>
            <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 dark:hover:border-blue-500 transition-colors">
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
                  {t("profile.emailNotifTitle")}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-lg">
                  {t("profile.emailNotifDesc")}
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => {
                    isDirtyRef.current = true;
                    setEmailNotifications(e.target.checked);
                  }}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 dark:bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 dark:peer-checked:bg-blue-500" />
              </label>
            </div>

            {/* Ganti Kata Sandi */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/30 p-4 rounded-lg mb-6">
              <p className="text-sm text-yellow-800 dark:text-yellow-400 font-semibold mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />{" "}
                {t("profile.changePasswordBanner")}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("profile.newPasswordPh")}
                  className="w-full border border-yellow-300 dark:border-yellow-700/50 bg-white dark:bg-slate-800/50 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                />
                <input
                  type="password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  placeholder={t("profile.confirmPasswordPh")}
                  className="w-full border border-yellow-300 dark:border-yellow-700/50 bg-white dark:bg-slate-800/50 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                />
              </div>
            </div>

            {/* Riwayat Aktivitas Login Terakhir */}
            <h3 className="text-lg font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 mt-10 flex items-center gap-2">
              <Activity className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
              {t("profile.loginHistoryTitle")}
            </h3>

            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden mb-4 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                        {t("profile.colDateTime")}
                      </th>
                      <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                        {t("profile.colIp")}
                      </th>
                      <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider">
                        {t("profile.colDevice")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {loginLogs.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="p-6 text-center text-sm text-slate-500 dark:text-slate-400 font-medium bg-slate-50/50 dark:bg-slate-800/50"
                        >
                          {t("profile.emptyLogs")}
                        </td>
                      </tr>
                    ) : (
                      loginLogs.map((log) => (
                        <tr
                          key={log.id}
                          className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <td className="p-4 text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                            {log.formatted_time || "-"}
                          </td>
                          <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-700/30">
                            {log.ip_address || "-"}
                          </td>
                          <td
                            className="p-4 text-xs text-slate-500 dark:text-slate-400 max-w-xs"
                            title={log.user_agent || ""}
                          >
                            <div className="flex items-center gap-2">
                              {isMobileUserAgent(log.user_agent) ? (
                                <Smartphone className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0" />
                              ) : (
                                <Monitor className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                              )}
                              <span className="truncate">
                                {log.user_agent || t("profile.unknownDevice")}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-slate-400 dark:text-slate-500 italic mb-8 flex gap-1.5 items-start">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500 dark:text-blue-400" />
              <span>{t("profile.securityNote")}</span>
            </p>

            <div className="flex justify-end border-t border-slate-100 dark:border-slate-700 pt-6">
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 dark:shadow-none transition-all flex items-center gap-2"
              >
                <Save className="w-5 h-5" />{" "}
                {submitting ? t("profile.saving") : t("profile.saveBtn")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}