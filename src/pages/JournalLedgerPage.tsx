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

// // src/pages/JournalLedgerPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { BookOpen, Printer, Search, X } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type AccountOption = {
//   code: string;
//   name: string;
//   normal_balance: string;
// };

// type LedgerEntry = {
//   id: number;
//   journal_id: number;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     reference_no?: string | null;
//     description: string;
//   } | null;
// };

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const lastDayOfMonth = () => {
//   const now = new Date();
//   const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
//   return `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-${String(last.getDate()).padStart(2, "0")}`;
// };

// const formatNum = (n: number) => Math.round(n).toLocaleString("id-ID");
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function JournalLedgerPage() {
//   const [accounts, setAccounts] = useState<AccountOption[]>([]);
//   const [selectedAccountCode, setSelectedAccountCode] = useState("");
//   const [selectedAccount, setSelectedAccount] = useState<AccountOption | null>(
//     null
//   );
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(lastDayOfMonth());
//   const [entries, setEntries] = useState<LedgerEntry[]>([]);
//   const [beginningBalance, setBeginningBalance] = useState(0);

//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");

//   const fetchLedger = useCallback(
//     async (accCode = selectedAccountCode, sDate = startDate, eDate = endDate) => {
//       setLoading(true);
//       setErrorMsg("");
//       try {
//         const params: Record<string, string> = {
//           start_date: sDate,
//           end_date: eDate,
//         };
//         if (accCode) params.account_code = accCode;

//         const res = await api.get("/journals/ledger", { params });
//         const d = res.data?.data;
//         setAccounts(d?.accounts ?? []);
//         setSelectedAccount(d?.selectedAccount ?? null);
//         setEntries(d?.entries ?? []);
//         setBeginningBalance(Number(d?.beginningBalance ?? 0));
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat data Buku Besar."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     [selectedAccountCode, startDate, endDate]
//   );

//   useEffect(() => {
//     fetchLedger("", startDate, endDate);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchLedger(selectedAccountCode, startDate, endDate);
//   };

//   const handlePrint = () => {
//     if (!selectedAccount) {
//       setErrorMsg(
//         "Anda harus memilih salah satu Akun (CoA) terlebih dahulu untuk mencetak Buku Besar."
//       );
//       return;
//     }
//     window.print();
//   };

//   // Hitung running balance & total mutasi
//   let runningBalance = beginningBalance;
//   let totalDebitMutasi = 0;
//   let totalKreditMutasi = 0;

//   const computedEntries = entries.map((entry) => {
//     totalDebitMutasi += entry.debit;
//     totalKreditMutasi += entry.credit;

//     if (selectedAccount?.normal_balance === "K") {
//       runningBalance += entry.credit - entry.debit;
//     } else {
//       runningBalance += entry.debit - entry.credit;
//     }

//     return { ...entry, runningBalance };
//   });

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
//       {errorMsg && (
//         <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-3 rounded-lg text-sm font-medium flex justify-between print:hidden">
//           <span>{errorMsg}</span>
//           <button onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Buku Besar (General Ledger)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Lacak mutasi detail, saldo awal, dan saldo akhir per Akun (CoA)
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handlePrint}
//           className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
//         >
//           <Printer className="w-4 h-4" /> Cetak Buku Besar (PDF)
//         </button>
//       </div>

//       {/* FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
//         <form
//           onSubmit={handleSubmit}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold mb-1">
//               Pilih Akun (CoA)
//             </label>
//             <select
//               required
//               value={selectedAccountCode}
//               onChange={(e) => setSelectedAccountCode(e.target.value)}
//               className="w-full border border-indigo-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 rounded-lg p-2.5 font-semibold"
//             >
//               <option value="" disabled>
//                 -- Cari &amp; Pilih Akun --
//               </option>
//               {accounts.map((acc) => (
//                 <option key={acc.code} value={acc.code}>
//                   [{acc.code}] {acc.name} (Normal: {acc.normal_balance})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">Dari Tanggal</label>
//             <input
//               type="date"
//               required
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//             />
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               required
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2"
//           >
//             <Search className="w-4 h-4" /> Tampilkan
//           </button>
//         </form>
//       </div>

//       {/* TABEL BUKU BESAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-hidden">
//         {selectedAccount && (
//           <div className="p-5 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
//             <div>
//               <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase">
//                 [{selectedAccount.code}] {selectedAccount.name}
//               </h2>
//               <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
//                 Periode: {formatDate(startDate)} - {formatDate(endDate)}
//               </p>
//             </div>
//             <span className="hidden sm:inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800/30">
//               Pos Saldo Normal:{" "}
//               {selectedAccount.normal_balance === "D" ? "DEBET" : "KREDIT"}
//             </span>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse min-w-[900px]">
//             <thead className="bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
//               <tr>
//                 <th className="p-3 text-center w-28 font-bold border-r border-slate-300 dark:border-slate-600">
//                   Tanggal
//                 </th>
//                 <th className="p-3 text-left w-36 font-bold border-r border-slate-300 dark:border-slate-600">
//                   No. Referensi
//                 </th>
//                 <th className="p-3 text-left font-bold border-r border-slate-300 dark:border-slate-600">
//                   Keterangan / Uraian
//                 </th>
//                 <th className="p-3 text-right w-36 font-bold border-r border-slate-300 dark:border-slate-600">
//                   Debit (Rp)
//                 </th>
//                 <th className="p-3 text-right w-36 font-bold border-r border-slate-300 dark:border-slate-600">
//                   Kredit (Rp)
//                 </th>
//                 <th className="p-3 text-right w-44 font-black text-indigo-900 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30">
//                   Saldo Berjalan (Rp)
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     {Array.from({ length: 6 }).map((__, c) => (
//                       <td key={c} className="p-3">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : selectedAccount ? (
//                 <>
//                   {/* SALDO AWAL */}
//                   <tr className="bg-amber-50/50 dark:bg-amber-900/10 border-b border-slate-200 dark:border-slate-700">
//                     <td className="p-3 text-center font-medium text-slate-500">
//                       {formatDate(startDate)}
//                     </td>
//                     <td className="p-3 text-slate-400 italic">-</td>
//                     <td className="p-3 font-bold uppercase">
//                       Saldo Awal Sebelum Periode
//                     </td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right font-black bg-indigo-50/30 dark:bg-indigo-900/20">
//                       {formatNum(beginningBalance)}
//                     </td>
//                   </tr>

//                   {/* MUTASI */}
//                   {computedEntries.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         Tidak ada mutasi transaksi pada rentang tanggal ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     computedEntries.map((entry) => (
//                       <tr
//                         key={entry.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <td className="p-3 text-center font-medium">
//                           {formatDate(entry.journal?.date)}
//                         </td>
//                         <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400 text-xs">
//                           {entry.journal?.reference_no ||
//                             `JRN-${entry.journal_id}`}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {entry.journal?.description || "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.debit > 0 ? formatNum(entry.debit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.credit > 0 ? formatNum(entry.credit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold bg-indigo-50/30 dark:bg-indigo-900/20">
//                           {entry.runningBalance < 0
//                             ? `(${formatNum(Math.abs(entry.runningBalance))})`
//                             : formatNum(entry.runningBalance)}
//                         </td>
//                       </tr>
//                     ))
//                   )}

//                   {/* FOOTER SALDO AKHIR */}
//                   <tr className="bg-slate-800 dark:bg-slate-900 text-white">
//                     <td
//                       colSpan={3}
//                       className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
//                     >
//                       Mutasi Berjalan &amp; Saldo Akhir
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(totalDebitMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(totalKreditMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-black text-amber-400 text-lg">
//                       Rp {formatNum(runningBalance)}
//                     </td>
//                   </tr>
//                 </>
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-16 text-center">
//                     <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
//                     <p className="font-bold text-lg text-slate-600 dark:text-slate-200">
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

// // src/pages/JournalLedgerPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { BookOpen, Printer, Search, X, RotateCcw } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";
// import {
//   useTableColumnControls,
//   TextColumnHeader,
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type AccountOption = {
//   code: string;
//   name: string;
//   normal_balance: string;
// };

// type LedgerEntry = {
//   id: number;
//   journal_id: number;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     reference_no?: string | null;
//     description: string;
//   } | null;
// };

// type ComputedLedgerEntry = LedgerEntry & {
//   refLabel: string;
//   runningBalance: number;
// };

// type LedgerCache = {
//   accounts: AccountOption[];
//   selectedAccount: AccountOption | null;
//   entries: LedgerEntry[];
//   beginningBalance: number;
// };

// type LedgerTextCol = "ref" | "description";
// type LedgerSortCol =
//   | LedgerTextCol
//   | "date"
//   | "debit"
//   | "credit"
//   | "runningBalance";

// const LEDGER_TEXT_COLS: readonly LedgerTextCol[] = ["ref", "description"];

// const LEDGER_COL_LABELS: Record<LedgerSortCol, string> = {
//   date: "Tanggal",
//   ref: "No. Referensi",
//   description: "Keterangan / Uraian",
//   debit: "Debit (Rp)",
//   credit: "Kredit (Rp)",
//   runningBalance: "Saldo Berjalan (Rp)",
// };

// const CACHE_PREFIX = "bmp_journals_ledger_v1_";
// const buildCacheKey = (acc: string, s: string, e: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${s}_${e}`;

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const lastDayOfMonth = () => {
//   const now = new Date();
//   const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
//   return `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-${String(last.getDate()).padStart(2, "0")}`;
// };

// const formatNum = (n: number) => Math.round(n).toLocaleString("id-ID");
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function JournalLedgerPage() {
//   const defStart = firstDayOfMonth();
//   const defEnd = lastDayOfMonth();

//   const initialCacheRef = useRef<LedgerCache | null>(
//     readSwrCache<LedgerCache>(buildCacheKey("", defStart, defEnd))
//   );

//   const [accounts, setAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [selectedAccountCode, setSelectedAccountCode] = useState("");
//   const [selectedAccount, setSelectedAccount] = useState<AccountOption | null>(
//     () => initialCacheRef.current?.selectedAccount ?? null
//   );
//   const [startDate, setStartDate] = useState(defStart);
//   const [endDate, setEndDate] = useState(defEnd);
//   const [entries, setEntries] = useState<LedgerEntry[]>(
//     () => initialCacheRef.current?.entries ?? []
//   );
//   const [beginningBalance, setBeginningBalance] = useState<number>(
//     () => initialCacheRef.current?.beginningBalance ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [errorMsg, setErrorMsg] = useState("");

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
//   } = useTableColumnControls<LedgerTextCol, LedgerSortCol>(LEDGER_TEXT_COLS);

//   const fetchLedger = useCallback(
//     async (
//       accCode: string,
//       sDate: string,
//       eDate: string,
//       forceRefresh = false
//     ) => {
//       const key = buildCacheKey(accCode, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<LedgerCache>(key) : null;

//       if (cached) {
//         setAccounts(cached.accounts);
//         setSelectedAccount(cached.selectedAccount);
//         setEntries(cached.entries);
//         setBeginningBalance(cached.beginningBalance);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const params: Record<string, string | number> = {
//           start_date: sDate,
//           end_date: eDate,
//         };
//         if (accCode) params.account_code = accCode;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals/ledger", { params });
//         const d = res.data?.data;
//         const fresh: LedgerCache = {
//           accounts: d?.accounts ?? [],
//           selectedAccount: d?.selectedAccount ?? null,
//           entries: d?.entries ?? [],
//           beginningBalance: Number(d?.beginningBalance ?? 0),
//         };
//         setAccounts(fresh.accounts);
//         setSelectedAccount(fresh.selectedAccount);
//         setEntries(fresh.entries);
//         setBeginningBalance(fresh.beginningBalance);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat data Buku Besar."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchLedger("", defStart, defEnd, false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchLedger(selectedAccountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [selectedAccountCode, startDate, endDate, fetchLedger]);

//   // Kalkulasi running balance kronologis sebelum pencarian & pengurutan
//   const ledgerSummary = useMemo(() => {
//     let runningBalance = beginningBalance;
//     let totalDebitMutasi = 0;
//     let totalKreditMutasi = 0;

//     const computed: ComputedLedgerEntry[] = entries.map((entry) => {
//       const debit = Number(entry.debit ?? 0);
//       const credit = Number(entry.credit ?? 0);
//       totalDebitMutasi += debit;
//       totalKreditMutasi += credit;

//       if (selectedAccount?.normal_balance === "K") {
//         runningBalance += credit - debit;
//       } else {
//         runningBalance += debit - credit;
//       }

//       return {
//         ...entry,
//         debit,
//         credit,
//         refLabel: entry.journal?.reference_no || `JRN-${entry.journal_id}`,
//         runningBalance,
//       };
//     });

//     return {
//       computed,
//       totalDebitMutasi,
//       totalKreditMutasi,
//       endingBalance: runningBalance,
//     };
//   }, [entries, beginningBalance, selectedAccount?.normal_balance]);

//   const extractTextCol = useCallback(
//     (entry: ComputedLedgerEntry, col: LedgerTextCol): string => {
//       if (col === "ref") return entry.refLabel;
//       return entry.journal?.description || "";
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         ledgerSummary.computed,
//         LEDGER_TEXT_COLS,
//         extractTextCol
//       ),
//     [ledgerSummary.computed, extractTextCol]
//   );

//   const displayedEntries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = ledgerSummary.computed.filter((entry) => {
//       const desc = entry.journal?.description || "";

//       if (q !== "") {
//         const haystack = [
//           formatDate(entry.journal?.date),
//           entry.refLabel,
//           desc,
//           entry.debit > 0 ? String(entry.debit) : "",
//           entry.credit > 0 ? String(entry.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(entry.refLabel, columnFilters.ref))
//         return false;
//       if (!matchesTextColumnFilter(desc, columnFilters.description))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (
//         key === "debit" ||
//         key === "credit" ||
//         key === "runningBalance"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     ledgerSummary.computed,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSearch("");
//     resetAllColumnControls();
//     fetchLedger(selectedAccountCode, startDate, endDate, false);
//   };

//   const handlePrint = () => {
//     if (!selectedAccount) {
//       setErrorMsg(
//         "Anda harus memilih salah satu Akun (CoA) terlebih dahulu untuk mencetak Buku Besar."
//       );
//       return;
//     }
//     window.print();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between print:hidden">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Buku Besar (General Ledger)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Lacak mutasi detail, saldo awal, dan saldo akhir per Akun (CoA)
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handlePrint}
//           className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Printer className="w-4 h-4" /> Cetak Buku Besar (PDF)
//         </button>
//       </div>

//       {/* FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors">
//         <form
//           onSubmit={handleSubmit}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold mb-1">
//               Pilih Akun (CoA)
//             </label>
//             <select
//               required
//               value={selectedAccountCode}
//               onChange={(e) => setSelectedAccountCode(e.target.value)}
//               className="w-full border border-indigo-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold"
//             >
//               <option value="" disabled>
//                 -- Cari &amp; Pilih Akun --
//               </option>
//               {accounts.map((acc) => (
//                 <option key={acc.code} value={acc.code}>
//                   [{acc.code}] {acc.name} (Normal: {acc.normal_balance})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">Dari Tanggal</label>
//             <input
//               type="date"
//               required
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               required
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Search className="w-4 h-4" /> Tampilkan
//           </button>
//         </form>
//       </div>

//       {/* TABEL BUKU BESAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-hidden transition-colors">
//         {selectedAccount && (
//           <div className="p-5 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-4">
//             <div className="flex justify-between items-center gap-4">
//               <div>
//                 <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase">
//                   [{selectedAccount.code}] {selectedAccount.name}
//                 </h2>
//                 <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
//                   Periode: {formatDate(startDate)} - {formatDate(endDate)}
//                 </p>
//               </div>
//               <span className="hidden sm:inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800/30">
//                 Pos Saldo Normal:{" "}
//                 {selectedAccount.normal_balance === "D" ? "DEBET" : "KREDIT"}
//               </span>
//             </div>

//             {/* LIVE SEARCH 0ms + CHIP FILTER */}
//             <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2 print:hidden">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder="Cari no. referensi, keterangan/uraian, atau nominal (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-medium"
//                   />
//                   {search && (
//                     <button
//                       type="button"
//                       onClick={() => setSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyTableFilterOrSort && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSearch("");
//                       resetAllColumnControls();
//                     }}
//                     className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                   </button>
//                 )}
//               </div>

//               {!loading && (
//                 <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                   <span>
//                     Menampilkan{" "}
//                     <b className="text-slate-800 dark:text-white">
//                       {displayedEntries.length}
//                     </b>{" "}
//                     dari{" "}
//                     <b className="text-slate-800 dark:text-white">
//                       {ledgerSummary.computed.length}
//                     </b>{" "}
//                     mutasi jurnal
//                   </span>

//                   {hasAnyTableFilterOrSort && (
//                     <div className="flex flex-wrap items-center gap-1.5">
//                       {LEDGER_TEXT_COLS.map((col) => {
//                         const f = columnFilters[col];
//                         if (!f.text.trim() && !f.firstLetter) return null;
//                         return (
//                           <span
//                             key={col}
//                             className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                           >
//                             {LEDGER_COL_LABELS[col]}:
//                             {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                             {f.firstLetter && f.text.trim() && " +"}
//                             {f.text.trim() && ` "${f.text.trim()}"`}
//                             <button
//                               type="button"
//                               onClick={() => resetColumnFilter(col)}
//                               className="hover:text-red-500"
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         );
//                       })}
//                       {sortConfig && (
//                         <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                           Urut: {LEDGER_COL_LABELS[sortConfig.key]} (
//                           {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                           <button
//                             type="button"
//                             onClick={() => setSortConfig(null)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse min-w-[900px]">
//             <thead className="bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
//               <tr>
//                 <th className="p-3 w-32 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-3 w-44 border-r border-slate-300 dark:border-slate-600">
//                   <TextColumnHeader
//                     label="No. Referensi"
//                     colKey="ref"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.ref}
//                     isOpen={openFilterCol?.key === "ref"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-3 border-r border-slate-300 dark:border-slate-600">
//                   <TextColumnHeader
//                     label="Keterangan / Uraian"
//                     colKey="description"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.description}
//                     isOpen={openFilterCol?.key === "description"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label="Debit (Rp)"
//                     colKey="debit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label="Kredit (Rp)"
//                     colKey="credit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-3 w-44 text-indigo-900 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30">
//                   <NumericColumnHeader
//                     label="Saldo Berjalan (Rp)"
//                     colKey="runningBalance"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     {Array.from({ length: 6 }).map((__, c) => (
//                       <td key={c} className="p-3">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : selectedAccount ? (
//                 <>
//                   {/* SALDO AWAL */}
//                   <tr className="bg-amber-50/50 dark:bg-amber-900/10 border-b border-slate-200 dark:border-slate-700">
//                     <td className="p-3 text-center font-medium text-slate-500">
//                       {formatDate(startDate)}
//                     </td>
//                     <td className="p-3 text-slate-400 italic">-</td>
//                     <td className="p-3 font-bold uppercase">
//                       Saldo Awal Sebelum Periode
//                     </td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right font-black bg-indigo-50/30 dark:bg-indigo-900/20">
//                       {formatNum(beginningBalance)}
//                     </td>
//                   </tr>

//                   {/* MUTASI */}
//                   {displayedEntries.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         {hasAnyTableFilterOrSort
//                           ? "Tidak ada mutasi jurnal yang cocok dengan pencarian atau filter."
//                           : "Tidak ada mutasi transaksi pada rentang tanggal ini."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedEntries.map((entry) => (
//                       <tr
//                         key={entry.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-center font-medium">
//                           {formatDate(entry.journal?.date)}
//                         </td>
//                         <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400 text-xs">
//                           {entry.refLabel}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {entry.journal?.description || "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.debit > 0 ? formatNum(entry.debit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.credit > 0 ? formatNum(entry.credit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold bg-indigo-50/30 dark:bg-indigo-900/20">
//                           {entry.runningBalance < 0
//                             ? `(${formatNum(Math.abs(entry.runningBalance))})`
//                             : formatNum(entry.runningBalance)}
//                         </td>
//                       </tr>
//                     ))
//                   )}

//                   {/* FOOTER SALDO AKHIR */}
//                   <tr className="bg-slate-800 dark:bg-slate-900 text-white">
//                     <td
//                       colSpan={3}
//                       className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
//                     >
//                       Mutasi Berjalan &amp; Saldo Akhir (Periode)
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(ledgerSummary.totalDebitMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(ledgerSummary.totalKreditMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-black text-amber-400 text-lg">
//                       Rp {formatNum(ledgerSummary.endingBalance)}
//                     </td>
//                   </tr>
//                 </>
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-16 text-center">
//                     <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
//                     <p className="font-bold text-lg text-slate-600 dark:text-slate-200">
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

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={LEDGER_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />
//     </div>
//   );
// }

// // src/pages/JournalLedgerPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { BookOpen, Printer, Search, X, RotateCcw } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";
// import {
//   useTableColumnControls,
//   TextColumnHeader,
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type AccountOption = {
//   code: string;
//   name: string;
//   normal_balance: string;
// };

// type LedgerEntry = {
//   id: number;
//   journal_id: number;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     reference_no?: string | null;
//     description: string;
//   } | null;
// };

// type ComputedLedgerEntry = LedgerEntry & {
//   refLabel: string;
//   runningBalance: number;
// };

// type LedgerCache = {
//   accounts: AccountOption[];
//   selectedAccount: AccountOption | null;
//   entries: LedgerEntry[];
//   beginningBalance: number;
// };

// type LedgerTextCol = "ref" | "description";
// type LedgerSortCol =
//   | LedgerTextCol
//   | "date"
//   | "debit"
//   | "credit"
//   | "runningBalance";

// const LEDGER_TEXT_COLS: readonly LedgerTextCol[] = ["ref", "description"];

// const LEDGER_COL_LABELS: Record<LedgerSortCol, string> = {
//   date: "Tanggal",
//   ref: "No. Referensi",
//   description: "Keterangan / Uraian",
//   debit: "Debit (Rp)",
//   credit: "Kredit (Rp)",
//   runningBalance: "Saldo Berjalan (Rp)",
// };

// const CACHE_PREFIX = "bmp_journals_ledger_v1_";
// const buildCacheKey = (acc: string, s: string, e: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${s}_${e}`;

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const lastDayOfMonth = () => {
//   const now = new Date();
//   const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
//   return `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-${String(last.getDate()).padStart(2, "0")}`;
// };

// const formatNum = (n: number) => Math.round(n).toLocaleString("id-ID");
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildGeneralLedgerHtml = (params: {
//   account: AccountOption;
//   startDate: string;
//   endDate: string;
//   beginningBalance: number;
//   entries: ComputedLedgerEntry[];
//   totalDebitMutasi: number;
//   totalKreditMutasi: number;
//   endingBalance: number;
// }): string => {
//   const {
//     account,
//     startDate,
//     endDate,
//     beginningBalance,
//     entries,
//     totalDebitMutasi,
//     totalKreditMutasi,
//     endingBalance,
//   } = params;

//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const normalPosLabel = account.normal_balance === "D" ? "DEBET" : "KREDIT";

//   const formatBal = (val: number) =>
//     val < 0 ? `(${formatNum(Math.abs(val))})` : formatNum(val);

//   const rowsHtml =
//     entries.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px; color: #64748b;">Tidak ada mutasi transaksi pada rentang tanggal ini.</td></tr>`
//       : entries
//           .map(
//             (entry) => `
//               <tr>
//                 <td class="center">${escapeHtml(
//                   formatDate(entry.journal?.date)
//                 )}</td>
//                 <td class="bold font-mono text-indigo">${escapeHtml(
//                   entry.refLabel
//                 )}</td>
//                 <td>${escapeHtml(entry.journal?.description || "-")}</td>
//                 <td class="right">${
//                   entry.debit > 0 ? escapeHtml(formatNum(entry.debit)) : "-"
//                 }</td>
//                 <td class="right">${
//                   entry.credit > 0 ? escapeHtml(formatNum(entry.credit)) : "-"
//                 }</td>
//                 <td class="right bold col-bal">${escapeHtml(
//                   formatBal(entry.runningBalance)
//                 )}</td>
//               </tr>`
//           )
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Buku Besar [${escapeHtml(account.code)}] ${escapeHtml(
//     account.name
//   )}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #312e81; padding-bottom: 8px; margin-bottom: 12px; }
//     .company-name { font-size: 16px; font-weight: bold; color: #312e81; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .doc-title { font-size: 14px; font-weight: bold; text-align: right; color: #0f172a; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 2px; text-align: right; }
//     .account-bar { display: flex; justify-content: space-between; align-items: center; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; }
//     .account-title { font-size: 13px; font-weight: bold; text-transform: uppercase; color: #0f172a; }
//     .account-period { font-size: 10.5px; color: #475569; margin-top: 2px; }
//     .badge-normal { background-color: #e0e7ff; color: #3730a3; border: 1px solid #c7d2fe; padding: 4px 10px; border-radius: 999px; font-size: 10px; font-weight: bold; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
//     thead th { background-color: #e2e8f0; font-size: 10px; font-weight: bold; color: #1e293b; }
//     thead th.th-bal { background-color: #e0e7ff; color: #312e81; }
//     .opening-row { background-color: #fffbeb; }
//     .col-bal { background-color: #eef2ff; }
//     tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
//     tfoot td { border-color: #334155; padding: 8px; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .text-indigo { color: #4338ca; }
//     .text-emerald { color: #34d399; }
//     .text-amber { color: #fbbf24; font-size: 12px; }
//     .text-muted { color: #64748b; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">Sistem Informasi Akuntansi &amp; Keuangan</div>
//     </div>
//     <div>
//       <div class="doc-title">BUKU BESAR (GENERAL LEDGER)</div>
//       <div class="print-meta">Dicetak pada: ${escapeHtml(printedAt)}</div>
//     </div>
//   </div>

//   <div class="account-bar">
//     <div>
//       <div class="account-title">[${escapeHtml(account.code)}] ${escapeHtml(
//     account.name
//   )}</div>
//       <div class="account-period">Periode: ${escapeHtml(
//         formatDate(startDate)
//       )} - ${escapeHtml(formatDate(endDate))}</div>
//     </div>
//     <span class="badge-normal">Pos Saldo Normal: ${normalPosLabel}</span>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 90px;" class="center">Tanggal</th>
//         <th style="width: 135px;">No. Referensi</th>
//         <th>Keterangan / Uraian</th>
//         <th style="width: 115px;" class="right">Debit (Rp)</th>
//         <th style="width: 115px;" class="right">Kredit (Rp)</th>
//         <th style="width: 135px;" class="right th-bal">Saldo Berjalan (Rp)</th>
//       </tr>
//     </thead>
//     <tbody>
//       <tr class="opening-row">
//         <td class="center text-muted">${escapeHtml(formatDate(startDate))}</td>
//         <td class="text-muted">-</td>
//         <td class="bold" style="text-transform: uppercase;">Saldo Awal Sebelum Periode</td>
//         <td class="right text-muted">-</td>
//         <td class="right text-muted">-</td>
//         <td class="right bold col-bal">${escapeHtml(
//           formatBal(beginningBalance)
//         )}</td>
//       </tr>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="3" class="right" style="text-transform: uppercase; letter-spacing: 0.5px;">Mutasi Berjalan &amp; Saldo Akhir (Periode)</td>
//         <td class="right text-emerald">Rp ${escapeHtml(
//           formatNum(totalDebitMutasi)
//         )}</td>
//         <td class="right text-emerald">Rp ${escapeHtml(
//           formatNum(totalKreditMutasi)
//         )}</td>
//         <td class="right text-amber">Rp ${escapeHtml(
//           formatBal(endingBalance)
//         )}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printGeneralLedgerDirect = (params: {
//   account: AccountOption;
//   startDate: string;
//   endDate: string;
//   beginningBalance: number;
//   entries: ComputedLedgerEntry[];
//   totalDebitMutasi: number;
//   totalKreditMutasi: number;
//   endingBalance: number;
// }) => {
//   const html = buildGeneralLedgerHtml(params);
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
//   document.title = `Buku_Besar_${params.account.code}_${params.startDate}_${params.endDate}`;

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

// export default function JournalLedgerPage() {
//   const defStart = firstDayOfMonth();
//   const defEnd = lastDayOfMonth();

//   const initialCacheRef = useRef<LedgerCache | null>(
//     readSwrCache<LedgerCache>(buildCacheKey("", defStart, defEnd))
//   );

//   const [accounts, setAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [selectedAccountCode, setSelectedAccountCode] = useState("");
//   const [selectedAccount, setSelectedAccount] = useState<AccountOption | null>(
//     () => initialCacheRef.current?.selectedAccount ?? null
//   );
//   const [startDate, setStartDate] = useState(defStart);
//   const [endDate, setEndDate] = useState(defEnd);
//   const [entries, setEntries] = useState<LedgerEntry[]>(
//     () => initialCacheRef.current?.entries ?? []
//   );
//   const [beginningBalance, setBeginningBalance] = useState<number>(
//     () => initialCacheRef.current?.beginningBalance ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [errorMsg, setErrorMsg] = useState("");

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
//   } = useTableColumnControls<LedgerTextCol, LedgerSortCol>(LEDGER_TEXT_COLS);

//   const fetchLedger = useCallback(
//     async (
//       accCode: string,
//       sDate: string,
//       eDate: string,
//       forceRefresh = false
//     ) => {
//       const key = buildCacheKey(accCode, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<LedgerCache>(key) : null;

//       if (cached) {
//         setAccounts(cached.accounts);
//         setSelectedAccount(cached.selectedAccount);
//         setEntries(cached.entries);
//         setBeginningBalance(cached.beginningBalance);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const params: Record<string, string | number> = {
//           start_date: sDate,
//           end_date: eDate,
//         };
//         if (accCode) params.account_code = accCode;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals/ledger", { params });
//         const d = res.data?.data;
//         const fresh: LedgerCache = {
//           accounts: d?.accounts ?? [],
//           selectedAccount: d?.selectedAccount ?? null,
//           entries: d?.entries ?? [],
//           beginningBalance: Number(d?.beginningBalance ?? 0),
//         };
//         setAccounts(fresh.accounts);
//         setSelectedAccount(fresh.selectedAccount);
//         setEntries(fresh.entries);
//         setBeginningBalance(fresh.beginningBalance);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat data Buku Besar."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchLedger("", defStart, defEnd, false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchLedger(selectedAccountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [selectedAccountCode, startDate, endDate, fetchLedger]);

//   // Kalkulasi running balance kronologis sebelum pencarian & pengurutan
//   const ledgerSummary = useMemo(() => {
//     let runningBalance = beginningBalance;
//     let totalDebitMutasi = 0;
//     let totalKreditMutasi = 0;

//     const computed: ComputedLedgerEntry[] = entries.map((entry) => {
//       const debit = Number(entry.debit ?? 0);
//       const credit = Number(entry.credit ?? 0);
//       totalDebitMutasi += debit;
//       totalKreditMutasi += credit;

//       if (selectedAccount?.normal_balance === "K") {
//         runningBalance += credit - debit;
//       } else {
//         runningBalance += debit - credit;
//       }

//       return {
//         ...entry,
//         debit,
//         credit,
//         refLabel: entry.journal?.reference_no || `JRN-${entry.journal_id}`,
//         runningBalance,
//       };
//     });

//     return {
//       computed,
//       totalDebitMutasi,
//       totalKreditMutasi,
//       endingBalance: runningBalance,
//     };
//   }, [entries, beginningBalance, selectedAccount?.normal_balance]);

//   const extractTextCol = useCallback(
//     (entry: ComputedLedgerEntry, col: LedgerTextCol): string => {
//       if (col === "ref") return entry.refLabel;
//       return entry.journal?.description || "";
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         ledgerSummary.computed,
//         LEDGER_TEXT_COLS,
//         extractTextCol
//       ),
//     [ledgerSummary.computed, extractTextCol]
//   );

//   const displayedEntries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = ledgerSummary.computed.filter((entry) => {
//       const desc = entry.journal?.description || "";

//       if (q !== "") {
//         const haystack = [
//           formatDate(entry.journal?.date),
//           entry.refLabel,
//           desc,
//           entry.debit > 0 ? String(entry.debit) : "",
//           entry.credit > 0 ? String(entry.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(entry.refLabel, columnFilters.ref))
//         return false;
//       if (!matchesTextColumnFilter(desc, columnFilters.description))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (
//         key === "debit" ||
//         key === "credit" ||
//         key === "runningBalance"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     ledgerSummary.computed,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSearch("");
//     resetAllColumnControls();
//     fetchLedger(selectedAccountCode, startDate, endDate, false);
//   };

//   const handlePrint = () => {
//     if (!selectedAccount) {
//       setErrorMsg(
//         "Anda harus memilih salah satu Akun (CoA) terlebih dahulu untuk mencetak Buku Besar."
//       );
//       return;
//     }
//     setErrorMsg("");
//     printGeneralLedgerDirect({
//       account: selectedAccount,
//       startDate,
//       endDate,
//       beginningBalance,
//       entries: displayedEntries,
//       totalDebitMutasi: ledgerSummary.totalDebitMutasi,
//       totalKreditMutasi: ledgerSummary.totalKreditMutasi,
//       endingBalance: ledgerSummary.endingBalance,
//     });
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             Buku Besar (General Ledger)
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Lacak mutasi detail, saldo awal, dan saldo akhir per Akun (CoA)
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handlePrint}
//           className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Printer className="w-4 h-4" /> Cetak Buku Besar (PDF)
//         </button>
//       </div>

//       {/* FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//         <form
//           onSubmit={handleSubmit}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold mb-1">
//               Pilih Akun (CoA)
//             </label>
//             <select
//               required
//               value={selectedAccountCode}
//               onChange={(e) => setSelectedAccountCode(e.target.value)}
//               className="w-full border border-indigo-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold"
//             >
//               <option value="" disabled>
//                 -- Cari &amp; Pilih Akun --
//               </option>
//               {accounts.map((acc) => (
//                 <option key={acc.code} value={acc.code}>
//                   [{acc.code}] {acc.name} (Normal: {acc.normal_balance})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">Dari Tanggal</label>
//             <input
//               type="date"
//               required
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               required
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Search className="w-4 h-4" /> Tampilkan
//           </button>
//         </form>
//       </div>

//       {/* TABEL BUKU BESAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-hidden transition-colors">
//         {selectedAccount && (
//           <div className="p-5 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-4">
//             <div className="flex justify-between items-center gap-4">
//               <div>
//                 <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase">
//                   [{selectedAccount.code}] {selectedAccount.name}
//                 </h2>
//                 <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
//                   Periode: {formatDate(startDate)} - {formatDate(endDate)}
//                 </p>
//               </div>
//               <span className="hidden sm:inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800/30">
//                 Pos Saldo Normal:{" "}
//                 {selectedAccount.normal_balance === "D" ? "DEBET" : "KREDIT"}
//               </span>
//             </div>

//             {/* LIVE SEARCH 0ms + CHIP FILTER */}
//             <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder="Cari no. referensi, keterangan/uraian, atau nominal (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-medium"
//                   />
//                   {search && (
//                     <button
//                       type="button"
//                       onClick={() => setSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyTableFilterOrSort && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSearch("");
//                       resetAllColumnControls();
//                     }}
//                     className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                   </button>
//                 )}
//               </div>

//               {!loading && (
//                 <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                   <span>
//                     Menampilkan{" "}
//                     <b className="text-slate-800 dark:text-white">
//                       {displayedEntries.length}
//                     </b>{" "}
//                     dari{" "}
//                     <b className="text-slate-800 dark:text-white">
//                       {ledgerSummary.computed.length}
//                     </b>{" "}
//                     mutasi jurnal
//                   </span>

//                   {hasAnyTableFilterOrSort && (
//                     <div className="flex flex-wrap items-center gap-1.5">
//                       {LEDGER_TEXT_COLS.map((col) => {
//                         const f = columnFilters[col];
//                         if (!f.text.trim() && !f.firstLetter) return null;
//                         return (
//                           <span
//                             key={col}
//                             className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                           >
//                             {LEDGER_COL_LABELS[col]}:
//                             {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                             {f.firstLetter && f.text.trim() && " +"}
//                             {f.text.trim() && ` "${f.text.trim()}"`}
//                             <button
//                               type="button"
//                               onClick={() => resetColumnFilter(col)}
//                               className="hover:text-red-500"
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         );
//                       })}
//                       {sortConfig && (
//                         <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                           Urut: {LEDGER_COL_LABELS[sortConfig.key]} (
//                           {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                           <button
//                             type="button"
//                             onClick={() => setSortConfig(null)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse min-w-[900px]">
//             <thead className="bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
//               <tr>
//                 <th className="p-3 w-32 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-3 w-44 border-r border-slate-300 dark:border-slate-600">
//                   <TextColumnHeader
//                     label="No. Referensi"
//                     colKey="ref"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.ref}
//                     isOpen={openFilterCol?.key === "ref"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-3 border-r border-slate-300 dark:border-slate-600">
//                   <TextColumnHeader
//                     label="Keterangan / Uraian"
//                     colKey="description"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.description}
//                     isOpen={openFilterCol?.key === "description"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label="Debit (Rp)"
//                     colKey="debit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label="Kredit (Rp)"
//                     colKey="credit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-3 w-44 text-indigo-900 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30">
//                   <NumericColumnHeader
//                     label="Saldo Berjalan (Rp)"
//                     colKey="runningBalance"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     {Array.from({ length: 6 }).map((__, c) => (
//                       <td key={c} className="p-3">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : selectedAccount ? (
//                 <>
//                   {/* SALDO AWAL */}
//                   <tr className="bg-amber-50/50 dark:bg-amber-900/10 border-b border-slate-200 dark:border-slate-700">
//                     <td className="p-3 text-center font-medium text-slate-500">
//                       {formatDate(startDate)}
//                     </td>
//                     <td className="p-3 text-slate-400 italic">-</td>
//                     <td className="p-3 font-bold uppercase">
//                       Saldo Awal Sebelum Periode
//                     </td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right font-black bg-indigo-50/30 dark:bg-indigo-900/20">
//                       {formatNum(beginningBalance)}
//                     </td>
//                   </tr>

//                   {/* MUTASI */}
//                   {displayedEntries.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         {hasAnyTableFilterOrSort
//                           ? "Tidak ada mutasi jurnal yang cocok dengan pencarian atau filter."
//                           : "Tidak ada mutasi transaksi pada rentang tanggal ini."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedEntries.map((entry) => (
//                       <tr
//                         key={entry.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-center font-medium">
//                           {formatDate(entry.journal?.date)}
//                         </td>
//                         <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400 text-xs">
//                           {entry.refLabel}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {entry.journal?.description || "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.debit > 0 ? formatNum(entry.debit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.credit > 0 ? formatNum(entry.credit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold bg-indigo-50/30 dark:bg-indigo-900/20">
//                           {entry.runningBalance < 0
//                             ? `(${formatNum(Math.abs(entry.runningBalance))})`
//                             : formatNum(entry.runningBalance)}
//                         </td>
//                       </tr>
//                     ))
//                   )}

//                   {/* FOOTER SALDO AKHIR */}
//                   <tr className="bg-slate-800 dark:bg-slate-900 text-white">
//                     <td
//                       colSpan={3}
//                       className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
//                     >
//                       Mutasi Berjalan &amp; Saldo Akhir (Periode)
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(ledgerSummary.totalDebitMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(ledgerSummary.totalKreditMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-black text-amber-400 text-lg">
//                       Rp {formatNum(ledgerSummary.endingBalance)}
//                     </td>
//                   </tr>
//                 </>
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-16 text-center">
//                     <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
//                     <p className="font-bold text-lg text-slate-600 dark:text-slate-200">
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

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={LEDGER_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />
//     </div>
//   );
// }

// // src/pages/JournalLedgerPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import { BookOpen, Printer, Search, X, RotateCcw } from "lucide-react";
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type AccountOption = {
//   code: string;
//   name: string;
//   normal_balance: string;
// };

// type LedgerEntry = {
//   id: number;
//   journal_id: number;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     reference_no?: string | null;
//     description: string;
//   } | null;
// };

// type ComputedLedgerEntry = LedgerEntry & {
//   refLabel: string;
//   runningBalance: number;
// };

// type LedgerCache = {
//   accounts: AccountOption[];
//   selectedAccount: AccountOption | null;
//   entries: LedgerEntry[];
//   beginningBalance: number;
// };

// type LedgerPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   printSub: string;
//   printDocTitle: string;
//   printedAt: string;
//   periodLabel: string;
//   normalPosLabel: string;
//   posDebit: string;
//   posCredit: string;
//   colDate: string;
//   colRef: string;
//   colDesc: string;
//   colDebit: string;
//   colCredit: string;
//   colRunningBal: string;
//   openingBalance: string;
//   empty: string;
//   footerTotal: string;
// };

// type LedgerTextCol = "ref" | "description";
// type LedgerSortCol =
//   | LedgerTextCol
//   | "date"
//   | "debit"
//   | "credit"
//   | "runningBalance";

// const LEDGER_TEXT_COLS: readonly LedgerTextCol[] = ["ref", "description"];

// const CACHE_PREFIX = "bmp_journals_ledger_v1_";
// const buildCacheKey = (acc: string, s: string, e: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${s}_${e}`;

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const lastDayOfMonth = () => {
//   const now = new Date();
//   const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
//   return `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-${String(last.getDate()).padStart(2, "0")}`;
// };

// const formatNum = (n: number) => Math.round(n).toLocaleString("id-ID");

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildGeneralLedgerHtml = (params: {
//   account: AccountOption;
//   startDate: string;
//   endDate: string;
//   beginningBalance: number;
//   entries: ComputedLedgerEntry[];
//   totalDebitMutasi: number;
//   totalKreditMutasi: number;
//   endingBalance: number;
//   labels: LedgerPrintLabels;
// }): string => {
//   const {
//     account,
//     startDate,
//     endDate,
//     beginningBalance,
//     entries,
//     totalDebitMutasi,
//     totalKreditMutasi,
//     endingBalance,
//     labels,
//   } = params;

//   const fmtDate = (s?: string) =>
//     s ? new Date(s).toLocaleDateString(labels.dateLocale) : "-";

//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const normalPosLabel =
//     account.normal_balance === "D" ? labels.posDebit : labels.posCredit;

//   const formatBal = (val: number) =>
//     val < 0 ? `(${formatNum(Math.abs(val))})` : formatNum(val);

//   const rowsHtml =
//     entries.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px; color: #64748b;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : entries
//           .map(
//             (entry) => `
//               <tr>
//                 <td class="center">${escapeHtml(
//                   fmtDate(entry.journal?.date)
//                 )}</td>
//                 <td class="bold font-mono text-indigo">${escapeHtml(
//                   entry.refLabel
//                 )}</td>
//                 <td>${escapeHtml(entry.journal?.description || "-")}</td>
//                 <td class="right">${
//                   entry.debit > 0 ? escapeHtml(formatNum(entry.debit)) : "-"
//                 }</td>
//                 <td class="right">${
//                   entry.credit > 0 ? escapeHtml(formatNum(entry.credit)) : "-"
//                 }</td>
//                 <td class="right bold col-bal">${escapeHtml(
//                   formatBal(entry.runningBalance)
//                 )}</td>
//               </tr>`
//           )
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(labels.printDocTitle)} [${escapeHtml(
//     account.code
//   )}] ${escapeHtml(account.name)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #312e81; padding-bottom: 8px; margin-bottom: 12px; }
//     .company-name { font-size: 16px; font-weight: bold; color: #312e81; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .doc-title { font-size: 14px; font-weight: bold; text-align: right; color: #0f172a; }
//     .print-meta { font-size: 10px; color: #64748b; margin-top: 2px; text-align: right; }
//     .account-bar { display: flex; justify-content: space-between; align-items: center; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; }
//     .account-title { font-size: 13px; font-weight: bold; text-transform: uppercase; color: #0f172a; }
//     .account-period { font-size: 10.5px; color: #475569; margin-top: 2px; }
//     .badge-normal { background-color: #e0e7ff; color: #3730a3; border: 1px solid #c7d2fe; padding: 4px 10px; border-radius: 999px; font-size: 10px; font-weight: bold; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
//     thead th { background-color: #e2e8f0; font-size: 10px; font-weight: bold; color: #1e293b; }
//     thead th.th-bal { background-color: #e0e7ff; color: #312e81; }
//     .opening-row { background-color: #fffbeb; }
//     .col-bal { background-color: #eef2ff; }
//     tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
//     tfoot td { border-color: #334155; padding: 8px; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .text-indigo { color: #4338ca; }
//     .text-emerald { color: #34d399; }
//     .text-amber { color: #fbbf24; font-size: 12px; }
//     .text-muted { color: #64748b; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">${escapeHtml(labels.printSub)}</div>
//     </div>
//     <div>
//       <div class="doc-title">${escapeHtml(labels.printDocTitle)}</div>
//       <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//     </div>
//   </div>

//   <div class="account-bar">
//     <div>
//       <div class="account-title">[${escapeHtml(account.code)}] ${escapeHtml(
//     account.name
//   )}</div>
//       <div class="account-period">${escapeHtml(
//         labels.periodLabel
//       )} ${escapeHtml(fmtDate(startDate))} - ${escapeHtml(
//     fmtDate(endDate)
//   )}</div>
//     </div>
//     <span class="badge-normal">${escapeHtml(
//       labels.normalPosLabel
//     )} ${escapeHtml(normalPosLabel)}</span>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 90px;" class="center">${escapeHtml(
//           labels.colDate
//         )}</th>
//         <th style="width: 135px;">${escapeHtml(labels.colRef)}</th>
//         <th>${escapeHtml(labels.colDesc)}</th>
//         <th style="width: 115px;" class="right">${escapeHtml(
//           labels.colDebit
//         )}</th>
//         <th style="width: 115px;" class="right">${escapeHtml(
//           labels.colCredit
//         )}</th>
//         <th style="width: 135px;" class="right th-bal">${escapeHtml(
//           labels.colRunningBal
//         )}</th>
//       </tr>
//     </thead>
//     <tbody>
//       <tr class="opening-row">
//         <td class="center text-muted">${escapeHtml(fmtDate(startDate))}</td>
//         <td class="text-muted">-</td>
//         <td class="bold" style="text-transform: uppercase;">${escapeHtml(
//           labels.openingBalance
//         )}</td>
//         <td class="right text-muted">-</td>
//         <td class="right text-muted">-</td>
//         <td class="right bold col-bal">${escapeHtml(
//           formatBal(beginningBalance)
//         )}</td>
//       </tr>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="3" class="right" style="text-transform: uppercase; letter-spacing: 0.5px;">${escapeHtml(
//           labels.footerTotal
//         )}</td>
//         <td class="right text-emerald">Rp ${escapeHtml(
//           formatNum(totalDebitMutasi)
//         )}</td>
//         <td class="right text-emerald">Rp ${escapeHtml(
//           formatNum(totalKreditMutasi)
//         )}</td>
//         <td class="right text-amber">Rp ${escapeHtml(
//           formatBal(endingBalance)
//         )}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printGeneralLedgerDirect = (params: {
//   account: AccountOption;
//   startDate: string;
//   endDate: string;
//   beginningBalance: number;
//   entries: ComputedLedgerEntry[];
//   totalDebitMutasi: number;
//   totalKreditMutasi: number;
//   endingBalance: number;
//   labels: LedgerPrintLabels;
// }) => {
//   const html = buildGeneralLedgerHtml(params);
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
//   document.title = `Buku_Besar_${params.account.code}_${params.startDate}_${params.endDate}`;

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

// export default function JournalLedgerPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<LedgerSortCol, string>>(
//     () => ({
//       date: t("ledger.colDate"),
//       ref: t("ledger.colRef"),
//       description: t("ledger.colDesc"),
//       debit: t("ledger.colDebit"),
//       credit: t("ledger.colCredit"),
//       runningBalance: t("ledger.colRunningBal"),
//     }),
//     [t]
//   );

//   const defStart = firstDayOfMonth();
//   const defEnd = lastDayOfMonth();

//   const initialCacheRef = useRef<LedgerCache | null>(
//     readSwrCache<LedgerCache>(buildCacheKey("", defStart, defEnd))
//   );

//   const [accounts, setAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [selectedAccountCode, setSelectedAccountCode] = useState("");
//   const [selectedAccount, setSelectedAccount] = useState<AccountOption | null>(
//     () => initialCacheRef.current?.selectedAccount ?? null
//   );
//   const [startDate, setStartDate] = useState(defStart);
//   const [endDate, setEndDate] = useState(defEnd);
//   const [entries, setEntries] = useState<LedgerEntry[]>(
//     () => initialCacheRef.current?.entries ?? []
//   );
//   const [beginningBalance, setBeginningBalance] = useState<number>(
//     () => initialCacheRef.current?.beginningBalance ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [errorMsg, setErrorMsg] = useState("");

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
//   } = useTableColumnControls<LedgerTextCol, LedgerSortCol>(LEDGER_TEXT_COLS);

//   const fetchLedger = useCallback(
//     async (
//       accCode: string,
//       sDate: string,
//       eDate: string,
//       forceRefresh = false
//     ) => {
//       const key = buildCacheKey(accCode, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<LedgerCache>(key) : null;

//       if (cached) {
//         setAccounts(cached.accounts);
//         setSelectedAccount(cached.selectedAccount);
//         setEntries(cached.entries);
//         setBeginningBalance(cached.beginningBalance);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const params: Record<string, string | number> = {
//           start_date: sDate,
//           end_date: eDate,
//         };
//         if (accCode) params.account_code = accCode;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals/ledger", { params });
//         const d = res.data?.data;
//         const fresh: LedgerCache = {
//           accounts: d?.accounts ?? [],
//           selectedAccount: d?.selectedAccount ?? null,
//           entries: d?.entries ?? [],
//           beginningBalance: Number(d?.beginningBalance ?? 0),
//         };
//         setAccounts(fresh.accounts);
//         setSelectedAccount(fresh.selectedAccount);
//         setEntries(fresh.entries);
//         setBeginningBalance(fresh.beginningBalance);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, t("ledger.errLoad")));
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchLedger("", defStart, defEnd, false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchLedger(selectedAccountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [selectedAccountCode, startDate, endDate, fetchLedger]);

//   const ledgerSummary = useMemo(() => {
//     let runningBalance = beginningBalance;
//     let totalDebitMutasi = 0;
//     let totalKreditMutasi = 0;

//     const computed: ComputedLedgerEntry[] = entries.map((entry) => {
//       const debit = Number(entry.debit ?? 0);
//       const credit = Number(entry.credit ?? 0);
//       totalDebitMutasi += debit;
//       totalKreditMutasi += credit;

//       if (selectedAccount?.normal_balance === "K") {
//         runningBalance += credit - debit;
//       } else {
//         runningBalance += debit - credit;
//       }

//       return {
//         ...entry,
//         debit,
//         credit,
//         refLabel: entry.journal?.reference_no || `JRN-${entry.journal_id}`,
//         runningBalance,
//       };
//     });

//     return {
//       computed,
//       totalDebitMutasi,
//       totalKreditMutasi,
//       endingBalance: runningBalance,
//     };
//   }, [entries, beginningBalance, selectedAccount?.normal_balance]);

//   const extractTextCol = useCallback(
//     (entry: ComputedLedgerEntry, col: LedgerTextCol): string => {
//       if (col === "ref") return entry.refLabel;
//       return entry.journal?.description || "";
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         ledgerSummary.computed,
//         LEDGER_TEXT_COLS,
//         extractTextCol
//       ),
//     [ledgerSummary.computed, extractTextCol]
//   );

//   const displayedEntries = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = ledgerSummary.computed.filter((entry) => {
//       const desc = entry.journal?.description || "";

//       if (q !== "") {
//         const haystack = [
//           formatDate(entry.journal?.date),
//           entry.refLabel,
//           desc,
//           entry.debit > 0 ? String(entry.debit) : "",
//           entry.credit > 0 ? String(entry.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(entry.refLabel, columnFilters.ref))
//         return false;
//       if (!matchesTextColumnFilter(desc, columnFilters.description))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (
//         key === "debit" ||
//         key === "credit" ||
//         key === "runningBalance"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     ledgerSummary.computed,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSearch("");
//     resetAllColumnControls();
//     fetchLedger(selectedAccountCode, startDate, endDate, false);
//   };

//   const handlePrint = () => {
//     if (!selectedAccount) {
//       setErrorMsg(t("ledger.errSelectFirst"));
//       return;
//     }
//     setErrorMsg("");
//     printGeneralLedgerDirect({
//       account: selectedAccount,
//       startDate,
//       endDate,
//       beginningBalance,
//       entries: displayedEntries,
//       totalDebitMutasi: ledgerSummary.totalDebitMutasi,
//       totalKreditMutasi: ledgerSummary.totalKreditMutasi,
//       endingBalance: ledgerSummary.endingBalance,
//       labels: {
//         lang: locale === "en" ? "en" : "id",
//         dateLocale,
//         printSub: t("ledger.printSub"),
//         printDocTitle: t("ledger.printDocTitle"),
//         printedAt: t("ledger.printedAt"),
//         periodLabel: t("ledger.periodLabel"),
//         normalPosLabel: t("ledger.normalPosLabel"),
//         posDebit: t("ledger.posDebit"),
//         posCredit: t("ledger.posCredit"),
//         colDate: t("ledger.colDate"),
//         colRef: t("ledger.colRef"),
//         colDesc: t("ledger.colDesc"),
//         colDebit: t("ledger.colDebit"),
//         colCredit: t("ledger.colCredit"),
//         colRunningBal: t("ledger.colRunningBal"),
//         openingBalance: t("ledger.openingBalance"),
//         empty: t("ledger.empty"),
//         footerTotal: t("ledger.footerTotal"),
//       },
//     });
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//             {t("ledger.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("ledger.subtitle")}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handlePrint}
//           className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//         >
//           <Printer className="w-4 h-4" /> {t("ledger.printBtn")}
//         </button>
//       </div>

//       {/* FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//         <form
//           onSubmit={handleSubmit}
//           className="flex flex-col sm:flex-row items-end gap-4"
//         >
//           <div className="flex-1 w-full">
//             <label className="block text-sm font-bold mb-1">
//               {t("ledger.selectAccountLabel")}
//             </label>
//             <select
//               required
//               value={selectedAccountCode}
//               onChange={(e) => setSelectedAccountCode(e.target.value)}
//               className="w-full border border-indigo-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-semibold"
//             >
//               <option value="" disabled>
//                 {t("ledger.selectAccountPh")}
//               </option>
//               {accounts.map((acc) => (
//                 <option key={acc.code} value={acc.code}>
//                   [{acc.code}] {acc.name} ({t("ledger.normalLabel")}{" "}
//                   {acc.normal_balance})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">
//               {t("ledger.fromDate")}
//             </label>
//             <input
//               type="date"
//               required
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="w-full sm:w-44">
//             <label className="block text-sm font-bold mb-1">
//               {t("ledger.toDate")}
//             </label>
//             <input
//               type="date"
//               required
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 transition-colors"
//           >
//             <Search className="w-4 h-4" /> {t("ledger.showBtn")}
//           </button>
//         </form>
//       </div>

//       {/* TABEL BUKU BESAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-hidden transition-colors">
//         {selectedAccount && (
//           <div className="p-5 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-4">
//             <div className="flex justify-between items-center gap-4">
//               <div>
//                 <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase">
//                   [{selectedAccount.code}] {selectedAccount.name}
//                 </h2>
//                 <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
//                   {t("ledger.periodLabel")} {formatDate(startDate)} -{" "}
//                   {formatDate(endDate)}
//                 </p>
//               </div>
//               <span className="hidden sm:inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800/30">
//                 {t("ledger.normalPosLabel")}{" "}
//                 {selectedAccount.normal_balance === "D"
//                   ? t("ledger.posDebit")
//                   : t("ledger.posCredit")}
//               </span>
//             </div>

//             {/* LIVE SEARCH 0ms + CHIP FILTER */}
//             <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder={t("ledger.searchPlaceholder")}
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-medium"
//                   />
//                   {search && (
//                     <button
//                       type="button"
//                       onClick={() => setSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyTableFilterOrSort && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSearch("");
//                       resetAllColumnControls();
//                     }}
//                     className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" />{" "}
//                     {t("ledger.resetFilter")}
//                   </button>
//                 )}
//               </div>

//               {!loading && (
//                 <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                   <span>
//                     {t("ledger.showingCount", {
//                       shown: displayedEntries.length,
//                       total: ledgerSummary.computed.length,
//                     })}
//                   </span>

//                   {hasAnyTableFilterOrSort && (
//                     <div className="flex flex-wrap items-center gap-1.5">
//                       {LEDGER_TEXT_COLS.map((col) => {
//                         const f = columnFilters[col];
//                         if (!f.text.trim() && !f.firstLetter) return null;
//                         return (
//                           <span
//                             key={col}
//                             className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                           >
//                             {colLabels[col]}:
//                             {f.firstLetter &&
//                               ` ${t("ledger.startsWith")} "${f.firstLetter}"`}
//                             {f.firstLetter && f.text.trim() && " +"}
//                             {f.text.trim() && ` "${f.text.trim()}"`}
//                             <button
//                               type="button"
//                               onClick={() => resetColumnFilter(col)}
//                               className="hover:text-red-500"
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         );
//                       })}
//                       {sortConfig && (
//                         <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                           {t("ledger.sortPrefix")} {colLabels[sortConfig.key]} (
//                           {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                           <button
//                             type="button"
//                             onClick={() => setSortConfig(null)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm border-collapse min-w-[900px]">
//             <thead className="bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
//               <tr>
//                 <th className="p-3 w-32 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-3 w-44 border-r border-slate-300 dark:border-slate-600">
//                   <TextColumnHeader
//                     label={colLabels.ref}
//                     colKey="ref"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.ref}
//                     isOpen={openFilterCol?.key === "ref"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-3 border-r border-slate-300 dark:border-slate-600">
//                   <TextColumnHeader
//                     label={colLabels.description}
//                     colKey="description"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.description}
//                     isOpen={openFilterCol?.key === "description"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label={colLabels.debit}
//                     colKey="debit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
//                   <NumericColumnHeader
//                     label={colLabels.credit}
//                     colKey="credit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-3 w-44 text-indigo-900 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30">
//                   <NumericColumnHeader
//                     label={colLabels.runningBalance}
//                     colKey="runningBalance"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     {Array.from({ length: 6 }).map((__, c) => (
//                       <td key={c} className="p-3">
//                         <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : selectedAccount ? (
//                 <>
//                   {/* SALDO AWAL */}
//                   <tr className="bg-amber-50/50 dark:bg-amber-900/10 border-b border-slate-200 dark:border-slate-700">
//                     <td className="p-3 text-center font-medium text-slate-500">
//                       {formatDate(startDate)}
//                     </td>
//                     <td className="p-3 text-slate-400 italic">-</td>
//                     <td className="p-3 font-bold uppercase">
//                       {t("ledger.openingBalance")}
//                     </td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right text-slate-400">-</td>
//                     <td className="p-3 text-right font-black bg-indigo-50/30 dark:bg-indigo-900/20">
//                       {formatNum(beginningBalance)}
//                     </td>
//                   </tr>

//                   {/* MUTASI */}
//                   {displayedEntries.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={6}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         {hasAnyTableFilterOrSort
//                           ? t("ledger.emptyFiltered")
//                           : t("ledger.empty")}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedEntries.map((entry) => (
//                       <tr
//                         key={entry.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-center font-medium">
//                           {formatDate(entry.journal?.date)}
//                         </td>
//                         <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400 text-xs">
//                           {entry.refLabel}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {entry.journal?.description || "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.debit > 0 ? formatNum(entry.debit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {entry.credit > 0 ? formatNum(entry.credit) : "-"}
//                         </td>
//                         <td className="p-3 text-right font-bold bg-indigo-50/30 dark:bg-indigo-900/20">
//                           {entry.runningBalance < 0
//                             ? `(${formatNum(Math.abs(entry.runningBalance))})`
//                             : formatNum(entry.runningBalance)}
//                         </td>
//                       </tr>
//                     ))
//                   )}

//                   {/* FOOTER SALDO AKHIR */}
//                   <tr className="bg-slate-800 dark:bg-slate-900 text-white">
//                     <td
//                       colSpan={3}
//                       className="p-4 text-right font-black uppercase tracking-wider border-r border-slate-700"
//                     >
//                       {t("ledger.footerTotal")}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(ledgerSummary.totalDebitMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
//                       Rp {formatNum(ledgerSummary.totalKreditMutasi)}
//                     </td>
//                     <td className="p-4 text-right font-black text-amber-400 text-lg">
//                       Rp {formatNum(ledgerSummary.endingBalance)}
//                     </td>
//                   </tr>
//                 </>
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-16 text-center">
//                     <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
//                     <p className="font-bold text-lg text-slate-600 dark:text-slate-200">
//                       {t("ledger.emptySelectTitle")}
//                     </p>
//                     <p className="text-slate-400 text-sm mt-1">
//                       {t("ledger.emptySelectDesc")}
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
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
//     </div>
//   );
// }

// src/pages/JournalLedgerPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  BookOpen,
  Printer,
  Search,
  X,
  RotateCcw,
  ChevronDown,
  Check,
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
  NumericColumnHeader,
  ColumnFilterPopover,
  matchesTextColumnFilter,
  collectFirstLetters,
  compareStringsId,
  compareDateStrings,
} from "../components/TableColumnTools";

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

type ComputedLedgerEntry = LedgerEntry & {
  refLabel: string;
  runningBalance: number;
};

type LedgerCache = {
  accounts: AccountOption[];
  selectedAccount: AccountOption | null;
  entries: LedgerEntry[];
  beginningBalance: number;
};

type LedgerPrintLabels = {
  lang: string;
  dateLocale: string;
  printSub: string;
  printDocTitle: string;
  printedAt: string;
  periodLabel: string;
  normalPosLabel: string;
  posDebit: string;
  posCredit: string;
  colDate: string;
  colRef: string;
  colDesc: string;
  colDebit: string;
  colCredit: string;
  colRunningBal: string;
  openingBalance: string;
  empty: string;
  footerTotal: string;
};

type LedgerTextCol = "ref" | "description";
type LedgerSortCol =
  | LedgerTextCol
  | "date"
  | "debit"
  | "credit"
  | "runningBalance";

const LEDGER_TEXT_COLS: readonly LedgerTextCol[] = ["ref", "description"];

const CACHE_PREFIX = "bmp_journals_ledger_v1_";
const buildCacheKey = (acc: string, s: string, e: string) =>
  `${CACHE_PREFIX}${acc || "none"}_${s}_${e}`;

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

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildGeneralLedgerHtml = (params: {
  account: AccountOption;
  startDate: string;
  endDate: string;
  beginningBalance: number;
  entries: ComputedLedgerEntry[];
  totalDebitMutasi: number;
  totalKreditMutasi: number;
  endingBalance: number;
  labels: LedgerPrintLabels;
}): string => {
  const {
    account,
    startDate,
    endDate,
    beginningBalance,
    entries,
    totalDebitMutasi,
    totalKreditMutasi,
    endingBalance,
    labels,
  } = params;

  const fmtDate = (s?: string) =>
    s ? new Date(s).toLocaleDateString(labels.dateLocale) : "-";

  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const normalPosLabel =
    account.normal_balance === "D" ? labels.posDebit : labels.posCredit;

  const formatBal = (val: number) =>
    val < 0 ? `(${formatNum(Math.abs(val))})` : formatNum(val);

  const rowsHtml =
    entries.length === 0
      ? `<tr><td colspan="6" class="center" style="padding: 16px; color: #64748b;">${escapeHtml(
          labels.empty
        )}</td></tr>`
      : entries
          .map(
            (entry) => `
              <tr>
                <td class="center">${escapeHtml(
                  fmtDate(entry.journal?.date)
                )}</td>
                <td class="bold font-mono text-indigo">${escapeHtml(
                  entry.refLabel
                )}</td>
                <td>${escapeHtml(entry.journal?.description || "-")}</td>
                <td class="right">${
                  entry.debit > 0 ? escapeHtml(formatNum(entry.debit)) : "-"
                }</td>
                <td class="right">${
                  entry.credit > 0 ? escapeHtml(formatNum(entry.credit)) : "-"
                }</td>
                <td class="right bold col-bal">${escapeHtml(
                  formatBal(entry.runningBalance)
                )}</td>
              </tr>`
          )
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(labels.printDocTitle)} [${escapeHtml(
    account.code
  )}] ${escapeHtml(account.name)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #312e81; padding-bottom: 8px; margin-bottom: 12px; }
    .company-name { font-size: 16px; font-weight: bold; color: #312e81; }
    .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .doc-title { font-size: 14px; font-weight: bold; text-align: right; color: #0f172a; }
    .print-meta { font-size: 10px; color: #64748b; margin-top: 2px; text-align: right; }
    .account-bar { display: flex; justify-content: space-between; align-items: center; background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 8px 12px; border-radius: 6px; margin-bottom: 12px; }
    .account-title { font-size: 13px; font-weight: bold; text-transform: uppercase; color: #0f172a; }
    .account-period { font-size: 10.5px; color: #475569; margin-top: 2px; }
    .badge-normal { background-color: #e0e7ff; color: #3730a3; border: 1px solid #c7d2fe; padding: 4px 10px; border-radius: 999px; font-size: 10px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tfoot { display: table-row-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
    thead th { background-color: #e2e8f0; font-size: 10px; font-weight: bold; color: #1e293b; }
    thead th.th-bal { background-color: #e0e7ff; color: #312e81; }
    .opening-row { background-color: #fffbeb; }
    .col-bal { background-color: #eef2ff; }
    tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
    tfoot td { border-color: #334155; padding: 8px; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
    .text-indigo { color: #4338ca; }
    .text-emerald { color: #34d399; }
    .text-amber { color: #fbbf24; font-size: 12px; }
    .text-muted { color: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
      <div class="company-sub">${escapeHtml(labels.printSub)}</div>
    </div>
    <div>
      <div class="doc-title">${escapeHtml(labels.printDocTitle)}</div>
      <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
    printedAt
  )}</div>
    </div>
  </div>

  <div class="account-bar">
    <div>
      <div class="account-title">[${escapeHtml(account.code)}] ${escapeHtml(
    account.name
  )}</div>
      <div class="account-period">${escapeHtml(
        labels.periodLabel
      )} ${escapeHtml(fmtDate(startDate))} - ${escapeHtml(
    fmtDate(endDate)
  )}</div>
    </div>
    <span class="badge-normal">${escapeHtml(
      labels.normalPosLabel
    )} ${escapeHtml(normalPosLabel)}</span>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 90px;" class="center">${escapeHtml(
          labels.colDate
        )}</th>
        <th style="width: 135px;">${escapeHtml(labels.colRef)}</th>
        <th>${escapeHtml(labels.colDesc)}</th>
        <th style="width: 115px;" class="right">${escapeHtml(
          labels.colDebit
        )}</th>
        <th style="width: 115px;" class="right">${escapeHtml(
          labels.colCredit
        )}</th>
        <th style="width: 135px;" class="right th-bal">${escapeHtml(
          labels.colRunningBal
        )}</th>
      </tr>
    </thead>
    <tbody>
      <tr class="opening-row">
        <td class="center text-muted">${escapeHtml(fmtDate(startDate))}</td>
        <td class="text-muted">-</td>
        <td class="bold" style="text-transform: uppercase;">${escapeHtml(
          labels.openingBalance
        )}</td>
        <td class="right text-muted">-</td>
        <td class="right text-muted">-</td>
        <td class="right bold col-bal">${escapeHtml(
          formatBal(beginningBalance)
        )}</td>
      </tr>
      ${rowsHtml}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="3" class="right" style="text-transform: uppercase; letter-spacing: 0.5px;">${escapeHtml(
          labels.footerTotal
        )}</td>
        <td class="right text-emerald">Rp ${escapeHtml(
          formatNum(totalDebitMutasi)
        )}</td>
        <td class="right text-emerald">Rp ${escapeHtml(
          formatNum(totalKreditMutasi)
        )}</td>
        <td class="right text-amber">Rp ${escapeHtml(
          formatBal(endingBalance)
        )}</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;
};

const printGeneralLedgerDirect = (params: {
  account: AccountOption;
  startDate: string;
  endDate: string;
  beginningBalance: number;
  entries: ComputedLedgerEntry[];
  totalDebitMutasi: number;
  totalKreditMutasi: number;
  endingBalance: number;
  labels: LedgerPrintLabels;
}) => {
  const html = buildGeneralLedgerHtml(params);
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
  document.title = `Buku_Besar_${params.account.code}_${params.startDate}_${params.endDate}`;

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

export default function JournalLedgerPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const colLabels = useMemo<Record<LedgerSortCol, string>>(
    () => ({
      date: t("ledger.colDate"),
      ref: t("ledger.colRef"),
      description: t("ledger.colDesc"),
      debit: t("ledger.colDebit"),
      credit: t("ledger.colCredit"),
      runningBalance: t("ledger.colRunningBal"),
    }),
    [t]
  );

  const defStart = firstDayOfMonth();
  const defEnd = lastDayOfMonth();

  const initialCacheRef = useRef<LedgerCache | null>(
    readSwrCache<LedgerCache>(buildCacheKey("", defStart, defEnd))
  );

  const [accounts, setAccounts] = useState<AccountOption[]>(
    () => initialCacheRef.current?.accounts ?? []
  );
  const [selectedAccountCode, setSelectedAccountCode] = useState("");
  const [selectedAccount, setSelectedAccount] = useState<AccountOption | null>(
    () => initialCacheRef.current?.selectedAccount ?? null
  );
  const [startDate, setStartDate] = useState(defStart);
  const [endDate, setEndDate] = useState(defEnd);
  const [entries, setEntries] = useState<LedgerEntry[]>(
    () => initialCacheRef.current?.entries ?? []
  );
  const [beginningBalance, setBeginningBalance] = useState<number>(
    () => initialCacheRef.current?.beginningBalance ?? 0
  );

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [errorMsg, setErrorMsg] = useState("");

  // State & Refs untuk Searchable Account Dropdown
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [accountQuery, setAccountQuery] = useState("");
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const accountDropdownRef = useRef<HTMLDivElement | null>(null);
  const accountSearchInputRef = useRef<HTMLInputElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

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
  } = useTableColumnControls<LedgerTextCol, LedgerSortCol>(LEDGER_TEXT_COLS);

  const selectedOptionObj = useMemo(
    () => accounts.find((acc) => acc.code === selectedAccountCode) ?? null,
    [accounts, selectedAccountCode]
  );

  const filteredAccounts = useMemo(() => {
    const q = accountQuery.trim().toLowerCase();
    if (!q) return accounts;
    return accounts.filter((acc) => {
      const hay =
        `${acc.code} ${acc.name} ${acc.normal_balance} [${acc.code}]`.toLowerCase();
      return hay.includes(q);
    });
  }, [accounts, accountQuery]);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    if (!isAccountDropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(event.target as Node)
      ) {
        setIsAccountDropdownOpen(false);
        setAccountQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAccountDropdownOpen]);

  // Auto-fokus input pencarian saat dropdown dibuka
  useEffect(() => {
    if (isAccountDropdownOpen) {
      accountSearchInputRef.current?.focus();
    }
  }, [isAccountDropdownOpen]);

  // Reset indeks highlight setiap hasil pencarian berubah
  useEffect(() => {
    setHighlightedIdx(0);
  }, [accountQuery, isAccountDropdownOpen]);

  // Scroll otomatis opsi yang sedang di-highlight lewat keyboard
  useEffect(() => {
    if (!isAccountDropdownOpen) return;
    optionRefs.current[highlightedIdx]?.scrollIntoView({ block: "nearest" });
  }, [highlightedIdx, isAccountDropdownOpen]);

  const openAccountDropdown = () => {
    setAccountQuery("");
    setIsAccountDropdownOpen(true);
  };

  const handleSelectAccountOption = (acc: AccountOption) => {
    setSelectedAccountCode(acc.code);
    setAccountQuery("");
    setIsAccountDropdownOpen(false);
    setErrorMsg("");
  };

  const handleAccountSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredAccounts.length > 0) {
        setHighlightedIdx((prev) => (prev + 1) % filteredAccounts.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredAccounts.length > 0) {
        setHighlightedIdx(
          (prev) =>
            (prev - 1 + filteredAccounts.length) % filteredAccounts.length
        );
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredAccounts[highlightedIdx];
      if (target) {
        handleSelectAccountOption(target);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsAccountDropdownOpen(false);
      setAccountQuery("");
    }
  };

  const fetchLedger = useCallback(
    async (
      accCode: string,
      sDate: string,
      eDate: string,
      forceRefresh = false
    ) => {
      const key = buildCacheKey(accCode, sDate, eDate);
      const cached = !forceRefresh ? readSwrCache<LedgerCache>(key) : null;

      if (cached) {
        setAccounts(cached.accounts);
        setSelectedAccount(cached.selectedAccount);
        setEntries(cached.entries);
        setBeginningBalance(cached.beginningBalance);
        setLoading(false);
      } else if (!forceRefresh) {
        setLoading(true);
      }

      setErrorMsg("");
      try {
        const params: Record<string, string | number> = {
          start_date: sDate,
          end_date: eDate,
        };
        if (accCode) params.account_code = accCode;
        if (forceRefresh) params.refresh = 1;

        const res = await api.get("/journals/ledger", { params });
        const d = res.data?.data;
        const fresh: LedgerCache = {
          accounts: d?.accounts ?? [],
          selectedAccount: d?.selectedAccount ?? null,
          entries: d?.entries ?? [],
          beginningBalance: Number(d?.beginningBalance ?? 0),
        };
        setAccounts(fresh.accounts);
        setSelectedAccount(fresh.selectedAccount);
        setEntries(fresh.entries);
        setBeginningBalance(fresh.beginningBalance);
        writeSwrCache(key, fresh);
      } catch (err) {
        setErrorMsg(extractApiError(err, t("ledger.errLoad")));
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchLedger("", defStart, defEnd, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleUpdated = () => {
      clearSwrCacheByPrefix(CACHE_PREFIX);
      fetchLedger(selectedAccountCode, startDate, endDate, true);
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [selectedAccountCode, startDate, endDate, fetchLedger]);

  const ledgerSummary = useMemo(() => {
    let runningBalance = beginningBalance;
    let totalDebitMutasi = 0;
    let totalKreditMutasi = 0;

    const computed: ComputedLedgerEntry[] = entries.map((entry) => {
      const debit = Number(entry.debit ?? 0);
      const credit = Number(entry.credit ?? 0);
      totalDebitMutasi += debit;
      totalKreditMutasi += credit;

      if (selectedAccount?.normal_balance === "K") {
        runningBalance += credit - debit;
      } else {
        runningBalance += debit - credit;
      }

      return {
        ...entry,
        debit,
        credit,
        refLabel: entry.journal?.reference_no || `JRN-${entry.journal_id}`,
        runningBalance,
      };
    });

    return {
      computed,
      totalDebitMutasi,
      totalKreditMutasi,
      endingBalance: runningBalance,
    };
  }, [entries, beginningBalance, selectedAccount?.normal_balance]);

  const extractTextCol = useCallback(
    (entry: ComputedLedgerEntry, col: LedgerTextCol): string => {
      if (col === "ref") return entry.refLabel;
      return entry.journal?.description || "";
    },
    []
  );

  const availableLetters = useMemo(
    () =>
      collectFirstLetters(
        ledgerSummary.computed,
        LEDGER_TEXT_COLS,
        extractTextCol
      ),
    [ledgerSummary.computed, extractTextCol]
  );

  const displayedEntries = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = ledgerSummary.computed.filter((entry) => {
      const desc = entry.journal?.description || "";

      if (q !== "") {
        const haystack = [
          formatDate(entry.journal?.date),
          entry.refLabel,
          desc,
          entry.debit > 0 ? String(entry.debit) : "",
          entry.credit > 0 ? String(entry.credit) : "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(entry.refLabel, columnFilters.ref))
        return false;
      if (!matchesTextColumnFilter(desc, columnFilters.description))
        return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "date") {
        cmp = compareDateStrings(a.journal?.date, b.journal?.date);
      } else if (
        key === "debit" ||
        key === "credit" ||
        key === "runningBalance"
      ) {
        cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    ledgerSummary.computed,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
  ]);

  const hasAnyTableFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedAccountCode) {
      setErrorMsg(t("ledger.errSelectFirst"));
      openAccountDropdown();
      return;
    }
    setIsAccountDropdownOpen(false);
    setAccountQuery("");
    setSearch("");
    resetAllColumnControls();
    fetchLedger(selectedAccountCode, startDate, endDate, false);
  };

  const handlePrint = () => {
    if (!selectedAccount) {
      setErrorMsg(t("ledger.errSelectFirst"));
      return;
    }
    setErrorMsg("");
    printGeneralLedgerDirect({
      account: selectedAccount,
      startDate,
      endDate,
      beginningBalance,
      entries: displayedEntries,
      totalDebitMutasi: ledgerSummary.totalDebitMutasi,
      totalKreditMutasi: ledgerSummary.totalKreditMutasi,
      endingBalance: ledgerSummary.endingBalance,
      labels: {
        lang: isEn ? "en" : "id",
        dateLocale,
        printSub: t("ledger.printSub"),
        printDocTitle: t("ledger.printDocTitle"),
        printedAt: t("ledger.printedAt"),
        periodLabel: t("ledger.periodLabel"),
        normalPosLabel: t("ledger.normalPosLabel"),
        posDebit: t("ledger.posDebit"),
        posCredit: t("ledger.posCredit"),
        colDate: t("ledger.colDate"),
        colRef: t("ledger.colRef"),
        colDesc: t("ledger.colDesc"),
        colDebit: t("ledger.colDebit"),
        colCredit: t("ledger.colCredit"),
        colRunningBal: t("ledger.colRunningBal"),
        openingBalance: t("ledger.openingBalance"),
        empty: t("ledger.empty"),
        footerTotal: t("ledger.footerTotal"),
      },
    });
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {errorMsg && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg("")}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
            {t("ledger.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("ledger.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Printer className="w-4 h-4" /> {t("ledger.printBtn")}
        </button>
      </div>

      {/* FILTER */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-end gap-4"
        >
          {/* SEARCHABLE ACCOUNT DROPDOWN */}
          <div className="flex-1 w-full relative" ref={accountDropdownRef}>
            <label className="block text-sm font-bold mb-1">
              {t("ledger.selectAccountLabel")}
            </label>

            {isAccountDropdownOpen ? (
              <div className="relative flex items-center w-full border-2 border-indigo-500 bg-white dark:bg-slate-700 rounded-lg transition-colors shadow-sm">
                <Search className="w-4 h-4 text-indigo-500 dark:text-indigo-400 ml-3 shrink-0 pointer-events-none" />
                <input
                  ref={accountSearchInputRef}
                  type="text"
                  value={accountQuery}
                  onChange={(e) => setAccountQuery(e.target.value)}
                  onKeyDown={handleAccountSearchKeyDown}
                  placeholder={
                    selectedOptionObj
                      ? `[${selectedOptionObj.code}] ${selectedOptionObj.name}`
                      : isEn
                      ? "Type account code or name..."
                      : "Ketik kode atau nama akun..."
                  }
                  className="w-full bg-transparent text-slate-800 dark:text-white px-2.5 py-2.5 text-sm font-semibold outline-none placeholder:text-slate-400 dark:placeholder:text-slate-400"
                />
                {accountQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setAccountQuery("");
                      accountSearchInputRef.current?.focus();
                    }}
                    className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                    title={isEn ? "Clear search" : "Hapus pencarian"}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsAccountDropdownOpen(false);
                    setAccountQuery("");
                  }}
                  className="pr-3 pl-1 py-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  aria-label="Close dropdown"
                >
                  <ChevronDown className="w-4 h-4 rotate-180 transition-transform" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openAccountDropdown}
                className="w-full flex items-center justify-between gap-2 border border-indigo-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 text-left rounded-lg p-2.5 font-semibold transition-colors"
              >
                <span
                  className={`truncate text-sm ${
                    selectedOptionObj
                      ? "text-slate-800 dark:text-white"
                      : "text-slate-400 dark:text-slate-400 font-normal"
                  }`}
                >
                  {selectedOptionObj
                    ? `[${selectedOptionObj.code}] ${selectedOptionObj.name} (${t(
                        "ledger.normalLabel"
                      )} ${selectedOptionObj.normal_balance})`
                    : t("ledger.selectAccountPh")}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            )}

            {/* DAFTAR DROPDOWN DI BAWAH SEARCH BAR */}
            {isAccountDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-xl overflow-hidden">
                <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>
                    {accountQuery.trim()
                      ? isEn
                        ? `Showing ${filteredAccounts.length} of ${accounts.length} accounts`
                        : `Menampilkan ${filteredAccounts.length} dari ${accounts.length} akun`
                      : isEn
                      ? `All Accounts (${accounts.length})`
                      : `Semua Akun (${accounts.length})`}
                  </span>
                  <span className="hidden sm:inline text-[10px] text-slate-400">
                    ↑↓ Enter
                  </span>
                </div>

                <div className="max-h-72 overflow-y-auto py-1">
                  {filteredAccounts.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                      {isEn
                        ? `No accounts matching "${accountQuery}"`
                        : `Tidak ada akun yang cocok dengan "${accountQuery}"`}
                    </div>
                  ) : (
                    filteredAccounts.map((acc, idx) => {
                      const isSelected = acc.code === selectedAccountCode;
                      const isHighlighted = idx === highlightedIdx;
                      return (
                        <button
                          key={acc.code}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setHighlightedIdx(idx)}
                          onClick={() => handleSelectAccountOption(acc)}
                          className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-3 transition-colors ${
                            isSelected
                              ? "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold"
                              : isHighlighted
                              ? "bg-slate-100 dark:bg-slate-700/70 text-slate-900 dark:text-white"
                              : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/40"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shrink-0">
                              {acc.code}
                            </span>
                            <span className="truncate">{acc.name}</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-400">
                              {t("ledger.normalLabel")} {acc.normal_balance}
                            </span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            )}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="w-full sm:w-44">
            <label className="block text-sm font-bold mb-1">
              {t("ledger.fromDate")}
            </label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
            />
          </div>

          <div className="w-full sm:w-44">
            <label className="block text-sm font-bold mb-1">
              {t("ledger.toDate")}
            </label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium dark:[color-scheme:dark]"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4" /> {t("ledger.showBtn")}
          </button>
        </form>
      </div>

      {/* TABEL BUKU BESAR */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-hidden transition-colors">
        {selectedAccount && (
          <div className="p-5 border-b border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-4">
            <div className="flex justify-between items-center gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-800 dark:text-white uppercase">
                  [{selectedAccount.code}] {selectedAccount.name}
                </h2>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {t("ledger.periodLabel")} {formatDate(startDate)} -{" "}
                  {formatDate(endDate)}
                </p>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400 rounded-full text-xs font-bold border border-indigo-200 dark:border-indigo-800/30">
                {t("ledger.normalPosLabel")}{" "}
                {selectedAccount.normal_balance === "D"
                  ? t("ledger.posDebit")
                  : t("ledger.posCredit")}
              </span>
            </div>

            {/* LIVE SEARCH 0ms + CHIP FILTER */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t("ledger.searchPlaceholder")}
                    className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-medium"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {hasAnyTableFilterOrSort && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      resetAllColumnControls();
                    }}
                    className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />{" "}
                    {t("ledger.resetFilter")}
                  </button>
                )}
              </div>

              {!loading && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {t("ledger.showingCount", {
                      shown: displayedEntries.length,
                      total: ledgerSummary.computed.length,
                    })}
                  </span>

                  {hasAnyTableFilterOrSort && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {LEDGER_TEXT_COLS.map((col) => {
                        const f = columnFilters[col];
                        if (!f.text.trim() && !f.firstLetter) return null;
                        return (
                          <span
                            key={col}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
                          >
                            {colLabels[col]}:
                            {f.firstLetter &&
                              ` ${t("ledger.startsWith")} "${f.firstLetter}"`}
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
                          {t("ledger.sortPrefix")} {colLabels[sortConfig.key]} (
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
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[900px]">
            <thead className="bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600">
              <tr>
                <th className="p-3 w-32 border-r border-slate-300 dark:border-slate-600">
                  <NumericColumnHeader
                    label={colLabels.date}
                    colKey="date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="center"
                  />
                </th>
                <th className="p-3 w-44 border-r border-slate-300 dark:border-slate-600">
                  <TextColumnHeader
                    label={colLabels.ref}
                    colKey="ref"
                    sortConfig={sortConfig}
                    filter={columnFilters.ref}
                    isOpen={openFilterCol?.key === "ref"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-3 border-r border-slate-300 dark:border-slate-600">
                  <TextColumnHeader
                    label={colLabels.description}
                    colKey="description"
                    sortConfig={sortConfig}
                    filter={columnFilters.description}
                    isOpen={openFilterCol?.key === "description"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
                  <NumericColumnHeader
                    label={colLabels.debit}
                    colKey="debit"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-3 w-36 border-r border-slate-300 dark:border-slate-600">
                  <NumericColumnHeader
                    label={colLabels.credit}
                    colKey="credit"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-3 w-44 text-indigo-900 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/30">
                  <NumericColumnHeader
                    label={colLabels.runningBalance}
                    colKey="runningBalance"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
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
                      {t("ledger.openingBalance")}
                    </td>
                    <td className="p-3 text-right text-slate-400">-</td>
                    <td className="p-3 text-right text-slate-400">-</td>
                    <td className="p-3 text-right font-black bg-indigo-50/30 dark:bg-indigo-900/20">
                      {formatNum(beginningBalance)}
                    </td>
                  </tr>

                  {/* MUTASI */}
                  {displayedEntries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-8 text-center text-slate-500 font-medium"
                      >
                        {hasAnyTableFilterOrSort
                          ? t("ledger.emptyFiltered")
                          : t("ledger.empty")}
                      </td>
                    </tr>
                  ) : (
                    displayedEntries.map((entry) => (
                      <tr
                        key={entry.id}
                        className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="p-3 text-center font-medium">
                          {formatDate(entry.journal?.date)}
                        </td>
                        <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400 text-xs">
                          {entry.refLabel}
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
                      {t("ledger.footerTotal")}
                    </td>
                    <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
                      Rp {formatNum(ledgerSummary.totalDebitMutasi)}
                    </td>
                    <td className="p-4 text-right font-bold text-emerald-400 border-r border-slate-700">
                      Rp {formatNum(ledgerSummary.totalKreditMutasi)}
                    </td>
                    <td className="p-4 text-right font-black text-amber-400 text-lg">
                      Rp {formatNum(ledgerSummary.endingBalance)}
                    </td>
                  </tr>
                </>
              ) : (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                    <p className="font-bold text-lg text-slate-600 dark:text-slate-200">
                      {t("ledger.emptySelectTitle")}
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      {t("ledger.emptySelectDesc")}
                    </p>
                  </td>
                </tr>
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
    </div>
  );
}