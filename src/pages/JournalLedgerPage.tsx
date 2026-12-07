// // src/pages/JournalLedgerPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { BookOpen, Printer, Search } from "lucide-react";
// import Swal from "sweetalert2";

// type AccountOption = {
//   code: string;
//   name: string;
//   pos?: string;
//   normal_balance?: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type SelectedAccount = {
//   code: string;
//   name: string;
//   normal_balance: string;
// };

// type LedgerEntry = {
//   id: number;
//   journal_id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   debit: number;
//   credit: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatNum = (v: number) =>
//   Math.round(Number(v || 0)).toLocaleString("id-ID");

// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return dateStr;
// };

// const formatDateLongID = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const parsed = new Date(`${dateStr.split("T")[0]}T00:00:00`);
//   if (Number.isNaN(parsed.getTime())) return dateStr;
//   return parsed.toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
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

// export default function JournalLedgerPage() {
//   const now = new Date();
//   const defaultStart = new Date(now.getFullYear(), now.getMonth(), 1)
//     .toISOString()
//     .split("T")[0];
//   const defaultEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)
//     .toISOString()
//     .split("T")[0];

//   const [accounts, setAccounts] = useState<AccountOption[]>([]);
//   const [selectedCode, setSelectedCode] = useState("");
//   const [startDate, setStartDate] = useState(defaultStart);
//   const [endDate, setEndDate] = useState(defaultEnd);

//   const [selectedAccount, setSelectedAccount] =
//     useState<SelectedAccount | null>(null);
//   const [beginningBalance, setBeginningBalance] = useState(0);
//   const [entries, setEntries] = useState<LedgerEntry[]>([]);
//   const [loading, setLoading] = useState(false);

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
//         const list: AccountOption[] = (json.data || [])
//           .filter((a: AccountOption) => !a.isHeader && !a.is_header)
//           .sort((a: AccountOption, b: AccountOption) =>
//             a.code.localeCompare(b.code)
//           );
//         setAccounts(list);
//       })
//       .catch((err) => console.error("Gagal mengambil daftar CoA:", err));
//   }, [authHeaders]);

//   const handleFetchLedger = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedCode) {
//       Swal.fire({
//         icon: "warning",
//         title: "Akun Belum Dipilih!",
//         text: "Silakan pilih salah satu Akun (CoA) terlebih dahulu.",
//         confirmButtonColor: "#4f46e5",
//       });
//       return;
//     }

//     setLoading(true);
//     Swal.fire({
//       title: "Mengkalkulasi Saldo...",
//       text: "Sistem sedang membaca seluruh mutasi di Buku Besar (Ledger).",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const params = new URLSearchParams({
//         account_code: selectedCode,
//         start_date: startDate,
//         end_date: endDate,
//       });

//       const res = await fetch(
//         `${API_BASE}/journals/ledger?${params.toString()}`,
//         { headers: authHeaders() }
//       );
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data Buku Besar.");
//       }

//       setSelectedAccount(json.account || null);
//       setBeginningBalance(Number(json.beginning_balance || 0));
//       setEntries(json.entries || []);
//       Swal.close();
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal mengambil data Buku Besar.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Hitung saldo berjalan & total mutasi
//   let runningBalance = beginningBalance;
//   let totalDebitMutasi = 0;
//   let totalKreditMutasi = 0;
//   const isCreditNormal =
//     (selectedAccount?.normal_balance || "").toUpperCase() === "K";

//   const computedRows = entries.map((entry) => {
//     const debit = Number(entry.debit || 0);
//     const credit = Number(entry.credit || 0);
//     totalDebitMutasi += debit;
//     totalKreditMutasi += credit;

//     if (isCreditNormal) {
//       runningBalance += credit - debit;
//     } else {
//       runningBalance += debit - credit;
//     }

//     return {
//       ...entry,
//       debit,
//       credit,
//       runningBalance,
//     };
//   });

//   const handleExportPdf = () => {
//     if (!selectedAccount) {
//       Swal.fire({
//         icon: "warning",
//         title: "Akun Belum Dipilih!",
//         text: "Anda harus memilih salah satu Akun (CoA) dan klik Tampilkan terlebih dahulu untuk bisa diekspor.",
//         confirmButtonColor: "#4f46e5",
//         confirmButtonText: "Mengerti",
//       });
//       return;
//     }

//     const rowsHtml = computedRows
//       .map(
//         (r) => `<tr>
//           <td class="center">${formatDateDMY(r.date)}</td>
//           <td style="font-weight:bold;color:#4f46e5;">${escapeHtml(
//             r.reference_no || `JRN-${r.journal_id}`
//           )}</td>
//           <td>${escapeHtml(r.description)}</td>
//           <td class="right">${r.debit > 0 ? formatNum(r.debit) : "-"}</td>
//           <td class="right">${r.credit > 0 ? formatNum(r.credit) : "-"}</td>
//           <td class="right" style="font-weight:bold;">${
//             r.runningBalance < 0
//               ? `(${formatNum(Math.abs(r.runningBalance))})`
//               : formatNum(r.runningBalance)
//           }</td>
//         </tr>`
//       )
//       .join("");

//     const html = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Buku Besar - ${escapeHtml(selectedAccount.code)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 15mm; }
//     body { font-family: Arial, sans-serif; font-size: 12px; color: #111; background: #fff; padding: 16px; }
//     .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #312e81; padding-bottom: 10px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #cbd5e1; padding: 7px 8px; }
//     th { background: #e2e8f0; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     @media print { .no-print { display: none; } body { padding: 0; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:8px 14px;margin-bottom:14px;cursor:pointer;">🖨️ Cetak Buku Besar (PDF)</button>
//   <div class="header">
//     <div style="font-size:18px;font-weight:bold;">PT. MEKATATA PERKASA MAKMUR</div>
//     <div style="font-size:14px;font-weight:bold;margin-top:4px;">BUKU BESAR (GENERAL LEDGER)</div>
//     <div style="font-size:12px;margin-top:4px;">[${escapeHtml(
//       selectedAccount.code
//     )}] ${escapeHtml(selectedAccount.name)} • Pos Normal: ${
//       isCreditNormal ? "KREDIT" : "DEBET"
//     }</div>
//     <div style="font-size:11px;color:#555;margin-top:2px;">Periode: ${formatDateLongID(
//       startDate
//     )} - ${formatDateLongID(endDate)}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:85px;">Tanggal</th>
//         <th style="width:110px;">No. Referensi</th>
//         <th>Keterangan / Uraian</th>
//         <th style="width:105px;">Debit (Rp)</th>
//         <th style="width:105px;">Kredit (Rp)</th>
//         <th style="width:115px;">Saldo Berjalan (Rp)</th>
//       </tr>
//     </thead>
//     <tbody>
//       <tr style="background:#fffbeb;">
//         <td class="center">${formatDateDMY(startDate)}</td>
//         <td>-</td>
//         <td style="font-weight:bold;">SALDO AWAL SEBELUM PERIODE</td>
//         <td class="right">-</td>
//         <td class="right">-</td>
//         <td class="right" style="font-weight:bold;">${formatNum(
//           beginningBalance
//         )}</td>
//       </tr>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="6" class="center">Tidak ada mutasi transaksi pada rentang tanggal ini.</td></tr>'
//       }
//       <tr style="background:#1e293b;color:#fff;font-weight:bold;">
//         <td colspan="3" class="right">MUTASI BERJALAN & SALDO AKHIR</td>
//         <td class="right">Rp ${formatNum(totalDebitMutasi)}</td>
//         <td class="right">Rp ${formatNum(totalKreditMutasi)}</td>
//         <td class="right">Rp ${formatNum(runningBalance)}</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <BookOpen className="w-7 h-7 text-indigo-600" /> Buku Besar (General
//             Ledger)
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Lacak mutasi detail, saldo awal, dan saldo akhir per Akun (CoA)
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full md:w-auto">
//           <button
//             type="button"
//             onClick={handleExportPdf}
//             className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//           >
//             <Printer className="w-4 h-4" /> Ekspor Buku Besar (PDF)
//           </button>
//         </div>
//       </div>

//       {/* FILTER PENCARIAN */}
//       <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//         <form
//           onSubmit={handleFetchLedger}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               Pilih Akun (CoA)
//             </label>
//             <select
//               required
//               value={selectedCode}
//               onChange={(e) => setSelectedCode(e.target.value)}
//               className="w-full border border-indigo-200 bg-slate-50 text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 font-semibold shadow-sm"
//             >
//               <option value="" disabled>
//                 -- Cari &amp; Pilih Akun --
//               </option>
//               {accounts.map((acc) => {
//                 const nb = acc.normal_balance || acc.pos || "-";
//                 return (
//                   <option key={acc.code} value={acc.code}>
//                     [{acc.code}] {acc.name} (Normal: {nb})
//                   </option>
//                 );
//               })}
//             </select>
//           </div>

//           <div className="w-full sm:w-40">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               Dari Tanggal
//             </label>
//             <input
//               type="date"
//               required
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//             />
//           </div>

//           <div className="w-full sm:w-40">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               required
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//             />
//           </div>

//           <div className="w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Search className="w-4 h-4" /> Tampilkan
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* TABEL BUKU BESAR */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-300 overflow-hidden">
//         {selectedAccount && (
//           <div className="p-5 border-b border-slate-300 bg-slate-50 flex justify-between items-center">
//             <div>
//               <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase">
//                 [{selectedAccount.code}] {selectedAccount.name}
//               </h2>
//               <p className="text-sm font-semibold text-slate-500 mt-1">
//                 Periode: {formatDateLongID(startDate)} -{" "}
//                 {formatDateLongID(endDate)}
//               </p>
//             </div>
//             <div className="text-right hidden sm:block">
//               <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-bold border border-indigo-200">
//                 Pos Saldo Normal: {isCreditNormal ? "KREDIT" : "DEBET"}
//               </span>
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse min-w-[900px]">
//             <thead className="bg-slate-200 border-b border-slate-300">
//               <tr>
//                 <th className="p-3 text-center w-28 font-bold text-slate-700 border-r border-slate-300">
//                   Tanggal
//                 </th>
//                 <th className="p-3 text-left w-36 font-bold text-slate-700 border-r border-slate-300">
//                   No. Referensi
//                 </th>
//                 <th className="p-3 text-left font-bold text-slate-700 border-r border-slate-300">
//                   Keterangan / Uraian
//                 </th>
//                 <th className="p-3 text-right w-36 font-bold text-slate-700 border-r border-slate-300">
//                   Debit (Rp)
//                 </th>
//                 <th className="p-3 text-right w-36 font-bold text-slate-700 border-r border-slate-300">
//                   Kredit (Rp)
//                 </th>
//                 <th className="p-3 text-right w-40 font-black text-indigo-900 bg-indigo-100">
//                   Saldo Berjalan (Rp)
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {selectedAccount ? (
//                 <>
//                   {/* BARIS SALDO AWAL */}
//                   <tr className="bg-amber-50/60 border-b border-slate-200">
//                     <td className="p-3 text-center font-medium text-slate-500">
//                       {formatDateDMY(startDate)}
//                     </td>
//                     <td className="p-3 font-semibold text-slate-400 italic">
//                       -
//                     </td>
//                     <td className="p-3 font-bold text-slate-700 uppercase">
//                       Saldo Awal Sebelum Periode
//                     </td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right font-black text-slate-800 bg-indigo-50/40">
//                       {formatNum(beginningBalance)}
//                     </td>
//                   </tr>

//                   {/* LOOPING TRANSAKSI */}
//                   {computedRows.length > 0 ? (
//                     computedRows.map((row) => (
//                       <tr
//                         key={row.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-center font-medium text-slate-600 whitespace-nowrap">
//                           {formatDateDMY(row.date)}
//                         </td>
//                         <td className="p-3 font-bold text-indigo-600 text-xs font-mono">
//                           {row.reference_no || `JRN-${row.journal_id}`}
//                         </td>
//                         <td className="p-3 font-medium text-slate-800">
//                           {row.description}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 whitespace-nowrap">
//                           {row.debit > 0 ? formatNum(row.debit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 whitespace-nowrap">
//                           {row.credit > 0 ? formatNum(row.credit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 bg-indigo-50/40 whitespace-nowrap">
//                           {row.runningBalance < 0
//                             ? `(${formatNum(Math.abs(row.runningBalance))})`
//                             : formatNum(row.runningBalance)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         Tidak ada mutasi transaksi pada rentang tanggal ini.
//                       </td>
//                     </tr>
//                   )}

//                   {/* FOOTER SALDO AKHIR */}
//                   <tr className="bg-slate-800 text-white">
//                     <td
//                       colSpan={3}
//                       className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
//                     >
//                       Mutasi Berjalan &amp; Saldo Akhir
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700 whitespace-nowrap">
//                       Rp {formatNum(totalDebitMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700 whitespace-nowrap">
//                       Rp {formatNum(totalKreditMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-black text-amber-400 text-lg whitespace-nowrap">
//                       Rp {formatNum(runningBalance)}
//                     </td>
//                   </tr>
//                 </>
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-16 text-center">
//                     <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
//                     <p className="text-slate-600 font-bold text-lg">
//                       Silakan pilih Akun (CoA) dari filter di atas.
//                     </p>
//                     <p className="text-slate-400 text-sm mt-1">
//                       Sistem akan mengkalkulasi saldo awal dan seluruh mutasi
//                       jurnal yang terkait.
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/JournalLedgerPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { BookOpen, Printer, Search } from "lucide-react";
// import Swal from "sweetalert2";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   pos?: string;
//   normal_balance?: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type SelectedAccount = {
//   code: string;
//   name: string;
//   normal_balance: string;
// };

// type LedgerEntry = {
//   id: number;
//   journal_id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   debit: number;
//   credit: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatNum = (v: number) =>
//   Math.round(Number(v || 0)).toLocaleString("id-ID");

// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return dateStr;
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function JournalLedgerPage() {
//   const { locale, t } = useLanguage();
//   const now = new Date();
//   const defaultStart = new Date(now.getFullYear(), now.getMonth(), 1)
//     .toISOString()
//     .split("T")[0];
//   const defaultEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)
//     .toISOString()
//     .split("T")[0];

//   const [accounts, setAccounts] = useState<AccountOption[]>([]);
//   const [selectedCode, setSelectedCode] = useState("");
//   const [startDate, setStartDate] = useState(defaultStart);
//   const [endDate, setEndDate] = useState(defaultEnd);

//   const [selectedAccount, setSelectedAccount] =
//     useState<SelectedAccount | null>(null);
//   const [beginningBalance, setBeginningBalance] = useState(0);
//   const [entries, setEntries] = useState<LedgerEntry[]>([]);
//   const [loading, setLoading] = useState(false);

//   const formatDateLong = (dateStr: string): string => {
//     if (!dateStr) return "-";
//     const parsed = new Date(`${dateStr.split("T")[0]}T00:00:00`);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//     });
//   };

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
//         const list: AccountOption[] = (json.data || [])
//           .filter((a: AccountOption) => !a.isHeader && !a.is_header)
//           .sort((a: AccountOption, b: AccountOption) =>
//             a.code.localeCompare(b.code)
//           );
//         setAccounts(list);
//       })
//       .catch((err) => console.error("Gagal mengambil daftar CoA:", err));
//   }, [authHeaders]);

//   const handleFetchLedger = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedCode) {
//       Swal.fire({
//         icon: "warning",
//         title: t("ledger.swalNoAccTitle"),
//         text: t("ledger.swalNoAccText"),
//         confirmButtonColor: "#4f46e5",
//       });
//       return;
//     }

//     setLoading(true);
//     Swal.fire({
//       title: t("ledger.swalCalcTitle"),
//       text: t("ledger.swalCalcText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const params = new URLSearchParams({
//         account_code: selectedCode,
//         start_date: startDate,
//         end_date: endDate,
//       });

//       const res = await fetch(
//         `${API_BASE}/journals/ledger?${params.toString()}`,
//         { headers: authHeaders() }
//       );
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data Buku Besar.");
//       }

//       setSelectedAccount(json.account || null);
//       setBeginningBalance(Number(json.beginning_balance || 0));
//       setEntries(json.entries || []);
//       Swal.close();
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal mengambil data Buku Besar.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   let runningBalance = beginningBalance;
//   let totalDebitMutasi = 0;
//   let totalKreditMutasi = 0;
//   const isCreditNormal =
//     (selectedAccount?.normal_balance || "").toUpperCase() === "K";

//   const computedRows = entries.map((entry) => {
//     const debit = Number(entry.debit || 0);
//     const credit = Number(entry.credit || 0);
//     totalDebitMutasi += debit;
//     totalKreditMutasi += credit;

//     if (isCreditNormal) {
//       runningBalance += credit - debit;
//     } else {
//       runningBalance += debit - credit;
//     }

//     return {
//       ...entry,
//       debit,
//       credit,
//       runningBalance,
//     };
//   });

//   const handleExportPdf = () => {
//     if (!selectedAccount) {
//       Swal.fire({
//         icon: "warning",
//         title: t("ledger.swalNoAccTitle"),
//         text: t("ledger.swalExportNoAccText"),
//         confirmButtonColor: "#4f46e5",
//         confirmButtonText: t("ledger.swalUnderstand"),
//       });
//       return;
//     }

//     const rowsHtml = computedRows
//       .map(
//         (r) => `<tr>
//           <td class="center">${formatDateDMY(r.date)}</td>
//           <td style="font-weight:bold;color:#4f46e5;">${escapeHtml(
//             r.reference_no || `JRN-${r.journal_id}`
//           )}</td>
//           <td>${escapeHtml(r.description)}</td>
//           <td class="right">${r.debit > 0 ? formatNum(r.debit) : "-"}</td>
//           <td class="right">${r.credit > 0 ? formatNum(r.credit) : "-"}</td>
//           <td class="right" style="font-weight:bold;">${
//             r.runningBalance < 0
//               ? `(${formatNum(Math.abs(r.runningBalance))})`
//               : formatNum(r.runningBalance)
//           }</td>
//         </tr>`
//       )
//       .join("");

//     const html = `<!DOCTYPE html>
// <html lang="${locale}">
// <head>
//   <meta charset="UTF-8" />
//   <title>Buku Besar - ${escapeHtml(selectedAccount.code)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 15mm; }
//     body { font-family: Arial, sans-serif; font-size: 12px; color: #111; background: #fff; padding: 16px; }
//     .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #312e81; padding-bottom: 10px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #cbd5e1; padding: 7px 8px; }
//     th { background: #e2e8f0; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     @media print { .no-print { display: none; } body { padding: 0; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:8px 14px;margin-bottom:14px;cursor:pointer;">🖨️ Cetak Buku Besar (PDF)</button>
//   <div class="header">
//     <div style="font-size:18px;font-weight:bold;">PT. MEKATATA PERKASA MAKMUR</div>
//     <div style="font-size:14px;font-weight:bold;margin-top:4px;">BUKU BESAR (GENERAL LEDGER)</div>
//     <div style="font-size:12px;margin-top:4px;">[${escapeHtml(
//       selectedAccount.code
//     )}] ${escapeHtml(selectedAccount.name)} • Pos Normal: ${
//       isCreditNormal ? "KREDIT" : "DEBET"
//     }</div>
//     <div style="font-size:11px;color:#555;margin-top:2px;">Periode: ${formatDateLong(
//       startDate
//     )} - ${formatDateLong(endDate)}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:85px;">Tanggal</th>
//         <th style="width:110px;">No. Referensi</th>
//         <th>Keterangan / Uraian</th>
//         <th style="width:105px;">Debit (Rp)</th>
//         <th style="width:105px;">Kredit (Rp)</th>
//         <th style="width:115px;">Saldo Berjalan (Rp)</th>
//       </tr>
//     </thead>
//     <tbody>
//       <tr style="background:#fffbeb;">
//         <td class="center">${formatDateDMY(startDate)}</td>
//         <td>-</td>
//         <td style="font-weight:bold;">SALDO AWAL SEBELUM PERIODE</td>
//         <td class="right">-</td>
//         <td class="right">-</td>
//         <td class="right" style="font-weight:bold;">${formatNum(
//           beginningBalance
//         )}</td>
//       </tr>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="6" class="center">Tidak ada mutasi transaksi pada rentang tanggal ini.</td></tr>'
//       }
//       <tr style="background:#1e293b;color:#fff;font-weight:bold;">
//         <td colspan="3" class="right">MUTASI BERJALAN & SALDO AKHIR</td>
//         <td class="right">Rp ${formatNum(totalDebitMutasi)}</td>
//         <td class="right">Rp ${formatNum(totalKreditMutasi)}</td>
//         <td class="right">Rp ${formatNum(runningBalance)}</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <BookOpen className="w-7 h-7 text-indigo-600" /> {t("ledger.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("ledger.subtitle")}</p>
//         </div>

//         <div className="flex items-center gap-3 w-full md:w-auto">
//           <button
//             type="button"
//             onClick={handleExportPdf}
//             className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//           >
//             <Printer className="w-4 h-4" /> {t("ledger.exportPdfBtn")}
//           </button>
//         </div>
//       </div>

//       {/* FILTER PENCARIAN */}
//       <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//         <form
//           onSubmit={handleFetchLedger}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               {t("ledger.selectCoaLabel")}
//             </label>
//             <select
//               required
//               value={selectedCode}
//               onChange={(e) => setSelectedCode(e.target.value)}
//               className="w-full border border-indigo-200 bg-slate-50 text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 font-semibold shadow-sm"
//             >
//               <option value="" disabled>
//                 {t("ledger.selectCoaPlaceholder")}
//               </option>
//               {accounts.map((acc) => {
//                 const nb = acc.normal_balance || acc.pos || "-";
//                 return (
//                   <option key={acc.code} value={acc.code}>
//                     [{acc.code}] {acc.name} (Normal: {nb})
//                   </option>
//                 );
//               })}
//             </select>
//           </div>

//           <div className="w-full sm:w-40">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               {t("ledger.fromDate")}
//             </label>
//             <input
//               type="date"
//               required
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//             />
//           </div>

//           <div className="w-full sm:w-40">
//             <label className="block text-sm font-bold text-slate-700 mb-1">
//               {t("ledger.toDate")}
//             </label>
//             <input
//               type="date"
//               required
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//             />
//           </div>

//           <div className="w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Search className="w-4 h-4" /> {t("ledger.showBtn")}
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* TABEL BUKU BESAR */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-300 overflow-hidden">
//         {selectedAccount && (
//           <div className="p-5 border-b border-slate-300 bg-slate-50 flex justify-between items-center">
//             <div>
//               <h2 className="text-xl font-black text-slate-800 tracking-tight uppercase">
//                 [{selectedAccount.code}] {selectedAccount.name}
//               </h2>
//               <p className="text-sm font-semibold text-slate-500 mt-1">
//                 {t("ledger.periodPrefix")} {formatDateLong(startDate)} -{" "}
//                 {formatDateLong(endDate)}
//               </p>
//             </div>
//             <div className="text-right hidden sm:block">
//               <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-bold border border-indigo-200">
//                 {t("ledger.normalBalancePrefix")}{" "}
//                 {isCreditNormal
//                   ? t("ledger.normalCredit")
//                   : t("ledger.normalDebit")}
//               </span>
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse min-w-[900px]">
//             <thead className="bg-slate-200 border-b border-slate-300">
//               <tr>
//                 <th className="p-3 text-center w-28 font-bold text-slate-700 border-r border-slate-300">
//                   {t("ledger.colDate")}
//                 </th>
//                 <th className="p-3 text-left w-36 font-bold text-slate-700 border-r border-slate-300">
//                   {t("ledger.colRefNo")}
//                 </th>
//                 <th className="p-3 text-left font-bold text-slate-700 border-r border-slate-300">
//                   {t("ledger.colDesc")}
//                 </th>
//                 <th className="p-3 text-right w-36 font-bold text-slate-700 border-r border-slate-300">
//                   {t("ledger.colDebit")}
//                 </th>
//                 <th className="p-3 text-right w-36 font-bold text-slate-700 border-r border-slate-300">
//                   {t("ledger.colCredit")}
//                 </th>
//                 <th className="p-3 text-right w-40 font-black text-indigo-900 bg-indigo-100">
//                   {t("ledger.colRunningBal")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {selectedAccount ? (
//                 <>
//                   <tr className="bg-amber-50/60 border-b border-slate-200">
//                     <td className="p-3 text-center font-medium text-slate-500">
//                       {formatDateDMY(startDate)}
//                     </td>
//                     <td className="p-3 font-semibold text-slate-400 italic">
//                       -
//                     </td>
//                     <td className="p-3 font-bold text-slate-700 uppercase">
//                       {t("ledger.openingBalanceRow")}
//                     </td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right font-black text-slate-800 bg-indigo-50/40">
//                       {formatNum(beginningBalance)}
//                     </td>
//                   </tr>

//                   {computedRows.length > 0 ? (
//                     computedRows.map((row) => (
//                       <tr
//                         key={row.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-center font-medium text-slate-600 whitespace-nowrap">
//                           {formatDateDMY(row.date)}
//                         </td>
//                         <td className="p-3 font-bold text-indigo-600 text-xs font-mono">
//                           {row.reference_no || `JRN-${row.journal_id}`}
//                         </td>
//                         <td className="p-3 font-medium text-slate-800">
//                           {row.description}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 whitespace-nowrap">
//                           {row.debit > 0 ? formatNum(row.debit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 whitespace-nowrap">
//                           {row.credit > 0 ? formatNum(row.credit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold text-slate-800 bg-indigo-50/40 whitespace-nowrap">
//                           {row.runningBalance < 0
//                             ? `(${formatNum(Math.abs(row.runningBalance))})`
//                             : formatNum(row.runningBalance)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         {t("ledger.noMutations")}
//                       </td>
//                     </tr>
//                   )}

//                   <tr className="bg-slate-800 text-white">
//                     <td
//                       colSpan={3}
//                       className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
//                     >
//                       {t("ledger.footerTotal")}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700 whitespace-nowrap">
//                       Rp {formatNum(totalDebitMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700 whitespace-nowrap">
//                       Rp {formatNum(totalKreditMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-black text-amber-400 text-lg whitespace-nowrap">
//                       Rp {formatNum(runningBalance)}
//                     </td>
//                   </tr>
//                 </>
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-16 text-center">
//                     <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
//                     <p className="text-slate-600 font-bold text-lg">
//                       {t("ledger.emptyTitle")}
//                     </p>
//                     <p className="text-slate-400 text-sm mt-1">
//                       {t("ledger.emptyDesc")}
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/JournalLedgerPage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { BookOpen, Printer, Search, X } from "lucide-react";
import api, { extractApiError } from "../lib/api";

type AccountOption = {
  code: string;
  name: string;
  normal_balance: string;
};

type LedgerEntry = {
  id: number;
  journal_id: number;
  debit: number;
  credit: number;
  journal?: {
    date: string;
    reference_no?: string | null;
    description: string;
  } | null;
};

const firstDayOfMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-01`;
};
const lastDayOfMonth = () => {
  const now = new Date();
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  return `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(last.getDate()).padStart(2, "0")}`;
};

const formatNum = (n: number) => Math.round(n).toLocaleString("id-ID");
const formatDate = (s?: string) =>
  s ? new Date(s).toLocaleDateString("id-ID") : "-";

export default function JournalLedgerPage() {
  const [accounts, setAccounts] = useState<AccountOption[]>([]);
  const [selectedAccountCode, setSelectedAccountCode] = useState("");
  const [selectedAccount, setSelectedAccount] = useState<AccountOption | null>(
    null
  );
  const [startDate, setStartDate] = useState(firstDayOfMonth());
  const [endDate, setEndDate] = useState(lastDayOfMonth());
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [beginningBalance, setBeginningBalance] = useState(0);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchLedger = useCallback(
    async (accCode = selectedAccountCode, sDate = startDate, eDate = endDate) => {
      setLoading(true);
      setErrorMsg("");
      try {
        const params: Record<string, string> = {
          start_date: sDate,
          end_date: eDate,
        };
        if (accCode) params.account_code = accCode;

        const res = await api.get("/journals/ledger", { params });
        const d = res.data?.data;
        setAccounts(d?.accounts ?? []);
        setSelectedAccount(d?.selectedAccount ?? null);
        setEntries(d?.entries ?? []);
        setBeginningBalance(Number(d?.beginningBalance ?? 0));
      } catch (err) {
        setErrorMsg(extractApiError(err, "Gagal memuat data Buku Besar."));
      } finally {
        setLoading(false);
      }
    },
    [selectedAccountCode, startDate, endDate]
  );

  useEffect(() => {
    fetchLedger("", startDate, endDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    fetchLedger(selectedAccountCode, startDate, endDate);
  };

  const handlePrint = () => {
    if (!selectedAccount) {
      setErrorMsg(
        "Anda harus memilih salah satu Akun (CoA) terlebih dahulu untuk mencetak Buku Besar."
      );
      return;
    }
    window.print();
  };

  // Hitung running balance & total mutasi
  let runningBalance = beginningBalance;
  let totalDebitMutasi = 0;
  let totalKreditMutasi = 0;

  const computedEntries = entries.map((entry) => {
    totalDebitMutasi += entry.debit;
    totalKreditMutasi += entry.credit;

    if (selectedAccount?.normal_balance === "K") {
      runningBalance += entry.credit - entry.debit;
    } else {
      runningBalance += entry.debit - entry.credit;
    }

    return { ...entry, runningBalance };
  });

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
      {errorMsg && (
        <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-3 rounded-lg text-sm font-medium flex justify-between print:hidden">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg("")}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
            Buku Besar (General Ledger)
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Lacak mutasi detail, saldo awal, dan saldo akhir per Akun (CoA)
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" /> Cetak Buku Besar (PDF)
        </button>
      </div>

      {/* FILTER */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-end gap-4"
        >
          <div className="flex-1 w-full">
            <label className="block text-sm font-bold mb-1">
              Pilih Akun (CoA)
            </label>
            <select
              required
              value={selectedAccountCode}
              onChange={(e) => setSelectedAccountCode(e.target.value)}
              className="w-full border border-indigo-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 rounded-lg p-2.5 font-semibold"
            >
              <option value="" disabled>
                -- Cari &amp; Pilih Akun --
              </option>
              {accounts.map((acc) => (
                <option key={acc.code} value={acc.code}>
                  [{acc.code}] {acc.name} (Normal: {acc.normal_balance})
                </option>
              ))}
            </select>
          </div>

          <div className="w-full sm:w-44">
            <label className="block text-sm font-bold mb-1">Dari Tanggal</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
            />
          </div>

          <div className="w-full sm:w-44">
            <label className="block text-sm font-bold mb-1">
              Sampai Tanggal
            </label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" /> Tampilkan
          </button>
        </form>
      </div>

      {/* TABEL BUKU BESAR */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-hidden">
        {selectedAccount && (
          <div className="p-5 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase">
                [{selectedAccount.code}] {selectedAccount.name}
              </h2>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
                Periode: {formatDate(startDate)} - {formatDate(endDate)}
              </p>
            </div>
            <span className="hidden sm:inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800/30">
              Pos Saldo Normal:{" "}
              {selectedAccount.normal_balance === "D" ? "DEBET" : "KREDIT"}
            </span>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[900px]">
            <thead className="bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
              <tr>
                <th className="p-3 text-center w-28 font-bold border-r border-slate-300 dark:border-slate-600">
                  Tanggal
                </th>
                <th className="p-3 text-left w-36 font-bold border-r border-slate-300 dark:border-slate-600">
                  No. Referensi
                </th>
                <th className="p-3 text-left font-bold border-r border-slate-300 dark:border-slate-600">
                  Keterangan / Uraian
                </th>
                <th className="p-3 text-right w-36 font-bold border-r border-slate-300 dark:border-slate-600">
                  Debit (Rp)
                </th>
                <th className="p-3 text-right w-36 font-bold border-r border-slate-300 dark:border-slate-600">
                  Kredit (Rp)
                </th>
                <th className="p-3 text-right w-44 font-black text-indigo-900 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30">
                  Saldo Berjalan (Rp)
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
                    {Array.from({ length: 6 }).map((__, c) => (
                      <td key={c} className="p-3">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : selectedAccount ? (
                <>
                  {/* SALDO AWAL */}
                  <tr className="bg-amber-50/50 dark:bg-amber-900/10 border-b border-slate-200 dark:border-slate-700">
                    <td className="p-3 text-center font-medium text-slate-500">
                      {formatDate(startDate)}
                    </td>
                    <td className="p-3 text-slate-400 italic">-</td>
                    <td className="p-3 font-bold uppercase">
                      Saldo Awal Sebelum Periode
                    </td>
                    <td className="p-3 text-right text-slate-400">-</td>
                    <td className="p-3 text-right text-slate-400">-</td>
                    <td className="p-3 text-right font-black bg-indigo-50/30 dark:bg-indigo-900/20">
                      {formatNum(beginningBalance)}
                    </td>
                  </tr>

                  {/* MUTASI */}
                  {computedEntries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-8 text-center text-slate-500 font-medium"
                      >
                        Tidak ada mutasi transaksi pada rentang tanggal ini.
                      </td>
                    </tr>
                  ) : (
                    computedEntries.map((entry) => (
                      <tr
                        key={entry.id}
                        className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                      >
                        <td className="p-3 text-center font-medium">
                          {formatDate(entry.journal?.date)}
                        </td>
                        <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400 text-xs">
                          {entry.journal?.reference_no ||
                            `JRN-${entry.journal_id}`}
                        </td>
                        <td className="p-3 font-medium">
                          {entry.journal?.description || "-"}
                        </td>
                        <td className="p-3 text-right font-semibold">
                          {entry.debit > 0 ? formatNum(entry.debit) : "-"}
                        </td>
                        <td className="p-3 text-right font-semibold">
                          {entry.credit > 0 ? formatNum(entry.credit) : "-"}
                        </td>
                        <td className="p-3 text-right font-bold bg-indigo-50/30 dark:bg-indigo-900/20">
                          {entry.runningBalance < 0
                            ? `(${formatNum(Math.abs(entry.runningBalance))})`
                            : formatNum(entry.runningBalance)}
                        </td>
                      </tr>
                    ))
                  )}

                  {/* FOOTER SALDO AKHIR */}
                  <tr className="bg-slate-800 dark:bg-slate-900 text-white">
                    <td
                      colSpan={3}
                      className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
                    >
                      Mutasi Berjalan &amp; Saldo Akhir
                    </td>
                    <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
                      Rp {formatNum(totalDebitMutasi)}
                    </td>
                    <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
                      Rp {formatNum(totalKreditMutasi)}
                    </td>
                    <td className="p-4 text-right font-black text-amber-400 text-lg">
                      Rp {formatNum(runningBalance)}
                    </td>
                  </tr>
                </>
              ) : (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                    <p className="font-bold text-lg text-slate-600 dark:text-slate-200">
                      Silakan pilih Akun (CoA) dari filter di atas.
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      Sistem akan mengkalkulasi saldo awal dan seluruh mutasi
                      jurnal yang terkait.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}