// // src/components/Header.tsx
// import { 
//   Plus, Receipt, Monitor, Search, 
//   Bell, Clock, Globe, User, ToggleLeft, PanelLeftClose
// } from "lucide-react";

// export default function Header() {
//   return (
//     <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10">
//       {/* Kiri: Quick Actions */}
//       <div className="flex items-center gap-2">
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Plus size={16} className="text-blue-600" /> Jual
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Plus size={16} className="text-blue-600" /> Beli
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Receipt size={16} className="text-blue-600" /> Biaya
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Monitor size={16} className="text-blue-600" /> Kasir
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Search size={16} className="text-blue-600" /> Cari
//         </button>
//       </div>

//       {/* Kanan: Profil & Notifikasi */}
//       <div className="flex items-center gap-4">
//         <span className="text-xs font-bold text-slate-700 hidden md:block">
//           PT BERLIANMANDIRI PERKASA
//         </span>
        
//         <div className="flex items-center gap-3 text-slate-400 border-l border-slate-200 pl-4">
//           <button className="hover:text-blue-600 flex items-center gap-1 border border-slate-200 rounded px-1.5 py-0.5 text-xs font-semibold">
//             ID
//           </button>
//           <button className="hover:text-blue-600 relative">
//             <Clock size={18} />
//           </button>
//           <button className="hover:text-blue-600 relative">
//             <Bell size={18} />
//             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
//           </button>
//           <button className="hover:text-blue-600">
//             <ToggleLeft size={20} className="text-slate-300" />
//           </button>
//           <button className="bg-slate-100 p-1.5 rounded-full text-slate-500 hover:bg-slate-200">
//             <User size={18} />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }

// src/components/Header.tsx
// import { 
//   Plus, Receipt, Monitor, Search, 
//   Bell, Clock, User, ToggleLeft
// } from "lucide-react";

// export default function Header() {
//   return (
//     <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10">
//       {/* Kiri: Quick Actions */}
//       <div className="flex items-center gap-2">
//       </div>

//       {/* Kanan: Profil & Notifikasi */}
//       <div className="flex items-center gap-4">
//         {/* Teks Perusahaan diubah ke text-orange-400 */}
//         <span className="text-xs font-bold text-red-500 hidden md:block">
//           PT MEKATATA PERKASA MAKMUR
//         </span>
        
//         <div className="flex items-center gap-3 text-slate-400 border-l border-slate-200 pl-4">
//           <button className="hover:text-blue-600 relative">
//             <Bell size={18} />
//             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
//           </button>
//           <button className="bg-slate-100 p-1.5 rounded-full text-slate-500 hover:bg-slate-200">
//             <User size={18} />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }

// // src/components/Header.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Bell,
//   User,
//   Moon,
//   Sun,
//   Globe,
//   Clock,
//   CheckCircle,
//   X,
// } from "lucide-react";

// export type AlertItem = {
//   id: number | string;
//   reference_no?: string;
//   contact_name: string;
//   due_date: string; // format: YYYY-MM-DD
//   total: number;
// };

// export type BankAccountOption = {
//   code: string;
//   name: string;
// };

// type QuickPayTarget = {
//   type: "po" | "so";
//   id: number | string;
//   ref: string;
//   amount: number;
//   isSales: boolean;
// };

// type HeaderProps = {
//   poAlerts?: AlertItem[];
//   soAlerts?: AlertItem[];
//   bankAccounts?: BankAccountOption[];
//   onQuickPaySubmit?: (payload: {
//     type: "po" | "so";
//     id: number | string;
//     payment_account: string;
//     due_date: string;
//   }) => Promise<void> | void;
// };

// export default function Header({
//   poAlerts = [],
//   soAlerts = [],
//   bankAccounts = [],
//   onQuickPaySubmit,
// }: HeaderProps) {
//   // --- STATE DARK / LIGHT MODE ---
//   const [isDark, setIsDark] = useState<boolean>(() => {
//     if (typeof window === "undefined") return false;
//     const saved = localStorage.getItem("color-theme");
//     if (saved) return saved === "dark";
//     return window.matchMedia("(prefers-color-scheme: dark)").matches;
//   });

//   // --- STATE BAHASA ---
//   const [locale, setLocale] = useState<"id" | "en">(() => {
//     if (typeof window === "undefined") return "id";
//     return (localStorage.getItem("app-locale") as "id" | "en") || "id";
//   });

//   // --- STATE MODAL QUICK PAY ---
//   const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
//     null
//   );
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(
//     () => new Date().toISOString().split("T")[0]
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     if (isDark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("color-theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("color-theme", "light");
//     }
//   }, [isDark]);

//   const handleLocaleChange = (lang: "id" | "en") => {
//     setLocale(lang);
//     localStorage.setItem("app-locale", lang);
//   };

//   // --- PENGELOMPOKAN NOTIFIKASI JATUH TEMPO (Sama seperti app.blade.php) ---
//   const todayStr = new Date().toISOString().split("T")[0];

//   const poOverdue = poAlerts.filter((i) => i.due_date < todayStr);
//   const poToday = poAlerts.filter((i) => i.due_date === todayStr);
//   const poUpcoming = poAlerts.filter((i) => i.due_date > todayStr);

//   const soOverdue = soAlerts.filter((i) => i.due_date < todayStr);
//   const soToday = soAlerts.filter((i) => i.due_date === todayStr);
//   const soUpcoming = soAlerts.filter((i) => i.due_date > todayStr);

//   const totalAlertGlobal = poAlerts.length + soAlerts.length;

//   const formatDateId = (dateStr: string) => {
//     const parsed = new Date(dateStr);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const openQuickPay = (
//     type: "po" | "so",
//     id: number | string,
//     ref: string,
//     amount: number,
//     isSales: boolean
//   ) => {
//     setPaymentAccount("");
//     setPaymentDate(new Date().toISOString().split("T")[0]);
//     setQuickPayTarget({ type, id, ref, amount, isSales });
//   };

//   const closeQuickPay = () => {
//     setQuickPayTarget(null);
//   };

//   const handleSubmitQuickPay = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!quickPayTarget || !paymentAccount) return;

//     const confirmed = window.confirm(
//       "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     try {
//       setIsSubmitting(true);
//       if (onQuickPaySubmit) {
//         await onQuickPaySubmit({
//           type: quickPayTarget.type,
//           id: quickPayTarget.id,
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       }
//       closeQuickPay();
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       {/* WARNA DIBALIK: Gelap di mode default (bg-slate-900), Terang saat dark mode (dark:bg-white) */}
//       <header className="bg-slate-900 dark:bg-white h-16 border-b border-slate-800 dark:border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0 transition-colors duration-300">
//         <div></div>

//         <div className="flex items-center gap-4">
//           <span className="text-xs font-bold text-red-500 hidden md:block">
//             PT MEKATATA PERKASA MAKMUR
//           </span>

//           <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500 border-l border-slate-700 dark:border-slate-200 pl-4 transition-colors">
//             {/* TOMBOL TOGGLE DARK MODE / LIGHT MODE */}
//             <button
//               type="button"
//               onClick={() => setIsDark((prev) => !prev)}
//               title="Ganti Tema"
//               className="hover:text-amber-400 dark:hover:text-blue-600 relative p-1.5 transition-colors focus:outline-none"
//             >
//               {isDark ? <Moon size={18} /> : <Sun size={18} />}
//             </button>

//             {/* TOMBOL GANTI BAHASA */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-amber-400 dark:hover:text-blue-600 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
//               >
//                 <Globe size={16} />
//                 {locale.toUpperCase()}
//               </button>
//               <div className="absolute right-0 mt-2 w-32 bg-slate-800 dark:bg-white border border-slate-700 dark:border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("id")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-200 dark:text-slate-700 hover:bg-slate-700 dark:hover:bg-slate-100 ${
//                     locale === "id"
//                       ? "font-bold text-blue-400 dark:text-blue-600"
//                       : ""
//                   }`}
//                 >
//                   🇮🇩 Indonesia
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("en")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-200 dark:text-slate-700 hover:bg-slate-700 dark:hover:bg-slate-100 ${
//                     locale === "en"
//                       ? "font-bold text-blue-400 dark:text-blue-600"
//                       : ""
//                   }`}
//                 >
//                   🇬🇧 English
//                 </button>
//               </div>
//             </div>

//             {/* DROPDOWN LONCENG NOTIFIKASI */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-400 dark:hover:text-blue-600 relative p-1.5 transition-colors"
//               >
//                 <Bell size={18} />
//                 {totalAlertGlobal > 0 && (
//                   <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-slate-900 dark:border-white">
//                     {totalAlertGlobal}
//                   </span>
//                 )}
//               </button>

//               {/* ISI DROPDOWN LONCENG (Warna Dibalik) */}
//               <div className="absolute right-0 mt-2 w-80 bg-slate-800 dark:bg-white border border-slate-700 dark:border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <div className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-3">
//                   <h4 className="font-bold text-slate-800 dark:text-white text-sm">
//                     Pusat Notifikasi Keuangan
//                   </h4>
//                 </div>

//                 <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
//                   {totalAlertGlobal > 0 ? (
//                     <>
//                       {/* OVERDUE LIST */}
//                       {(poOverdue.length > 0 || soOverdue.length > 0) && (
//                         <>
//                           <div className="bg-red-900/30 dark:bg-red-50 text-red-400 dark:text-red-800 text-xs font-black px-4 py-2 uppercase border-b border-red-900/40 dark:border-red-100">
//                             Lewat Tempo (Menunggak)
//                           </div>
//                           {poOverdue.map((po) => (
//                             <button
//                               key={`po-od-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-400 dark:text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soOverdue.map((so) => (
//                             <button
//                               key={`so-od-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-400 dark:text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* TODAY LIST */}
//                       {(poToday.length > 0 || soToday.length > 0) && (
//                         <>
//                           <div className="bg-orange-900/30 dark:bg-orange-50 text-orange-400 dark:text-orange-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-900/40 dark:border-orange-100">
//                             Jatuh Tempo Hari Ini
//                           </div>
//                           {poToday.map((po) => (
//                             <button
//                               key={`po-td-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-400 dark:text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soToday.map((so) => (
//                             <button
//                               key={`so-td-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-400 dark:text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* UPCOMING LIST */}
//                       {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
//                         <>
//                           <div className="bg-yellow-900/30 dark:bg-yellow-50 text-yellow-400 dark:text-yellow-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-900/40 dark:border-yellow-100">
//                             Mendekati H-7
//                           </div>
//                           {poUpcoming.map((po) => (
//                             <button
//                               key={`po-up-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-400 dark:text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soUpcoming.map((so) => (
//                             <button
//                               key={`so-up-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-400 dark:text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}
//                     </>
//                   ) : (
//                     <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-sm font-medium flex flex-col items-center">
//                       <CheckCircle size={32} className="text-emerald-400 mb-2" />
//                       Selamat! Tidak ada tagihan mendesak.
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* PROFIL */}
//             <Link
//               to="/profile"
//               title="Profil Saya"
//               className="bg-slate-800 dark:bg-slate-100 p-1.5 rounded-full text-slate-300 dark:text-slate-500 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors block"
//             >
//               <User size={18} />
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* ============================================== */}
//       {/* MODAL GLOBAL: QUICK PAY (WARNA DIBALIK)        */}
//       {/* ============================================== */}
//       {quickPayTarget && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all">
//           <div className="bg-slate-800 dark:bg-white rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors">
//             <div className="flex justify-between items-center p-5 border-b border-slate-700 dark:border-slate-200 bg-slate-900/50 dark:bg-slate-50">
//               <h3 className="text-lg font-bold text-white dark:text-slate-800">
//                 {quickPayTarget.isSales
//                   ? "Terima Pembayaran Piutang"
//                   : "Bayar Hutang Pemasok"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickPay}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-400 dark:hover:text-red-500 bg-slate-700 dark:bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
//               <div className="bg-slate-900/60 dark:bg-slate-50 border border-slate-700 dark:border-slate-200 p-4 rounded-lg text-center">
//                 <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
//                   Total Tagihan
//                 </p>
//                 <p className="text-2xl font-black text-white dark:text-slate-800">
//                   Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
//                 </p>
//                 <p className="text-sm font-medium text-slate-400 dark:text-slate-600 mt-1">
//                   Ref:{" "}
//                   <b className="text-blue-400 dark:text-blue-700">
//                     {quickPayTarget.ref}
//                   </b>
//                 </p>
//               </div>

//               <div className="space-y-4 pt-2">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-300 dark:text-slate-700 mb-1">
//                     Pilih Rekening Transaksi
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-600 dark:border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-200 dark:text-slate-700 shadow-sm bg-slate-700 dark:bg-white"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas atau Bank --
//                     </option>
//                     {bankAccounts.map((bank) => (
//                       <option key={bank.code} value={bank.code}>
//                         [{bank.code}] {bank.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-300 dark:text-slate-700 mb-1">
//                     Tanggal Pelunasan
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-600 dark:border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-slate-700 dark:bg-white text-slate-200 dark:text-slate-800"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5 p-3 bg-blue-900/20 dark:bg-blue-50 border border-blue-800/30 dark:border-blue-100 rounded-lg text-xs text-blue-300 dark:text-blue-800 font-medium leading-relaxed">
//                 Transaksi ini akan memotong saldo tagihan dan langsung dicatat
//                 ke Jurnal Buku Besar Bank terpilih.
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-700 dark:border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickPay}
//                   className="px-5 py-2.5 text-slate-400 dark:text-slate-600 font-bold hover:bg-slate-700 dark:hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <CheckCircle size={16} />
//                   {isSubmitting ? "Memproses..." : "Lunasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// src/components/Header.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import { Bell, User, Globe, Clock, CheckCircle, X } from "lucide-react";

// export type AlertItem = {
//   id: number | string;
//   reference_no?: string;
//   contact_name: string;
//   due_date: string; // format: YYYY-MM-DD
//   total: number;
// };

// export type BankAccountOption = {
//   code: string;
//   name: string;
// };

// type QuickPayTarget = {
//   type: "po" | "so";
//   id: number | string;
//   ref: string;
//   amount: number;
//   isSales: boolean;
// };

// type HeaderProps = {
//   poAlerts?: AlertItem[];
//   soAlerts?: AlertItem[];
//   bankAccounts?: BankAccountOption[];
//   onQuickPaySubmit?: (payload: {
//     type: "po" | "so";
//     id: number | string;
//     payment_account: string;
//     due_date: string;
//   }) => Promise<void> | void;
// };

// export default function Header({
//   poAlerts = [],
//   soAlerts = [],
//   bankAccounts = [],
//   onQuickPaySubmit,
// }: HeaderProps) {
//   // Pastikan sisa class dark mode dari sesi sebelumnya dibersihkan
//   useEffect(() => {
//     document.documentElement.classList.remove("dark");
//     localStorage.removeItem("color-theme");
//   }, []);

//   // --- STATE BAHASA ---
//   const [locale, setLocale] = useState<"id" | "en">(() => {
//     if (typeof window === "undefined") return "id";
//     return (localStorage.getItem("app-locale") as "id" | "en") || "id";
//   });

//   // --- STATE MODAL QUICK PAY ---
//   const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
//     null
//   );
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(
//     () => new Date().toISOString().split("T")[0]
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleLocaleChange = (lang: "id" | "en") => {
//     setLocale(lang);
//     localStorage.setItem("app-locale", lang);
//     window.dispatchEvent(new Event("app-locale-changed"));
//   };

//   // --- PENGELOMPOKAN NOTIFIKASI JATUH TEMPO (Sama seperti app.blade.php) ---
//   const todayStr = new Date().toISOString().split("T")[0];

//   const poOverdue = poAlerts.filter((i) => i.due_date < todayStr);
//   const poToday = poAlerts.filter((i) => i.due_date === todayStr);
//   const poUpcoming = poAlerts.filter((i) => i.due_date > todayStr);

//   const soOverdue = soAlerts.filter((i) => i.due_date < todayStr);
//   const soToday = soAlerts.filter((i) => i.due_date === todayStr);
//   const soUpcoming = soAlerts.filter((i) => i.due_date > todayStr);

//   const totalAlertGlobal = poAlerts.length + soAlerts.length;

//   const formatDateId = (dateStr: string) => {
//     const parsed = new Date(dateStr);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const openQuickPay = (
//     type: "po" | "so",
//     id: number | string,
//     ref: string,
//     amount: number,
//     isSales: boolean
//   ) => {
//     setPaymentAccount("");
//     setPaymentDate(new Date().toISOString().split("T")[0]);
//     setQuickPayTarget({ type, id, ref, amount, isSales });
//   };

//   const closeQuickPay = () => {
//     setQuickPayTarget(null);
//   };

//   const handleSubmitQuickPay = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!quickPayTarget || !paymentAccount) return;

//     const confirmed = window.confirm(
//       "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     try {
//       setIsSubmitting(true);
//       if (onQuickPaySubmit) {
//         await onQuickPaySubmit({
//           type: quickPayTarget.type,
//           id: quickPayTarget.id,
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       }
//       closeQuickPay();
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0 transition-colors duration-300">
//         <div></div>

//         <div className="flex items-center gap-4">
//           <span className="text-xs font-bold text-red-600 hidden md:block">
//             PT MEKATATA PERKASA MAKMUR
//           </span>

//           <div className="flex items-center gap-3 text-slate-500 border-l border-slate-200 pl-4 transition-colors">
//             {/* TOMBOL GANTI BAHASA */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
//               >
//                 <Globe size={16} />
//                 {locale.toUpperCase()}
//               </button>
//               <div className="absolute right-0 mt-2 w-32 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("id")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 ${
//                     locale === "id" ? "font-bold text-blue-600" : ""
//                   }`}
//                 >
//                   🇮🇩 Indonesia
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("en")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 ${
//                     locale === "en" ? "font-bold text-blue-600" : ""
//                   }`}
//                 >
//                   🇬🇧 English
//                 </button>
//               </div>
//             </div>

//             {/* DROPDOWN LONCENG NOTIFIKASI */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 relative p-1.5 transition-colors"
//               >
//                 <Bell size={18} />
//                 {totalAlertGlobal > 0 && (
//                   <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-white">
//                     {totalAlertGlobal}
//                   </span>
//                 )}
//               </button>

//               {/* ISI DROPDOWN LONCENG */}
//               <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <div className="bg-slate-50 border-b border-slate-200 p-3">
//                   <h4 className="font-bold text-slate-800 text-sm">
//                     Pusat Notifikasi Keuangan
//                   </h4>
//                 </div>

//                 <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
//                   {totalAlertGlobal > 0 ? (
//                     <>
//                       {/* OVERDUE LIST */}
//                       {(poOverdue.length > 0 || soOverdue.length > 0) && (
//                         <>
//                           <div className="bg-red-50 text-red-800 text-xs font-black px-4 py-2 uppercase border-b border-red-100">
//                             Lewat Tempo (Menunggak)
//                           </div>
//                           {poOverdue.map((po) => (
//                             <button
//                               key={`po-od-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soOverdue.map((so) => (
//                             <button
//                               key={`so-od-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* TODAY LIST */}
//                       {(poToday.length > 0 || soToday.length > 0) && (
//                         <>
//                           <div className="bg-orange-50 text-orange-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-100">
//                             Jatuh Tempo Hari Ini
//                           </div>
//                           {poToday.map((po) => (
//                             <button
//                               key={`po-td-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soToday.map((so) => (
//                             <button
//                               key={`so-td-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* UPCOMING LIST */}
//                       {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
//                         <>
//                           <div className="bg-yellow-50 text-yellow-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-100">
//                             Mendekati H-7
//                           </div>
//                           {poUpcoming.map((po) => (
//                             <button
//                               key={`po-up-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soUpcoming.map((so) => (
//                             <button
//                               key={`so-up-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}
//                     </>
//                   ) : (
//                     <div className="p-8 text-center text-slate-500 text-sm font-medium flex flex-col items-center">
//                       <CheckCircle size={32} className="text-emerald-500 mb-2" />
//                       Selamat! Tidak ada tagihan mendesak.
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* PROFIL */}
//             <Link
//               to="/profile"
//               title="Profil Saya"
//               className="bg-slate-100 p-1.5 rounded-full text-slate-600 hover:bg-slate-200 transition-colors block"
//             >
//               <User size={18} />
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* ============================================== */}
//       {/* MODAL GLOBAL: QUICK PAY                        */}
//       {/* ============================================== */}
//       {quickPayTarget && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all">
//           <div className="bg-white rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {quickPayTarget.isSales
//                   ? "Terima Pembayaran Piutang"
//                   : "Bayar Hutang Pemasok"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickPay}
//                 className="text-slate-500 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
//               <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg text-center">
//                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
//                   Total Tagihan
//                 </p>
//                 <p className="text-2xl font-black text-slate-800">
//                   Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
//                 </p>
//                 <p className="text-sm font-medium text-slate-600 mt-1">
//                   Ref:{" "}
//                   <b className="text-blue-700">{quickPayTarget.ref}</b>
//                 </p>
//               </div>

//               <div className="space-y-4 pt-2">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Pilih Rekening Transaksi
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 shadow-sm bg-white"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas atau Bank --
//                     </option>
//                     {bankAccounts.map((bank) => (
//                       <option key={bank.code} value={bank.code}>
//                         [{bank.code}] {bank.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Tanggal Pelunasan
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-white text-slate-800"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-800 font-medium leading-relaxed">
//                 Transaksi ini akan memotong saldo tagihan dan langsung dicatat
//                 ke Jurnal Buku Besar Bank terpilih.
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickPay}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <CheckCircle size={16} />
//                   {isSubmitting ? "Memproses..." : "Lunasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// // src/components/Header.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import { Bell, User, Globe, Clock, CheckCircle, X } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// export type AlertItem = {
//   id: number | string;
//   reference_no?: string;
//   contact_name: string;
//   due_date: string;
//   total: number;
// };

// export type BankAccountOption = {
//   code: string;
//   name: string;
// };

// type QuickPayTarget = {
//   type: "po" | "so";
//   id: number | string;
//   ref: string;
//   amount: number;
//   isSales: boolean;
// };

// type HeaderProps = {
//   poAlerts?: AlertItem[];
//   soAlerts?: AlertItem[];
//   bankAccounts?: BankAccountOption[];
//   onQuickPaySubmit?: (payload: {
//     type: "po" | "so";
//     id: number | string;
//     payment_account: string;
//     due_date: string;
//   }) => Promise<void> | void;
// };

// export default function Header({
//   poAlerts = [],
//   soAlerts = [],
//   bankAccounts = [],
//   onQuickPaySubmit,
// }: HeaderProps) {
//   const { locale, setLocale, t } = useLanguage();

//   useEffect(() => {
//     document.documentElement.classList.remove("dark");
//     localStorage.removeItem("color-theme");
//   }, []);

//   const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
//     null
//   );
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(
//     () => new Date().toISOString().split("T")[0]
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const todayStr = new Date().toISOString().split("T")[0];

//   const poOverdue = poAlerts.filter((i) => i.due_date < todayStr);
//   const poToday = poAlerts.filter((i) => i.due_date === todayStr);
//   const poUpcoming = poAlerts.filter((i) => i.due_date > todayStr);

//   const soOverdue = soAlerts.filter((i) => i.due_date < todayStr);
//   const soToday = soAlerts.filter((i) => i.due_date === todayStr);
//   const soUpcoming = soAlerts.filter((i) => i.due_date > todayStr);

//   const totalAlertGlobal = poAlerts.length + soAlerts.length;

//   const formatDate = (dateStr: string) => {
//     const parsed = new Date(dateStr);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const openQuickPay = (
//     type: "po" | "so",
//     id: number | string,
//     ref: string,
//     amount: number,
//     isSales: boolean
//   ) => {
//     setPaymentAccount("");
//     setPaymentDate(new Date().toISOString().split("T")[0]);
//     setQuickPayTarget({ type, id, ref, amount, isSales });
//   };

//   const closeQuickPay = () => setQuickPayTarget(null);

//   const handleSubmitQuickPay = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!quickPayTarget || !paymentAccount) return;

//     if (!window.confirm(t("header.qpConfirm"))) return;

//     try {
//       setIsSubmitting(true);
//       if (onQuickPaySubmit) {
//         await onQuickPaySubmit({
//           type: quickPayTarget.type,
//           id: quickPayTarget.id,
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       }
//       closeQuickPay();
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0 transition-colors duration-300">
//         <div></div>

//         <div className="flex items-center gap-4">
//           <span className="text-xs font-bold text-red-600 hidden md:block">
//             PT MEKATATA PERKASA MAKMUR
//           </span>

//           <div className="flex items-center gap-3 text-slate-500 border-l border-slate-200 pl-4 transition-colors">
//             {/* TOMBOL GANTI BAHASA */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
//               >
//                 <Globe size={16} />
//                 {locale.toUpperCase()}
//               </button>
//               <div className="absolute right-0 mt-2 w-32 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => setLocale("id")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 ${
//                     locale === "id" ? "font-bold text-blue-600" : ""
//                   }`}
//                 >
//                   🇮🇩 Indonesia
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setLocale("en")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 ${
//                     locale === "en" ? "font-bold text-blue-600" : ""
//                   }`}
//                 >
//                   🇬🇧 English
//                 </button>
//               </div>
//             </div>

//             {/* DROPDOWN LONCENG NOTIFIKASI */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 relative p-1.5 transition-colors"
//               >
//                 <Bell size={18} />
//                 {totalAlertGlobal > 0 && (
//                   <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-white">
//                     {totalAlertGlobal}
//                   </span>
//                 )}
//               </button>

//               <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <div className="bg-slate-50 border-b border-slate-200 p-3">
//                   <h4 className="font-bold text-slate-800 text-sm">
//                     {t("header.notifTitle")}
//                   </h4>
//                 </div>

//                 <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
//                   {totalAlertGlobal > 0 ? (
//                     <>
//                       {(poOverdue.length > 0 || soOverdue.length > 0) && (
//                         <>
//                           <div className="bg-red-50 text-red-800 text-xs font-black px-4 py-2 uppercase border-b border-red-100">
//                             {t("header.overdue")}
//                           </div>
//                           {poOverdue.map((po) => (
//                             <button
//                               key={`po-od-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay("po", po.id, po.reference_no || `PO #${po.id}`, po.total, false)
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 {t("header.poDebt")}
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} - {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> {t("header.dueLabel")} {formatDate(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soOverdue.map((so) => (
//                             <button
//                               key={`so-od-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay("so", so.id, so.reference_no || `SO #${so.id}`, so.total, true)
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 {t("header.soReceivable")}
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} - {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> {t("header.dueLabel")} {formatDate(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {(poToday.length > 0 || soToday.length > 0) && (
//                         <>
//                           <div className="bg-orange-50 text-orange-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-100">
//                             {t("header.today")}
//                           </div>
//                           {poToday.map((po) => (
//                             <button
//                               key={`po-td-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay("po", po.id, po.reference_no || `PO #${po.id}`, po.total, false)
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 {t("header.poDebt")}
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} - {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> {t("header.dueLabel")} {formatDate(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soToday.map((so) => (
//                             <button
//                               key={`so-td-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay("so", so.id, so.reference_no || `SO #${so.id}`, so.total, true)
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 {t("header.soReceivable")}
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} - {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> {t("header.dueLabel")} {formatDate(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
//                         <>
//                           <div className="bg-yellow-50 text-yellow-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-100">
//                             {t("header.upcoming")}
//                           </div>
//                           {poUpcoming.map((po) => (
//                             <button
//                               key={`po-up-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay("po", po.id, po.reference_no || `PO #${po.id}`, po.total, false)
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 {t("header.poDebt")}
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} - {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" /> {t("header.dueDateLabel")} {formatDate(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soUpcoming.map((so) => (
//                             <button
//                               key={`so-up-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay("so", so.id, so.reference_no || `SO #${so.id}`, so.total, true)
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 {t("header.soReceivable")}
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} - {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" /> {t("header.dueDateLabel")} {formatDate(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}
//                     </>
//                   ) : (
//                     <div className="p-8 text-center text-slate-500 text-sm font-medium flex flex-col items-center">
//                       <CheckCircle size={32} className="text-emerald-500 mb-2" />
//                       {t("header.noAlerts")}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* PROFIL */}
//             <Link
//               to="/profile"
//               title={t("header.myProfile")}
//               className="bg-slate-100 p-1.5 rounded-full text-slate-600 hover:bg-slate-200 transition-colors block"
//             >
//               <User size={18} />
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* MODAL GLOBAL: QUICK PAY */}
//       {quickPayTarget && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all">
//           <div className="bg-white rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {quickPayTarget.isSales
//                   ? t("header.qpReceiveTitle")
//                   : t("header.qpPayTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickPay}
//                 className="text-slate-500 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
//               <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg text-center">
//                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
//                   {t("header.qpTotalBill")}
//                 </p>
//                 <p className="text-2xl font-black text-slate-800">
//                   Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
//                 </p>
//                 <p className="text-sm font-medium text-slate-600 mt-1">
//                   Ref: <b className="text-blue-700">{quickPayTarget.ref}</b>
//                 </p>
//               </div>

//               <div className="space-y-4 pt-2">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("header.qpSelectAccount")}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 shadow-sm bg-white"
//                   >
//                     <option value="" disabled>
//                       {t("header.qpSelectAccountPlaceholder")}
//                     </option>
//                     {bankAccounts.map((bank) => (
//                       <option key={bank.code} value={bank.code}>
//                         [{bank.code}] {bank.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("header.qpPaymentDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-white text-slate-800"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-800 font-medium leading-relaxed">
//                 {t("header.qpInfo")}
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickPay}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   {t("header.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <CheckCircle size={16} />
//                   {isSubmitting ? t("header.processing") : t("header.payNow")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// // src/components/Header.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Bell,
//   User,
//   Globe,
//   Clock,
//   CheckCircle,
//   X,
//   Moon,
//   Sun,
// } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";
// import api, { extractApiError } from "../lib/api";

// export type AlertItem = {
//   id: number | string;
//   reference_no?: string;
//   contact_name: string;
//   due_date: string;
//   total: number;
// };

// export type BankAccountOption = {
//   code: string;
//   name: string;
// };

// type QuickPayTarget = {
//   type: "po" | "so";
//   id: number | string;
//   ref: string;
//   amount: number;
//   isSales: boolean;
// };

// type HeaderProps = {
//   poAlerts?: AlertItem[];
//   soAlerts?: AlertItem[];
//   bankAccounts?: BankAccountOption[];
//   onQuickPaySubmit?: (payload: {
//     type: "po" | "so";
//     id: number | string;
//     payment_account: string;
//     due_date: string;
//   }) => Promise<void> | void;
// };

// export default function Header({
//   poAlerts = [],
//   soAlerts = [],
//   bankAccounts = [],
//   onQuickPaySubmit,
// }: HeaderProps) {
//   const { locale, setLocale, t } = useLanguage();

//   const tr = (key: string, fallback: string) => {
//     const translated = t(key);
//     return translated === key ? fallback : translated;
//   };

//   // --- LOGIKA TOGGLE DARK MODE / LIGHT MODE (Persis app.blade.php) ---
//   // const [isDark, setIsDark] = useState<boolean>(() => {
//   //   if (typeof window === "undefined") return false;
//   //   const saved = localStorage.getItem("color-theme");
//   //   if (saved) return saved === "dark";
//   //   return window.matchMedia("(prefers-color-scheme: dark)").matches;
//   // });

//   // useEffect(() => {
//   //   if (isDark) {
//   //     document.documentElement.classList.add("dark");
//   //     localStorage.setItem("color-theme", "dark");
//   //   } else {
//   //     document.documentElement.classList.remove("dark");
//   //     localStorage.setItem("color-theme", "light");
//   //   }
//   // }, [isDark]);

//   // --- LOGIKA TOGGLE DARK MODE / LIGHT MODE (Default: Light Mode) ---
//   const [isDark, setIsDark] = useState<boolean>(() => {
//     if (typeof window === "undefined") return false;
//     return localStorage.getItem("color-theme") === "dark";
//   });

//   useEffect(() => {
//     if (isDark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("color-theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("color-theme", "light");
//     }
//   }, [isDark]);

//   const toggleTheme = () => setIsDark((prev) => !prev);

//   // --- STATE MODAL QUICK PAY GLOBAL ---
//   const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
//     null
//   );
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(
//     () => new Date().toISOString().split("T")[0]
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const todayStr = new Date().toISOString().split("T")[0];

//   const poOverdue = poAlerts.filter((i) => i.due_date < todayStr);
//   const poToday = poAlerts.filter((i) => i.due_date === todayStr);
//   const poUpcoming = poAlerts.filter((i) => i.due_date > todayStr);

//   const soOverdue = soAlerts.filter((i) => i.due_date < todayStr);
//   const soToday = soAlerts.filter((i) => i.due_date === todayStr);
//   const soUpcoming = soAlerts.filter((i) => i.due_date > todayStr);

//   const totalAlertGlobal = poAlerts.length + soAlerts.length;

//   const formatDate = (dateStr: string) => {
//     const parsed = new Date(dateStr);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const openQuickPay = (
//     type: "po" | "so",
//     id: number | string,
//     ref: string,
//     amount: number,
//     isSales: boolean
//   ) => {
//     setPaymentAccount("");
//     setPaymentDate(new Date().toISOString().split("T")[0]);
//     setQuickPayTarget({ type, id, ref, amount, isSales });
//   };

//   const closeQuickPay = () => setQuickPayTarget(null);

//   const handleSubmitQuickPay = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!quickPayTarget || !paymentAccount) return;

//     if (
//       !window.confirm(
//         tr(
//           "header.qpConfirm",
//           "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?"
//         )
//       )
//     ) {
//       return;
//     }

//     try {
//       setIsSubmitting(true);
//       if (onQuickPaySubmit) {
//         await onQuickPaySubmit({
//           type: quickPayTarget.type,
//           id: quickPayTarget.id,
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       } else {
//         const endpoint = quickPayTarget.isSales
//           ? `/sales/${quickPayTarget.id}/invoice`
//           : `/purchases/${quickPayTarget.id}/bill`;
//         await api.post(endpoint, {
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       }
//       closeQuickPay();
//     } catch (err) {
//       window.alert(extractApiError(err, "Gagal memproses pelunasan cepat."));
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <header className="bg-white dark:bg-slate-800 h-16 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 sticky top-0 z-40 shrink-0 transition-colors duration-300">
//         <div></div>

//         <div className="flex items-center gap-4">
//           <span className="text-xs font-bold text-orange-400 hidden md:block">
//             PT BERLIANMANDIRI PERKASA
//           </span>

//           <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500 border-l border-slate-200 dark:border-slate-700 pl-4 transition-colors">
//             {/* TOMBOL TOGGLE DARK MODE / LIGHT MODE */}
//             <button
//               type="button"
//               onClick={toggleTheme}
//               title={isDark ? "Mode Terang" : "Mode Gelap"}
//               className="hover:text-blue-600 dark:hover:text-amber-400 relative p-1.5 transition-colors focus:outline-none"
//             >
//               {isDark ? <Sun size={20} /> : <Moon size={20} />}
//             </button>

//             {/* TOMBOL GANTI BAHASA */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 dark:hover:text-amber-400 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
//               >
//                 <Globe size={16} />
//                 {locale.toUpperCase()}
//               </button>
//               <div className="absolute right-0 top-full pt-2 w-32 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60]">
//                 <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                   <button
//                     type="button"
//                     onClick={() => setLocale("id")}
//                     className={`w-full text-left block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 ${
//                       locale === "id"
//                         ? "font-bold text-blue-600 dark:text-blue-400"
//                         : ""
//                     }`}
//                   >
//                     🇮🇩 Indonesia
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setLocale("en")}
//                     className={`w-full text-left block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 ${
//                       locale === "en"
//                         ? "font-bold text-blue-600 dark:text-blue-400"
//                         : ""
//                     }`}
//                   >
//                     🇬🇧 English
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* DROPDOWN LONCENG NOTIFIKASI */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 dark:hover:text-blue-400 relative p-1.5 transition-colors"
//               >
//                 <Bell size={20} />
//                 {totalAlertGlobal > 0 && (
//                   <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-white dark:border-slate-800">
//                     {totalAlertGlobal}
//                   </span>
//                 )}
//               </button>

//               {/* Isi Dropdown Lonceng */}
//               <div className="absolute right-0 top-full pt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60]">
//                 <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                   <div className="bg-slate-800 border-b border-slate-700 p-3">
//                     <h4 className="font-bold text-white text-sm">
//                       {tr("header.notifTitle", "Pusat Notifikasi Keuangan")}
//                     </h4>
//                   </div>

//                   <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
//                     {totalAlertGlobal > 0 ? (
//                       <>
//                         {/* OVERDUE LIST */}
//                         {(poOverdue.length > 0 || soOverdue.length > 0) && (
//                           <>
//                             <div className="bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-400 text-xs font-black px-4 py-2 uppercase border-b border-red-100 dark:border-red-900/30">
//                               {tr("header.overdue", "Lewat Tempo (Menunggak)")}
//                             </div>
//                             {poOverdue.map((po) => (
//                               <button
//                                 key={`po-od-${po.id}`}
//                                 type="button"
//                                 onClick={() =>
//                                   openQuickPay(
//                                     "po",
//                                     po.id,
//                                     po.reference_no || `PO #${po.id}`,
//                                     po.total,
//                                     false
//                                   )
//                                 }
//                                 className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                               >
//                                 <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
//                                   {tr(
//                                     "header.poDebt",
//                                     "Tagihan Pembelian (Hutang)"
//                                   )}
//                                 </p>
//                                 <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                                   {po.reference_no || `PO #${po.id}`} -{" "}
//                                   {po.contact_name}
//                                 </p>
//                                 <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
//                                   <Clock size={12} />{" "}
//                                   {tr("header.dueLabel", "Tempo:")}{" "}
//                                   {formatDate(po.due_date)}
//                                 </p>
//                               </button>
//                             ))}
//                             {soOverdue.map((so) => (
//                               <button
//                                 key={`so-od-${so.id}`}
//                                 type="button"
//                                 onClick={() =>
//                                   openQuickPay(
//                                     "so",
//                                     so.id,
//                                     so.reference_no || `SO #${so.id}`,
//                                     so.total,
//                                     true
//                                   )
//                                 }
//                                 className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                               >
//                                 <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
//                                   {tr(
//                                     "header.soReceivable",
//                                     "Tagihan Penjualan (Piutang)"
//                                   )}
//                                 </p>
//                                 <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                                   {so.reference_no || `SO #${so.id}`} -{" "}
//                                   {so.contact_name}
//                                 </p>
//                                 <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
//                                   <Clock size={12} />{" "}
//                                   {tr("header.dueLabel", "Tempo:")}{" "}
//                                   {formatDate(so.due_date)}
//                                 </p>
//                               </button>
//                             ))}
//                           </>
//                         )}

//                         {/* TODAY LIST */}
//                         {(poToday.length > 0 || soToday.length > 0) && (
//                           <>
//                             <div className="bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-100 dark:border-orange-900/30">
//                               {tr("header.today", "Jatuh Tempo Hari Ini")}
//                             </div>
//                             {poToday.map((po) => (
//                               <button
//                                 key={`po-td-${po.id}`}
//                                 type="button"
//                                 onClick={() =>
//                                   openQuickPay(
//                                     "po",
//                                     po.id,
//                                     po.reference_no || `PO #${po.id}`,
//                                     po.total,
//                                     false
//                                   )
//                                 }
//                                 className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                               >
//                                 <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
//                                   {tr(
//                                     "header.poDebt",
//                                     "Tagihan Pembelian (Hutang)"
//                                   )}
//                                 </p>
//                                 <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                                   {po.reference_no || `PO #${po.id}`} -{" "}
//                                   {po.contact_name}
//                                 </p>
//                                 <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
//                                   <Clock size={12} />{" "}
//                                   {tr("header.dueLabel", "Tempo:")}{" "}
//                                   {formatDate(po.due_date)}
//                                 </p>
//                               </button>
//                             ))}
//                             {soToday.map((so) => (
//                               <button
//                                 key={`so-td-${so.id}`}
//                                 type="button"
//                                 onClick={() =>
//                                   openQuickPay(
//                                     "so",
//                                     so.id,
//                                     so.reference_no || `SO #${so.id}`,
//                                     so.total,
//                                     true
//                                   )
//                                 }
//                                 className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                               >
//                                 <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
//                                   {tr(
//                                     "header.soReceivable",
//                                     "Tagihan Penjualan (Piutang)"
//                                   )}
//                                 </p>
//                                 <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                                   {so.reference_no || `SO #${so.id}`} -{" "}
//                                   {so.contact_name}
//                                 </p>
//                                 <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
//                                   <Clock size={12} />{" "}
//                                   {tr("header.dueLabel", "Tempo:")}{" "}
//                                   {formatDate(so.due_date)}
//                                 </p>
//                               </button>
//                             ))}
//                           </>
//                         )}

//                         {/* UPCOMING LIST */}
//                         {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
//                           <>
//                             <div className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-100 dark:border-yellow-900/30">
//                               {tr("header.upcoming", "Mendekati H-7")}
//                             </div>
//                             {poUpcoming.map((po) => (
//                               <button
//                                 key={`po-up-${po.id}`}
//                                 type="button"
//                                 onClick={() =>
//                                   openQuickPay(
//                                     "po",
//                                     po.id,
//                                     po.reference_no || `PO #${po.id}`,
//                                     po.total,
//                                     false
//                                   )
//                                 }
//                                 className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                               >
//                                 <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
//                                   {tr(
//                                     "header.poDebt",
//                                     "Tagihan Pembelian (Hutang)"
//                                   )}
//                                 </p>
//                                 <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                                   {po.reference_no || `PO #${po.id}`} -{" "}
//                                   {po.contact_name}
//                                 </p>
//                                 <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
//                                   <Clock size={12} className="text-yellow-500" />{" "}
//                                   {tr("header.dueDateLabel", "Jatuh Tempo:")}{" "}
//                                   {formatDate(po.due_date)}
//                                 </p>
//                               </button>
//                             ))}
//                             {soUpcoming.map((so) => (
//                               <button
//                                 key={`so-up-${so.id}`}
//                                 type="button"
//                                 onClick={() =>
//                                   openQuickPay(
//                                     "so",
//                                     so.id,
//                                     so.reference_no || `SO #${so.id}`,
//                                     so.total,
//                                     true
//                                   )
//                                 }
//                                 className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                               >
//                                 <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
//                                   {tr(
//                                     "header.soReceivable",
//                                     "Tagihan Penjualan (Piutang)"
//                                   )}
//                                 </p>
//                                 <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                                   {so.reference_no || `SO #${so.id}`} -{" "}
//                                   {so.contact_name}
//                                 </p>
//                                 <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
//                                   <Clock size={12} className="text-yellow-500" />{" "}
//                                   {tr("header.dueDateLabel", "Jatuh Tempo:")}{" "}
//                                   {formatDate(so.due_date)}
//                                 </p>
//                               </button>
//                             ))}
//                           </>
//                         )}
//                       </>
//                     ) : (
//                       <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm font-medium flex flex-col items-center">
//                         <CheckCircle
//                           size={32}
//                           className="text-emerald-400 mb-2"
//                         />
//                         {tr(
//                           "header.noAlerts",
//                           "Selamat! Tidak ada tagihan mendesak."
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* PROFIL */}
//             <Link
//               to="/profile"
//               title={tr("header.myProfile", "Profil Saya")}
//               className="bg-slate-100 dark:bg-slate-700 p-1.5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors block"
//             >
//               <User size={20} />
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* MODAL GLOBAL: QUICK PAY */}
//       {quickPayTarget && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all">
//           <div className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {quickPayTarget.isSales
//                   ? tr("header.qpReceiveTitle", "Terima Pembayaran Piutang")
//                   : tr("header.qpPayTitle", "Bayar Hutang Pemasok")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickPay}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 p-4 rounded-lg text-center">
//                 <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
//                   {tr("header.qpTotalBill", "Total Tagihan")}
//                 </p>
//                 <p className="text-2xl font-black text-slate-800 dark:text-white">
//                   Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
//                 </p>
//                 <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
//                   Ref:{" "}
//                   <b className="text-blue-700 dark:text-blue-400">
//                     {quickPayTarget.ref}
//                   </b>
//                 </p>
//               </div>

//               <div className="space-y-4 pt-2">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {tr(
//                       "header.qpSelectAccount",
//                       "Pilih Rekening Transaksi"
//                     )}
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 dark:text-slate-200 shadow-sm bg-white dark:bg-slate-700"
//                   >
//                     <option value="" disabled>
//                       {tr(
//                         "header.qpSelectAccountPlaceholder",
//                         "-- Pilih Kas atau Bank --"
//                       )}
//                     </option>
//                     {bankAccounts.map((bank) => (
//                       <option key={bank.code} value={bank.code}>
//                         [{bank.code}] {bank.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                     {tr("header.qpPaymentDate", "Tanggal Pelunasan")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 dark:[color-scheme:dark]"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 rounded-lg text-xs text-blue-800 dark:text-blue-300 font-medium leading-relaxed">
//                 {tr(
//                   "header.qpInfo",
//                   "Transaksi ini akan memotong saldo tagihan dan langsung dicatat ke Jurnal Buku Besar Bank terpilih."
//                 )}
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-700 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickPay}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {tr("header.cancel", "Batal")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <CheckCircle size={16} />
//                   {isSubmitting
//                     ? tr("header.processing", "Memproses...")
//                     : tr("header.payNow", "Lunasi")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// src/components/Header.tsx
import { useState, useEffect, useCallback, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  User,
  Globe,
  Clock,
  CheckCircle,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import api, { extractApiError } from "../lib/api";

export type AlertItem = {
  id: number | string;
  reference_no?: string;
  contact_name: string;
  due_date: string;
  total: number;
};

export type BankAccountOption = {
  code: string;
  name: string;
};

export type QuickPayTarget = {
  type: "po" | "so";
  id: number | string;
  ref: string;
  amount: number;
  isSales: boolean;
};

type HeaderProps = {
  poAlerts?: AlertItem[];
  soAlerts?: AlertItem[];
  bankAccounts?: BankAccountOption[];
  onQuickPaySubmit?: (payload: {
    type: "po" | "so";
    id: number | string;
    payment_account: string;
    due_date: string;
    amount: number;
  }) => Promise<void> | void;
};

export default function Header({
  poAlerts: propPoAlerts,
  soAlerts: propSoAlerts,
  bankAccounts: propBankAccounts,
  onQuickPaySubmit,
}: HeaderProps) {
  const { locale, setLocale, t } = useLanguage();

  const tr = (key: string, fallback: string) => {
    const translated = t(key);
    return translated === key ? fallback : translated;
  };

  // --- DARK MODE / LIGHT MODE (Default: Light Mode) ---
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("color-theme") === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("color-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("color-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  // --- STATE NOTIFIKASI & BANK GLOBAL ---
  const [fetchedPoAlerts, setFetchedPoAlerts] = useState<AlertItem[]>([]);
  const [fetchedSoAlerts, setFetchedSoAlerts] = useState<AlertItem[]>([]);
  const [fetchedBanks, setFetchedBanks] = useState<BankAccountOption[]>([]);

  const fetchGlobalNotifications = useCallback(async () => {
    try {
      const res = await api.get("/global-notifications");
      const d = res.data?.data;
      setFetchedPoAlerts(d?.poAlerts ?? []);
      setFetchedSoAlerts(d?.soAlerts ?? []);
      setFetchedBanks(d?.bankAccounts ?? []);
    } catch {
      // Abaikan jika gagal agar header tidak crash
    }
  }, []);

  useEffect(() => {
    fetchGlobalNotifications();

    const handleRefresh = () => fetchGlobalNotifications();
    window.addEventListener("finance-updated", handleRefresh);
    return () => window.removeEventListener("finance-updated", handleRefresh);
  }, [fetchGlobalNotifications]);

  const poAlerts =
    propPoAlerts && propPoAlerts.length > 0 ? propPoAlerts : fetchedPoAlerts;
  const soAlerts =
    propSoAlerts && propSoAlerts.length > 0 ? propSoAlerts : fetchedSoAlerts;
  const bankAccounts =
    propBankAccounts && propBankAccounts.length > 0
      ? propBankAccounts
      : fetchedBanks;

  // --- STATE MODAL QUICK PAY GLOBAL ---
  const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
    null
  );
  const [paymentAccount, setPaymentAccount] = useState("");
  const [paymentDate, setPaymentDate] = useState(
    () => new Date().toISOString().split("T")[0]
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openQuickPay = useCallback(
    (
      type: "po" | "so",
      id: number | string,
      ref: string,
      amount: number,
      isSales: boolean
    ) => {
      setPaymentAccount("");
      setPaymentDate(new Date().toISOString().split("T")[0]);
      setQuickPayTarget({ type, id, ref, amount, isSales });
    },
    []
  );

  // Terima trigger Quick Pay dari Dashboard atau halaman lain
  useEffect(() => {
    const handleOpenQuickPayEvent = (e: Event) => {
      const detail = (e as CustomEvent<QuickPayTarget>).detail;
      if (detail) {
        openQuickPay(
          detail.type,
          detail.id,
          detail.ref,
          detail.amount,
          detail.isSales
        );
      }
    };
    window.addEventListener("open-quick-pay", handleOpenQuickPayEvent);
    return () =>
      window.removeEventListener("open-quick-pay", handleOpenQuickPayEvent);
  }, [openQuickPay]);

  const closeQuickPay = () => setQuickPayTarget(null);

  const todayStr = new Date().toISOString().split("T")[0];
  const normalizeDate = (d: string) => (d ? d.split("T")[0].split(" ")[0] : "");

  const poOverdue = poAlerts.filter((i) => normalizeDate(i.due_date) < todayStr);
  const poToday = poAlerts.filter((i) => normalizeDate(i.due_date) === todayStr);
  const poUpcoming = poAlerts.filter(
    (i) => normalizeDate(i.due_date) > todayStr
  );

  const soOverdue = soAlerts.filter((i) => normalizeDate(i.due_date) < todayStr);
  const soToday = soAlerts.filter((i) => normalizeDate(i.due_date) === todayStr);
  const soUpcoming = soAlerts.filter(
    (i) => normalizeDate(i.due_date) > todayStr
  );

  const totalAlertGlobal = poAlerts.length + soAlerts.length;

  const formatDate = (dateStr: string) => {
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleSubmitQuickPay = async (e: FormEvent) => {
    e.preventDefault();
    if (!quickPayTarget || !paymentAccount) return;

    if (
      !window.confirm(
        tr(
          "header.qpConfirm",
          "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?"
        )
      )
    ) {
      return;
    }

    try {
      setIsSubmitting(true);
      if (onQuickPaySubmit) {
        await onQuickPaySubmit({
          type: quickPayTarget.type,
          id: quickPayTarget.id,
          payment_account: paymentAccount,
          due_date: paymentDate,
          amount: quickPayTarget.amount,
        });
      } else {
        const endpoint = quickPayTarget.isSales
          ? `/sales/${quickPayTarget.id}/invoice`
          : `/purchases/${quickPayTarget.id}/bill`;
        await api.post(endpoint, {
          payment_account: paymentAccount,
          due_date: paymentDate,
          amount: Math.round(quickPayTarget.amount),
          payment_type: "Pelunasan",
        });
      }
      closeQuickPay();
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      window.alert(extractApiError(err, "Gagal memproses pelunasan cepat."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="bg-white dark:bg-slate-800 h-16 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 sticky top-0 z-40 shrink-0 transition-colors duration-300">
        <div></div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-orange-400 hidden md:block">
            PT BERLIANMANDIRI PERKASA
          </span>

          <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500 border-l border-slate-200 dark:border-slate-700 pl-4 transition-colors">
            {/* TOGGLE DARK / LIGHT MODE */}
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? "Mode Terang" : "Mode Gelap"}
              className="hover:text-blue-600 dark:hover:text-amber-400 relative p-1.5 transition-colors focus:outline-none"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* GANTI BAHASA */}
            <div className="relative group">
              <button
                type="button"
                className="hover:text-blue-600 dark:hover:text-amber-400 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
              >
                <Globe size={16} />
                {locale.toUpperCase()}
              </button>
              <div className="absolute right-0 top-full pt-2 w-32 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60]">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={`w-full text-left block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 ${
                      locale === "id"
                        ? "font-bold text-blue-600 dark:text-blue-400"
                        : ""
                    }`}
                  >
                    🇮🇩 Indonesia
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={`w-full text-left block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 ${
                      locale === "en"
                        ? "font-bold text-blue-600 dark:text-blue-400"
                        : ""
                    }`}
                  >
                    🇬🇧 English
                  </button>
                </div>
              </div>
            </div>

            {/* DROPDOWN LONCENG NOTIFIKASI */}
            <div className="relative group">
              <button
                type="button"
                className="hover:text-blue-600 dark:hover:text-blue-400 relative p-1.5 transition-colors"
              >
                <Bell size={20} />
                {totalAlertGlobal > 0 && (
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-white dark:border-slate-800">
                    {totalAlertGlobal}
                  </span>
                )}
              </button>

              <div className="absolute right-0 top-full pt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60]">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                  <div className="bg-slate-800 border-b border-slate-700 p-3">
                    <h4 className="font-bold text-white text-sm">
                      {tr("header.notifTitle", "Pusat Notifikasi Keuangan")}
                    </h4>
                  </div>

                  <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
                    {totalAlertGlobal > 0 ? (
                      <>
                        {/* OVERDUE */}
                        {(poOverdue.length > 0 || soOverdue.length > 0) && (
                          <>
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-400 text-xs font-black px-4 py-2 uppercase border-b border-red-100 dark:border-red-900/30">
                              {tr("header.overdue", "Lewat Tempo (Menunggak)")}
                            </div>
                            {poOverdue.map((po) => (
                              <button
                                key={`po-od-${po.id}`}
                                type="button"
                                onClick={() =>
                                  openQuickPay(
                                    "po",
                                    po.id,
                                    po.reference_no || `PO #${po.id}`,
                                    po.total,
                                    false
                                  )
                                }
                                className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
                                  {tr(
                                    "header.poDebt",
                                    "Tagihan Pembelian (Hutang)"
                                  )}
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {po.reference_no || `PO #${po.id}`} -{" "}
                                  {po.contact_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
                                  <Clock size={12} />{" "}
                                  {tr("header.dueLabel", "Tempo:")}{" "}
                                  {formatDate(po.due_date)}
                                </p>
                              </button>
                            ))}
                            {soOverdue.map((so) => (
                              <button
                                key={`so-od-${so.id}`}
                                type="button"
                                onClick={() =>
                                  openQuickPay(
                                    "so",
                                    so.id,
                                    so.reference_no || `SO #${so.id}`,
                                    so.total,
                                    true
                                  )
                                }
                                className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
                                  {tr(
                                    "header.soReceivable",
                                    "Tagihan Penjualan (Piutang)"
                                  )}
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {so.reference_no || `SO #${so.id}`} -{" "}
                                  {so.contact_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
                                  <Clock size={12} />{" "}
                                  {tr("header.dueLabel", "Tempo:")}{" "}
                                  {formatDate(so.due_date)}
                                </p>
                              </button>
                            ))}
                          </>
                        )}

                        {/* TODAY */}
                        {(poToday.length > 0 || soToday.length > 0) && (
                          <>
                            <div className="bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-100 dark:border-orange-900/30">
                              {tr("header.today", "Jatuh Tempo Hari Ini")}
                            </div>
                            {poToday.map((po) => (
                              <button
                                key={`po-td-${po.id}`}
                                type="button"
                                onClick={() =>
                                  openQuickPay(
                                    "po",
                                    po.id,
                                    po.reference_no || `PO #${po.id}`,
                                    po.total,
                                    false
                                  )
                                }
                                className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
                                  {tr(
                                    "header.poDebt",
                                    "Tagihan Pembelian (Hutang)"
                                  )}
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {po.reference_no || `PO #${po.id}`} -{" "}
                                  {po.contact_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
                                  <Clock size={12} />{" "}
                                  {tr("header.dueLabel", "Tempo:")}{" "}
                                  {formatDate(po.due_date)}
                                </p>
                              </button>
                            ))}
                            {soToday.map((so) => (
                              <button
                                key={`so-td-${so.id}`}
                                type="button"
                                onClick={() =>
                                  openQuickPay(
                                    "so",
                                    so.id,
                                    so.reference_no || `SO #${so.id}`,
                                    so.total,
                                    true
                                  )
                                }
                                className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
                                  {tr(
                                    "header.soReceivable",
                                    "Tagihan Penjualan (Piutang)"
                                  )}
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {so.reference_no || `SO #${so.id}`} -{" "}
                                  {so.contact_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
                                  <Clock size={12} />{" "}
                                  {tr("header.dueLabel", "Tempo:")}{" "}
                                  {formatDate(so.due_date)}
                                </p>
                              </button>
                            ))}
                          </>
                        )}

                        {/* UPCOMING */}
                        {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
                          <>
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-100 dark:border-yellow-900/30">
                              {tr("header.upcoming", "Mendekati H-7")}
                            </div>
                            {poUpcoming.map((po) => (
                              <button
                                key={`po-up-${po.id}`}
                                type="button"
                                onClick={() =>
                                  openQuickPay(
                                    "po",
                                    po.id,
                                    po.reference_no || `PO #${po.id}`,
                                    po.total,
                                    false
                                  )
                                }
                                className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
                                  {tr(
                                    "header.poDebt",
                                    "Tagihan Pembelian (Hutang)"
                                  )}
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {po.reference_no || `PO #${po.id}`} -{" "}
                                  {po.contact_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
                                  <Clock size={12} className="text-yellow-500" />{" "}
                                  {tr("header.dueDateLabel", "Jatuh Tempo:")}{" "}
                                  {formatDate(po.due_date)}
                                </p>
                              </button>
                            ))}
                            {soUpcoming.map((so) => (
                              <button
                                key={`so-up-${so.id}`}
                                type="button"
                                onClick={() =>
                                  openQuickPay(
                                    "so",
                                    so.id,
                                    so.reference_no || `SO #${so.id}`,
                                    so.total,
                                    true
                                  )
                                }
                                className="w-full text-left block p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
                                  {tr(
                                    "header.soReceivable",
                                    "Tagihan Penjualan (Piutang)"
                                  )}
                                </p>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                  {so.reference_no || `SO #${so.id}`} -{" "}
                                  {so.contact_name}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1 flex items-center gap-1">
                                  <Clock size={12} className="text-yellow-500" />{" "}
                                  {tr("header.dueDateLabel", "Jatuh Tempo:")}{" "}
                                  {formatDate(so.due_date)}
                                </p>
                              </button>
                            ))}
                          </>
                        )}
                      </>
                    ) : (
                      <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm font-medium flex flex-col items-center">
                        <CheckCircle
                          size={32}
                          className="text-emerald-400 mb-2"
                        />
                        {tr(
                          "header.noAlerts",
                          "Selamat! Tidak ada tagihan mendesak."
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* PROFIL */}
            <Link
              to="/profile"
              title={tr("header.myProfile", "Profil Saya")}
              className="bg-slate-100 dark:bg-slate-700 p-1.5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors block"
            >
              <User size={20} />
            </Link>
          </div>
        </div>
      </header>

      {/* MODAL GLOBAL: QUICK PAY */}
      {quickPayTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all"
          onClick={closeQuickPay}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {quickPayTarget.isSales
                  ? tr("header.qpReceiveTitle", "Terima Pembayaran Piutang")
                  : tr("header.qpPayTitle", "Bayar Hutang Pemasok")}
              </h3>
              <button
                type="button"
                onClick={closeQuickPay}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
              <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 p-4 rounded-lg text-center">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                  {tr("header.qpTotalBill", "Total Tagihan")}
                </p>
                <p className="text-2xl font-black text-slate-800 dark:text-white">
                  Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
                </p>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
                  Ref:{" "}
                  <b className="text-blue-700 dark:text-blue-400">
                    {quickPayTarget.ref}
                  </b>
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {tr("header.qpSelectAccount", "Pilih Rekening Transaksi")}
                  </label>
                  <select
                    required
                    value={paymentAccount}
                    onChange={(e) => setPaymentAccount(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 dark:text-slate-200 shadow-sm bg-white dark:bg-slate-700"
                  >
                    <option value="" disabled>
                      {tr(
                        "header.qpSelectAccountPlaceholder",
                        "-- Pilih Kas atau Bank --"
                      )}
                    </option>
                    {bankAccounts.map((bank) => (
                      <option key={bank.code} value={bank.code}>
                        [{bank.code}] {bank.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {tr("header.qpPaymentDate", "Tanggal Pelunasan")}
                  </label>
                  <input
                    type="date"
                    required
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 dark:[color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="mt-5 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 rounded-lg text-xs text-blue-800 dark:text-blue-300 font-medium leading-relaxed">
                {tr(
                  "header.qpInfo",
                  "Transaksi ini akan memotong saldo tagihan dan langsung dicatat ke Jurnal Buku Besar Bank terpilih."
                )}
              </div>

              <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-700 pt-4">
                <button
                  type="button"
                  onClick={closeQuickPay}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  {tr("header.cancel", "Batal")}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
                >
                  <CheckCircle size={16} />
                  {isSubmitting
                    ? tr("header.processing", "Memproses...")
                    : tr("header.payNow", "Lunasi")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}