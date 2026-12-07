// // src/pages/BankReconciliationPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { CheckSquare, Plus, CheckCircle, X } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type ReconEntry = {
//   id: number;
//   journal_id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   debit: number;
//   credit: number;
//   is_reconciled: boolean;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number): string => {
//   const num = Number(v || 0);
//   const absFormatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
//   return num < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
// };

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
//   return dateStr;
// };

// const getLocalToday = (): string => {
//   const d = new Date();
//   const y = d.getFullYear();
//   const m = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   return `${y}-${m}-${day}`;
// };

// const getLocalMonth = (): string => getLocalToday().slice(0, 7);

// export default function BankReconciliationPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [incomeAccounts, setIncomeAccounts] = useState<AccountOption[]>([]);

//   const [selectedBank, setSelectedBank] = useState("");
//   const [selectedMonth, setSelectedMonth] = useState(getLocalMonth);
//   const [loadedBank, setLoadedBank] = useState("");
//   const [loadedMonth, setLoadedMonth] = useState(getLocalMonth);

//   const [entries, setEntries] = useState<ReconEntry[]>([]);
//   const [checkedIds, setCheckedIds] = useState<number[]>([]);
//   const [systemBalance, setSystemBalance] = useState(0);
//   const [beginningReconciled, setBeginningReconciled] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [savingRecon, setSavingRecon] = useState(false);

//   // Modal Penyesuaian Cepat (Admin Bank / Bunga)
//   const [showAdjustModal, setShowAdjustModal] = useState(false);
//   const [adjType, setAdjType] = useState<"out" | "in">("out");
//   const [adjDate, setAdjDate] = useState(getLocalToday);
//   const [adjAccountCode, setAdjAccountCode] = useState("");
//   const [adjAmount, setAdjAmount] = useState("");
//   const [adjDesc, setAdjDesc] = useState("");
//   const [savingAdj, setSavingAdj] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   // Ambil daftar Akun CoA: Kas/Bank (10x/11x), Beban (7x/8x), Pendapatan (4x/9x)
//   useEffect(() => {
//     fetch(`${API_BASE}/accounts`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((json) => {
//         const nonHeaders: AccountOption[] = (json.data || []).filter(
//           (a: AccountOption) => !a.isHeader && !a.is_header
//         );
//         setBanks(
//           nonHeaders.filter(
//             (a) => a.code.startsWith("10") || a.code.startsWith("11")
//           )
//         );
//         setExpenseAccounts(
//           nonHeaders.filter(
//             (a) => a.code.startsWith("7") || a.code.startsWith("8")
//           )
//         );
//         setIncomeAccounts(
//           nonHeaders.filter(
//             (a) => a.code.startsWith("4") || a.code.startsWith("9")
//           )
//         );
//       })
//       .catch((err) => console.error("Gagal mengambil akun CoA:", err));
//   }, [authHeaders]);

//   const fetchReconciliation = useCallback(
//     async (bankCode: string, monthStr: string) => {
//       if (!bankCode) return;
//       setLoading(true);
//       try {
//         const params = new URLSearchParams({
//           account_code: bankCode,
//           month: monthStr,
//         });
//         const res = await fetch(
//           `${API_BASE}/journals/reconciliation?${params.toString()}`,
//           { headers: authHeaders() }
//         );
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data rekonsiliasi.");
//         }

//         const list: ReconEntry[] = json.entries || [];
//         setEntries(list);
//         setCheckedIds(list.filter((e) => e.is_reconciled).map((e) => e.id));
//         setSystemBalance(Number(json.system_balance || 0));
//         setBeginningReconciled(Number(json.beginning_reconciled || 0));
//         setLoadedBank(bankCode);
//         setLoadedMonth(monthStr);
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text:
//             err instanceof Error
//               ? err.message
//               : "Gagal mengambil data rekonsiliasi.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders]
//   );

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedBank) {
//       Swal.fire({
//         icon: "warning",
//         title: "Pilih Rekening",
//         text: "Silakan pilih rekening kas/bank terlebih dahulu.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }
//     fetchReconciliation(selectedBank, selectedMonth);
//   };

//   const toggleEntry = (id: number) => {
//     setCheckedIds((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   // KALKULASI LIVE SALDO TEREKONSILIASI
//   const liveReconciledBalance = entries.reduce((acc, entry) => {
//     if (!checkedIds.includes(entry.id)) return acc;
//     return acc + Number(entry.debit || 0) - Number(entry.credit || 0);
//   }, beginningReconciled);

//   // SIMPAN HASIL REKONSILIASI
//   const handleSaveReconciliation = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!loadedBank) return;

//     setSavingRecon(true);
//     try {
//       const res = await fetch(`${API_BASE}/journals/reconciliation/save`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           account_code: loadedBank,
//           month: loadedMonth,
//           entry_ids: checkedIds,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan rekonsiliasi.");
//       }

//       await fetchReconciliation(loadedBank, loadedMonth);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message ||
//           "Hebat! Data Rekonsiliasi Bank bulan ini berhasil dicocokkan dan disimpan.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal menyimpan hasil rekonsiliasi.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingRecon(false);
//     }
//   };

//   // SIMPAN PENYESUAIAN CEPAT (ADMIN BANK / BUNGA)
//   const handleSubmitAdjust = async (e: FormEvent) => {
//     e.preventDefault();
//     const amountVal = parseRibuanValue(adjAmount);
//     if (amountVal < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Nominal Tidak Valid",
//         text: "Nominal minimal Rp 1.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingAdj(true);
//     try {
//       const res = await fetch(`${API_BASE}/journals/reconciliation/adjust`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: adjDate,
//           bank_code: loadedBank,
//           adj_account_code: adjAccountCode,
//           type: adjType,
//           amount: amountVal,
//           description: adjDesc.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menambah penyesuaian.");
//       }

//       setShowAdjustModal(false);
//       setAdjAccountCode("");
//       setAdjAmount("");
//       setAdjDesc("");
//       await fetchReconciliation(loadedBank, loadedMonth);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message ||
//           "Jurnal Penyesuaian berhasil ditambahkan dan otomatis terekonsiliasi.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error ? err.message : "Gagal menambah penyesuaian.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingAdj(false);
//     }
//   };

//   const canUpdate = canAction("U", "Kas & Bank");

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <CheckSquare className="text-teal-600 w-7 h-7" /> Rekonsiliasi Bank
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Cocokkan transaksi di sistem ERP dengan mutasi rekening koran asli
//           </p>
//         </div>

//         {loadedBank && canAction("C", "Kas & Bank") && (
//           <button
//             type="button"
//             onClick={() => {
//               setAdjType("out");
//               setAdjDate(getLocalToday());
//               setAdjAccountCode("");
//               setAdjAmount("");
//               setAdjDesc("");
//               setShowAdjustModal(true);
//             }}
//             className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Admin / Bunga
//           </button>
//         )}
//       </div>

//       {/* FILTER PENCARIAN */}
//       <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               Pilih Rekening Transaksi
//             </label>
//             <select
//               required
//               value={selectedBank}
//               onChange={(e) => setSelectedBank(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//             >
//               <option value="" disabled>
//                 -- Pilih Kas / Bank --
//               </option>
//               {banks.map((bank) => (
//                 <option key={bank.code} value={bank.code}>
//                   [{bank.code}] {bank.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full sm:w-64">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               Bulan &amp; Tahun (Periode)
//             </label>
//             <input
//               type="month"
//               required
//               value={selectedMonth}
//               onChange={(e) => setSelectedMonth(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold transition-colors shadow-sm"
//           >
//             {loading ? "Memuat..." : "Tampilkan Data"}
//           </button>
//         </form>
//       </div>

//       {loadedBank && (
//         <>
//           {/* DASBOR KALKULASI SALDO LIVE */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl shadow-sm">
//               <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">
//                 Saldo Sistem ERP (Akhir Bulan)
//               </p>
//               <h3 className="text-3xl font-black text-slate-800">
//                 {formatRp(systemBalance)}
//               </h3>
//               <p className="text-xs font-medium text-slate-500 mt-2">
//                 Total murni berdasarkan seluruh jurnal yang tercatat.
//               </p>
//             </div>

//             <div className="bg-teal-50 border border-teal-200 p-5 rounded-xl shadow-sm">
//               <p className="text-sm font-bold text-teal-700 uppercase tracking-wider mb-1 flex justify-between items-center">
//                 <span>Saldo Terekonsiliasi (Cocok)</span>
//                 <CheckCircle className="w-4 h-4" />
//               </p>
//               <h3 className="text-3xl font-black text-teal-700">
//                 {formatRp(liveReconciledBalance)}
//               </h3>
//               <p className="text-xs font-medium text-teal-600 mt-2">
//                 Saldo ini bergerak otomatis sesuai centang Anda. Samakan angka
//                 ini dengan saldo akhir di Rekening Koran fisik Anda.
//               </p>
//             </div>
//           </div>

//           {/* TABEL PENCOCOKAN (CHECKLIST) */}
//           <form onSubmit={handleSaveReconciliation}>
//             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//               <div className="p-4 bg-white flex justify-between items-center border-b border-slate-200">
//                 <h3 className="font-bold text-slate-800">
//                   Daftar Transaksi Bulan Ini
//                 </h3>
//                 {canUpdate && (
//                   <button
//                     type="submit"
//                     disabled={savingRecon}
//                     className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors"
//                   >
//                     {savingRecon
//                       ? "Menyimpan..."
//                       : "Simpan Hasil Rekonsiliasi"}
//                   </button>
//                 )}
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-50 border-b border-slate-200">
//                     <tr>
//                       <th className="p-4 text-center w-12">
//                         <CheckSquare className="w-4 h-4 text-slate-400 mx-auto" />
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600">
//                         Tanggal
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600">
//                         No. Bukti / Referensi
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600">
//                         Keterangan Jurnal
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                         Uang Masuk (Debit)
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                         Uang Keluar (Kredit)
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {loading ? (
//                       <tr>
//                         <td
//                           colSpan={6}
//                           className="p-10 text-center text-slate-500 animate-pulse"
//                         >
//                           Memuat transaksi bulan ini...
//                         </td>
//                       </tr>
//                     ) : entries.length > 0 ? (
//                       entries.map((entry) => {
//                         const isChecked = checkedIds.includes(entry.id);
//                         return (
//                           <tr
//                             key={entry.id}
//                             className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
//                               isChecked ? "bg-teal-50/40" : ""
//                             }`}
//                           >
//                             <td className="p-4 text-center">
//                               <input
//                                 type="checkbox"
//                                 checked={isChecked}
//                                 disabled={!canUpdate}
//                                 onChange={() => toggleEntry(entry.id)}
//                                 className="w-5 h-5 rounded border-slate-300 bg-white text-teal-600 focus:ring-teal-500 cursor-pointer disabled:cursor-not-allowed"
//                               />
//                             </td>
//                             <td className="p-4 text-sm font-medium text-slate-700 whitespace-nowrap">
//                               {formatDateDMY(entry.date)}
//                             </td>
//                             <td className="p-4 text-sm font-bold text-slate-800 font-mono whitespace-nowrap">
//                               {entry.reference_no || `JRN-${entry.journal_id}`}
//                             </td>
//                             <td className="p-4 text-sm text-slate-600">
//                               {entry.description}
//                             </td>
//                             <td className="p-4 text-sm font-bold text-emerald-600 text-right whitespace-nowrap">
//                               {Number(entry.debit) > 0
//                                 ? formatRp(entry.debit)
//                                 : "-"}
//                             </td>
//                             <td className="p-4 text-sm font-bold text-rose-600 text-right whitespace-nowrap">
//                               {Number(entry.credit) > 0
//                                 ? formatRp(entry.credit)
//                                 : "-"}
//                             </td>
//                           </tr>
//                         );
//                       })
//                     ) : (
//                       <tr>
//                         <td
//                           colSpan={6}
//                           className="p-10 text-center text-slate-500 font-medium"
//                         >
//                           Belum ada pergerakan transaksi di rekening ini pada
//                           bulan yang Anda pilih.
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </form>
//         </>
//       )}

//       {/* MODAL PENYESUAIAN CEPAT (ADMIN BANK / BUNGA) */}
//       {showAdjustModal && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowAdjustModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 Catat Biaya / Bunga Bank Cepat
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAdjustModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitAdjust} className="p-5 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Jenis Transaksi
//                   </label>
//                   <select
//                     required
//                     value={adjType}
//                     onChange={(e) =>
//                       setAdjType(e.target.value as "out" | "in")
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                   >
//                     <option value="out">
//                       ➖ Uang Keluar (Biaya Admin / Pajak)
//                     </option>
//                     <option value="in">
//                       ➕ Uang Masuk (Pendapatan Bunga)
//                     </option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Tanggal Transaksi
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={adjDate}
//                     onChange={(e) => setAdjDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   Pilih Akun Lawan (Biaya / Pendapatan)
//                 </label>
//                 <select
//                   required
//                   value={adjAccountCode}
//                   onChange={(e) => setAdjAccountCode(e.target.value)}
//                   className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//                 >
//                   <option value="" disabled>
//                     -- Pilih Akun --
//                   </option>
//                   <optgroup label="Akun Pengeluaran (Beban)">
//                     {expenseAccounts.map((acc) => (
//                       <option key={acc.code} value={acc.code}>
//                         [{acc.code}] {acc.name}
//                       </option>
//                     ))}
//                   </optgroup>
//                   <optgroup label="Akun Pemasukan (Pendapatan)">
//                     {incomeAccounts.map((acc) => (
//                       <option key={acc.code} value={acc.code}>
//                         [{acc.code}] {acc.name}
//                       </option>
//                     ))}
//                   </optgroup>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   Nominal (Rp)
//                 </label>
//                 <input
//                   type="text"
//                   inputMode="numeric"
//                   required
//                   placeholder="0"
//                   value={adjAmount}
//                   onChange={(e) =>
//                     setAdjAmount(formatRibuanValue(e.target.value))
//                   }
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 font-bold outline-none focus:ring-2 focus:ring-teal-500 text-xl"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   Keterangan Mutasi
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   placeholder="Cth: Biaya Admin Bank BCA Bulan Ini"
//                   value={adjDesc}
//                   onChange={(e) => setAdjDesc(e.target.value)}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                 />
//               </div>

//               <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowAdjustModal(false)}
//                   className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAdj}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition-colors"
//                 >
//                   {savingAdj ? "Menyimpan..." : "Simpan Penyesuaian"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/BankReconciliationPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { CheckSquare, Plus, CheckCircle, X } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type ReconEntry = {
//   id: number;
//   journal_id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   debit: number;
//   credit: number;
//   is_reconciled: boolean;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number): string => {
//   const num = Number(v || 0);
//   const absFormatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
//   return num < 0 ? `-Rp ${absFormatted}` : `Rp ${absFormatted}`;
// };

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
//   return dateStr;
// };

// const getLocalToday = (): string => {
//   const d = new Date();
//   const y = d.getFullYear();
//   const m = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   return `${y}-${m}-${day}`;
// };

// const getLocalMonth = (): string => getLocalToday().slice(0, 7);

// export default function BankReconciliationPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [incomeAccounts, setIncomeAccounts] = useState<AccountOption[]>([]);

//   const [selectedBank, setSelectedBank] = useState("");
//   const [selectedMonth, setSelectedMonth] = useState(getLocalMonth);
//   const [loadedBank, setLoadedBank] = useState("");
//   const [loadedMonth, setLoadedMonth] = useState(getLocalMonth);

//   const [entries, setEntries] = useState<ReconEntry[]>([]);
//   const [checkedIds, setCheckedIds] = useState<number[]>([]);
//   const [systemBalance, setSystemBalance] = useState(0);
//   const [beginningReconciled, setBeginningReconciled] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [savingRecon, setSavingRecon] = useState(false);

//   const [showAdjustModal, setShowAdjustModal] = useState(false);
//   const [adjType, setAdjType] = useState<"out" | "in">("out");
//   const [adjDate, setAdjDate] = useState(getLocalToday);
//   const [adjAccountCode, setAdjAccountCode] = useState("");
//   const [adjAmount, setAdjAmount] = useState("");
//   const [adjDesc, setAdjDesc] = useState("");
//   const [savingAdj, setSavingAdj] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   useEffect(() => {
//     fetch(`${API_BASE}/accounts`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((json) => {
//         const nonHeaders: AccountOption[] = (json.data || []).filter(
//           (a: AccountOption) => !a.isHeader && !a.is_header
//         );
//         setBanks(
//           nonHeaders.filter(
//             (a) => a.code.startsWith("10") || a.code.startsWith("11")
//           )
//         );
//         setExpenseAccounts(
//           nonHeaders.filter(
//             (a) => a.code.startsWith("7") || a.code.startsWith("8")
//           )
//         );
//         setIncomeAccounts(
//           nonHeaders.filter(
//             (a) => a.code.startsWith("4") || a.code.startsWith("9")
//           )
//         );
//       })
//       .catch((err) => console.error("Gagal mengambil akun CoA:", err));
//   }, [authHeaders]);

//   const fetchReconciliation = useCallback(
//     async (bankCode: string, monthStr: string) => {
//       if (!bankCode) return;
//       setLoading(true);
//       try {
//         const params = new URLSearchParams({
//           account_code: bankCode,
//           month: monthStr,
//         });
//         const res = await fetch(
//           `${API_BASE}/journals/reconciliation?${params.toString()}`,
//           { headers: authHeaders() }
//         );
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data rekonsiliasi.");
//         }

//         const list: ReconEntry[] = json.entries || [];
//         setEntries(list);
//         setCheckedIds(list.filter((e) => e.is_reconciled).map((e) => e.id));
//         setSystemBalance(Number(json.system_balance || 0));
//         setBeginningReconciled(Number(json.beginning_reconciled || 0));
//         setLoadedBank(bankCode);
//         setLoadedMonth(monthStr);
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: t("expense.swalErrorTitle"),
//           text:
//             err instanceof Error
//               ? err.message
//               : "Gagal mengambil data rekonsiliasi.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders, t]
//   );

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedBank) {
//       Swal.fire({
//         icon: "warning",
//         title: t("journals.swalSelectAccTitle"),
//         text: t("recon.swalSelectBankText"),
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }
//     fetchReconciliation(selectedBank, selectedMonth);
//   };

//   const toggleEntry = (id: number) => {
//     setCheckedIds((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   const liveReconciledBalance = entries.reduce((acc, entry) => {
//     if (!checkedIds.includes(entry.id)) return acc;
//     return acc + Number(entry.debit || 0) - Number(entry.credit || 0);
//   }, beginningReconciled);

//   const handleSaveReconciliation = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!loadedBank) return;

//     setSavingRecon(true);
//     try {
//       const res = await fetch(`${API_BASE}/journals/reconciliation/save`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           account_code: loadedBank,
//           month: loadedMonth,
//           entry_ids: checkedIds,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan rekonsiliasi.");
//       }

//       await fetchReconciliation(loadedBank, loadedMonth);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text:
//           json.message ||
//           "Hebat! Data Rekonsiliasi Bank bulan ini berhasil dicocokkan dan disimpan.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal menyimpan hasil rekonsiliasi.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingRecon(false);
//     }
//   };

//   const handleSubmitAdjust = async (e: FormEvent) => {
//     e.preventDefault();
//     const amountVal = parseRibuanValue(adjAmount);
//     if (amountVal < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: t("expense.swalInvalidAmountTitle"),
//         text: t("recon.swalInvalidAmountText"),
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingAdj(true);
//     try {
//       const res = await fetch(`${API_BASE}/journals/reconciliation/adjust`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: adjDate,
//           bank_code: loadedBank,
//           adj_account_code: adjAccountCode,
//           type: adjType,
//           amount: amountVal,
//           description: adjDesc.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menambah penyesuaian.");
//       }

//       setShowAdjustModal(false);
//       setAdjAccountCode("");
//       setAdjAmount("");
//       setAdjDesc("");
//       await fetchReconciliation(loadedBank, loadedMonth);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text:
//           json.message ||
//           "Jurnal Penyesuaian berhasil ditambahkan dan otomatis terekonsiliasi.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text:
//           err instanceof Error ? err.message : "Gagal menambah penyesuaian.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingAdj(false);
//     }
//   };

//   const canUpdate = canAction("U", "Kas & Bank");

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <CheckSquare className="text-teal-600 w-7 h-7" /> {t("recon.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("recon.subtitle")}</p>
//         </div>

//         {loadedBank && canAction("C", "Kas & Bank") && (
//           <button
//             type="button"
//             onClick={() => {
//               setAdjType("out");
//               setAdjDate(getLocalToday());
//               setAdjAccountCode("");
//               setAdjAmount("");
//               setAdjDesc("");
//               setShowAdjustModal(true);
//             }}
//             className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> {t("recon.addAdjBtn")}
//           </button>
//         )}
//       </div>

//       {/* FILTER PENCARIAN */}
//       <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               {t("recon.selectBankLabel")}
//             </label>
//             <select
//               required
//               value={selectedBank}
//               onChange={(e) => setSelectedBank(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//             >
//               <option value="" disabled>
//                 {t("recon.selectBankPlaceholder")}
//               </option>
//               {banks.map((bank) => (
//                 <option key={bank.code} value={bank.code}>
//                   [{bank.code}] {bank.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full sm:w-64">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               {t("recon.periodLabel")}
//             </label>
//             <input
//               type="month"
//               required
//               value={selectedMonth}
//               onChange={(e) => setSelectedMonth(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold transition-colors shadow-sm"
//           >
//             {loading ? t("recon.loadingBtn") : t("recon.showDataBtn")}
//           </button>
//         </form>
//       </div>

//       {loadedBank && (
//         <>
//           {/* DASBOR KALKULASI SALDO LIVE */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl shadow-sm">
//               <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">
//                 {t("recon.erpBalanceTitle")}
//               </p>
//               <h3 className="text-3xl font-black text-slate-800">
//                 {formatRp(systemBalance)}
//               </h3>
//               <p className="text-xs font-medium text-slate-500 mt-2">
//                 {t("recon.erpBalanceDesc")}
//               </p>
//             </div>

//             <div className="bg-teal-50 border border-teal-200 p-5 rounded-xl shadow-sm">
//               <p className="text-sm font-bold text-teal-700 uppercase tracking-wider mb-1 flex justify-between items-center">
//                 <span>{t("recon.reconciledBalanceTitle")}</span>
//                 <CheckCircle className="w-4 h-4" />
//               </p>
//               <h3 className="text-3xl font-black text-teal-700">
//                 {formatRp(liveReconciledBalance)}
//               </h3>
//               <p className="text-xs font-medium text-teal-600 mt-2">
//                 {t("recon.reconciledBalanceDesc")}
//               </p>
//             </div>
//           </div>

//           {/* TABEL PENCOCOKAN */}
//           <form onSubmit={handleSaveReconciliation}>
//             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//               <div className="p-4 bg-white flex justify-between items-center border-b border-slate-200">
//                 <h3 className="font-bold text-slate-800">
//                   {t("recon.txListTitle")}
//                 </h3>
//                 {canUpdate && (
//                   <button
//                     type="submit"
//                     disabled={savingRecon}
//                     className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors"
//                   >
//                     {savingRecon
//                       ? t("expense.saving")
//                       : t("recon.saveReconBtn")}
//                   </button>
//                 )}
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full text-left border-collapse">
//                   <thead className="bg-slate-50 border-b border-slate-200">
//                     <tr>
//                       <th className="p-4 text-center w-12">
//                         <CheckSquare className="w-4 h-4 text-slate-400 mx-auto" />
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600">
//                         {t("recon.colDate")}
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600">
//                         {t("recon.colRefNo")}
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600">
//                         {t("recon.colDesc")}
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                         {t("recon.colDebitIn")}
//                       </th>
//                       <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                         {t("recon.colCreditOut")}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {loading ? (
//                       <tr>
//                         <td
//                           colSpan={6}
//                           className="p-10 text-center text-slate-500 animate-pulse"
//                         >
//                           {t("recon.loadingTx")}
//                         </td>
//                       </tr>
//                     ) : entries.length > 0 ? (
//                       entries.map((entry) => {
//                         const isChecked = checkedIds.includes(entry.id);
//                         return (
//                           <tr
//                             key={entry.id}
//                             className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
//                               isChecked ? "bg-teal-50/40" : ""
//                             }`}
//                           >
//                             <td className="p-4 text-center">
//                               <input
//                                 type="checkbox"
//                                 checked={isChecked}
//                                 disabled={!canUpdate}
//                                 onChange={() => toggleEntry(entry.id)}
//                                 className="w-5 h-5 rounded border-slate-300 bg-white text-teal-600 focus:ring-teal-500 cursor-pointer disabled:cursor-not-allowed"
//                               />
//                             </td>
//                             <td className="p-4 text-sm font-medium text-slate-700 whitespace-nowrap">
//                               {formatDateDMY(entry.date)}
//                             </td>
//                             <td className="p-4 text-sm font-bold text-slate-800 font-mono whitespace-nowrap">
//                               {entry.reference_no || `JRN-${entry.journal_id}`}
//                             </td>
//                             <td className="p-4 text-sm text-slate-600">
//                               {entry.description}
//                             </td>
//                             <td className="p-4 text-sm font-bold text-emerald-600 text-right whitespace-nowrap">
//                               {Number(entry.debit) > 0
//                                 ? formatRp(entry.debit)
//                                 : "-"}
//                             </td>
//                             <td className="p-4 text-sm font-bold text-rose-600 text-right whitespace-nowrap">
//                               {Number(entry.credit) > 0
//                                 ? formatRp(entry.credit)
//                                 : "-"}
//                             </td>
//                           </tr>
//                         );
//                       })
//                     ) : (
//                       <tr>
//                         <td
//                           colSpan={6}
//                           className="p-10 text-center text-slate-500 font-medium"
//                         >
//                           {t("recon.emptyTx")}
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </form>
//         </>
//       )}

//       {/* MODAL PENYESUAIAN CEPAT */}
//       {showAdjustModal && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowAdjustModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {t("recon.modalAdjTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAdjustModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitAdjust} className="p-5 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("recon.txTypeLabel")}
//                   </label>
//                   <select
//                     required
//                     value={adjType}
//                     onChange={(e) =>
//                       setAdjType(e.target.value as "out" | "in")
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                   >
//                     <option value="out">{t("recon.txTypeOut")}</option>
//                     <option value="in">{t("recon.txTypeIn")}</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     {t("recon.txDateLabel")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={adjDate}
//                     onChange={(e) => setAdjDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   {t("recon.counterAccLabel")}
//                 </label>
//                 <select
//                   required
//                   value={adjAccountCode}
//                   onChange={(e) => setAdjAccountCode(e.target.value)}
//                   className="w-full border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-semibold"
//                 >
//                   <option value="" disabled>
//                     {t("recon.selectAccPlaceholder")}
//                   </option>
//                   <optgroup label={t("recon.expenseGroup")}>
//                     {expenseAccounts.map((acc) => (
//                       <option key={acc.code} value={acc.code}>
//                         [{acc.code}] {acc.name}
//                       </option>
//                     ))}
//                   </optgroup>
//                   <optgroup label={t("recon.incomeGroup")}>
//                     {incomeAccounts.map((acc) => (
//                       <option key={acc.code} value={acc.code}>
//                         [{acc.code}] {acc.name}
//                       </option>
//                     ))}
//                   </optgroup>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   {t("recon.amountLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   inputMode="numeric"
//                   required
//                   placeholder="0"
//                   value={adjAmount}
//                   onChange={(e) =>
//                     setAdjAmount(formatRibuanValue(e.target.value))
//                   }
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 font-bold outline-none focus:ring-2 focus:ring-teal-500 text-xl"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   {t("recon.descLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   placeholder={t("recon.descPlaceholder")}
//                   value={adjDesc}
//                   onChange={(e) => setAdjDesc(e.target.value)}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                 />
//               </div>

//               <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowAdjustModal(false)}
//                   className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAdj}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition-colors"
//                 >
//                   {savingAdj ? t("expense.saving") : t("recon.saveAdjBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/BankReconciliationPage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { CheckSquare, Plus, CheckCircle, X } from "lucide-react";
import api, { extractApiError } from "../lib/api";

type AccountOption = {
  code: string;
  name: string;
};

type ReconEntry = {
  id: number;
  journal_id: number;
  debit: number;
  credit: number;
  is_reconciled: boolean;
  journal?: {
    date: string;
    reference_no?: string | null;
    description: string;
  } | null;
};

const currentMonthStr = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};
const todayStr = () => new Date().toISOString().split("T")[0];
const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function BankReconciliationPage() {
  const [banks, setBanks] = useState<AccountOption[]>([]);
  const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
  const [incomeAccounts, setIncomeAccounts] = useState<AccountOption[]>([]);
  const [permissions, setPermissions] = useState({
    can_create: true,
    can_update: true,
  });

  const [selectedBank, setSelectedBank] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(currentMonthStr());
  const [entries, setEntries] = useState<ReconEntry[]>([]);
  const [checkedIds, setCheckedIds] = useState<number[]>([]);
  const [systemBalance, setSystemBalance] = useState(0);
  const [beginningReconciled, setBeginningReconciled] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  // Modal Penyesuaian Cepat
  const [showAdjModal, setShowAdjModal] = useState(false);
  const [adjType, setAdjType] = useState<"out" | "in">("out");
  const [adjDate, setAdjDate] = useState(todayStr());
  const [adjAccountCode, setAdjAccountCode] = useState("");
  const [adjAmount, setAdjAmount] = useState<number>(0);
  const [adjDescription, setAdjDescription] = useState("");

  const fetchReconciliation = useCallback(
    async (bank = selectedBank, month = selectedMonth) => {
      setLoading(true);
      try {
        const params: Record<string, string> = { month };
        if (bank) params.account_code = bank;

        const res = await api.get("/journals/reconciliation", { params });
        const d = res.data?.data;
        const list: ReconEntry[] = d?.entries ?? [];

        setBanks(d?.banks ?? []);
        setExpenseAccounts(d?.expenseAccounts ?? []);
        setIncomeAccounts(d?.incomeAccounts ?? []);
        if (d?.permissions) setPermissions(d.permissions);

        setEntries(list);
        setCheckedIds(list.filter((e) => e.is_reconciled).map((e) => e.id));
        setSystemBalance(Number(d?.systemBalance ?? 0));
        setBeginningReconciled(Number(d?.beginningReconciled ?? 0));
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, "Gagal memuat data rekonsiliasi bank."),
        });
      } finally {
        setLoading(false);
      }
    },
    [selectedBank, selectedMonth]
  );

  useEffect(() => {
    fetchReconciliation("", currentMonthStr());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterSubmit = (e: FormEvent) => {
    e.preventDefault();
    fetchReconciliation(selectedBank, selectedMonth);
  };

  const toggleEntry = (id: number) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Hitung Live Saldo Terekonsiliasi
  const liveReconciledBalance = entries.reduce((acc, entry) => {
    if (!checkedIds.includes(entry.id)) return acc;
    return acc + entry.debit - entry.credit;
  }, beginningReconciled);

  const handleSaveRecon = async () => {
    if (!selectedBank) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await api.post("/journals/reconciliation/save", {
        account_code: selectedBank,
        month: selectedMonth,
        entry_ids: checkedIds,
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || "Hasil rekonsiliasi berhasil disimpan.",
      });
      await fetchReconciliation(selectedBank, selectedMonth);
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, "Gagal menyimpan hasil rekonsiliasi."),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAdjSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedBank) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await api.post("/journals/reconciliation/adjust", {
        date: adjDate,
        bank_code: selectedBank,
        adj_account_code: adjAccountCode,
        type: adjType,
        amount: adjAmount,
        description: adjDescription.trim(),
      });
      setFeedback({
        type: "success",
        msg:
          res.data?.message ||
          "Jurnal penyesuaian berhasil ditambahkan dan terekonsiliasi.",
      });
      setShowAdjModal(false);
      setAdjAccountCode("");
      setAdjAmount(0);
      setAdjDescription("");
      await fetchReconciliation(selectedBank, selectedMonth);
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, "Gagal menambahkan penyesuaian bank."),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800 dark:text-slate-200">
      {feedback && (
        <div
          className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center ${
            feedback.type === "success"
              ? "bg-green-100 border-green-400 text-green-800"
              : "bg-red-100 border-red-400 text-red-800"
          }`}
        >
          <span>{feedback.msg}</span>
          <button onClick={() => setFeedback(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <CheckSquare className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
            Rekonsiliasi Bank
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Cocokkan transaksi di sistem ERP dengan mutasi rekening koran asli
          </p>
        </div>

        {selectedBank && permissions.can_create && (
          <button
            type="button"
            onClick={() => {
              setAdjType("out");
              setAdjDate(todayStr());
              setAdjAccountCode("");
              setAdjAmount(0);
              setAdjDescription("");
              setShowAdjModal(true);
            }}
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" /> Catat Admin / Bunga
          </button>
        )}
      </div>

      {/* FILTER */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
        <form
          onSubmit={handleFilterSubmit}
          className="flex flex-col sm:flex-row items-end gap-4"
        >
          <div className="flex-1 w-full">
            <label className="block text-sm font-bold mb-1">
              Pilih Rekening Transaksi
            </label>
            <select
              required
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-semibold"
            >
              <option value="" disabled>
                -- Pilih Kas / Bank --
              </option>
              {banks.map((b) => (
                <option key={b.code} value={b.code}>
                  [{b.code}] {b.name}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full sm:w-64">
            <label className="block text-sm font-bold mb-1">
              Bulan &amp; Tahun (Periode)
            </label>
            <input
              type="month"
              required
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-semibold"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm"
          >
            Tampilkan Data
          </button>
        </form>
      </div>

      {/* KONTEN REKONSILIASI */}
      {selectedBank && (
        <>
          {/* DASBOR KALKULASI SALDO LIVE */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 rounded-xl shadow-sm">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Saldo Sistem ERP (Akhir Bulan)
                </p>
                <h3 className="text-3xl font-black text-slate-800 dark:text-white">
                  {formatRp(systemBalance)}
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-2">
                  Total murni berdasarkan seluruh jurnal yang tercatat.
                </p>
              </div>
              <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-900/30 p-5 rounded-xl shadow-sm">
                <p className="text-sm font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider mb-1 flex justify-between">
                  <span>Saldo Terekonsiliasi (Cocok)</span>
                  <CheckCircle className="w-4 h-4" />
                </p>
                <h3 className="text-3xl font-black text-teal-700 dark:text-teal-400">
                  {formatRp(liveReconciledBalance)}
                </h3>
                <p className="text-xs font-medium text-teal-600 dark:text-teal-500 mt-2">
                  Bergerak otomatis sesuai centang Anda. Samakan dengan saldo
                  akhir di Rekening Koran fisik.
                </p>
              </div>
            </div>
          )}

          {/* TABEL CHECKLIST */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-4 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-800 dark:text-white">
                Daftar Transaksi Bulan Ini
              </h3>
              {permissions.can_update && (
                <button
                  type="button"
                  disabled={saving || loading}
                  onClick={handleSaveRecon}
                  className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg font-bold text-sm shadow-sm"
                >
                  {saving ? "Menyimpan..." : "Simpan Hasil Rekonsiliasi"}
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-4 text-center w-12">
                      <CheckSquare className="w-4 h-4 text-slate-400 mx-auto" />
                    </th>
                    <th className="p-4 font-semibold">Tanggal</th>
                    <th className="p-4 font-semibold">No. Bukti / Referensi</th>
                    <th className="p-4 font-semibold">Keterangan Jurnal</th>
                    <th className="p-4 font-semibold text-right">
                      Uang Masuk (Debit)
                    </th>
                    <th className="p-4 font-semibold text-right">
                      Uang Keluar (Kredit)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <tr
                        key={i}
                        className="border-b dark:border-slate-700 animate-pulse"
                      >
                        <td className="p-4">
                          <div className="h-5 w-5 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
                        </td>
                        <td className="p-4">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                        </td>
                        <td className="p-4">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
                        </td>
                        <td className="p-4">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-56" />
                        </td>
                        <td className="p-4">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                        </td>
                        <td className="p-4">
                          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                        </td>
                      </tr>
                    ))
                  ) : entries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-10 text-center text-slate-500 font-medium"
                      >
                        Belum ada pergerakan transaksi di rekening ini pada
                        bulan yang Anda pilih.
                      </td>
                    </tr>
                  ) : (
                    entries.map((entry) => {
                      const isChecked = checkedIds.includes(entry.id);
                      return (
                        <tr
                          key={entry.id}
                          className={`border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                            isChecked ? "bg-teal-50/30 dark:bg-teal-900/20" : ""
                          }`}
                        >
                          <td className="p-4 text-center">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={!permissions.can_update}
                              onChange={() => toggleEntry(entry.id)}
                              className="w-5 h-5 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                            />
                          </td>
                          <td className="p-4 text-sm font-medium">
                            {entry.journal?.date
                              ? new Date(entry.journal.date).toLocaleDateString(
                                  "id-ID"
                                )
                              : "-"}
                          </td>
                          <td className="p-4 text-sm font-bold font-mono">
                            {entry.journal?.reference_no || "-"}
                          </td>
                          <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                            {entry.journal?.description || "-"}
                          </td>
                          <td className="p-4 text-sm font-bold text-emerald-600 dark:text-emerald-400 text-right">
                            {entry.debit > 0 ? formatRp(entry.debit) : "-"}
                          </td>
                          <td className="p-4 text-sm font-bold text-rose-600 dark:text-rose-400 text-right">
                            {entry.credit > 0 ? formatRp(entry.credit) : "-"}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* MODAL PENYESUAIAN CEPAT (ADMIN / BUNGA BANK) */}
      {showAdjModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-teal-600">
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Catat Biaya / Bunga Bank Cepat
              </h3>
              <button
                type="button"
                onClick={() => setShowAdjModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdjSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1">
                    Jenis Transaksi
                  </label>
                  <select
                    value={adjType}
                    onChange={(e) => setAdjType(e.target.value as "out" | "in")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-sm"
                  >
                    <option value="out">
                      ➖ Uang Keluar (Biaya Admin / Pajak)
                    </option>
                    <option value="in">
                      ➕ Uang Masuk (Pendapatan Bunga)
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">
                    Tanggal Transaksi
                  </label>
                  <input
                    type="date"
                    required
                    value={adjDate}
                    onChange={(e) => setAdjDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-semibold text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">
                  Pilih Akun Lawan (Biaya / Pendapatan)
                </label>
                <select
                  required
                  value={adjAccountCode}
                  onChange={(e) => setAdjAccountCode(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-semibold text-sm"
                >
                  <option value="" disabled>
                    -- Pilih Akun --
                  </option>
                  <optgroup label="Akun Pengeluaran (Beban)">
                    {expenseAccounts.map((acc) => (
                      <option key={acc.code} value={acc.code}>
                        [{acc.code}] {acc.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Akun Pemasukan (Pendapatan)">
                    {incomeAccounts.map((acc) => (
                      <option key={acc.code} value={acc.code}>
                        [{acc.code}] {acc.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">
                  Nominal (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={adjAmount || ""}
                  onChange={(e) => setAdjAmount(Number(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">
                  Keterangan Mutasi
                </label>
                <input
                  type="text"
                  required
                  value={adjDescription}
                  onChange={(e) => setAdjDescription(e.target.value)}
                  placeholder="Cth: Biaya Admin Bank BCA Bulan Ini"
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowAdjModal(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm"
                >
                  {saving ? "Menyimpan..." : "Simpan Penyesuaian"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}