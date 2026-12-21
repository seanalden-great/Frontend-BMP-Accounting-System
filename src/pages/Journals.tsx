// // src/pages/Journals.tsx
// import TableMutasiBank from "../components/TabelMutasiBank"; // Pastikan ejaan 'Tabel' sesuai nama file Anda

// export default function JournalsPage() {
//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-slate-800">Mutasi Rekening Bank</h1>
//       <TableMutasiBank />
//     </div>
//   );
// }

// // src/pages/Journals.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type JournalEntryItem = {
//   id: number;
//   journal_id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: {
//     code: string;
//     name: string;
//   };
// };

// type JournalItem = {
//   id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   entries: JournalEntryItem[];
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatBalance = (v: number) =>
//   v < 0
//     ? `(Rp ${Math.round(Math.abs(v)).toLocaleString("id-ID")})`
//     : `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const MONTHS_SHORT = [
//   "Jan",
//   "Feb",
//   "Mar",
//   "Apr",
//   "May",
//   "Jun",
//   "Jul",
//   "Aug",
//   "Sep",
//   "Oct",
//   "Nov",
//   "Dec",
// ];

// // Format YYYY-MM-DD -> dd-MMM-YYYY (sama dengan Carbon format('d-M-Y'))
// const formatDateShort = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     const mIdx = parseInt(parts[1], 10) - 1;
//     return `${parts[2]}-${MONTHS_SHORT[mIdx] || parts[1]}-${parts[0]}`;
//   }
//   return dateStr;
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

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function JournalsPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const [journals, setJournals] = useState<JournalItem[]>([]);
//   const [saldoAwal, setSaldoAwal] = useState(0);
//   const [loading, setLoading] = useState(false);

//   // State Form Mutasi Manual
//   const today = new Date().toISOString().split("T")[0];
//   const [manDate, setManDate] = useState(today);
//   const [manDesc, setManDesc] = useState("");
//   const [manTargetAcc, setManTargetAcc] = useState("");
//   const [manDebit, setManDebit] = useState("");
//   const [manCredit, setManCredit] = useState("");
//   const [savingManual, setSavingManual] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   // 1. Ambil Daftar Rekening Kas & Bank (10x / 11x, non-header)
//   useEffect(() => {
//     fetch(`${API_BASE}/accounts`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((json) => {
//         const list: AccountOption[] = (json.data || []).filter(
//           (a: AccountOption) =>
//             !a.isHeader &&
//             !a.is_header &&
//             (a.code.startsWith("10") || a.code.startsWith("11"))
//         );
//         setBanks(list);
//       })
//       .catch((err) => console.error("Gagal mengambil rekening bank:", err));
//   }, [authHeaders]);

//   // 2. Ambil Data Mutasi Rekening Bank
//   const fetchMutations = useCallback(
//     async (code = accountCode, sd = startDate, ed = endDate) => {
//       if (!code) {
//         setJournals([]);
//         setSaldoAwal(0);
//         return;
//       }

//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         params.set("account_code", code);
//         if (sd) params.set("start_date", sd);
//         if (ed) params.set("end_date", ed);

//         const res = await fetch(
//           `${API_BASE}/journals/mutations?${params.toString()}`,
//           { headers: authHeaders() }
//         );
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data mutasi bank.");
//         }
//         setJournals(json.data || []);
//         setSaldoAwal(Number(json.saldo_awal || 0));
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text:
//             err instanceof Error
//               ? err.message
//               : "Gagal mengambil data mutasi bank.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [accountCode, startDate, endDate, authHeaders]
//   );

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   const handleBankChange = (nextCode: string) => {
//     setAccountCode(nextCode);
//     fetchMutations(nextCode, startDate, endDate);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (!accountCode) {
//       Swal.fire({
//         icon: "info",
//         title: "Pilih Rekening",
//         text: "Silakan pilih rekening bank terlebih dahulu.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }
//     fetchMutations(accountCode, startDate, endDate);
//   };

//   const handleResetDateFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchMutations(accountCode, "", "");
//   };

//   // --- SIMPAN JURNAL MUTASI MANUAL (DOUBLE ENTRY OTOMATIS) ---
//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     const debitVal = parseRibuanValue(manDebit);
//     const creditVal = parseRibuanValue(manCredit);

//     if (
//       !manDate ||
//       !manDesc.trim() ||
//       !manTargetAcc.trim() ||
//       (debitVal === 0 && creditVal === 0)
//     ) {
//       Swal.fire({
//         icon: "warning",
//         title: "Data Belum Lengkap",
//         text: "Harap lengkapi Tanggal, Uraian, No. Akun lawan, dan nominal (Debit atau Kredit)!",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (debitVal > 0 && creditVal > 0) {
//       Swal.fire({
//         icon: "warning",
//         title: "Nominal Ganda",
//         text: "Isi salah satu nominal saja: Debit ATAU Kredit.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     const bankDebit = debitVal > 0 ? debitVal : 0;
//     const bankCredit = creditVal > 0 ? creditVal : 0;
//     const targetDebit = creditVal > 0 ? creditVal : 0;
//     const targetCredit = debitVal > 0 ? debitVal : 0;

//     setSavingManual(true);
//     Swal.fire({
//       title: "Menyimpan Mutasi...",
//       text: "Mencatat jurnal manual ke Buku Besar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/journals`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: manDate,
//           description: manDesc.trim(),
//           reference_no: "",
//           entries: [
//             {
//               account_code: accountCode,
//               debit: bankDebit,
//               credit: bankCredit,
//             },
//             {
//               account_code: manTargetAcc.trim(),
//               debit: targetDebit,
//               credit: targetCredit,
//             },
//           ],
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan transaksi jurnal.");
//       }

//       setManDesc("");
//       setManTargetAcc("");
//       setManDebit("");
//       setManCredit("");
//       await fetchMutations(accountCode, startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Jurnal Manual berhasil disimpan.",
//         timer: 3000,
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
//             : "Gagal menyimpan transaksi jurnal.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingManual(false);
//     }
//   };

//   // --- SUSUN BARIS MUTASI DENGAN RUNNING BALANCE (DOUBLE ENTRY) ---
//   const renderedRows: Array<{
//     rowNumber: number;
//     date: string;
//     desc: string;
//     accountCode: string;
//     debit: number;
//     credit: number;
//     isBankRow: boolean;
//     runningBalance: number;
//     lawanName: string;
//   }> = [];

//   let runningBal = saldoAwal;
//   let seq = 1;
//   for (const journal of journals) {
//     for (const entry of journal.entries || []) {
//       const isBankRow = entry.account_code === accountCode;
//       if (isBankRow) {
//         runningBal += Number(entry.debit || 0) - Number(entry.credit || 0);
//       }

//       let desc = journal.description || "";
//       if (
//         journal.reference_no &&
//         !desc.includes(journal.reference_no)
//       ) {
//         desc += ` - ${journal.reference_no}`;
//       }

//       renderedRows.push({
//         rowNumber: seq++,
//         date: journal.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit || 0),
//         credit: Number(entry.credit || 0),
//         isBankRow,
//         runningBalance: runningBal,
//         lawanName: entry.account?.name || "Tanpa Keterangan",
//       });
//     }
//   }

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF (INTERNAL & PAJAK) ---
//   const handleExport = (type: "internal" | "pajak", format: "csv" | "pdf") => {
//     if (!selectedBank) {
//       Swal.fire({
//         icon: "info",
//         title: "Pilih Rekening",
//         text: "Pilih rekening bank terlebih dahulu.",
//         confirmButtonColor: "#10b981",
//       });
//       return;
//     }

//     const reportName =
//       type === "pajak"
//         ? "LAPORAN MUTASI BANK (PAJAK)"
//         : "LAPORAN MUTASI BANK (INTERNAL)";
//     const tglAwal = startDate ? formatDateDMY(startDate) : "Awal";
//     const tglAkhir = endDate ? formatDateDMY(endDate) : "Akhir";

//     const openingRowHtml = startDate
//       ? `<tr style="background-color:#eff6ff;">
//           <td class="center" style="padding:8px;text-align:center;color:#94a3b8;">-</td>
//           <td class="center" style="padding:8px;text-align:center;color:#475569;">${formatDateShort(
//             startDate
//           )}</td>
//           <td style="padding:8px;font-weight:bold;color:#1e40af;">SALDO AWAL (Pindahan)</td>
//           <td></td><td></td><td></td>
//           <td class="right" style="padding:8px;text-align:right;font-weight:bold;color:${
//             saldoAwal < 0 ? "#dc2626" : "#1d4ed8"
//           };">${formatBalance(saldoAwal)}</td>
//           <td class="spacer" style="background-color:#ffffff;border:none;"></td>
//           <td class="center" style="padding:8px;text-align:center;color:#64748b;font-style:italic;">Akumulasi historis</td>
//         </tr>`
//       : "";

//     const bodyRowsHtml = renderedRows
//       .map((row) => {
//         const pad = format === "csv" ? "8px" : "6px";
//         const balColor = row.runningBalance < 0 ? "#dc2626" : "#2563eb";
//         return `<tr>
//           <td class="center" style="padding:${pad};text-align:center;">${
//           row.rowNumber
//         }</td>
//           <td class="center" style="padding:${pad};text-align:center;">${formatDateShort(
//           row.date
//         )}</td>
//           <td style="padding:${pad};">${escapeHtml(row.desc)}</td>
//           <td class="center" style="padding:${pad};text-align:center;font-weight:bold;">${escapeHtml(
//           row.accountCode
//         )}</td>
//           <td class="right" style="padding:${pad};text-align:right;font-weight:500;">${
//           row.debit > 0 ? formatRp(row.debit) : ""
//         }</td>
//           <td class="right" style="padding:${pad};text-align:right;font-weight:500;">${
//           row.credit > 0 ? formatRp(row.credit) : ""
//         }</td>
//           <td class="right" style="padding:${pad};text-align:right;font-weight:bold;color:${balColor};">${
//           row.isBankRow ? formatBalance(row.runningBalance) : ""
//         }</td>
//           <td class="spacer" style="background-color:#ffffff;border:none;"></td>
//           <td class="center" style="padding:${pad};text-align:center;color:#475569;font-weight:500;">${escapeHtml(
//           row.lawanName
//         )}</td>
//         </tr>`;
//       })
//       .join("");

//     if (format === "csv") {
//       const excelHtml = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family:Arial,sans-serif;">
//     <tr><th colspan="9" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="9" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//       reportName
//     )}</th></tr>
//     <tr><td colspan="9"></td></tr>
//     <tr><td colspan="2"><strong>Buku Besar Akun:</strong></td><td colspan="7">${escapeHtml(
//       selectedBank.name
//     )} (${escapeHtml(selectedBank.code)})</td></tr>
//     <tr><td colspan="2"><strong>Periode:</strong></td><td colspan="7">${tglAwal} s/d ${tglAkhir}</td></tr>
//     <tr><td colspan="9"></td></tr>
//   </table>
//   <table border="1" style="font-family:Arial,sans-serif;font-size:12px;border-collapse:collapse;">
//     <thead style="background-color:#f1f5f9;">
//       <tr>
//         <th style="padding:8px;text-align:center;">No.</th>
//         <th style="padding:8px;text-align:center;">Tanggal</th>
//         <th style="padding:8px;text-align:center;">Uraian / Keterangan</th>
//         <th style="padding:8px;text-align:center;">No. AKUN</th>
//         <th style="padding:8px;text-align:center;">DEBET</th>
//         <th style="padding:8px;text-align:center;">KREDIT</th>
//         <th style="padding:8px;text-align:center;">SISA SALDO</th>
//         <th style="padding:8px;background-color:#ffffff;border:none;"></th>
//         <th style="padding:8px;text-align:center;">KETERANGAN / LAWAN</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;

//       const blob = new Blob([excelHtml], {
//         type: "application/vnd.ms-excel;charset=utf-8;",
//       });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `Mutasi_${type}_${selectedBank.name.replace(/\s+/g, "_")}.xls`;
//       a.click();
//       URL.revokeObjectURL(url);
//       return;
//     }

//     // Format Print PDF (sama persis dengan journals/export_print.blade.php)
//     const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Mutasi Bank</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 30px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-bottom: 15px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .spacer { border: none; background-color: transparent; width: 20px; }
//     .info-table { width: 50%; border: none; margin-bottom: 20px; }
//     .info-table td { border: none; padding: 3px; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px;margin-bottom:20px;cursor:pointer;">🖨️ Cetak Dokumen</button>
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${escapeHtml(reportName)}</div>
//   </div>
//   <table class="info-table">
//     <tr><td>Buku Besar Akun</td><td>:</td><td>${escapeHtml(
//       selectedBank.name
//     )} (${escapeHtml(selectedBank.code)})</td></tr>
//     <tr><td>Periode</td><td>:</td><td>${tglAwal} s/d ${tglAkhir}</td></tr>
//   </table>
//   <table>
//     <thead>
//       <tr>
//         <th>No.</th>
//         <th>Tanggal</th>
//         <th>Uraian / Keterangan</th>
//         <th>No. AKUN</th>
//         <th>DEBET</th>
//         <th>KREDIT</th>
//         <th>SISA SALDO</th>
//         <th class="spacer"></th>
//         <th>KETERANGAN / LAWAN</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(printHtml);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//         <DollarSign className="w-7 h-7 text-green-600" /> Mutasi Rekening Bank
//       </h1>

//       <div className="space-y-6">
//         {/* HEADER DROPDOWN PEMILIHAN BANK & FILTER TANGGAL */}
//         <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//           <form
//             onSubmit={handleFilterSubmit}
//             className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//           >
//             <div className="flex items-center gap-3 w-full sm:w-auto">
//               <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0">
//                 <Briefcase className="w-5 h-5" />
//               </div>
//               <select
//                 value={accountCode}
//                 onChange={(e) => handleBankChange(e.target.value)}
//                 className="w-full sm:w-auto border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//               >
//                 <option value="" disabled>
//                   -- Pilih Rekening --
//                 </option>
//                 {banks.map((bank) => (
//                   <option key={bank.code} value={bank.code}>
//                     {bank.name} ({bank.code})
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="h-8 w-px bg-slate-200 hidden sm:block" />

//             {/* FILTER TANGGAL */}
//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <label className="font-semibold text-slate-500 text-sm">
//                 Periode:
//               </label>
//               <input
//                 type="date"
//                 value={startDate}
//                 onChange={(e) => setStartDate(e.target.value)}
//                 className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//               />
//               <span className="text-slate-400 font-bold">-</span>
//               <input
//                 type="date"
//                 value={endDate}
//                 onChange={(e) => setEndDate(e.target.value)}
//                 className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//               />
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
//               >
//                 <Filter className="w-4 h-4" /> Filter Tanggal
//               </button>

//               {(startDate || endDate) && (
//                 <button
//                   type="button"
//                   onClick={handleResetDateFilter}
//                   title="Hapus Filter"
//                   className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>

//         {accountCode && selectedBank ? (
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//             {/* SUBHEADER & EKSPOR */}
//             <div className="mb-4 border-b border-slate-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//               <div>
//                 <h2 className="text-xl font-bold font-sans uppercase text-slate-800">
//                   {selectedBank.name}
//                 </h2>
//                 <p className="text-sm font-semibold mt-1 text-slate-600">
//                   Buku Besar Akun: {selectedBank.code}
//                 </p>
//               </div>

//               <div className="flex items-center gap-3 w-full md:w-auto">
//                 {/* Dropdown Ekspor Internal & Pajak */}
//                 <div className="relative group">
//                   <button
//                     type="button"
//                     className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//                   >
//                     <Printer className="w-4 h-4" /> Ekspor Laporan Mutasi
//                   </button>
//                   <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                       Lap. Internal (Asli)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
//                     >
//                       Cetak PDF / Layar
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                       Lap. Pajak (Tax)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//                     >
//                       Cetak PDF / Layar
//                     </button>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => fetchMutations(accountCode, startDate, endDate)}
//                   title="Segarkan Data Halaman"
//                   className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-2.5 rounded-lg font-bold shadow-sm transition-colors"
//                 >
//                   <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
//                 </button>
//               </div>
//             </div>

//             {/* TABEL RIWAYAT MUTASI (DOUBLE ENTRY) */}
//             <table className="w-full text-sm border-collapse border border-slate-400 min-w-[900px] mb-8">
//               <thead className="bg-slate-100 text-slate-700">
//                 <tr>
//                   <th className="border border-slate-400 p-2 text-center w-12">
//                     No.
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-32">
//                     Tanggal
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center">
//                     Uraian / Keterangan
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-24">
//                     No. AKUN
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-32">
//                     DEBET
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-32">
//                     KREDIT
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-36">
//                     SISA SALDO
//                   </th>
//                   <th className="border-y border-slate-400 p-2 w-4 bg-white" />
//                   <th className="border border-slate-400 p-2 text-center w-48">
//                     KETERANGAN / LAWAN
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {/* Baris Saldo Awal */}
//                 {startDate && (
//                   <tr className="bg-blue-50/60">
//                     <td className="border border-slate-400 p-2 text-center text-slate-400">
//                       -
//                     </td>
//                     <td className="border border-slate-400 p-2 text-center text-slate-600 font-medium">
//                       {formatDateShort(startDate)}
//                     </td>
//                     <td className="border border-slate-400 p-2 font-bold text-blue-800">
//                       SALDO AWAL (Pindahan)
//                     </td>
//                     <td className="border border-slate-400 p-2" />
//                     <td className="border border-slate-400 p-2" />
//                     <td className="border border-slate-400 p-2" />
//                     <td className="border border-slate-400 p-2 text-right font-bold text-[15px]">
//                       <span
//                         className={
//                           saldoAwal < 0 ? "text-red-600" : "text-blue-700"
//                         }
//                       >
//                         {formatBalance(saldoAwal)}
//                       </span>
//                     </td>
//                     <td className="border-y border-slate-400 p-2 bg-white" />
//                     <td className="border border-slate-400 p-2 text-center text-slate-500 text-xs italic">
//                       Akumulasi historis
//                     </td>
//                   </tr>
//                 )}

//                 {loading ? (
//                   <tr>
//                     <td
//                       colSpan={9}
//                       className="border border-slate-400 p-6 text-center text-slate-500 animate-pulse"
//                     >
//                       Memuat mutasi rekening bank...
//                     </td>
//                   </tr>
//                 ) : renderedRows.length > 0 ? (
//                   renderedRows.map((row) => (
//                     <tr
//                       key={`${row.rowNumber}-${row.accountCode}`}
//                       className="hover:bg-slate-50 text-slate-800"
//                     >
//                       <td className="border border-slate-400 p-2 text-center">
//                         {row.rowNumber}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-center whitespace-nowrap">
//                         {formatDateShort(row.date)}
//                       </td>
//                       <td className="border border-slate-400 p-2">{row.desc}</td>
//                       <td className="border border-slate-400 p-2 text-center font-semibold">
//                         {row.accountCode}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-right font-medium whitespace-nowrap">
//                         {row.debit > 0 ? formatRp(row.debit) : ""}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-right font-medium whitespace-nowrap">
//                         {row.credit > 0 ? formatRp(row.credit) : ""}
//                       </td>
//                       <td
//                         className={`border border-slate-400 p-2 text-right whitespace-nowrap ${
//                           row.isBankRow ? "font-bold text-[15px]" : ""
//                         }`}
//                       >
//                         {row.isBankRow && (
//                           <span
//                             className={
//                               row.runningBalance < 0
//                                 ? "text-red-600"
//                                 : "text-blue-600"
//                             }
//                           >
//                             {formatBalance(row.runningBalance)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="border-y border-slate-400 p-2 bg-white" />
//                       <td className="border border-slate-400 p-2 text-slate-600 font-medium text-center text-xs">
//                         {row.lawanName}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan={9}
//                       className="border border-slate-400 p-4 text-center text-slate-500 font-medium"
//                     >
//                       Belum ada riwayat transaksi pada rentang waktu ini.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>

//             {/* FORM MUTASI MANUAL TERPISAH */}
//             {canAction("C", "Kas & Bank") && (
//               <div className="mt-8 bg-blue-50/50 p-5 rounded-lg border border-blue-100">
//                 <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
//                   <Edit3 className="w-4 h-4" /> Catat Jurnal Mutasi Manual
//                 </h3>

//                 <form onSubmit={handleManualSubmit}>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         Tanggal
//                       </label>
//                       <input
//                         type="date"
//                         required
//                         value={manDate}
//                         onChange={(e) => setManDate(e.target.value)}
//                         className="w-full border border-slate-300 bg-white text-slate-800 rounded p-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
//                       />
//                     </div>
//                     <div className="lg:col-span-2">
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         Uraian / Keterangan
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={manDesc}
//                         onChange={(e) => setManDesc(e.target.value)}
//                         placeholder="Ketik uraian mutasi..."
//                         className="w-full border border-slate-300 bg-white text-slate-800 rounded p-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         No. Akun Lawan
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={manTargetAcc}
//                         onChange={(e) => setManTargetAcc(e.target.value)}
//                         placeholder="Misal: 509"
//                         className="w-full border border-slate-300 bg-white text-slate-800 rounded p-2 text-sm outline-none focus:ring-1 focus:ring-blue-500 font-semibold text-center"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded border border-slate-200">
//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         Nominal DEBET (Uang Masuk ke Bank)
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           type="text"
//                           inputMode="numeric"
//                           placeholder="0"
//                           value={manDebit}
//                           onChange={(e) => {
//                             setManDebit(formatRibuanValue(e.target.value));
//                             setManCredit("");
//                           }}
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 bg-white rounded text-right text-sm font-bold outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
//                         />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         Nominal KREDIT (Uang Keluar dari Bank)
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           type="text"
//                           inputMode="numeric"
//                           placeholder="0"
//                           value={manCredit}
//                           onChange={(e) => {
//                             setManCredit(formatRibuanValue(e.target.value));
//                             setManDebit("");
//                           }}
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 bg-white rounded text-right text-sm font-bold outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex justify-end mt-4">
//                     <button
//                       type="submit"
//                       disabled={savingManual}
//                       className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow transition-colors flex items-center gap-2"
//                     >
//                       <Save className="w-4 h-4" />{" "}
//                       {savingManual ? "Menyimpan..." : "Simpan Mutasi"}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-300 text-center">
//             <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
//             <h3 className="text-lg font-bold text-slate-700">
//               Pilih Rekening Bank
//             </h3>
//             <p className="text-slate-500">
//               Silakan pilih rekening pada dropdown di atas untuk melihat riwayat
//               mutasinya.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// src/pages/Journals.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
//   is_header?: boolean;
// };

// type JournalEntryItem = {
//   id: number;
//   journal_id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: {
//     code: string;
//     name: string;
//   };
// };

// type JournalItem = {
//   id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   entries: JournalEntryItem[];
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatBalance = (v: number) =>
//   v < 0
//     ? `(Rp ${Math.round(Math.abs(v)).toLocaleString("id-ID")})`
//     : `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const MONTHS_SHORT = [
//   "Jan",
//   "Feb",
//   "Mar",
//   "Apr",
//   "May",
//   "Jun",
//   "Jul",
//   "Aug",
//   "Sep",
//   "Oct",
//   "Nov",
//   "Dec",
// ];

// const formatDateShort = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     const mIdx = parseInt(parts[1], 10) - 1;
//     return `${parts[2]}-${MONTHS_SHORT[mIdx] || parts[1]}-${parts[0]}`;
//   }
//   return dateStr;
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

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function JournalsPage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [banks, setBanks] = useState<AccountOption[]>([]);
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const [journals, setJournals] = useState<JournalItem[]>([]);
//   const [saldoAwal, setSaldoAwal] = useState(0);
//   const [loading, setLoading] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [manDate, setManDate] = useState(today);
//   const [manDesc, setManDesc] = useState("");
//   const [manTargetAcc, setManTargetAcc] = useState("");
//   const [manDebit, setManDebit] = useState("");
//   const [manCredit, setManCredit] = useState("");
//   const [savingManual, setSavingManual] = useState(false);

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
//         const list: AccountOption[] = (json.data || []).filter(
//           (a: AccountOption) =>
//             !a.isHeader &&
//             !a.is_header &&
//             (a.code.startsWith("10") || a.code.startsWith("11"))
//         );
//         setBanks(list);
//       })
//       .catch((err) => console.error("Gagal mengambil rekening bank:", err));
//   }, [authHeaders]);

//   const fetchMutations = useCallback(
//     async (code = accountCode, sd = startDate, ed = endDate) => {
//       if (!code) {
//         setJournals([]);
//         setSaldoAwal(0);
//         return;
//       }

//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         params.set("account_code", code);
//         if (sd) params.set("start_date", sd);
//         if (ed) params.set("end_date", ed);

//         const res = await fetch(
//           `${API_BASE}/journals/mutations?${params.toString()}`,
//           { headers: authHeaders() }
//         );
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data mutasi bank.");
//         }
//         setJournals(json.data || []);
//         setSaldoAwal(Number(json.saldo_awal || 0));
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: t("expense.swalErrorTitle"),
//           text:
//             err instanceof Error
//               ? err.message
//               : "Gagal mengambil data mutasi bank.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [accountCode, startDate, endDate, authHeaders, t]
//   );

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   const handleBankChange = (nextCode: string) => {
//     setAccountCode(nextCode);
//     fetchMutations(nextCode, startDate, endDate);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (!accountCode) {
//       Swal.fire({
//         icon: "info",
//         title: t("journals.swalSelectAccTitle"),
//         text: t("journals.swalSelectAccText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }
//     fetchMutations(accountCode, startDate, endDate);
//   };

//   const handleResetDateFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchMutations(accountCode, "", "");
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     const debitVal = parseRibuanValue(manDebit);
//     const creditVal = parseRibuanValue(manCredit);

//     if (
//       !manDate ||
//       !manDesc.trim() ||
//       !manTargetAcc.trim() ||
//       (debitVal === 0 && creditVal === 0)
//     ) {
//       Swal.fire({
//         icon: "warning",
//         title: t("journals.swalIncompleteTitle"),
//         text: t("journals.swalIncompleteText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (debitVal > 0 && creditVal > 0) {
//       Swal.fire({
//         icon: "warning",
//         title: t("journals.swalDoubleAmountTitle"),
//         text: t("journals.swalDoubleAmountText"),
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     const bankDebit = debitVal > 0 ? debitVal : 0;
//     const bankCredit = creditVal > 0 ? creditVal : 0;
//     const targetDebit = creditVal > 0 ? creditVal : 0;
//     const targetCredit = debitVal > 0 ? debitVal : 0;

//     setSavingManual(true);
//     Swal.fire({
//       title: t("journals.swalSavingTitle"),
//       text: t("journals.swalSavingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/journals`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: manDate,
//           description: manDesc.trim(),
//           reference_no: "",
//           entries: [
//             {
//               account_code: accountCode,
//               debit: bankDebit,
//               credit: bankCredit,
//             },
//             {
//               account_code: manTargetAcc.trim(),
//               debit: targetDebit,
//               credit: targetCredit,
//             },
//           ],
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan transaksi jurnal.");
//       }

//       setManDesc("");
//       setManTargetAcc("");
//       setManDebit("");
//       setManCredit("");
//       await fetchMutations(accountCode, startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Jurnal Manual berhasil disimpan.",
//         timer: 3000,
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
//             : "Gagal menyimpan transaksi jurnal.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingManual(false);
//     }
//   };

//   const renderedRows: Array<{
//     rowNumber: number;
//     date: string;
//     desc: string;
//     accountCode: string;
//     debit: number;
//     credit: number;
//     isBankRow: boolean;
//     runningBalance: number;
//     lawanName: string;
//   }> = [];

//   let runningBal = saldoAwal;
//   let seq = 1;
//   for (const journal of journals) {
//     for (const entry of journal.entries || []) {
//       const isBankRow = entry.account_code === accountCode;
//       if (isBankRow) {
//         runningBal += Number(entry.debit || 0) - Number(entry.credit || 0);
//       }

//       let desc = journal.description || "";
//       if (journal.reference_no && !desc.includes(journal.reference_no)) {
//         desc += ` - ${journal.reference_no}`;
//       }

//       renderedRows.push({
//         rowNumber: seq++,
//         date: journal.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit || 0),
//         credit: Number(entry.credit || 0),
//         isBankRow,
//         runningBalance: runningBal,
//         lawanName: entry.account?.name || t("journals.noDesc"),
//       });
//     }
//   }

//   const handleExport = (type: "internal" | "pajak", format: "csv" | "pdf") => {
//     if (!selectedBank) {
//       Swal.fire({
//         icon: "info",
//         title: t("journals.swalSelectAccTitle"),
//         text: t("journals.swalSelectAccText"),
//         confirmButtonColor: "#10b981",
//       });
//       return;
//     }

//     const reportName =
//       type === "pajak"
//         ? "LAPORAN MUTASI BANK (PAJAK)"
//         : "LAPORAN MUTASI BANK (INTERNAL)";
//     const tglAwal = startDate ? formatDateDMY(startDate) : "Awal";
//     const tglAkhir = endDate ? formatDateDMY(endDate) : "Akhir";

//     const openingRowHtml = startDate
//       ? `<tr style="background-color:#eff6ff;">
//           <td class="center" style="padding:8px;text-align:center;color:#94a3b8;">-</td>
//           <td class="center" style="padding:8px;text-align:center;color:#475569;">${formatDateShort(
//             startDate
//           )}</td>
//           <td style="padding:8px;font-weight:bold;color:#1e40af;">SALDO AWAL (Pindahan)</td>
//           <td></td><td></td><td></td>
//           <td class="right" style="padding:8px;text-align:right;font-weight:bold;color:${
//             saldoAwal < 0 ? "#dc2626" : "#1d4ed8"
//           };">${formatBalance(saldoAwal)}</td>
//           <td class="spacer" style="background-color:#ffffff;border:none;"></td>
//           <td class="center" style="padding:8px;text-align:center;color:#64748b;font-style:italic;">Akumulasi historis</td>
//         </tr>`
//       : "";

//     const bodyRowsHtml = renderedRows
//       .map((row) => {
//         const pad = format === "csv" ? "8px" : "6px";
//         const balColor = row.runningBalance < 0 ? "#dc2626" : "#2563eb";
//         return `<tr>
//           <td class="center" style="padding:${pad};text-align:center;">${row.rowNumber}</td>
//           <td class="center" style="padding:${pad};text-align:center;">${formatDateShort(
//           row.date
//         )}</td>
//           <td style="padding:${pad};">${escapeHtml(row.desc)}</td>
//           <td class="center" style="padding:${pad};text-align:center;font-weight:bold;">${escapeHtml(
//           row.accountCode
//         )}</td>
//           <td class="right" style="padding:${pad};text-align:right;font-weight:500;">${
//           row.debit > 0 ? formatRp(row.debit) : ""
//         }</td>
//           <td class="right" style="padding:${pad};text-align:right;font-weight:500;">${
//           row.credit > 0 ? formatRp(row.credit) : ""
//         }</td>
//           <td class="right" style="padding:${pad};text-align:right;font-weight:bold;color:${balColor};">${
//           row.isBankRow ? formatBalance(row.runningBalance) : ""
//         }</td>
//           <td class="spacer" style="background-color:#ffffff;border:none;"></td>
//           <td class="center" style="padding:${pad};text-align:center;color:#475569;font-weight:500;">${escapeHtml(
//           row.lawanName
//         )}</td>
//         </tr>`;
//       })
//       .join("");

//     if (format === "csv") {
//       const excelHtml = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family:Arial,sans-serif;">
//     <tr><th colspan="9" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="9" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//       reportName
//     )}</th></tr>
//     <tr><td colspan="9"></td></tr>
//     <tr><td colspan="2"><strong>Buku Besar Akun:</strong></td><td colspan="7">${escapeHtml(
//       selectedBank.name
//     )} (${escapeHtml(selectedBank.code)})</td></tr>
//     <tr><td colspan="2"><strong>Periode:</strong></td><td colspan="7">${tglAwal} s/d ${tglAkhir}</td></tr>
//     <tr><td colspan="9"></td></tr>
//   </table>
//   <table border="1" style="font-family:Arial,sans-serif;font-size:12px;border-collapse:collapse;">
//     <thead style="background-color:#f1f5f9;">
//       <tr>
//         <th style="padding:8px;text-align:center;">No.</th>
//         <th style="padding:8px;text-align:center;">Tanggal</th>
//         <th style="padding:8px;text-align:center;">Uraian / Keterangan</th>
//         <th style="padding:8px;text-align:center;">No. AKUN</th>
//         <th style="padding:8px;text-align:center;">DEBET</th>
//         <th style="padding:8px;text-align:center;">KREDIT</th>
//         <th style="padding:8px;text-align:center;">SISA SALDO</th>
//         <th style="padding:8px;background-color:#ffffff;border:none;"></th>
//         <th style="padding:8px;text-align:center;">KETERANGAN / LAWAN</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;

//       const blob = new Blob([excelHtml], {
//         type: "application/vnd.ms-excel;charset=utf-8;",
//       });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `Mutasi_${type}_${selectedBank.name.replace(/\s+/g, "_")}.xls`;
//       a.click();
//       URL.revokeObjectURL(url);
//       return;
//     }

//     const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Mutasi Bank</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 30px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-bottom: 15px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .spacer { border: none; background-color: transparent; width: 20px; }
//     .info-table { width: 50%; border: none; margin-bottom: 20px; }
//     .info-table td { border: none; padding: 3px; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px;margin-bottom:20px;cursor:pointer;">🖨️ Cetak Dokumen</button>
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${escapeHtml(reportName)}</div>
//   </div>
//   <table class="info-table">
//     <tr><td>Buku Besar Akun</td><td>:</td><td>${escapeHtml(
//       selectedBank.name
//     )} (${escapeHtml(selectedBank.code)})</td></tr>
//     <tr><td>Periode</td><td>:</td><td>${tglAwal} s/d ${tglAkhir}</td></tr>
//   </table>
//   <table>
//     <thead>
//       <tr>
//         <th>No.</th>
//         <th>Tanggal</th>
//         <th>Uraian / Keterangan</th>
//         <th>No. AKUN</th>
//         <th>DEBET</th>
//         <th>KREDIT</th>
//         <th>SISA SALDO</th>
//         <th class="spacer"></th>
//         <th>KETERANGAN / LAWAN</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(printHtml);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//         <DollarSign className="w-7 h-7 text-green-600" /> {t("journals.title")}
//       </h1>

//       <div className="space-y-6">
//         {/* HEADER DROPDOWN PEMILIHAN BANK & FILTER TANGGAL */}
//         <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//           <form
//             onSubmit={handleFilterSubmit}
//             className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//           >
//             <div className="flex items-center gap-3 w-full sm:w-auto">
//               <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0">
//                 <Briefcase className="w-5 h-5" />
//               </div>
//               <select
//                 value={accountCode}
//                 onChange={(e) => handleBankChange(e.target.value)}
//                 className="w-full sm:w-auto border border-slate-300 bg-white text-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//               >
//                 <option value="" disabled>
//                   {t("journals.selectAccountPlaceholder")}
//                 </option>
//                 {banks.map((bank) => (
//                   <option key={bank.code} value={bank.code}>
//                     {bank.name} ({bank.code})
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="h-8 w-px bg-slate-200 hidden sm:block" />

//             {/* FILTER TANGGAL */}
//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <label className="font-semibold text-slate-500 text-sm">
//                 {t("journals.periodLabel")}
//               </label>
//               <input
//                 type="date"
//                 value={startDate}
//                 onChange={(e) => setStartDate(e.target.value)}
//                 className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//               />
//               <span className="text-slate-400 font-bold">-</span>
//               <input
//                 type="date"
//                 value={endDate}
//                 onChange={(e) => setEndDate(e.target.value)}
//                 className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//               />
//             </div>

//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
//               >
//                 <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//               </button>

//               {(startDate || endDate) && (
//                 <button
//                   type="button"
//                   onClick={handleResetDateFilter}
//                   title={t("journals.clearFilter")}
//                   className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>

//         {accountCode && selectedBank ? (
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//             {/* SUBHEADER & EKSPOR */}
//             <div className="mb-4 border-b border-slate-200 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//               <div>
//                 <h2 className="text-xl font-bold font-sans uppercase text-slate-800">
//                   {selectedBank.name}
//                 </h2>
//                 <p className="text-sm font-semibold mt-1 text-slate-600">
//                   {t("journals.ledgerAccountLabel")} {selectedBank.code}
//                 </p>
//               </div>

//               <div className="flex items-center gap-3 w-full md:w-auto">
//                 <div className="relative group">
//                   <button
//                     type="button"
//                     className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//                   >
//                     <Printer className="w-4 h-4" /> {t("journals.exportBtn")}
//                   </button>
//                   <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                       {t("expense.internalReport")}
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//                     >
//                       {t("product.downloadXls")}
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
//                     >
//                       {t("expense.printPdf")}
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                       {t("expense.taxReport")}
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//                     >
//                       {t("product.downloadXls")}
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//                     >
//                       {t("expense.printPdf")}
//                     </button>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => fetchMutations(accountCode, startDate, endDate)}
//                   title={t("journals.refreshTitle")}
//                   className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-2.5 rounded-lg font-bold shadow-sm transition-colors"
//                 >
//                   <RefreshCw
//                     className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
//                   />
//                 </button>
//               </div>
//             </div>

//             {/* TABEL RIWAYAT MUTASI */}
//             <table className="w-full text-sm border-collapse border border-slate-400 min-w-[900px] mb-8">
//               <thead className="bg-slate-100 text-slate-700">
//                 <tr>
//                   <th className="border border-slate-400 p-2 text-center w-12">
//                     {t("journals.colNo")}
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-32">
//                     {t("journals.colDate")}
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center">
//                     {t("journals.colDesc")}
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-24">
//                     {t("journals.colAccountNo")}
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-32">
//                     {t("journals.colDebit")}
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-32">
//                     {t("journals.colCredit")}
//                   </th>
//                   <th className="border border-slate-400 p-2 text-center w-36">
//                     {t("journals.colBalance")}
//                   </th>
//                   <th className="border-y border-slate-400 p-2 w-4 bg-white" />
//                   <th className="border border-slate-400 p-2 text-center w-48">
//                     {t("journals.colCounterparty")}
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {startDate && (
//                   <tr className="bg-blue-50/60">
//                     <td className="border border-slate-400 p-2 text-center text-slate-400">
//                       -
//                     </td>
//                     <td className="border border-slate-400 p-2 text-center text-slate-600 font-medium">
//                       {formatDateShort(startDate)}
//                     </td>
//                     <td className="border border-slate-400 p-2 font-bold text-blue-800">
//                       {t("journals.openingBalance")}
//                     </td>
//                     <td className="border border-slate-400 p-2" />
//                     <td className="border border-slate-400 p-2" />
//                     <td className="border border-slate-400 p-2" />
//                     <td className="border border-slate-400 p-2 text-right font-bold text-[15px]">
//                       <span
//                         className={
//                           saldoAwal < 0 ? "text-red-600" : "text-blue-700"
//                         }
//                       >
//                         {formatBalance(saldoAwal)}
//                       </span>
//                     </td>
//                     <td className="border-y border-slate-400 p-2 bg-white" />
//                     <td className="border border-slate-400 p-2 text-center text-slate-500 text-xs italic">
//                       {t("journals.historicalAccum")}
//                     </td>
//                   </tr>
//                 )}

//                 {loading ? (
//                   <tr>
//                     <td
//                       colSpan={9}
//                       className="border border-slate-400 p-6 text-center text-slate-500 animate-pulse"
//                     >
//                       {t("journals.loading")}
//                     </td>
//                   </tr>
//                 ) : renderedRows.length > 0 ? (
//                   renderedRows.map((row) => (
//                     <tr
//                       key={`${row.rowNumber}-${row.accountCode}`}
//                       className="hover:bg-slate-50 text-slate-800"
//                     >
//                       <td className="border border-slate-400 p-2 text-center">
//                         {row.rowNumber}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-center whitespace-nowrap">
//                         {formatDateShort(row.date)}
//                       </td>
//                       <td className="border border-slate-400 p-2">
//                         {row.desc}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-center font-semibold">
//                         {row.accountCode}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-right font-medium whitespace-nowrap">
//                         {row.debit > 0 ? formatRp(row.debit) : ""}
//                       </td>
//                       <td className="border border-slate-400 p-2 text-right font-medium whitespace-nowrap">
//                         {row.credit > 0 ? formatRp(row.credit) : ""}
//                       </td>
//                       <td
//                         className={`border border-slate-400 p-2 text-right whitespace-nowrap ${
//                           row.isBankRow ? "font-bold text-[15px]" : ""
//                         }`}
//                       >
//                         {row.isBankRow && (
//                           <span
//                             className={
//                               row.runningBalance < 0
//                                 ? "text-red-600"
//                                 : "text-blue-600"
//                             }
//                           >
//                             {formatBalance(row.runningBalance)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="border-y border-slate-400 p-2 bg-white" />
//                       <td className="border border-slate-400 p-2 text-slate-600 font-medium text-center text-xs">
//                         {row.lawanName}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan={9}
//                       className="border border-slate-400 p-4 text-center text-slate-500 font-medium"
//                     >
//                       {t("journals.empty")}
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>

//             {/* FORM MUTASI MANUAL */}
//             {canAction("C", "Kas & Bank") && (
//               <div className="mt-8 bg-blue-50/50 p-5 rounded-lg border border-blue-100">
//                 <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
//                   <Edit3 className="w-4 h-4" /> {t("journals.manualTitle")}
//                 </h3>

//                 <form onSubmit={handleManualSubmit}>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         {t("journals.colDate")}
//                       </label>
//                       <input
//                         type="date"
//                         required
//                         value={manDate}
//                         onChange={(e) => setManDate(e.target.value)}
//                         className="w-full border border-slate-300 bg-white text-slate-800 rounded p-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
//                       />
//                     </div>
//                     <div className="lg:col-span-2">
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         {t("journals.colDesc")}
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={manDesc}
//                         onChange={(e) => setManDesc(e.target.value)}
//                         placeholder={t("journals.manualDescPlaceholder")}
//                         className="w-full border border-slate-300 bg-white text-slate-800 rounded p-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         {t("journals.counterAccLabel")}
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={manTargetAcc}
//                         onChange={(e) => setManTargetAcc(e.target.value)}
//                         placeholder={t("journals.counterAccPlaceholder")}
//                         className="w-full border border-slate-300 bg-white text-slate-800 rounded p-2 text-sm outline-none focus:ring-1 focus:ring-blue-500 font-semibold text-center"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded border border-slate-200">
//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         {t("journals.debitInLabel")}
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           type="text"
//                           inputMode="numeric"
//                           placeholder="0"
//                           value={manDebit}
//                           onChange={(e) => {
//                             setManDebit(formatRibuanValue(e.target.value));
//                             setManCredit("");
//                           }}
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 bg-white rounded text-right text-sm font-bold outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
//                         />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="block text-xs font-bold text-slate-700 mb-1">
//                         {t("journals.creditOutLabel")}
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           type="text"
//                           inputMode="numeric"
//                           placeholder="0"
//                           value={manCredit}
//                           onChange={(e) => {
//                             setManCredit(formatRibuanValue(e.target.value));
//                             setManDebit("");
//                           }}
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 bg-white rounded text-right text-sm font-bold outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex justify-end mt-4">
//                     <button
//                       type="submit"
//                       disabled={savingManual}
//                       className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow transition-colors flex items-center gap-2"
//                     >
//                       <Save className="w-4 h-4" />{" "}
//                       {savingManual
//                         ? t("expense.saving")
//                         : t("journals.saveMutationBtn")}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-300 text-center">
//             <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
//             <h3 className="text-lg font-bold text-slate-700">
//               {t("journals.emptyStateTitle")}
//             </h3>
//             <p className="text-slate-500">{t("journals.emptyStateDesc")}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // src/pages/Journals.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: { code: string; name: string } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   entries: JournalEntryRow[];
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null) => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function JournalsPage() {
//   const [banks, setBanks] = useState<BankOption[]>([]);
//   const [journals, setJournals] = useState<JournalDoc[]>([]);
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState(0);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Manual Mutation Form State
//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);

//   // Print Preview State (Pengganti export_print.blade.php)
//   const [printData, setPrintData] = useState<PrintPayload | null>(null);

//   const fetchData = useCallback(
//     async (acc = accountCode, sDate = startDate, eDate = endDate) => {
//       setLoading(true);
//       try {
//         const params: Record<string, string> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         setBanks(d?.banks ?? []);
//         setJournals(d?.journals ?? []);
//         setSaldoAwal(Number(d?.saldoAwal ?? 0));
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data mutasi bank."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [accountCode, startDate, endDate]
//   );

//   useEffect(() => {
//     fetchData("", "", "");
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     fetchData(newCode, startDate, endDate);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "");
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: "Harap lengkapi Tanggal, Uraian, No. Akun Lawan, dan nominal Debit atau Kredit!",
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: "Isi salah satu nominal saja: Debit ATAU Kredit.",
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Jurnal Manual berhasil disimpan.",
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       await fetchData(accountCode, startDate, endDate);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan transaksi jurnal."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode) return;
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//       } else {
//         const res = await api.get("/journals/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan mutasi."),
//       });
//     }
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   // Flatten double-entry rows + hitung running balance
//   const buildFlattenedRows = (
//     jList: JournalDoc[],
//     bankCode: string,
//     initBal: number
//   ) => {
//     let running = initBal;
//     let rowNo = 1;
//     const rows: {
//       no: number;
//       date: string;
//       desc: string;
//       accountCode: string;
//       debit: number;
//       credit: number;
//       isBankRow: boolean;
//       balance: number;
//       accountName: string;
//     }[] = [];

//     jList.forEach((j) => {
//       j.entries.forEach((entry) => {
//         const isBankRow = entry.account_code === bankCode;
//         if (isBankRow) {
//           running += Number(entry.debit) - Number(entry.credit);
//         }
//         let desc = j.description;
//         if (j.reference_no && !j.description.includes(j.reference_no)) {
//           desc += ` - ${j.reference_no}`;
//         }
//         rows.push({
//           no: rowNo++,
//           date: j.date,
//           desc,
//           accountCode: entry.account_code,
//           debit: Number(entry.debit),
//           credit: Number(entry.credit),
//           isBankRow,
//           balance: running,
//           accountName: entry.account?.name || "Tanpa Keterangan",
//         });
//       });
//     });

//     return rows;
//   };

//   const tableRows = accountCode
//     ? buildFlattenedRows(journals, accountCode, saldoAwal)
//     : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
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

//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 print:hidden">
//         <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />{" "}
//         Mutasi Rekening Bank
//       </h1>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <select
//               value={accountCode}
//               onChange={(e) => handleBankChange(e.target.value)}
//               className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//             >
//               <option value="" disabled>
//                 -- Pilih Rekening --
//               </option>
//               {banks.map((b) => (
//                 <option key={b.code} value={b.code}>
//                   {b.name} ({b.code})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//               Periode:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm font-medium"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm font-medium"
//             />
//           </div>

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={!accountCode}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center"
//             >
//               <Filter className="w-4 h-4" /> Filter Tanggal
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetDate}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* KONTEN UTAMA */}
//       {accountCode && selectedBank ? (
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto print:hidden">
//           <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                 {selectedBank.name}
//               </h2>
//               <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                 Buku Besar Akun: {selectedBank.code}
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative group z-20">
//                 <button
//                   type="button"
//                   className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//                 >
//                   <Printer className="w-4 h-4" /> Ekspor Laporan Mutasi
//                 </button>
//                 <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                   <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 uppercase">
//                       Lap. Internal (Asli)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold border-b dark:border-slate-700"
//                     >
//                       Cetak PDF / Layar
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 uppercase">
//                       Lap. Pajak (Tax)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold"
//                     >
//                       Cetak PDF / Layar
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => fetchData(accountCode, startDate, endDate)}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg"
//                 title="Segarkan Data"
//               >
//                 <RefreshCw className="w-5 h-5" />
//               </button>
//             </div>
//           </div>

//           {/* TABEL RIWAYAT MUTASI */}
//           <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[900px] mb-8">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                   No.
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-32">
//                   Tanggal
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                   Uraian / Keterangan
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24">
//                   No. AKUN
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-32">
//                   DEBET
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-32">
//                   KREDIT
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36">
//                   SISA SALDO
//                 </th>
//                 <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-4 bg-white dark:bg-transparent" />
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-48">
//                   KETERANGAN / LAWAN
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="animate-pulse">
//                     {Array.from({ length: 9 }).map((__, c) => (
//                       <td
//                         key={c}
//                         className="border border-slate-300 dark:border-slate-600 p-2.5"
//                       >
//                         {c !== 7 && (
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                         )}
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : (
//                 <>
//                   {startDate && (
//                     <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                         -
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                         {formatShortDate(startDate)}
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td
//                         className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                           saldoAwal < 0
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-700 dark:text-blue-400"
//                         }`}
//                       >
//                         {formatSignedRp(saldoAwal)}
//                       </td>
//                       <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}

//                   {tableRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={9}
//                         className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500"
//                       >
//                         Belum ada riwayat transaksi pada rentang waktu ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     tableRows.map((row) => (
//                       <tr
//                         key={row.no}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {row.no}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {formatShortDate(row.date)}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2">
//                           {row.desc}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-semibold">
//                           {row.accountCode}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.debit > 0 ? formatRp(row.debit) : ""}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.credit > 0 ? formatRp(row.credit) : ""}
//                         </td>
//                         <td
//                           className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                             row.isBankRow
//                               ? row.balance < 0
//                                 ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                 : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                               : ""
//                           }`}
//                         >
//                           {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                         </td>
//                         <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                           {row.accountName}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </>
//               )}
//             </tbody>
//           </table>

//           {/* FORM MUTASI MANUAL */}
//           <div className="mt-8 bg-blue-50/40 dark:bg-blue-900/10 p-5 rounded-lg border border-blue-100 dark:border-blue-900/30">
//             <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
//               <Edit3 className="w-4 h-4" /> Catat Jurnal Mutasi Manual
//             </h3>
//             <form onSubmit={handleManualSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={manualDate}
//                     onChange={(e) => setManualDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded p-2 text-sm"
//                   />
//                 </div>
//                 <div className="lg:col-span-2">
//                   <label className="block text-xs font-bold mb-1">
//                     Uraian / Keterangan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={manualDesc}
//                     onChange={(e) => setManualDesc(e.target.value)}
//                     placeholder="Ketik uraian mutasi..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded p-2 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     No. Akun Lawan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={targetAcc}
//                     onChange={(e) => setTargetAcc(e.target.value)}
//                     placeholder="Misal: 509"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded p-2 text-sm font-semibold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal DEBET (Uang Masuk ke Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualDebit || ""}
//                       onChange={(e) => {
//                         setManualDebit(Number(e.target.value) || 0);
//                         setManualCredit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal KREDIT (Uang Keluar dari Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualCredit || ""}
//                       onChange={(e) => {
//                         setManualCredit(Number(e.target.value) || 0);
//                         setManualDebit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end mt-4">
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Mutasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center print:hidden">
//           <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//           <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//             Pilih Rekening Bank
//           </h3>
//           <p className="text-slate-500 dark:text-slate-400">
//             Silakan pilih rekening pada dropdown di atas untuk melihat riwayat
//             mutasinya.
//           </p>
//         </div>
//       )}

//       {/* PRINT PREVIEW MUTASI BANK (Pengganti export_print.blade.php) */}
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

//               <div className="mb-4 font-bold space-y-1">
//                 <div>
//                   Buku Besar Akun : {printData.bank.name} ({printData.bank.code}
//                   )
//                 </div>
//                 <div>
//                   Periode :{" "}
//                   {printData.startDate
//                     ? new Date(printData.startDate).toLocaleDateString("id-ID")
//                     : "Awal"}{" "}
//                   s/d{" "}
//                   {printData.endDate
//                     ? new Date(printData.endDate).toLocaleDateString("id-ID")
//                     : "Akhir"}
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-800">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Uraian / Keterangan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       No. AKUN
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       DEBET
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       KREDIT
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       SISA SALDO
//                     </th>
//                     <th className="w-4 border-none bg-transparent" />
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       KETERANGAN / LAWAN
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.startDate && (
//                     <tr className="bg-blue-50">
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         -
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {formatShortDate(printData.startDate)}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 font-bold">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-800 p-1.5" />
//                       <td className="border border-slate-800 p-1.5" />
//                       <td className="border border-slate-800 p-1.5" />
//                       <td
//                         className={`border border-slate-800 p-1.5 text-right font-bold ${
//                           printData.saldoAwal < 0
//                             ? "text-red-600"
//                             : "text-blue-600"
//                         }`}
//                       >
//                         {formatSignedRp(printData.saldoAwal)}
//                       </td>
//                       <td className="border-none" />
//                       <td className="border border-slate-800 p-1.5 text-center italic text-slate-600">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}
//                   {buildFlattenedRows(
//                     printData.journals,
//                     printData.bank.code,
//                     printData.saldoAwal
//                   ).map((row) => (
//                     <tr key={row.no}>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {row.no}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {formatShortDate(row.date)}
//                       </td>
//                       <td className="border border-slate-800 p-1.5">
//                         {row.desc}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center font-bold">
//                         {row.accountCode}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {row.debit > 0 ? formatRp(row.debit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {row.credit > 0 ? formatRp(row.credit) : ""}
//                       </td>
//                       <td
//                         className={`border border-slate-800 p-1.5 text-right font-bold ${
//                           row.isBankRow
//                             ? row.balance < 0
//                               ? "text-red-600"
//                               : "text-blue-600"
//                             : ""
//                         }`}
//                       >
//                         {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                       </td>
//                       <td className="border-none" />
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {row.accountName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/Journals.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: { code: string; name: string } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   entries: JournalEntryRow[];
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type JournalsCache = {
//   banks: BankOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
// };

// const CACHE_PREFIX = "bmp_journals_mutasi_v1_";
// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null) => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function JournalsPage() {
//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Manual Mutation Form State
//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);

//   // Print Preview State
//   const [printData, setPrintData] = useState<PrintPayload | null>(null);

//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//         };
//         setBanks(fresh.banks);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data mutasi bank."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [accountCode, startDate, endDate, fetchData]);

//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: "Harap lengkapi Tanggal, Uraian, No. Akun Lawan, dan nominal Debit atau Kredit!",
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: "Isi salah satu nominal saja: Debit ATAU Kredit.",
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Jurnal Manual berhasil disimpan.",
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan transaksi jurnal."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode) return;
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan mutasi."),
//       });
//     }
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   const buildFlattenedRows = (
//     jList: JournalDoc[],
//     bankCode: string,
//     initBal: number
//   ) => {
//     let running = initBal;
//     let rowNo = 1;
//     const rows: {
//       no: number;
//       date: string;
//       desc: string;
//       accountCode: string;
//       debit: number;
//       credit: number;
//       isBankRow: boolean;
//       balance: number;
//       accountName: string;
//     }[] = [];

//     jList.forEach((j) => {
//       j.entries.forEach((entry) => {
//         const isBankRow = entry.account_code === bankCode;
//         if (isBankRow) {
//           running += Number(entry.debit) - Number(entry.credit);
//         }
//         let desc = j.description;
//         if (j.reference_no && !j.description.includes(j.reference_no)) {
//           desc += ` - ${j.reference_no}`;
//         }
//         rows.push({
//           no: rowNo++,
//           date: j.date,
//           desc,
//           accountCode: entry.account_code,
//           debit: Number(entry.debit),
//           credit: Number(entry.credit),
//           isBankRow,
//           balance: running,
//           accountName: entry.account?.name || "Tanpa Keterangan",
//         });
//       });
//     });

//     return rows;
//   };

//   const tableRows = accountCode
//     ? buildFlattenedRows(journals, accountCode, saldoAwal)
//     : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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

//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 print:hidden">
//         <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />{" "}
//         Mutasi Rekening Bank
//       </h1>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <select
//               value={accountCode}
//               onChange={(e) => handleBankChange(e.target.value)}
//               className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//             >
//               <option value="" disabled>
//                 -- Pilih Rekening --
//               </option>
//               {banks.map((b) => (
//                 <option key={b.code} value={b.code}>
//                   {b.name} ({b.code})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//               Periode:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={!accountCode}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter Tanggal
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetDate}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* KONTEN UTAMA */}
//       {accountCode && selectedBank ? (
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto print:hidden transition-colors">
//           <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                 {selectedBank.name}
//               </h2>
//               <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                 Buku Besar Akun: {selectedBank.code}
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative group z-20">
//                 <button
//                   type="button"
//                   className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Printer className="w-4 h-4" /> Ekspor Laporan Mutasi
//                 </button>
//                 <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                   <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                       Lap. Internal (Asli)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                     >
//                       Cetak PDF / Layar
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                       Lap. Pajak (Tax)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Cetak PDF / Layar
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => fetchData(accountCode, startDate, endDate, true)}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                 title="Segarkan Data"
//               >
//                 <RefreshCw className="w-5 h-5" />
//               </button>
//             </div>
//           </div>

//           {/* TABEL RIWAYAT MUTASI */}
//           <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[900px] mb-8">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                   No.
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-32">
//                   Tanggal
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                   Uraian / Keterangan
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24">
//                   No. AKUN
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-32">
//                   DEBET
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-32">
//                   KREDIT
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36">
//                   SISA SALDO
//                 </th>
//                 <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-4 bg-white dark:bg-transparent" />
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-48">
//                   KETERANGAN / LAWAN
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="animate-pulse">
//                     {Array.from({ length: 9 }).map((__, c) => (
//                       <td
//                         key={c}
//                         className="border border-slate-300 dark:border-slate-600 p-2.5"
//                       >
//                         {c !== 7 && (
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                         )}
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : (
//                 <>
//                   {startDate && (
//                     <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                         -
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                         {formatShortDate(startDate)}
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td
//                         className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                           saldoAwal < 0
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-700 dark:text-blue-400"
//                         }`}
//                       >
//                         {formatSignedRp(saldoAwal)}
//                       </td>
//                       <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}

//                   {tableRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={9}
//                         className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat transaksi pada rentang waktu ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     tableRows.map((row) => (
//                       <tr
//                         key={row.no}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {row.no}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {formatShortDate(row.date)}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2">
//                           {row.desc}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-semibold">
//                           {row.accountCode}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.debit > 0 ? formatRp(row.debit) : ""}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.credit > 0 ? formatRp(row.credit) : ""}
//                         </td>
//                         <td
//                           className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                             row.isBankRow
//                               ? row.balance < 0
//                                 ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                 : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                               : ""
//                           }`}
//                         >
//                           {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                         </td>
//                         <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                           {row.accountName}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </>
//               )}
//             </tbody>
//           </table>

//           {/* FORM MUTASI MANUAL */}
//           <div className="mt-8 bg-blue-50/40 dark:bg-blue-900/10 p-5 rounded-lg border border-blue-100 dark:border-blue-900/30">
//             <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
//               <Edit3 className="w-4 h-4" /> Catat Jurnal Mutasi Manual
//             </h3>
//             <form onSubmit={handleManualSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={manualDate}
//                     onChange={(e) => setManualDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div className="lg:col-span-2">
//                   <label className="block text-xs font-bold mb-1">
//                     Uraian / Keterangan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={manualDesc}
//                     onChange={(e) => setManualDesc(e.target.value)}
//                     placeholder="Ketik uraian mutasi..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     No. Akun Lawan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={targetAcc}
//                     onChange={(e) => setTargetAcc(e.target.value)}
//                     placeholder="Misal: 509"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal DEBET (Uang Masuk ke Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualDebit || ""}
//                       onChange={(e) => {
//                         setManualDebit(Number(e.target.value) || 0);
//                         setManualCredit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal KREDIT (Uang Keluar dari Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualCredit || ""}
//                       onChange={(e) => {
//                         setManualCredit(Number(e.target.value) || 0);
//                         setManualDebit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end mt-4">
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Mutasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center print:hidden transition-colors">
//           <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//           <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//             Pilih Rekening Bank
//           </h3>
//           <p className="text-slate-500 dark:text-slate-400">
//             Silakan pilih rekening pada dropdown di atas untuk melihat riwayat
//             mutasinya.
//           </p>
//         </div>
//       )}

//       {/* PRINT PREVIEW MUTASI BANK */}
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

//               <div className="mb-4 font-bold space-y-1">
//                 <div>
//                   Buku Besar Akun : {printData.bank.name} ({printData.bank.code}
//                   )
//                 </div>
//                 <div>
//                   Periode :{" "}
//                   {printData.startDate
//                     ? new Date(printData.startDate).toLocaleDateString("id-ID")
//                     : "Awal"}{" "}
//                   s/d{" "}
//                   {printData.endDate
//                     ? new Date(printData.endDate).toLocaleDateString("id-ID")
//                     : "Akhir"}
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-800">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Uraian / Keterangan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       No. AKUN
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       DEBET
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       KREDIT
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       SISA SALDO
//                     </th>
//                     <th className="w-4 border-none bg-transparent" />
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       KETERANGAN / LAWAN
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.startDate && (
//                     <tr className="bg-blue-50">
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         -
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {formatShortDate(printData.startDate)}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 font-bold">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-800 p-1.5" />
//                       <td className="border border-slate-800 p-1.5" />
//                       <td className="border border-slate-800 p-1.5" />
//                       <td
//                         className={`border border-slate-800 p-1.5 text-right font-bold ${
//                           printData.saldoAwal < 0
//                             ? "text-red-600"
//                             : "text-blue-600"
//                         }`}
//                       >
//                         {formatSignedRp(printData.saldoAwal)}
//                       </td>
//                       <td className="border-none" />
//                       <td className="border border-slate-800 p-1.5 text-center italic text-slate-600">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}
//                   {buildFlattenedRows(
//                     printData.journals,
//                     printData.bank.code,
//                     printData.saldoAwal
//                   ).map((row) => (
//                     <tr key={row.no}>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {row.no}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {formatShortDate(row.date)}
//                       </td>
//                       <td className="border border-slate-800 p-1.5">
//                         {row.desc}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center font-bold">
//                         {row.accountCode}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {row.debit > 0 ? formatRp(row.debit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {row.credit > 0 ? formatRp(row.credit) : ""}
//                       </td>
//                       <td
//                         className={`border border-slate-800 p-1.5 text-right font-bold ${
//                           row.isBankRow
//                             ? row.balance < 0
//                               ? "text-red-600"
//                               : "text-blue-600"
//                             : ""
//                         }`}
//                       >
//                         {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                       </td>
//                       <td className="border-none" />
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {row.accountName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/Journals.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
//   Search,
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: { code: string; name: string } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   entries: JournalEntryRow[];
// };

// type FlattenedJournalRow = {
//   no: number;
//   date: string;
//   desc: string;
//   accountCode: string;
//   debit: number;
//   credit: number;
//   isBankRow: boolean;
//   balance: number;
//   accountName: string;
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type JournalsCache = {
//   banks: BankOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
// };

// type JrnTextCol = "desc" | "accountCode" | "accountName";
// type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

// const JRN_TEXT_COLS: readonly JrnTextCol[] = [
//   "desc",
//   "accountCode",
//   "accountName",
// ];

// const JRN_COL_LABELS: Record<JrnSortCol, string> = {
//   date: "Tanggal",
//   desc: "Uraian / Keterangan",
//   accountCode: "No. AKUN",
//   debit: "DEBET",
//   credit: "KREDIT",
//   balance: "SISA SALDO",
//   accountName: "KETERANGAN / LAWAN",
// };

// const CACHE_PREFIX = "bmp_journals_mutasi_v1_";
// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null) => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || "Tanpa Keterangan",
//       });
//     });
//   });

//   return rows;
// };

// export default function JournalsPage() {
//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

//   // Manual Mutation Form State
//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);

//   // Print Preview State
//   const [printData, setPrintData] = useState<PrintPayload | null>(null);

//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//         };
//         setBanks(fresh.banks);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data mutasi bank."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [accountCode, startDate, endDate, fetchData]);

//   // Hitung saldo berjalan kronologis terlebih dahulu sebelum filter/sortir
//   const tableRows = useMemo(
//     () =>
//       accountCode ? buildFlattenedRows(journals, accountCode, saldoAwal) : [],
//     [journals, accountCode, saldoAwal]
//   );

//   const extractTextCol = useCallback(
//     (row: FlattenedJournalRow, col: JrnTextCol): string => String(row[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
//     [tableRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = tableRows.filter((row) => {
//       if (q !== "") {
//         const haystack = [
//           formatShortDate(row.date),
//           row.desc,
//           row.accountCode,
//           row.accountName,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
//       if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
//         return false;
//       if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "debit" || key === "credit" || key === "balance") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [tableRows, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     setSearch("");
//     resetAllColumnControls();
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: "Harap lengkapi Tanggal, Uraian, No. Akun Lawan, dan nominal Debit atau Kredit!",
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: "Isi salah satu nominal saja: Debit ATAU Kredit.",
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Jurnal Manual berhasil disimpan.",
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan transaksi jurnal."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode) return;
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan mutasi."),
//       });
//     }
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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

//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 print:hidden">
//         <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />{" "}
//         Mutasi Rekening Bank
//       </h1>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <select
//               value={accountCode}
//               onChange={(e) => handleBankChange(e.target.value)}
//               className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//             >
//               <option value="" disabled>
//                 -- Pilih Rekening --
//               </option>
//               {banks.map((b) => (
//                 <option key={b.code} value={b.code}>
//                   {b.name} ({b.code})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//               Periode:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={!accountCode}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter Tanggal
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetDate}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* KONTEN UTAMA */}
//       {accountCode && selectedBank ? (
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto print:hidden transition-colors">
//           <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                 {selectedBank.name}
//               </h2>
//               <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                 Buku Besar Akun: {selectedBank.code}
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative group z-20">
//                 <button
//                   type="button"
//                   className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Printer className="w-4 h-4" /> Ekspor Laporan Mutasi
//                 </button>
//                 <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                   <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                       Lap. Internal (Asli)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                     >
//                       Cetak PDF / Layar
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                       Lap. Pajak (Tax)
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Cetak PDF / Layar
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => fetchData(accountCode, startDate, endDate, true)}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                 title="Segarkan Data"
//               >
//                 <RefreshCw className="w-5 h-5" />
//               </button>
//             </div>
//           </div>

//           {/* LIVE SEARCH 0ms + CHIP FILTER */}
//           <div className="mb-4 space-y-2.5">
//             <div className="flex flex-col sm:flex-row items-center gap-3">
//               <div className="relative flex-1 w-full">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Cari uraian mutasi, no. akun, nama akun lawan, atau nominal (real-time)..."
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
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

//               {hasAnyTableFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearch("");
//                     resetAllColumnControls();
//                   }}
//                   className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                 </button>
//               )}
//             </div>

//             {!loading && (
//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   Menampilkan{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {displayedRows.length}
//                   </b>{" "}
//                   dari{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {tableRows.length}
//                   </b>{" "}
//                   baris mutasi
//                 </span>

//                 {hasAnyTableFilterOrSort && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {JRN_TEXT_COLS.map((col) => {
//                       const f = columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                         >
//                           {JRN_COL_LABELS[col]}:
//                           {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         Urut: {JRN_COL_LABELS[sortConfig.key]} (
//                         {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                         <button
//                           type="button"
//                           onClick={() => setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* TABEL RIWAYAT MUTASI */}
//           <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[950px] mb-8">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                   No.
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2">
//                   <TextColumnHeader
//                     label="Uraian / Keterangan"
//                     colKey="desc"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.desc}
//                     isOpen={openFilterCol?.key === "desc"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <TextColumnHeader
//                     label="No. AKUN"
//                     colKey="accountCode"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.accountCode}
//                     isOpen={openFilterCol?.key === "accountCode"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <NumericColumnHeader
//                     label="DEBET"
//                     colKey="debit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <NumericColumnHeader
//                     label="KREDIT"
//                     colKey="credit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                   <NumericColumnHeader
//                     label="SISA SALDO"
//                     colKey="balance"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-4 bg-white dark:bg-transparent" />
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-52">
//                   <TextColumnHeader
//                     label="KETERANGAN / LAWAN"
//                     colKey="accountName"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.accountName}
//                     isOpen={openFilterCol?.key === "accountName"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="animate-pulse">
//                     {Array.from({ length: 9 }).map((__, c) => (
//                       <td
//                         key={c}
//                         className="border border-slate-300 dark:border-slate-600 p-2.5"
//                       >
//                         {c !== 7 && (
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                         )}
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : (
//                 <>
//                   {startDate && (
//                     <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                         -
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                         {formatShortDate(startDate)}
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td
//                         className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                           saldoAwal < 0
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-700 dark:text-blue-400"
//                         }`}
//                       >
//                         {formatSignedRp(saldoAwal)}
//                       </td>
//                       <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}

//                   {displayedRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={9}
//                         className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyTableFilterOrSort
//                           ? "Tidak ada mutasi yang cocok dengan pencarian atau filter kolom."
//                           : "Belum ada riwayat transaksi pada rentang waktu ini."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedRows.map((row) => (
//                       <tr
//                         key={row.no}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {row.no}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {formatShortDate(row.date)}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2">
//                           {row.desc}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-semibold">
//                           {row.accountCode}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.debit > 0 ? formatRp(row.debit) : ""}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.credit > 0 ? formatRp(row.credit) : ""}
//                         </td>
//                         <td
//                           className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                             row.isBankRow
//                               ? row.balance < 0
//                                 ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                 : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                               : ""
//                           }`}
//                         >
//                           {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                         </td>
//                         <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                           {row.accountName}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </>
//               )}
//             </tbody>
//           </table>

//           {/* FORM MUTASI MANUAL */}
//           <div className="mt-8 bg-blue-50/40 dark:bg-blue-900/10 p-5 rounded-lg border border-blue-100 dark:border-blue-900/30">
//             <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
//               <Edit3 className="w-4 h-4" /> Catat Jurnal Mutasi Manual
//             </h3>
//             <form onSubmit={handleManualSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={manualDate}
//                     onChange={(e) => setManualDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div className="lg:col-span-2">
//                   <label className="block text-xs font-bold mb-1">
//                     Uraian / Keterangan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={manualDesc}
//                     onChange={(e) => setManualDesc(e.target.value)}
//                     placeholder="Ketik uraian mutasi..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     No. Akun Lawan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={targetAcc}
//                     onChange={(e) => setTargetAcc(e.target.value)}
//                     placeholder="Misal: 509"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal DEBET (Uang Masuk ke Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualDebit || ""}
//                       onChange={(e) => {
//                         setManualDebit(Number(e.target.value) || 0);
//                         setManualCredit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal KREDIT (Uang Keluar dari Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualCredit || ""}
//                       onChange={(e) => {
//                         setManualCredit(Number(e.target.value) || 0);
//                         setManualDebit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end mt-4">
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Mutasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center print:hidden transition-colors">
//           <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//           <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//             Pilih Rekening Bank
//           </h3>
//           <p className="text-slate-500 dark:text-slate-400">
//             Silakan pilih rekening pada dropdown di atas untuk melihat riwayat
//             mutasinya.
//           </p>
//         </div>
//       )}

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={JRN_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* PRINT PREVIEW MUTASI BANK */}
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

//               <div className="mb-4 font-bold space-y-1">
//                 <div>
//                   Buku Besar Akun : {printData.bank.name} ({printData.bank.code}
//                   )
//                 </div>
//                 <div>
//                   Periode :{" "}
//                   {printData.startDate
//                     ? new Date(printData.startDate).toLocaleDateString("id-ID")
//                     : "Awal"}{" "}
//                   s/d{" "}
//                   {printData.endDate
//                     ? new Date(printData.endDate).toLocaleDateString("id-ID")
//                     : "Akhir"}
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-800">
//                 <thead className="bg-slate-100">
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       No.
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       Uraian / Keterangan
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       No. AKUN
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       DEBET
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       KREDIT
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       SISA SALDO
//                     </th>
//                     <th className="w-4 border-none bg-transparent" />
//                     <th className="border border-slate-800 p-1.5 text-center">
//                       KETERANGAN / LAWAN
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.startDate && (
//                     <tr className="bg-blue-50">
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         -
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {formatShortDate(printData.startDate)}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 font-bold">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-800 p-1.5" />
//                       <td className="border border-slate-800 p-1.5" />
//                       <td className="border border-slate-800 p-1.5" />
//                       <td
//                         className={`border border-slate-800 p-1.5 text-right font-bold ${
//                           printData.saldoAwal < 0
//                             ? "text-red-600"
//                             : "text-blue-600"
//                         }`}
//                       >
//                         {formatSignedRp(printData.saldoAwal)}
//                       </td>
//                       <td className="border-none" />
//                       <td className="border border-slate-800 p-1.5 text-center italic text-slate-600">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}
//                   {buildFlattenedRows(
//                     printData.journals,
//                     printData.bank.code,
//                     printData.saldoAwal
//                   ).map((row) => (
//                     <tr key={row.no}>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {row.no}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {formatShortDate(row.date)}
//                       </td>
//                       <td className="border border-slate-800 p-1.5">
//                         {row.desc}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center font-bold">
//                         {row.accountCode}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {row.debit > 0 ? formatRp(row.debit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {row.credit > 0 ? formatRp(row.credit) : ""}
//                       </td>
//                       <td
//                         className={`border border-slate-800 p-1.5 text-right font-bold ${
//                           row.isBankRow
//                             ? row.balance < 0
//                               ? "text-red-600"
//                               : "text-blue-600"
//                             : ""
//                         }`}
//                       >
//                         {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                       </td>
//                       <td className="border-none" />
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {row.accountName}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/Journals.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
//   Search,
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: { code: string; name: string } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   entries: JournalEntryRow[];
// };

// type FlattenedJournalRow = {
//   no: number;
//   date: string;
//   desc: string;
//   accountCode: string;
//   debit: number;
//   credit: number;
//   isBankRow: boolean;
//   balance: number;
//   accountName: string;
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type JournalsCache = {
//   banks: BankOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
// };

// type JrnTextCol = "desc" | "accountCode" | "accountName";
// type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

// const JRN_TEXT_COLS: readonly JrnTextCol[] = [
//   "desc",
//   "accountCode",
//   "accountName",
// ];

// const JRN_COL_LABELS: Record<JrnSortCol, string> = {
//   date: "Tanggal",
//   desc: "Uraian / Keterangan",
//   accountCode: "No. AKUN",
//   debit: "DEBET",
//   credit: "KREDIT",
//   balance: "SISA SALDO",
//   accountName: "KETERANGAN / LAWAN",
// };

// const CACHE_PREFIX = "bmp_journals_mutasi_v1_";
// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null) => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || "Tanpa Keterangan",
//       });
//     });
//   });

//   return rows;
// };

// const buildBankMutationHtml = (data: PrintPayload): string => {
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const periodStart = data.startDate
//     ? new Date(data.startDate).toLocaleDateString("id-ID")
//     : "Awal";
//   const periodEnd = data.endDate
//     ? new Date(data.endDate).toLocaleDateString("id-ID")
//     : "Akhir";

//   const flattened = buildFlattenedRows(
//     data.journals,
//     data.bank.code,
//     data.saldoAwal
//   );

//   const openingRowHtml = data.startDate
//     ? `
//       <tr class="opening-row">
//         <td class="center">-</td>
//         <td class="center">${escapeHtml(formatShortDate(data.startDate))}</td>
//         <td class="bold">SALDO AWAL (Pindahan)</td>
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="right bold ${
//           data.saldoAwal < 0 ? "text-red" : "text-blue"
//         }">${escapeHtml(formatSignedRp(data.saldoAwal))}</td>
//         <td class="spacer-cell"></td>
//         <td class="center italic text-muted">Akumulasi historis</td>
//       </tr>`
//     : "";

//   const bodyRowsHtml =
//     flattened.length === 0
//       ? `<tr><td colspan="9" class="center" style="padding: 16px;">Belum ada riwayat transaksi pada rentang waktu ini.</td></tr>`
//       : flattened
//           .map((row) => {
//             const balClass = row.isBankRow
//               ? row.balance < 0
//                 ? "text-red"
//                 : "text-blue"
//               : "";
//             return `
//               <tr>
//                 <td class="center">${row.no}</td>
//                 <td class="center">${escapeHtml(formatShortDate(row.date))}</td>
//                 <td>${escapeHtml(row.desc)}</td>
//                 <td class="center bold font-mono">${escapeHtml(
//                   row.accountCode
//                 )}</td>
//                 <td class="right">${
//                   row.debit > 0 ? escapeHtml(formatRp(row.debit)) : ""
//                 }</td>
//                 <td class="right">${
//                   row.credit > 0 ? escapeHtml(formatRp(row.credit)) : ""
//                 }</td>
//                 <td class="right bold ${balClass}">${
//               row.isBankRow ? escapeHtml(formatSignedRp(row.balance)) : ""
//             }</td>
//                 <td class="spacer-cell"></td>
//                 <td class="center">${escapeHtml(row.accountName)}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)} - ${escapeHtml(data.bank.code)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 14px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .meta-bar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; font-size: 11px; }
//     .meta-left { font-weight: bold; line-height: 1.5; }
//     .meta-right { font-size: 10px; color: #64748b; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 7px; }
//     th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     .spacer-head, .spacer-cell { border: none !important; background: transparent !important; width: 12px; padding: 0; }
//     .opening-row { background-color: #eff6ff; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .italic { font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-red { color: #dc2626; }
//     .text-blue { color: #2563eb; }
//     .text-muted { color: #475569; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//   </div>

//   <div class="meta-bar">
//     <div class="meta-left">
//       <div>Buku Besar Akun : ${escapeHtml(data.bank.name)} (${escapeHtml(
//     data.bank.code
//   )})</div>
//       <div>Periode : ${escapeHtml(periodStart)} s/d ${escapeHtml(
//     periodEnd
//   )}</div>
//     </div>
//     <div class="meta-right">Dicetak pada: ${escapeHtml(printedAt)}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 34px;">No.</th>
//         <th style="width: 82px;">Tanggal</th>
//         <th>Uraian / Keterangan</th>
//         <th style="width: 68px;">No. AKUN</th>
//         <th style="width: 105px;">DEBET</th>
//         <th style="width: 105px;">KREDIT</th>
//         <th style="width: 115px;">SISA SALDO</th>
//         <th class="spacer-head"></th>
//         <th style="width: 150px;">KETERANGAN / LAWAN</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printBankMutationDirect = (data: PrintPayload) => {
//   const html = buildBankMutationHtml(data);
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
//   document.title = `Mutasi_${data.bank.code}_${data.reportName}`;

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

// export default function JournalsPage() {
//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

//   // Manual Mutation Form State
//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);

//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//         };
//         setBanks(fresh.banks);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data mutasi bank."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [accountCode, startDate, endDate, fetchData]);

//   // Hitung saldo berjalan kronologis terlebih dahulu sebelum filter/sortir
//   const tableRows = useMemo(
//     () =>
//       accountCode ? buildFlattenedRows(journals, accountCode, saldoAwal) : [],
//     [journals, accountCode, saldoAwal]
//   );

//   const extractTextCol = useCallback(
//     (row: FlattenedJournalRow, col: JrnTextCol): string =>
//       String(row[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
//     [tableRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = tableRows.filter((row) => {
//       if (q !== "") {
//         const haystack = [
//           formatShortDate(row.date),
//           row.desc,
//           row.accountCode,
//           row.accountName,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
//       if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
//         return false;
//       if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "debit" || key === "credit" || key === "balance") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [tableRows, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     setSearch("");
//     resetAllColumnControls();
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: "Harap lengkapi Tanggal, Uraian, No. Akun Lawan, dan nominal Debit atau Kredit!",
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: "Isi salah satu nominal saja: Debit ATAU Kredit.",
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Jurnal Manual berhasil disimpan.",
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan transaksi jurnal."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode || exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         const d: PrintPayload | undefined = res.data?.data;
//         if (d) {
//           printBankMutationDirect(d);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan mutasi."),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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

//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//         <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />{" "}
//         Mutasi Rekening Bank
//       </h1>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <select
//               value={accountCode}
//               onChange={(e) => handleBankChange(e.target.value)}
//               className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//             >
//               <option value="" disabled>
//                 -- Pilih Rekening --
//               </option>
//               {banks.map((b) => (
//                 <option key={b.code} value={b.code}>
//                   {b.name} ({b.code})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//               Periode:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={!accountCode}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter Tanggal
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetDate}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* KONTEN UTAMA */}
//       {accountCode && selectedBank ? (
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//           <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                 {selectedBank.name}
//               </h2>
//               <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                 Buku Besar Akun: {selectedBank.code}
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative group z-20">
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Printer className="w-4 h-4" />{" "}
//                   {exporting ? "Menyiapkan..." : "Ekspor Laporan Mutasi"}
//                 </button>
//                 <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                   <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                       Lap. Internal (Asli)
//                     </div>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                     >
//                       Cetak PDF / Layar
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                       Lap. Pajak (Tax)
//                     </div>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Unduh Excel (XLS)
//                     </button>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       Cetak PDF / Layar
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => fetchData(accountCode, startDate, endDate, true)}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                 title="Segarkan Data"
//               >
//                 <RefreshCw className="w-5 h-5" />
//               </button>
//             </div>
//           </div>

//           {/* LIVE SEARCH 0ms + CHIP FILTER */}
//           <div className="mb-4 space-y-2.5">
//             <div className="flex flex-col sm:flex-row items-center gap-3">
//               <div className="relative flex-1 w-full">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Cari uraian mutasi, no. akun, nama akun lawan, atau nominal (real-time)..."
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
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

//               {hasAnyTableFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearch("");
//                     resetAllColumnControls();
//                   }}
//                   className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                 </button>
//               )}
//             </div>

//             {!loading && (
//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   Menampilkan{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {displayedRows.length}
//                   </b>{" "}
//                   dari{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {tableRows.length}
//                   </b>{" "}
//                   baris mutasi
//                 </span>

//                 {hasAnyTableFilterOrSort && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {JRN_TEXT_COLS.map((col) => {
//                       const f = columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                         >
//                           {JRN_COL_LABELS[col]}:
//                           {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         Urut: {JRN_COL_LABELS[sortConfig.key]} (
//                         {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                         <button
//                           type="button"
//                           onClick={() => setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* TABEL RIWAYAT MUTASI */}
//           <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[950px] mb-8">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                   No.
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2">
//                   <TextColumnHeader
//                     label="Uraian / Keterangan"
//                     colKey="desc"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.desc}
//                     isOpen={openFilterCol?.key === "desc"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <TextColumnHeader
//                     label="No. AKUN"
//                     colKey="accountCode"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.accountCode}
//                     isOpen={openFilterCol?.key === "accountCode"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <NumericColumnHeader
//                     label="DEBET"
//                     colKey="debit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <NumericColumnHeader
//                     label="KREDIT"
//                     colKey="credit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                   <NumericColumnHeader
//                     label="SISA SALDO"
//                     colKey="balance"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-4 bg-white dark:bg-transparent" />
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-52">
//                   <TextColumnHeader
//                     label="KETERANGAN / LAWAN"
//                     colKey="accountName"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.accountName}
//                     isOpen={openFilterCol?.key === "accountName"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="animate-pulse">
//                     {Array.from({ length: 9 }).map((__, c) => (
//                       <td
//                         key={c}
//                         className="border border-slate-300 dark:border-slate-600 p-2.5"
//                       >
//                         {c !== 7 && (
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                         )}
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : (
//                 <>
//                   {startDate && (
//                     <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                         -
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                         {formatShortDate(startDate)}
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                         SALDO AWAL (Pindahan)
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td
//                         className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                           saldoAwal < 0
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-700 dark:text-blue-400"
//                         }`}
//                       >
//                         {formatSignedRp(saldoAwal)}
//                       </td>
//                       <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                         Akumulasi historis
//                       </td>
//                     </tr>
//                   )}

//                   {displayedRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={9}
//                         className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyTableFilterOrSort
//                           ? "Tidak ada mutasi yang cocok dengan pencarian atau filter kolom."
//                           : "Belum ada riwayat transaksi pada rentang waktu ini."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedRows.map((row) => (
//                       <tr
//                         key={row.no}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {row.no}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {formatShortDate(row.date)}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2">
//                           {row.desc}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-semibold">
//                           {row.accountCode}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.debit > 0 ? formatRp(row.debit) : ""}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.credit > 0 ? formatRp(row.credit) : ""}
//                         </td>
//                         <td
//                           className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                             row.isBankRow
//                               ? row.balance < 0
//                                 ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                 : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                               : ""
//                           }`}
//                         >
//                           {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                         </td>
//                         <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                           {row.accountName}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </>
//               )}
//             </tbody>
//           </table>

//           {/* FORM MUTASI MANUAL */}
//           <div className="mt-8 bg-blue-50/40 dark:bg-blue-900/10 p-5 rounded-lg border border-blue-100 dark:border-blue-900/30">
//             <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
//               <Edit3 className="w-4 h-4" /> Catat Jurnal Mutasi Manual
//             </h3>
//             <form onSubmit={handleManualSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={manualDate}
//                     onChange={(e) => setManualDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div className="lg:col-span-2">
//                   <label className="block text-xs font-bold mb-1">
//                     Uraian / Keterangan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={manualDesc}
//                     onChange={(e) => setManualDesc(e.target.value)}
//                     placeholder="Ketik uraian mutasi..."
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     No. Akun Lawan
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={targetAcc}
//                     onChange={(e) => setTargetAcc(e.target.value)}
//                     placeholder="Misal: 509"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal DEBET (Uang Masuk ke Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualDebit || ""}
//                       onChange={(e) => {
//                         setManualDebit(Number(e.target.value) || 0);
//                         setManualCredit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     Nominal KREDIT (Uang Keluar dari Bank)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualCredit || ""}
//                       onChange={(e) => {
//                         setManualCredit(Number(e.target.value) || 0);
//                         setManualDebit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end mt-4">
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Mutasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center transition-colors">
//           <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//           <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//             Pilih Rekening Bank
//           </h3>
//           <p className="text-slate-500 dark:text-slate-400">
//             Silakan pilih rekening pada dropdown di atas untuk melihat riwayat
//             mutasinya.
//           </p>
//         </div>
//       )}

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={JRN_COL_LABELS}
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

// // src/pages/Journals.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
//   Search,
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: { code: string; name: string } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   entries: JournalEntryRow[];
// };

// type FlattenedJournalRow = {
//   no: number;
//   date: string;
//   desc: string;
//   accountCode: string;
//   debit: number;
//   credit: number;
//   isBankRow: boolean;
//   balance: number;
//   accountName: string;
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type BankMutationPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   ledgerSub: string;
//   periodLabel: string;
//   printStart: string;
//   printEnd: string;
//   printTo: string;
//   printedAt: string;
//   openingBalance: string;
//   historicalAccum: string;
//   noDescription: string;
//   empty: string;
//   colNo: string;
//   colDate: string;
//   colDesc: string;
//   colAccNo: string;
//   colDebit: string;
//   colCredit: string;
//   colBalance: string;
//   colCounter: string;
// };

// type JournalsCache = {
//   banks: BankOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
// };

// type JrnTextCol = "desc" | "accountCode" | "accountName";
// type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

// const JRN_TEXT_COLS: readonly JrnTextCol[] = [
//   "desc",
//   "accountCode",
//   "accountName",
// ];

// const CACHE_PREFIX = "bmp_journals_mutasi_v1_";
// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null, loc = "en-GB") => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString(loc, {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number,
//   noDescLabel: string
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || noDescLabel,
//       });
//     });
//   });

//   return rows;
// };

// const buildBankMutationHtml = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ): string => {
//   const shortLoc = labels.lang === "en" ? "en-GB" : "id-ID";
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const periodStart = data.startDate
//     ? new Date(data.startDate).toLocaleDateString(labels.dateLocale)
//     : labels.printStart;
//   const periodEnd = data.endDate
//     ? new Date(data.endDate).toLocaleDateString(labels.dateLocale)
//     : labels.printEnd;

//   const flattened = buildFlattenedRows(
//     data.journals,
//     data.bank.code,
//     data.saldoAwal,
//     labels.noDescription
//   );

//   const openingRowHtml = data.startDate
//     ? `
//       <tr class="opening-row">
//         <td class="center">-</td>
//         <td class="center">${escapeHtml(
//           formatShortDate(data.startDate, shortLoc)
//         )}</td>
//         <td class="bold">${escapeHtml(labels.openingBalance)}</td>
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="right bold ${
//           data.saldoAwal < 0 ? "text-red" : "text-blue"
//         }">${escapeHtml(formatSignedRp(data.saldoAwal))}</td>
//         <td class="spacer-cell"></td>
//         <td class="center italic text-muted">${escapeHtml(
//           labels.historicalAccum
//         )}</td>
//       </tr>`
//     : "";

//   const bodyRowsHtml =
//     flattened.length === 0
//       ? `<tr><td colspan="9" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : flattened
//           .map((row) => {
//             const balClass = row.isBankRow
//               ? row.balance < 0
//                 ? "text-red"
//                 : "text-blue"
//               : "";
//             return `
//               <tr>
//                 <td class="center">${row.no}</td>
//                 <td class="center">${escapeHtml(
//                   formatShortDate(row.date, shortLoc)
//                 )}</td>
//                 <td>${escapeHtml(row.desc)}</td>
//                 <td class="center bold font-mono">${escapeHtml(
//                   row.accountCode
//                 )}</td>
//                 <td class="right">${
//                   row.debit > 0 ? escapeHtml(formatRp(row.debit)) : ""
//                 }</td>
//                 <td class="right">${
//                   row.credit > 0 ? escapeHtml(formatRp(row.credit)) : ""
//                 }</td>
//                 <td class="right bold ${balClass}">${
//               row.isBankRow ? escapeHtml(formatSignedRp(row.balance)) : ""
//             }</td>
//                 <td class="spacer-cell"></td>
//                 <td class="center">${escapeHtml(row.accountName)}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)} - ${escapeHtml(data.bank.code)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 14px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .meta-bar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; font-size: 11px; }
//     .meta-left { font-weight: bold; line-height: 1.5; }
//     .meta-right { font-size: 10px; color: #64748b; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 7px; }
//     th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     .spacer-head, .spacer-cell { border: none !important; background: transparent !important; width: 12px; padding: 0; }
//     .opening-row { background-color: #eff6ff; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .italic { font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-red { color: #dc2626; }
//     .text-blue { color: #2563eb; }
//     .text-muted { color: #475569; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//   </div>

//   <div class="meta-bar">
//     <div class="meta-left">
//       <div>${escapeHtml(labels.ledgerSub)} ${escapeHtml(
//     data.bank.name
//   )} (${escapeHtml(data.bank.code)})</div>
//       <div>${escapeHtml(labels.periodLabel)} ${escapeHtml(
//     periodStart
//   )} ${escapeHtml(labels.printTo)} ${escapeHtml(periodEnd)}</div>
//     </div>
//     <div class="meta-right">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 34px;">${escapeHtml(labels.colNo)}</th>
//         <th style="width: 82px;">${escapeHtml(labels.colDate)}</th>
//         <th>${escapeHtml(labels.colDesc)}</th>
//         <th style="width: 68px;">${escapeHtml(labels.colAccNo)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colDebit)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colCredit)}</th>
//         <th style="width: 115px;">${escapeHtml(labels.colBalance)}</th>
//         <th class="spacer-head"></th>
//         <th style="width: 150px;">${escapeHtml(labels.colCounter)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printBankMutationDirect = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ) => {
//   const html = buildBankMutationHtml(data, labels);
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
//   document.title = `Mutasi_${data.bank.code}_${data.reportName}`;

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

// export default function JournalsPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";
//   const shortDateLocale = locale === "en" ? "en-GB" : "id-ID";

//   const colLabels = useMemo<Record<JrnSortCol, string>>(
//     () => ({
//       date: t("journals.colDate"),
//       desc: t("journals.colDesc"),
//       accountCode: t("journals.colAccNo"),
//       debit: t("journals.colDebit"),
//       credit: t("journals.colCredit"),
//       balance: t("journals.colBalance"),
//       accountName: t("journals.colCounter"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);

//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//         };
//         setBanks(fresh.banks);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [accountCode, startDate, endDate, fetchData]);

//   const noDescLabel = t("journals.noDescription");

//   const tableRows = useMemo(
//     () =>
//       accountCode
//         ? buildFlattenedRows(journals, accountCode, saldoAwal, noDescLabel)
//         : [],
//     [journals, accountCode, saldoAwal, noDescLabel]
//   );

//   const extractTextCol = useCallback(
//     (row: FlattenedJournalRow, col: JrnTextCol): string =>
//       String(row[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
//     [tableRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = tableRows.filter((row) => {
//       if (q !== "") {
//         const haystack = [
//           formatShortDate(row.date, shortDateLocale),
//           row.desc,
//           row.accountCode,
//           row.accountName,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
//       if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
//         return false;
//       if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "debit" || key === "credit" || key === "balance") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     tableRows,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     shortDateLocale,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     setSearch("");
//     resetAllColumnControls();
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errIncomplete"),
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errBothAmounts"),
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode || exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         const d: PrintPayload | undefined = res.data?.data;
//         if (d) {
//           printBankMutationDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             ledgerSub: t("journals.ledgerSub"),
//             periodLabel: t("journals.periodLabel"),
//             printStart: t("journals.printStart"),
//             printEnd: t("journals.printEnd"),
//             printTo: t("journals.printTo"),
//             printedAt: t("journals.printedAt"),
//             openingBalance: t("journals.openingBalance"),
//             historicalAccum: t("journals.historicalAccum"),
//             noDescription: t("journals.noDescription"),
//             empty: t("journals.empty"),
//             colNo: t("journals.colNo"),
//             colDate: t("journals.colDate"),
//             colDesc: t("journals.colDesc"),
//             colAccNo: t("journals.colAccNo"),
//             colDebit: t("journals.colDebit"),
//             colCredit: t("journals.colCredit"),
//             colBalance: t("journals.colBalance"),
//             colCounter: t("journals.colCounter"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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

//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//         <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />{" "}
//         {t("journals.title")}
//       </h1>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-3 w-full sm:w-auto">
//             <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <select
//               value={accountCode}
//               onChange={(e) => handleBankChange(e.target.value)}
//               className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//             >
//               <option value="" disabled>
//                 {t("journals.selectAccount")}
//               </option>
//               {banks.map((b) => (
//                 <option key={b.code} value={b.code}>
//                   {b.name} ({b.code})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//               {t("journals.periodLabel")}
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//             />
//           </div>

//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               disabled={!accountCode}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//             >
//               <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetDate}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                 title={t("journals.clearFilterTitle")}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* KONTEN UTAMA */}
//       {accountCode && selectedBank ? (
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//           <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                 {selectedBank.name}
//               </h2>
//               <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                 {t("journals.ledgerSub")} {selectedBank.code}
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative group z-20">
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Printer className="w-4 h-4" />{" "}
//                   {exporting
//                     ? t("journals.preparing")
//                     : t("journals.exportBtn")}
//                 </button>
//                 <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                   <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                     <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                       {t("journals.internalReport")}
//                     </div>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("internal", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       {t("journals.downloadExcel")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("internal", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                     >
//                       {t("journals.printPdf")}
//                     </button>

//                     <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                       {t("journals.taxReport")}
//                     </div>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("pajak", "csv")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       {t("journals.downloadExcel")}
//                     </button>
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       onClick={() => handleExport("pajak", "pdf")}
//                       className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                     >
//                       {t("journals.printPdf")}
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => fetchData(accountCode, startDate, endDate, true)}
//                 className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                 title={t("journals.refreshTitle")}
//               >
//                 <RefreshCw className="w-5 h-5" />
//               </button>
//             </div>
//           </div>

//           {/* LIVE SEARCH 0ms + CHIP FILTER */}
//           <div className="mb-4 space-y-2.5">
//             <div className="flex flex-col sm:flex-row items-center gap-3">
//               <div className="relative flex-1 w-full">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder={t("journals.searchPlaceholder")}
//                   className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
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

//               {hasAnyTableFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearch("");
//                     resetAllColumnControls();
//                   }}
//                   className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" />{" "}
//                   {t("journals.resetFilter")}
//                 </button>
//               )}
//             </div>

//             {!loading && (
//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   {t("journals.showingCount", {
//                     shown: displayedRows.length,
//                     total: tableRows.length,
//                   })}
//                 </span>

//                 {hasAnyTableFilterOrSort && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {JRN_TEXT_COLS.map((col) => {
//                       const f = columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                         >
//                           {colLabels[col]}:
//                           {f.firstLetter &&
//                             ` ${t("journals.startsWith")} "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         {t("journals.sortPrefix")} {colLabels[sortConfig.key]} (
//                         {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                         <button
//                           type="button"
//                           onClick={() => setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* TABEL RIWAYAT MUTASI */}
//           <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[950px] mb-8">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                   {t("journals.colNo")}
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2">
//                   <TextColumnHeader
//                     label={colLabels.desc}
//                     colKey="desc"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.desc}
//                     isOpen={openFilterCol?.key === "desc"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <TextColumnHeader
//                     label={colLabels.accountCode}
//                     colKey="accountCode"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.accountCode}
//                     isOpen={openFilterCol?.key === "accountCode"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <NumericColumnHeader
//                     label={colLabels.debit}
//                     colKey="debit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                   <NumericColumnHeader
//                     label={colLabels.credit}
//                     colKey="credit"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.balance}
//                     colKey="balance"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-4 bg-white dark:bg-transparent" />
//                 <th className="border border-slate-400 dark:border-slate-600 p-2 w-52">
//                   <TextColumnHeader
//                     label={colLabels.accountName}
//                     colKey="accountName"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.accountName}
//                     isOpen={openFilterCol?.key === "accountName"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="animate-pulse">
//                     {Array.from({ length: 9 }).map((__, c) => (
//                       <td
//                         key={c}
//                         className="border border-slate-300 dark:border-slate-600 p-2.5"
//                       >
//                         {c !== 7 && (
//                           <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                         )}
//                       </td>
//                     ))}
//                   </tr>
//                 ))
//               ) : (
//                 <>
//                   {startDate && (
//                     <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                         -
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                         {formatShortDate(startDate, shortDateLocale)}
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                         {t("journals.openingBalance")}
//                       </td>
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                       <td
//                         className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                           saldoAwal < 0
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-700 dark:text-blue-400"
//                         }`}
//                       >
//                         {formatSignedRp(saldoAwal)}
//                       </td>
//                       <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                       <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                         {t("journals.historicalAccum")}
//                       </td>
//                     </tr>
//                   )}

//                   {displayedRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={9}
//                         className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyTableFilterOrSort
//                           ? t("journals.emptyFiltered")
//                           : t("journals.empty")}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedRows.map((row) => (
//                       <tr
//                         key={row.no}
//                         className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {row.no}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                           {formatShortDate(row.date, shortDateLocale)}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2">
//                           {row.desc}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-semibold">
//                           {row.accountCode}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.debit > 0 ? formatRp(row.debit) : ""}
//                         </td>
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                           {row.credit > 0 ? formatRp(row.credit) : ""}
//                         </td>
//                         <td
//                           className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                             row.isBankRow
//                               ? row.balance < 0
//                                 ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                 : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                               : ""
//                           }`}
//                         >
//                           {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                         </td>
//                         <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                         <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                           {row.accountName}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </>
//               )}
//             </tbody>
//           </table>

//           {/* FORM MUTASI MANUAL */}
//           <div className="mt-8 bg-blue-50/40 dark:bg-blue-900/10 p-5 rounded-lg border border-blue-100 dark:border-blue-900/30">
//             <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
//               <Edit3 className="w-4 h-4" /> {t("journals.manualTitle")}
//             </h3>
//             <form onSubmit={handleManualSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     {t("journals.colDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={manualDate}
//                     onChange={(e) => setManualDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div className="lg:col-span-2">
//                   <label className="block text-xs font-bold mb-1">
//                     {t("journals.colDesc")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={manualDesc}
//                     onChange={(e) => setManualDesc(e.target.value)}
//                     placeholder={t("journals.manualDescPh")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     {t("journals.manualTargetAcc")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={targetAcc}
//                     onChange={(e) => setTargetAcc(e.target.value)}
//                     placeholder={t("journals.manualTargetPh")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     {t("journals.manualDebit")}
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualDebit || ""}
//                       onChange={(e) => {
//                         setManualDebit(Number(e.target.value) || 0);
//                         setManualCredit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-bold mb-1">
//                     {t("journals.manualCredit")}
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       min={0}
//                       value={manualCredit || ""}
//                       onChange={(e) => {
//                         setManualCredit(Number(e.target.value) || 0);
//                         setManualDebit(0);
//                       }}
//                       placeholder="0"
//                       className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end mt-4">
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting
//                     ? t("journals.saving")
//                     : t("journals.saveMutationBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       ) : (
//         <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center transition-colors">
//           <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//           <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//             {t("journals.emptySelectTitle")}
//           </h3>
//           <p className="text-slate-500 dark:text-slate-400">
//             {t("journals.emptySelectDesc")}
//           </p>
//         </div>
//       )}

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

// // src/pages/Journals.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
//   Search,
//   RotateCcw,
//   FileSpreadsheet,
//   Plus,
//   Trash2,
//   CheckCircle,
//   AlertCircle,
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type ActiveTab = "bank" | "memorial";
// type MemorialScope = "memorial" | "all";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type CoaOption = {
//   code: string;
//   name: string;
//   normal_balance?: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   account?: { code: string; name: string } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   total_debit?: number;
//   total_credit?: number;
//   entries: JournalEntryRow[];
// };

// type FlattenedJournalRow = {
//   no: number;
//   date: string;
//   desc: string;
//   accountCode: string;
//   debit: number;
//   credit: number;
//   isBankRow: boolean;
//   balance: number;
//   accountName: string;
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type BankMutationPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   ledgerSub: string;
//   periodLabel: string;
//   printStart: string;
//   printEnd: string;
//   printTo: string;
//   printedAt: string;
//   openingBalance: string;
//   historicalAccum: string;
//   noDescription: string;
//   empty: string;
//   colNo: string;
//   colDate: string;
//   colDesc: string;
//   colAccNo: string;
//   colDebit: string;
//   colCredit: string;
//   colBalance: string;
//   colCounter: string;
// };

// type JournalsCache = {
//   banks: BankOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
// };

// type MemorialCache = {
//   accounts: CoaOption[];
//   journals: JournalDoc[];
//   canCreate: boolean;
// };

// type MemorialFormLine = {
//   id: string;
//   account_code: string;
//   debit: number;
//   credit: number;
// };

// type JrnTextCol = "desc" | "accountCode" | "accountName";
// type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

// const JRN_TEXT_COLS: readonly JrnTextCol[] = [
//   "desc",
//   "accountCode",
//   "accountName",
// ];

// const CACHE_PREFIX = "bmp_journals_mutasi_v1_";
// const MEMORIAL_CACHE_PREFIX = "bmp_journals_memorial_v1_";

// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const buildMemorialCacheKey = (
//   scope: MemorialScope,
//   sDate: string,
//   eDate: string
// ) => `${MEMORIAL_CACHE_PREFIX}${scope}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null, loc = "en-GB") => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString(loc, {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const createEmptyLine = (seed: number): MemorialFormLine => ({
//   id: `line_${Date.now()}_${seed}_${Math.random().toString(36).slice(2, 6)}`,
//   account_code: "",
//   debit: 0,
//   credit: 0,
// });

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number,
//   noDescLabel: string
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || noDescLabel,
//       });
//     });
//   });

//   return rows;
// };

// const buildBankMutationHtml = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ): string => {
//   const shortLoc = labels.lang === "en" ? "en-GB" : "id-ID";
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const periodStart = data.startDate
//     ? new Date(data.startDate).toLocaleDateString(labels.dateLocale)
//     : labels.printStart;
//   const periodEnd = data.endDate
//     ? new Date(data.endDate).toLocaleDateString(labels.dateLocale)
//     : labels.printEnd;

//   const flattened = buildFlattenedRows(
//     data.journals,
//     data.bank.code,
//     data.saldoAwal,
//     labels.noDescription
//   );

//   const openingRowHtml = data.startDate
//     ? `
//       <tr class="opening-row">
//         <td class="center">-</td>
//         <td class="center">${escapeHtml(
//           formatShortDate(data.startDate, shortLoc)
//         )}</td>
//         <td class="bold">${escapeHtml(labels.openingBalance)}</td>
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="right bold ${
//           data.saldoAwal < 0 ? "text-red" : "text-blue"
//         }">${escapeHtml(formatSignedRp(data.saldoAwal))}</td>
//         <td class="spacer-cell"></td>
//         <td class="center italic text-muted">${escapeHtml(
//           labels.historicalAccum
//         )}</td>
//       </tr>`
//     : "";

//   const bodyRowsHtml =
//     flattened.length === 0
//       ? `<tr><td colspan="9" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : flattened
//           .map((row) => {
//             const balClass = row.isBankRow
//               ? row.balance < 0
//                 ? "text-red"
//                 : "text-blue"
//               : "";
//             return `
//               <tr>
//                 <td class="center">${row.no}</td>
//                 <td class="center">${escapeHtml(
//                   formatShortDate(row.date, shortLoc)
//                 )}</td>
//                 <td>${escapeHtml(row.desc)}</td>
//                 <td class="center bold font-mono">${escapeHtml(
//                   row.accountCode
//                 )}</td>
//                 <td class="right">${
//                   row.debit > 0 ? escapeHtml(formatRp(row.debit)) : ""
//                 }</td>
//                 <td class="right">${
//                   row.credit > 0 ? escapeHtml(formatRp(row.credit)) : ""
//                 }</td>
//                 <td class="right bold ${balClass}">${
//               row.isBankRow ? escapeHtml(formatSignedRp(row.balance)) : ""
//             }</td>
//                 <td class="spacer-cell"></td>
//                 <td class="center">${escapeHtml(row.accountName)}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)} - ${escapeHtml(data.bank.code)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 14px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .meta-bar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; font-size: 11px; }
//     .meta-left { font-weight: bold; line-height: 1.5; }
//     .meta-right { font-size: 10px; color: #64748b; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 7px; }
//     th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     .spacer-head, .spacer-cell { border: none !important; background: transparent !important; width: 12px; padding: 0; }
//     .opening-row { background-color: #eff6ff; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .italic { font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-red { color: #dc2626; }
//     .text-blue { color: #2563eb; }
//     .text-muted { color: #475569; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//   </div>

//   <div class="meta-bar">
//     <div class="meta-left">
//       <div>${escapeHtml(labels.ledgerSub)} ${escapeHtml(
//     data.bank.name
//   )} (${escapeHtml(data.bank.code)})</div>
//       <div>${escapeHtml(labels.periodLabel)} ${escapeHtml(
//     periodStart
//   )} ${escapeHtml(labels.printTo)} ${escapeHtml(periodEnd)}</div>
//     </div>
//     <div class="meta-right">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 34px;">${escapeHtml(labels.colNo)}</th>
//         <th style="width: 82px;">${escapeHtml(labels.colDate)}</th>
//         <th>${escapeHtml(labels.colDesc)}</th>
//         <th style="width: 68px;">${escapeHtml(labels.colAccNo)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colDebit)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colCredit)}</th>
//         <th style="width: 115px;">${escapeHtml(labels.colBalance)}</th>
//         <th class="spacer-head"></th>
//         <th style="width: 150px;">${escapeHtml(labels.colCounter)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printBankMutationDirect = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ) => {
//   const html = buildBankMutationHtml(data, labels);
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
//   document.title = `Mutasi_${data.bank.code}_${data.reportName}`;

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

// export default function JournalsPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";
//   const shortDateLocale = locale === "en" ? "en-GB" : "id-ID";

//   const [activeTab, setActiveTab] = useState<ActiveTab>("bank");

//   const colLabels = useMemo<Record<JrnSortCol, string>>(
//     () => ({
//       date: t("journals.colDate"),
//       desc: t("journals.colDesc"),
//       accountCode: t("journals.colAccNo"),
//       debit: t("journals.colDebit"),
//       credit: t("journals.colCredit"),
//       balance: t("journals.colBalance"),
//       accountName: t("journals.colCounter"),
//     }),
//     [t]
//   );

//   // ================= TAB 1: MUTASI BANK STATE =================
//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);

//   // ================= TAB 2: JURNAL UMUM / MEMORIAL STATE =================
//   const initialMemorialCacheRef = useRef<MemorialCache | null>(
//     readSwrCache<MemorialCache>(buildMemorialCacheKey("memorial", "", ""))
//   );

//   const [memScope, setMemScope] = useState<MemorialScope>("memorial");
//   const [memStartDate, setMemStartDate] = useState("");
//   const [memEndDate, setMemEndDate] = useState("");
//   const [memSearch, setMemSearch] = useState("");
//   const [memAccounts, setMemAccounts] = useState<CoaOption[]>(
//     () => initialMemorialCacheRef.current?.accounts ?? []
//   );
//   const [memJournals, setMemJournals] = useState<JournalDoc[]>(
//     () => initialMemorialCacheRef.current?.journals ?? []
//   );
//   const [memCanCreate, setMemCanCreate] = useState<boolean>(
//     () => initialMemorialCacheRef.current?.canCreate ?? true
//   );
//   const [memLoading, setMemLoading] = useState<boolean>(
//     () => initialMemorialCacheRef.current === null
//   );

//   // Modal Form Multi-Baris Jurnal Memorial
//   const [showMemorialModal, setShowMemorialModal] = useState(false);
//   const [memFormDate, setMemFormDate] = useState(todayStr());
//   const [memFormRefNo, setMemFormRefNo] = useState("");
//   const [memFormDesc, setMemFormDesc] = useState("");
//   const [memFormLines, setMemFormLines] = useState<MemorialFormLine[]>(() => [
//     createEmptyLine(1),
//     createEmptyLine(2),
//   ]);
//   const [savingMemorial, setSavingMemorial] = useState(false);

//   // ================= FETCHERS =================
//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//         };
//         setBanks(fresh.banks);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   const fetchMemorial = useCallback(
//     async (
//       scope: MemorialScope,
//       sDate = "",
//       eDate = "",
//       forceRefresh = false
//     ) => {
//       const key = buildMemorialCacheKey(scope, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<MemorialCache>(key) : null;

//       if (cached) {
//         setMemAccounts(cached.accounts);
//         setMemJournals(cached.journals);
//         setMemCanCreate(cached.canCreate);
//         setMemLoading(false);
//       } else if (!forceRefresh) {
//         setMemLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = { scope };
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals/memorial", { params });
//         const d = res.data?.data;
//         const fresh: MemorialCache = {
//           accounts: d?.accounts ?? [],
//           journals: d?.journals ?? [],
//           canCreate: d?.permissions?.can_create ?? true,
//         };
//         setMemAccounts(fresh.accounts);
//         setMemJournals(fresh.journals);
//         setMemCanCreate(fresh.canCreate);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errMemorialLoad")),
//         });
//       } finally {
//         setMemLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     if (activeTab === "memorial") {
//       fetchMemorial(memScope, memStartDate, memEndDate, false);
//     }
//   }, [activeTab, memScope, memStartDate, memEndDate, fetchMemorial]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(MEMORIAL_CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//       if (activeTab === "memorial") {
//         fetchMemorial(memScope, memStartDate, memEndDate, true);
//       }
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [
//     accountCode,
//     startDate,
//     endDate,
//     activeTab,
//     memScope,
//     memStartDate,
//     memEndDate,
//     fetchData,
//     fetchMemorial,
//   ]);

//   // ================= MEMO TAB 1: BANK =================
//   const noDescLabel = t("journals.noDescription");

//   const tableRows = useMemo(
//     () =>
//       accountCode
//         ? buildFlattenedRows(journals, accountCode, saldoAwal, noDescLabel)
//         : [],
//     [journals, accountCode, saldoAwal, noDescLabel]
//   );

//   const extractTextCol = useCallback(
//     (row: FlattenedJournalRow, col: JrnTextCol): string =>
//       String(row[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
//     [tableRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = tableRows.filter((row) => {
//       if (q !== "") {
//         const haystack = [
//           formatShortDate(row.date, shortDateLocale),
//           row.desc,
//           row.accountCode,
//           row.accountName,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
//       if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
//         return false;
//       if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "debit" || key === "credit" || key === "balance") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     tableRows,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     shortDateLocale,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // ================= MEMO TAB 2: MEMORIAL =================
//   const displayedMemorialJournals = useMemo(() => {
//     const q = memSearch.trim().toLowerCase();
//     if (!q) return memJournals;

//     return memJournals.filter((j) => {
//       const entriesText = j.entries
//         .map(
//           (e) =>
//             `${e.account_code} ${e.account?.name || ""} ${e.debit || ""} ${
//               e.credit || ""
//             }`
//         )
//         .join(" ");
//       const haystack = [
//         formatShortDate(j.date, shortDateLocale),
//         j.reference_no || "",
//         j.description || "",
//         entriesText,
//       ]
//         .join(" ")
//         .toLowerCase();
//       return haystack.includes(q);
//     });
//   }, [memJournals, memSearch, shortDateLocale]);

//   const memTotals = useMemo(() => {
//     let debit = 0;
//     let credit = 0;
//     let validCount = 0;

//     for (const line of memFormLines) {
//       const d = Number(line.debit) || 0;
//       const c = Number(line.credit) || 0;
//       debit += d;
//       credit += c;
//       if (line.account_code && (d > 0 || c > 0)) {
//         validCount++;
//       }
//     }

//     const diff = Math.abs(debit - credit);
//     const isBalanced = debit > 0 && diff <= 0.01 && validCount >= 2;
//     return { debit, credit, diff, validCount, isBalanced };
//   }, [memFormLines]);

//   // ================= HANDLERS TAB 1 =================
//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     setSearch("");
//     resetAllColumnControls();
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errIncomplete"),
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errBothAmounts"),
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode || exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         const d: PrintPayload | undefined = res.data?.data;
//         if (d) {
//           printBankMutationDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             ledgerSub: t("journals.ledgerSub"),
//             periodLabel: t("journals.periodLabel"),
//             printStart: t("journals.printStart"),
//             printEnd: t("journals.printEnd"),
//             printTo: t("journals.printTo"),
//             printedAt: t("journals.printedAt"),
//             openingBalance: t("journals.openingBalance"),
//             historicalAccum: t("journals.historicalAccum"),
//             noDescription: t("journals.noDescription"),
//             empty: t("journals.empty"),
//             colNo: t("journals.colNo"),
//             colDate: t("journals.colDate"),
//             colDesc: t("journals.colDesc"),
//             colAccNo: t("journals.colAccNo"),
//             colDebit: t("journals.colDebit"),
//             colCredit: t("journals.colCredit"),
//             colBalance: t("journals.colBalance"),
//             colCounter: t("journals.colCounter"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // ================= HANDLERS TAB 2: MEMORIAL =================
//   const openMemorialModal = () => {
//     setMemFormDate(todayStr());
//     setMemFormRefNo("");
//     setMemFormDesc("");
//     setMemFormLines([createEmptyLine(1), createEmptyLine(2)]);
//     setShowMemorialModal(true);
//     if (memAccounts.length === 0) {
//       fetchMemorial(memScope, memStartDate, memEndDate, false);
//     }
//   };

//   const addMemorialLine = () => {
//     setMemFormLines((prev) => [...prev, createEmptyLine(prev.length + 1)]);
//   };

//   const removeMemorialLine = (lineId: string) => {
//     setMemFormLines((prev) =>
//       prev.length <= 2 ? prev : prev.filter((l) => l.id !== lineId)
//     );
//   };

//   const updateMemorialLine = (
//     lineId: string,
//     patch: Partial<Omit<MemorialFormLine, "id">>
//   ) => {
//     setMemFormLines((prev) =>
//       prev.map((l) => (l.id === lineId ? { ...l, ...patch } : l))
//     );
//   };

//   const handleMemorialSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setFeedback(null);

//     const activeEntries = memFormLines
//       .filter((l) => l.account_code && (l.debit > 0 || l.credit > 0))
//       .map((l) => ({
//         account_code: l.account_code,
//         debit: l.debit > 0 ? l.debit : 0,
//         credit: l.credit > 0 ? l.credit : 0,
//       }));

//     if (activeEntries.length < 2 || memTotals.debit <= 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errMemorialLines"),
//       });
//       return;
//     }

//     if (!memTotals.isBalanced) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errMemorialUnbalanced"),
//       });
//       return;
//     }

//     setSavingMemorial(true);
//     try {
//       const res = await api.post("/journals", {
//         date: memFormDate,
//         reference_no: memFormRefNo.trim() || null,
//         description: memFormDesc.trim(),
//         is_memorial: true,
//         entries: activeEntries,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setShowMemorialModal(false);
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchMemorial(memScope, memStartDate, memEndDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSavingMemorial(false);
//     }
//   };

//   const handleMemorialFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchMemorial(memScope, memStartDate, memEndDate, false);
//   };

//   const handleResetMemorialDates = () => {
//     setMemStartDate("");
//     setMemEndDate("");
//     fetchMemorial(memScope, "", "", false);
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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

//       {/* HEADER + TAB SWITCHER */}
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//         <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//           {activeTab === "bank" ? (
//             <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />
//           ) : (
//             <FileSpreadsheet className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
//           )}
//           {activeTab === "bank"
//             ? t("journals.title")
//             : t("journals.memorialTitle")}
//         </h1>

//         <div className="inline-flex bg-slate-200/80 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={() => setActiveTab("bank")}
//             className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//               activeTab === "bank"
//                 ? "bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 shadow-sm"
//                 : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
//             }`}
//           >
//             <DollarSign className="w-4 h-4" /> {t("journals.tabBank")}
//           </button>
//           <button
//             type="button"
//             onClick={() => setActiveTab("memorial")}
//             className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//               activeTab === "memorial"
//                 ? "bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-400 shadow-sm"
//                 : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
//             }`}
//           >
//             <FileSpreadsheet className="w-4 h-4" /> {t("journals.tabMemorial")}
//           </button>
//         </div>
//       </div>

//       {/* ==================== TAB 1: MUTASI REKENING BANK ==================== */}
//       {activeTab === "bank" && (
//         <>
//           <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//             <form
//               onSubmit={handleFilterSubmit}
//               className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//             >
//               <div className="flex items-center gap-3 w-full sm:w-auto">
//                 <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//                   <Briefcase className="w-5 h-5" />
//                 </div>
//                 <select
//                   value={accountCode}
//                   onChange={(e) => handleBankChange(e.target.value)}
//                   className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//                 >
//                   <option value="" disabled>
//                     {t("journals.selectAccount")}
//                   </option>
//                   {banks.map((b) => (
//                     <option key={b.code} value={b.code}>
//                       {b.name} ({b.code})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//                   {t("journals.periodLabel")}
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//                 <span className="text-slate-400 font-bold">-</span>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <button
//                   type="submit"
//                   disabled={!accountCode}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//                 >
//                   <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//                 </button>
//                 {(startDate || endDate) && (
//                   <button
//                     type="button"
//                     onClick={handleResetDate}
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                     title={t("journals.clearFilterTitle")}
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>
//             </form>
//           </div>

//           {accountCode && selectedBank ? (
//             <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//               <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//                 <div>
//                   <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                     {selectedBank.name}
//                   </h2>
//                   <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                     {t("journals.ledgerSub")} {selectedBank.code}
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <div className="relative group z-20">
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                     >
//                       <Printer className="w-4 h-4" />{" "}
//                       {exporting
//                         ? t("journals.preparing")
//                         : t("journals.exportBtn")}
//                     </button>
//                     <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                       <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                         <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                           {t("journals.internalReport")}
//                         </div>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("internal", "csv")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.downloadExcel")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("internal", "pdf")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                         >
//                           {t("journals.printPdf")}
//                         </button>

//                         <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                           {t("journals.taxReport")}
//                         </div>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("pajak", "csv")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.downloadExcel")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("pajak", "pdf")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.printPdf")}
//                         </button>
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       fetchData(accountCode, startDate, endDate, true)
//                     }
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                     title={t("journals.refreshTitle")}
//                   >
//                     <RefreshCw className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>

//               {/* LIVE SEARCH 0ms + CHIP FILTER */}
//               <div className="mb-4 space-y-2.5">
//                 <div className="flex flex-col sm:flex-row items-center gap-3">
//                   <div className="relative flex-1 w-full">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                     <input
//                       type="text"
//                       value={search}
//                       onChange={(e) => setSearch(e.target.value)}
//                       placeholder={t("journals.searchPlaceholder")}
//                       className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                     />
//                     {search && (
//                       <button
//                         type="button"
//                         onClick={() => setSearch("")}
//                         className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                       >
//                         <X className="w-4 h-4" />
//                       </button>
//                     )}
//                   </div>

//                   {hasAnyTableFilterOrSort && (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSearch("");
//                         resetAllColumnControls();
//                       }}
//                       className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//                     >
//                       <RotateCcw className="w-3.5 h-3.5" />{" "}
//                       {t("journals.resetFilter")}
//                     </button>
//                   )}
//                 </div>

//                 {!loading && (
//                   <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                     <span>
//                       {t("journals.showingCount", {
//                         shown: displayedRows.length,
//                         total: tableRows.length,
//                       })}
//                     </span>

//                     {hasAnyTableFilterOrSort && (
//                       <div className="flex flex-wrap items-center gap-1.5">
//                         {JRN_TEXT_COLS.map((col) => {
//                           const f = columnFilters[col];
//                           if (!f.text.trim() && !f.firstLetter) return null;
//                           return (
//                             <span
//                               key={col}
//                               className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                             >
//                               {colLabels[col]}:
//                               {f.firstLetter &&
//                                 ` ${t("journals.startsWith")} "${
//                                   f.firstLetter
//                                 }"`}
//                               {f.firstLetter && f.text.trim() && " +"}
//                               {f.text.trim() && ` "${f.text.trim()}"`}
//                               <button
//                                 type="button"
//                                 onClick={() => resetColumnFilter(col)}
//                                 className="hover:text-red-500"
//                               >
//                                 <X className="w-3 h-3" />
//                               </button>
//                             </span>
//                           );
//                         })}
//                         {sortConfig && (
//                           <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                             {t("journals.sortPrefix")}{" "}
//                             {colLabels[sortConfig.key]} (
//                             {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                             <button
//                               type="button"
//                               onClick={() => setSortConfig(null)}
//                               className="hover:text-red-500"
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* TABEL RIWAYAT MUTASI */}
//               <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[950px] mb-8">
//                 <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                   <tr>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                       {t("journals.colNo")}
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                       <NumericColumnHeader
//                         label={colLabels.date}
//                         colKey="date"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2">
//                       <TextColumnHeader
//                         label={colLabels.desc}
//                         colKey="desc"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.desc}
//                         isOpen={openFilterCol?.key === "desc"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <TextColumnHeader
//                         label={colLabels.accountCode}
//                         colKey="accountCode"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.accountCode}
//                         isOpen={openFilterCol?.key === "accountCode"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.debit}
//                         colKey="debit"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.credit}
//                         colKey="credit"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                       <NumericColumnHeader
//                         label={colLabels.balance}
//                         colKey="balance"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-4 bg-white dark:bg-transparent" />
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-52">
//                       <TextColumnHeader
//                         label={colLabels.accountName}
//                         colKey="accountName"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.accountName}
//                         isOpen={openFilterCol?.key === "accountName"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                         align="center"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading ? (
//                     Array.from({ length: 5 }).map((_, i) => (
//                       <tr key={i} className="animate-pulse">
//                         {Array.from({ length: 9 }).map((__, c) => (
//                           <td
//                             key={c}
//                             className="border border-slate-300 dark:border-slate-600 p-2.5"
//                           >
//                             {c !== 7 && (
//                               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                             )}
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   ) : (
//                     <>
//                       {startDate && (
//                         <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                             -
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                             {formatShortDate(startDate, shortDateLocale)}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                             {t("journals.openingBalance")}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td
//                             className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                               saldoAwal < 0
//                                 ? "text-red-600 dark:text-red-400"
//                                 : "text-blue-700 dark:text-blue-400"
//                             }`}
//                           >
//                             {formatSignedRp(saldoAwal)}
//                           </td>
//                           <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                             {t("journals.historicalAccum")}
//                           </td>
//                         </tr>
//                       )}

//                       {displayedRows.length === 0 ? (
//                         <tr>
//                           <td
//                             colSpan={9}
//                             className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                           >
//                             {hasAnyTableFilterOrSort
//                               ? t("journals.emptyFiltered")
//                               : t("journals.empty")}
//                           </td>
//                         </tr>
//                       ) : (
//                         displayedRows.map((row) => (
//                           <tr
//                             key={row.no}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                           >
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                               {row.no}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                               {formatShortDate(row.date, shortDateLocale)}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2">
//                               {row.desc}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-semibold">
//                               {row.accountCode}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                               {row.debit > 0 ? formatRp(row.debit) : ""}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                               {row.credit > 0 ? formatRp(row.credit) : ""}
//                             </td>
//                             <td
//                               className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                                 row.isBankRow
//                                   ? row.balance < 0
//                                     ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                     : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                                   : ""
//                               }`}
//                             >
//                               {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                             </td>
//                             <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                               {row.accountName}
//                             </td>
//                           </tr>
//                         ))
//                       )}
//                     </>
//                   )}
//                 </tbody>
//               </table>

//               {/* FORM MUTASI MANUAL */}
//               <div className="mt-8 bg-blue-50/40 dark:bg-blue-900/10 p-5 rounded-lg border border-blue-100 dark:border-blue-900/30">
//                 <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-4 flex items-center gap-2">
//                   <Edit3 className="w-4 h-4" /> {t("journals.manualTitle")}
//                 </h3>
//                 <form onSubmit={handleManualSubmit}>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.colDate")}
//                       </label>
//                       <input
//                         type="date"
//                         required
//                         value={manualDate}
//                         onChange={(e) => setManualDate(e.target.value)}
//                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                       />
//                     </div>
//                     <div className="lg:col-span-2">
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.colDesc")}
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={manualDesc}
//                         onChange={(e) => setManualDesc(e.target.value)}
//                         placeholder={t("journals.manualDescPh")}
//                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.manualTargetAcc")}
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={targetAcc}
//                         onChange={(e) => setTargetAcc(e.target.value)}
//                         placeholder={t("journals.manualTargetPh")}
//                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.manualDebit")}
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           type="number"
//                           min={0}
//                           value={manualDebit || ""}
//                           onChange={(e) => {
//                             setManualDebit(Number(e.target.value) || 0);
//                             setManualCredit(0);
//                           }}
//                           placeholder="0"
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.manualCredit")}
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           type="number"
//                           min={0}
//                           value={manualCredit || ""}
//                           onChange={(e) => {
//                             setManualCredit(Number(e.target.value) || 0);
//                             setManualDebit(0);
//                           }}
//                           placeholder="0"
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex justify-end mt-4">
//                     <button
//                       type="submit"
//                       disabled={submitting}
//                       className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                     >
//                       <Save className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("journals.saving")
//                         : t("journals.saveMutationBtn")}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           ) : (
//             <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center transition-colors">
//               <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//               <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//                 {t("journals.emptySelectTitle")}
//               </h3>
//               <p className="text-slate-500 dark:text-slate-400">
//                 {t("journals.emptySelectDesc")}
//               </p>
//             </div>
//           )}

//           {/* POPOVER FILTER KOLOM */}
//           <ColumnFilterPopover
//             openFilterCol={openFilterCol}
//             columnLabels={colLabels}
//             columnFilters={columnFilters}
//             availableLetters={availableLetters}
//             sortConfig={sortConfig}
//             onClose={() => setOpenFilterCol(null)}
//             onExplicitSort={setExplicitSort}
//             onUpdateFilter={updateColumnFilter}
//             onResetColumn={resetColumnFilter}
//           />
//         </>
//       )}

//       {/* ==================== TAB 2: JURNAL UMUM / MEMORIAL (NON-KAS) ==================== */}
//       {activeTab === "memorial" && (
//         <div className="space-y-5">
//           {/* FILTER & ACTION BAR MEMORIAL */}
//           <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4 transition-colors">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
//               <p className="text-sm text-slate-500 dark:text-slate-400">
//                 {t("journals.memorialSubtitle")}
//               </p>

//               <div className="flex items-center gap-2 w-full md:w-auto">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     fetchMemorial(memScope, memStartDate, memEndDate, true)
//                   }
//                   className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                   title={t("journals.refreshTitle")}
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                 </button>
//                 {memCanCreate && (
//                   <button
//                     type="button"
//                     onClick={openMemorialModal}
//                     className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//                   >
//                     <Plus className="w-4 h-4" /> {t("journals.memorialNewBtn")}
//                   </button>
//                 )}
//               </div>
//             </div>

//             <form
//               onSubmit={handleMemorialFilterSubmit}
//               className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-700"
//             >
//               <select
//                 value={memScope}
//                 onChange={(e) => setMemScope(e.target.value as MemorialScope)}
//                 className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//               >
//                 <option value="memorial">{t("journals.scopeMemorial")}</option>
//                 <option value="all">{t("journals.scopeAll")}</option>
//               </select>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <input
//                   type="date"
//                   value={memStartDate}
//                   onChange={(e) => setMemStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//                 <span className="text-slate-400 font-bold">-</span>
//                 <input
//                   type="date"
//                   value={memEndDate}
//                   onChange={(e) => setMemEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   type="submit"
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1.5 transition-colors"
//                 >
//                   <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//                 </button>
//                 {(memStartDate || memEndDate) && (
//                   <button
//                     type="button"
//                     onClick={handleResetMemorialDates}
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3 py-2 rounded-lg transition-colors"
//                     title={t("journals.clearFilterTitle")}
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               <div className="relative flex-1 w-full sm:min-w-[240px]">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={memSearch}
//                   onChange={(e) => setMemSearch(e.target.value)}
//                   placeholder={t("journals.memorialSearchPh")}
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//                 {memSearch && (
//                   <button
//                     type="button"
//                     onClick={() => setMemSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>
//             </form>

//             {!memLoading && (
//               <div className="text-xs text-slate-500 dark:text-slate-400">
//                 {t("journals.memorialShowing", {
//                   shown: displayedMemorialJournals.length,
//                   total: memJournals.length,
//                 })}
//               </div>
//             )}
//           </div>

//           {/* DAFTAR VOUCHER JURNAL MEMORIAL */}
//           {memLoading ? (
//             <div className="space-y-4 animate-pulse">
//               {Array.from({ length: 3 }).map((_, i) => (
//                 <div
//                   key={i}
//                   className="h-36 bg-slate-200 dark:bg-slate-700 rounded-xl"
//                 />
//               ))}
//             </div>
//           ) : displayedMemorialJournals.length === 0 ? (
//             <div className="bg-white dark:bg-slate-800 p-12 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-2">
//               <FileSpreadsheet className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
//               <p className="text-slate-500 dark:text-slate-400 font-medium">
//                 {t("journals.memorialEmpty")}
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {displayedMemorialJournals.map((j) => {
//                 const jDebit =
//                   j.total_debit ??
//                   j.entries.reduce((s, e) => s + Number(e.debit ?? 0), 0);
//                 const jCredit =
//                   j.total_credit ??
//                   j.entries.reduce((s, e) => s + Number(e.credit ?? 0), 0);

//                 return (
//                   <div
//                     key={j.id}
//                     className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//                   >
//                     <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
//                       <div className="space-y-0.5">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-200 dark:border-indigo-800">
//                             {j.reference_no || `JRN-${j.id}`}
//                           </span>
//                           <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
//                             {formatShortDate(j.date, shortDateLocale)}
//                           </span>
//                         </div>
//                         <p className="text-sm font-bold text-slate-800 dark:text-white">
//                           {j.description}
//                         </p>
//                       </div>

//                       <div className="text-xs font-bold text-right shrink-0">
//                         <span className="text-emerald-700 dark:text-emerald-400">
//                           {formatRp(jDebit)}
//                         </span>
//                         <span className="text-slate-400 mx-1.5">/</span>
//                         <span className="text-blue-700 dark:text-blue-400">
//                           {formatRp(jCredit)}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto">
//                       <table className="w-full text-sm border-collapse">
//                         <thead className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
//                           <tr>
//                             <th className="py-2 px-5 text-left w-32">
//                               {t("journals.colAccNo")}
//                             </th>
//                             <th className="py-2 px-5 text-left">
//                               {t("journals.colCounter")}
//                             </th>
//                             <th className="py-2 px-5 text-right w-40">
//                               {t("journals.colDebit")}
//                             </th>
//                             <th className="py-2 px-5 text-right w-40">
//                               {t("journals.colCredit")}
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {j.entries.map((entry) => (
//                             <tr
//                               key={entry.id}
//                               className="border-b border-slate-50 dark:border-slate-700/60 last:border-b-0 hover:bg-slate-50/70 dark:hover:bg-slate-700/30"
//                             >
//                               <td className="py-2 px-5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
//                                 {entry.account_code}
//                               </td>
//                               <td
//                                 className={`py-2 px-5 font-medium ${
//                                   entry.credit > 0
//                                     ? "pl-10 text-slate-600 dark:text-slate-300"
//                                     : "text-slate-800 dark:text-white"
//                                 }`}
//                               >
//                                 {entry.account?.name ||
//                                   t("journals.noDescription")}
//                               </td>
//                               <td className="py-2 px-5 text-right font-semibold text-emerald-700 dark:text-emerald-400">
//                                 {entry.debit > 0 ? formatRp(entry.debit) : "-"}
//                               </td>
//                               <td className="py-2 px-5 text-right font-semibold text-blue-700 dark:text-blue-400">
//                                 {entry.credit > 0
//                                   ? formatRp(entry.credit)
//                                   : "-"}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}

//       {/* ==================== MODAL BUAT JURNAL MEMORIAL MULTI-BARIS ==================== */}
//       {showMemorialModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowMemorialModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                 <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 {t("journals.memorialModalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowMemorialModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleMemorialSubmit}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-5">
//                 {/* Header Dokumen */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       {t("journals.colDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={memFormDate}
//                       onChange={(e) => setMemFormDate(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       {t("journals.memorialRefLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={100}
//                       value={memFormRefNo}
//                       onChange={(e) => setMemFormRefNo(e.target.value)}
//                       placeholder={t("journals.memorialRefPh")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("journals.colDesc")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={500}
//                     value={memFormDesc}
//                     onChange={(e) => setMemFormDesc(e.target.value)}
//                     placeholder={t("journals.memorialDescPh")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>

//                 {/* Baris Multi-Akun */}
//                 <div className="space-y-3">
//                   <div className="flex items-center justify-between">
//                     <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                       {t("journals.memorialLinesTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addMemorialLine}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-3.5 h-3.5" /> {t("journals.addLineBtn")}
//                     </button>
//                   </div>

//                   <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                     <table className="w-full text-sm border-collapse min-w-[650px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                         <tr>
//                           <th className="p-2.5 text-center w-10">#</th>
//                           <th className="p-2.5 text-left">
//                             {t("journals.colAccNo")} / {t("journals.colCounter")}
//                           </th>
//                           <th className="p-2.5 text-right w-44">
//                             {t("journals.colDebit")} (Rp)
//                           </th>
//                           <th className="p-2.5 text-right w-44">
//                             {t("journals.colCredit")} (Rp)
//                           </th>
//                           <th className="p-2.5 text-center w-12" />
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                         {memFormLines.map((line, idx) => (
//                           <tr key={line.id}>
//                             <td className="p-2 text-center text-xs font-bold text-slate-400">
//                               {idx + 1}
//                             </td>
//                             <td className="p-2">
//                               <select
//                                 required
//                                 value={line.account_code}
//                                 onChange={(e) =>
//                                   updateMemorialLine(line.id, {
//                                     account_code: e.target.value,
//                                   })
//                                 }
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//                               >
//                                 <option value="" disabled>
//                                   {t("journals.selectCoaPh")}
//                                 </option>
//                                 {memAccounts.map((acc) => (
//                                   <option key={acc.code} value={acc.code}>
//                                     [{acc.code}] {acc.name}
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={line.debit || ""}
//                                 onChange={(e) => {
//                                   const val = Number(e.target.value) || 0;
//                                   updateMemorialLine(line.id, {
//                                     debit: val,
//                                     credit: val > 0 ? 0 : line.credit,
//                                   });
//                                 }}
//                                 placeholder="0"
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500"
//                               />
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={line.credit || ""}
//                                 onChange={(e) => {
//                                   const val = Number(e.target.value) || 0;
//                                   updateMemorialLine(line.id, {
//                                     credit: val,
//                                     debit: val > 0 ? 0 : line.debit,
//                                   });
//                                 }}
//                                 placeholder="0"
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                               />
//                             </td>
//                             <td className="p-2 text-center">
//                               <button
//                                 type="button"
//                                 disabled={memFormLines.length <= 2}
//                                 onClick={() => removeMemorialLine(line.id)}
//                                 className="text-slate-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed p-1 rounded"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Ringkasan Balance Real-Time */}
//                   <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//                     <div className="flex flex-wrap items-center gap-5 text-sm">
//                       <div>
//                         <span className="text-xs text-slate-500 dark:text-slate-400 block">
//                           {t("journals.totalDebit")}
//                         </span>
//                         <span className="font-black text-emerald-700 dark:text-emerald-400">
//                           {formatRp(memTotals.debit)}
//                         </span>
//                       </div>
//                       <div>
//                         <span className="text-xs text-slate-500 dark:text-slate-400 block">
//                           {t("journals.totalCredit")}
//                         </span>
//                         <span className="font-black text-blue-700 dark:text-blue-400">
//                           {formatRp(memTotals.credit)}
//                         </span>
//                       </div>
//                       {memTotals.diff > 0.01 && (
//                         <div>
//                           <span className="text-xs text-rose-500 block">
//                             {t("journals.diffLabel")}
//                           </span>
//                           <span className="font-black text-rose-600 dark:text-rose-400">
//                             {formatRp(memTotals.diff)}
//                           </span>
//                         </div>
//                       )}
//                     </div>

//                     {memTotals.isBalanced ? (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
//                         <CheckCircle className="w-4 h-4" />{" "}
//                         {t("journals.balancedBadge")}
//                       </span>
//                     ) : (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                         <AlertCircle className="w-4 h-4" />{" "}
//                         {t("journals.unbalancedBadge")}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowMemorialModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("journals.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingMemorial || !memTotals.isBalanced}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingMemorial
//                     ? t("journals.saving")
//                     : t("journals.saveMemorialBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/Journals.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
//   Search,
//   RotateCcw,
//   FileSpreadsheet,
//   Plus,
//   Trash2,
//   CheckCircle,
//   AlertCircle,
//   Copy,
//   Eye,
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type ActiveTab = "bank" | "memorial";
// type MemorialScope = "memorial" | "all";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type CoaOption = {
//   code: string;
//   name: string;
//   normal_balance?: string;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   is_reconciled?: boolean;
//   account?: {
//     code: string;
//     name: string;
//     normal_balance?: string;
//   } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   total_debit?: number;
//   total_credit?: number;
//   entries: JournalEntryRow[];
// };

// type FlattenedJournalRow = {
//   no: number;
//   journalId: number;
//   entryId: number;
//   journal: JournalDoc;
//   entry: JournalEntryRow;
//   date: string;
//   desc: string;
//   accountCode: string;
//   debit: number;
//   credit: number;
//   isBankRow: boolean;
//   balance: number;
//   accountName: string;
// };

// type DetailModalState = {
//   journal: JournalDoc;
//   focusedEntryId?: number;
//   focusedAccountCode?: string;
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type BankMutationPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   ledgerSub: string;
//   periodLabel: string;
//   printStart: string;
//   printEnd: string;
//   printTo: string;
//   printedAt: string;
//   openingBalance: string;
//   historicalAccum: string;
//   noDescription: string;
//   empty: string;
//   colNo: string;
//   colDate: string;
//   colDesc: string;
//   colAccNo: string;
//   colDebit: string;
//   colCredit: string;
//   colBalance: string;
//   colCounter: string;
// };

// type JournalsCache = {
//   banks: BankOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
// };

// type MemorialCache = {
//   accounts: CoaOption[];
//   journals: JournalDoc[];
//   canCreate: boolean;
// };

// type MemorialFormLine = {
//   id: string;
//   account_code: string;
//   debit: number;
//   credit: number;
// };

// type JrnTextCol = "desc" | "accountCode" | "accountName";
// type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

// const JRN_TEXT_COLS: readonly JrnTextCol[] = [
//   "desc",
//   "accountCode",
//   "accountName",
// ];

// const CACHE_PREFIX = "bmp_journals_mutasi_v2_";
// const MEMORIAL_CACHE_PREFIX = "bmp_journals_memorial_v2_";

// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const buildMemorialCacheKey = (
//   scope: MemorialScope,
//   sDate: string,
//   eDate: string
// ) => `${MEMORIAL_CACHE_PREFIX}${scope}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null, loc = "en-GB") => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString(loc, {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const createEmptyLine = (seed: number): MemorialFormLine => ({
//   id: `line_${Date.now()}_${seed}_${Math.random().toString(36).slice(2, 6)}`,
//   account_code: "",
//   debit: 0,
//   credit: 0,
// });

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const detectJournalSource = (refNo?: string | null, isEn = false): string => {
//   const ref = (refNo || "").toUpperCase();
//   if (ref.startsWith("MEM-") || ref.startsWith("JU-") || ref.startsWith("OB-"))
//     return isEn ? "General / Memorial Journal" : "Jurnal Umum / Memorial";
//   if (ref.startsWith("PAY-EXP-"))
//     return isEn ? "Expense Settlement" : "Pelunasan Biaya (KBD)";
//   if (ref.startsWith("EXP-"))
//     return isEn ? "Expense Accrual" : "Pencatatan Biaya";
//   if (ref.startsWith("ADJ-BNK-"))
//     return isEn ? "Bank Reconciliation Adjustment" : "Penyesuaian Rekonsiliasi Bank";
//   if (ref.includes("/GKP/") || ref.includes("/SJ/") || ref.includes("/SO/"))
//     return isEn ? "Sales Transaction" : "Transaksi Penjualan";
//   if (ref.includes("/PI/") || ref.startsWith("RCV-P-"))
//     return isEn ? "Purchase Transaction" : "Transaksi Pembelian";
//   if (ref.includes("/RET/"))
//     return isEn ? "Return Transaction" : "Transaksi Retur";
//   return isEn ? "Manual / General Entry" : "Jurnal Manual / Umum";
// };

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number,
//   noDescLabel: string
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         journalId: j.id,
//         entryId: entry.id,
//         journal: j,
//         entry,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || noDescLabel,
//       });
//     });
//   });

//   return rows;
// };

// const buildBankMutationHtml = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ): string => {
//   const shortLoc = labels.lang === "en" ? "en-GB" : "id-ID";
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const periodStart = data.startDate
//     ? new Date(data.startDate).toLocaleDateString(labels.dateLocale)
//     : labels.printStart;
//   const periodEnd = data.endDate
//     ? new Date(data.endDate).toLocaleDateString(labels.dateLocale)
//     : labels.printEnd;

//   const flattened = buildFlattenedRows(
//     data.journals,
//     data.bank.code,
//     data.saldoAwal,
//     labels.noDescription
//   );

//   const openingRowHtml = data.startDate
//     ? `
//       <tr class="opening-row">
//         <td class="center">-</td>
//         <td class="center">${escapeHtml(
//           formatShortDate(data.startDate, shortLoc)
//         )}</td>
//         <td class="bold">${escapeHtml(labels.openingBalance)}</td>
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="right bold ${
//           data.saldoAwal < 0 ? "text-red" : "text-blue"
//         }">${escapeHtml(formatSignedRp(data.saldoAwal))}</td>
//         <td class="spacer-cell"></td>
//         <td class="center italic text-muted">${escapeHtml(
//           labels.historicalAccum
//         )}</td>
//       </tr>`
//     : "";

//   const bodyRowsHtml =
//     flattened.length === 0
//       ? `<tr><td colspan="9" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : flattened
//           .map((row) => {
//             const balClass = row.isBankRow
//               ? row.balance < 0
//                 ? "text-red"
//                 : "text-blue"
//               : "";
//             return `
//               <tr>
//                 <td class="center">${row.no}</td>
//                 <td class="center">${escapeHtml(
//                   formatShortDate(row.date, shortLoc)
//                 )}</td>
//                 <td>${escapeHtml(row.desc)}</td>
//                 <td class="center bold font-mono">${escapeHtml(
//                   row.accountCode
//                 )}</td>
//                 <td class="right">${
//                   row.debit > 0 ? escapeHtml(formatRp(row.debit)) : ""
//                 }</td>
//                 <td class="right">${
//                   row.credit > 0 ? escapeHtml(formatRp(row.credit)) : ""
//                 }</td>
//                 <td class="right bold ${balClass}">${
//               row.isBankRow ? escapeHtml(formatSignedRp(row.balance)) : ""
//             }</td>
//                 <td class="spacer-cell"></td>
//                 <td class="center">${escapeHtml(row.accountName)}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)} - ${escapeHtml(data.bank.code)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 14px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .meta-bar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; font-size: 11px; }
//     .meta-left { font-weight: bold; line-height: 1.5; }
//     .meta-right { font-size: 10px; color: #64748b; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 7px; }
//     th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     .spacer-head, .spacer-cell { border: none !important; background: transparent !important; width: 12px; padding: 0; }
//     .opening-row { background-color: #eff6ff; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .italic { font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-red { color: #dc2626; }
//     .text-blue { color: #2563eb; }
//     .text-muted { color: #475569; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//   </div>

//   <div class="meta-bar">
//     <div class="meta-left">
//       <div>${escapeHtml(labels.ledgerSub)} ${escapeHtml(
//     data.bank.name
//   )} (${escapeHtml(data.bank.code)})</div>
//       <div>${escapeHtml(labels.periodLabel)} ${escapeHtml(
//     periodStart
//   )} ${escapeHtml(labels.printTo)} ${escapeHtml(periodEnd)}</div>
//     </div>
//     <div class="meta-right">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 34px;">${escapeHtml(labels.colNo)}</th>
//         <th style="width: 82px;">${escapeHtml(labels.colDate)}</th>
//         <th>${escapeHtml(labels.colDesc)}</th>
//         <th style="width: 68px;">${escapeHtml(labels.colAccNo)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colDebit)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colCredit)}</th>
//         <th style="width: 115px;">${escapeHtml(labels.colBalance)}</th>
//         <th class="spacer-head"></th>
//         <th style="width: 150px;">${escapeHtml(labels.colCounter)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printBankMutationDirect = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ) => {
//   const html = buildBankMutationHtml(data, labels);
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
//   document.title = `Mutasi_${data.bank.code}_${data.reportName}`;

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

// export default function JournalsPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";
//   const shortDateLocale = locale === "en" ? "en-GB" : "id-ID";

//   const [activeTab, setActiveTab] = useState<ActiveTab>("bank");

//   const colLabels = useMemo<Record<JrnSortCol, string>>(
//     () => ({
//       date: t("journals.colDate"),
//       desc: t("journals.colDesc"),
//       accountCode: t("journals.colAccNo"),
//       debit: t("journals.colDebit"),
//       credit: t("journals.colCredit"),
//       balance: t("journals.colBalance"),
//       accountName: t("journals.colCounter"),
//     }),
//     [t]
//   );

//   // ================= TAB 1: MUTASI BANK STATE =================
//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

//   // Form Mutasi Manual + Refs untuk smooth scroll & fokus harga saat Duplikat
//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);
//   const [duplicatedFromDesc, setDuplicatedFromDesc] = useState<string | null>(
//     null
//   );

//   const manualFormRef = useRef<HTMLDivElement | null>(null);
//   const manualDebitInputRef = useRef<HTMLInputElement | null>(null);
//   const manualCreditInputRef = useRef<HTMLInputElement | null>(null);

//   // ================= MODAL DETAIL JURNAL & AKUN =================
//   const [detailModal, setDetailModal] = useState<DetailModalState | null>(null);

//   // ================= TAB 2: JURNAL UMUM / MEMORIAL STATE =================
//   const initialMemorialCacheRef = useRef<MemorialCache | null>(
//     readSwrCache<MemorialCache>(buildMemorialCacheKey("memorial", "", ""))
//   );

//   const [memScope, setMemScope] = useState<MemorialScope>("memorial");
//   const [memStartDate, setMemStartDate] = useState("");
//   const [memEndDate, setMemEndDate] = useState("");
//   const [memSearch, setMemSearch] = useState("");
//   const [memAccounts, setMemAccounts] = useState<CoaOption[]>(
//     () => initialMemorialCacheRef.current?.accounts ?? []
//   );
//   const [memJournals, setMemJournals] = useState<JournalDoc[]>(
//     () => initialMemorialCacheRef.current?.journals ?? []
//   );
//   const [memCanCreate, setMemCanCreate] = useState<boolean>(
//     () => initialMemorialCacheRef.current?.canCreate ?? true
//   );
//   const [memLoading, setMemLoading] = useState<boolean>(
//     () => initialMemorialCacheRef.current === null
//   );

//   // Modal Form Multi-Baris Jurnal Memorial
//   const [showMemorialModal, setShowMemorialModal] = useState(false);
//   const [memFormDate, setMemFormDate] = useState(todayStr());
//   const [memFormRefNo, setMemFormRefNo] = useState("");
//   const [memFormDesc, setMemFormDesc] = useState("");
//   const [memFormLines, setMemFormLines] = useState<MemorialFormLine[]>(() => [
//     createEmptyLine(1),
//     createEmptyLine(2),
//   ]);
//   const [memDuplicatedDesc, setMemDuplicatedDesc] = useState<string | null>(
//     null
//   );
//   const [savingMemorial, setSavingMemorial] = useState(false);

//   // ================= FETCHERS =================
//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//         };
//         setBanks(fresh.banks);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   const fetchMemorial = useCallback(
//     async (
//       scope: MemorialScope,
//       sDate = "",
//       eDate = "",
//       forceRefresh = false
//     ) => {
//       const key = buildMemorialCacheKey(scope, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<MemorialCache>(key) : null;

//       if (cached) {
//         setMemAccounts(cached.accounts);
//         setMemJournals(cached.journals);
//         setMemCanCreate(cached.canCreate);
//         setMemLoading(false);
//       } else if (!forceRefresh) {
//         setMemLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = { scope };
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals/memorial", { params });
//         const d = res.data?.data;
//         const fresh: MemorialCache = {
//           accounts: d?.accounts ?? [],
//           journals: d?.journals ?? [],
//           canCreate: d?.permissions?.can_create ?? true,
//         };
//         setMemAccounts(fresh.accounts);
//         setMemJournals(fresh.journals);
//         setMemCanCreate(fresh.canCreate);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errMemorialLoad")),
//         });
//       } finally {
//         setMemLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     if (activeTab === "memorial") {
//       fetchMemorial(memScope, memStartDate, memEndDate, false);
//     }
//   }, [activeTab, memScope, memStartDate, memEndDate, fetchMemorial]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(MEMORIAL_CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//       if (activeTab === "memorial") {
//         fetchMemorial(memScope, memStartDate, memEndDate, true);
//       }
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [
//     accountCode,
//     startDate,
//     endDate,
//     activeTab,
//     memScope,
//     memStartDate,
//     memEndDate,
//     fetchData,
//     fetchMemorial,
//   ]);

//   // ================= MEMO TAB 1: BANK =================
//   const noDescLabel = t("journals.noDescription");

//   const tableRows = useMemo(
//     () =>
//       accountCode
//         ? buildFlattenedRows(journals, accountCode, saldoAwal, noDescLabel)
//         : [],
//     [journals, accountCode, saldoAwal, noDescLabel]
//   );

//   const extractTextCol = useCallback(
//     (row: FlattenedJournalRow, col: JrnTextCol): string =>
//       String(row[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
//     [tableRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = tableRows.filter((row) => {
//       if (q !== "") {
//         const haystack = [
//           formatShortDate(row.date, shortDateLocale),
//           row.desc,
//           row.accountCode,
//           row.accountName,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
//       if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
//         return false;
//       if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "debit" || key === "credit" || key === "balance") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     tableRows,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     shortDateLocale,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // ================= MEMO TAB 2: MEMORIAL =================
//   const displayedMemorialJournals = useMemo(() => {
//     const q = memSearch.trim().toLowerCase();
//     if (!q) return memJournals;

//     return memJournals.filter((j) => {
//       const entriesText = j.entries
//         .map(
//           (e) =>
//             `${e.account_code} ${e.account?.name || ""} ${e.debit || ""} ${
//               e.credit || ""
//             }`
//         )
//         .join(" ");
//       const haystack = [
//         formatShortDate(j.date, shortDateLocale),
//         j.reference_no || "",
//         j.description || "",
//         entriesText,
//       ]
//         .join(" ")
//         .toLowerCase();
//       return haystack.includes(q);
//     });
//   }, [memJournals, memSearch, shortDateLocale]);

//   const memTotals = useMemo(() => {
//     let debit = 0;
//     let credit = 0;
//     let validCount = 0;

//     for (const line of memFormLines) {
//       const d = Number(line.debit) || 0;
//       const c = Number(line.credit) || 0;
//       debit += d;
//       credit += c;
//       if (line.account_code && (d > 0 || c > 0)) {
//         validCount++;
//       }
//     }

//     const diff = Math.abs(debit - credit);
//     const isBalanced = debit > 0 && diff <= 0.01 && validCount >= 2;
//     return { debit, credit, diff, validCount, isBalanced };
//   }, [memFormLines]);

//   // ================= HANDLER DUPLIKAT & DETAIL =================
//   const openDetailModal = (
//     journal: JournalDoc,
//     focusedEntry?: JournalEntryRow
//   ) => {
//     setDetailModal({
//       journal,
//       focusedEntryId: focusedEntry?.id,
//       focusedAccountCode: focusedEntry?.account_code,
//     });
//   };

//   const openDuplicateToMemorialModal = useCallback(
//     (journal: JournalDoc) => {
//       const cleanDate = journal.date ? journal.date.split("T")[0] : todayStr();
//       const clonedLines: MemorialFormLine[] = journal.entries.map((ent, i) => ({
//         id: `dup_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
//         account_code: ent.account_code,
//         debit: Math.round(Number(ent.debit) || 0),
//         credit: Math.round(Number(ent.credit) || 0),
//       }));

//       while (clonedLines.length < 2) {
//         clonedLines.push(createEmptyLine(clonedLines.length + 1));
//       }

//       setMemFormDate(cleanDate);
//       setMemFormRefNo("");
//       setMemFormDesc(journal.description);
//       setMemFormLines(clonedLines);
//       setMemDuplicatedDesc(journal.description);
//       setShowMemorialModal(true);

//       if (memAccounts.length === 0) {
//         fetchMemorial(memScope, memStartDate, memEndDate, false);
//       }
//     },
//     [memAccounts.length, fetchMemorial, memScope, memStartDate, memEndDate]
//   );

//   const handleDuplicateJournal = useCallback(
//     (journal: JournalDoc) => {
//       setDetailModal(null);

//       // Jika sedang di Tab 1 (Mutasi Bank) & jurnal terdiri dari 2 baris (Bank + 1 Akun Lawan):
//       // langsung isi Form Mutasi Manual di bawah, scroll, dan fokus ke nominal agar tinggal ubah harga!
//       if (activeTab === "bank" && accountCode && journal.entries.length === 2) {
//         const bankEntry = journal.entries.find(
//           (e) => e.account_code === accountCode
//         );
//         const contraEntry = journal.entries.find(
//           (e) => e.account_code !== accountCode
//         );

//         if (bankEntry && contraEntry) {
//           const cleanDate = journal.date
//             ? journal.date.split("T")[0]
//             : todayStr();
//           const debitVal = Math.round(Number(bankEntry.debit) || 0);
//           const creditVal = Math.round(Number(bankEntry.credit) || 0);

//           setManualDate(cleanDate);
//           setManualDesc(journal.description);
//           setTargetAcc(contraEntry.account_code);
//           setManualDebit(debitVal);
//           setManualCredit(creditVal);
//           setDuplicatedFromDesc(journal.description);

//           window.setTimeout(() => {
//             manualFormRef.current?.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//             const targetInput =
//               debitVal > 0
//                 ? manualDebitInputRef.current
//                 : manualCreditInputRef.current;
//             if (targetInput) {
//               targetInput.focus();
//               targetInput.select();
//             }
//           }, 80);
//           return;
//         }
//       }

//       // Untuk Tab 2 (Memorial) atau jurnal multi-baris (>2 akun): buka Modal Memorial terisi penuh
//       openDuplicateToMemorialModal(journal);
//     },
//     [activeTab, accountCode, openDuplicateToMemorialModal]
//   );

//   const resetManualForm = () => {
//     setManualDate(todayStr());
//     setManualDesc("");
//     setTargetAcc("");
//     setManualDebit(0);
//     setManualCredit(0);
//     setDuplicatedFromDesc(null);
//   };

//   // ================= HANDLERS TAB 1 =================
//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     setSearch("");
//     setDuplicatedFromDesc(null);
//     resetAllColumnControls();
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errIncomplete"),
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errBothAmounts"),
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       setDuplicatedFromDesc(null);
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode || exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         const d: PrintPayload | undefined = res.data?.data;
//         if (d) {
//           printBankMutationDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             ledgerSub: t("journals.ledgerSub"),
//             periodLabel: t("journals.periodLabel"),
//             printStart: t("journals.printStart"),
//             printEnd: t("journals.printEnd"),
//             printTo: t("journals.printTo"),
//             printedAt: t("journals.printedAt"),
//             openingBalance: t("journals.openingBalance"),
//             historicalAccum: t("journals.historicalAccum"),
//             noDescription: t("journals.noDescription"),
//             empty: t("journals.empty"),
//             colNo: t("journals.colNo"),
//             colDate: t("journals.colDate"),
//             colDesc: t("journals.colDesc"),
//             colAccNo: t("journals.colAccNo"),
//             colDebit: t("journals.colDebit"),
//             colCredit: t("journals.colCredit"),
//             colBalance: t("journals.colBalance"),
//             colCounter: t("journals.colCounter"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // ================= HANDLERS TAB 2: MEMORIAL =================
//   const openMemorialModal = () => {
//     setMemFormDate(todayStr());
//     setMemFormRefNo("");
//     setMemFormDesc("");
//     setMemFormLines([createEmptyLine(1), createEmptyLine(2)]);
//     setMemDuplicatedDesc(null);
//     setShowMemorialModal(true);
//     if (memAccounts.length === 0) {
//       fetchMemorial(memScope, memStartDate, memEndDate, false);
//     }
//   };

//   const addMemorialLine = () => {
//     setMemFormLines((prev) => [...prev, createEmptyLine(prev.length + 1)]);
//   };

//   const removeMemorialLine = (lineId: string) => {
//     setMemFormLines((prev) =>
//       prev.length <= 2 ? prev : prev.filter((l) => l.id !== lineId)
//     );
//   };

//   const updateMemorialLine = (
//     lineId: string,
//     patch: Partial<Omit<MemorialFormLine, "id">>
//   ) => {
//     setMemFormLines((prev) =>
//       prev.map((l) => (l.id === lineId ? { ...l, ...patch } : l))
//     );
//   };

//   const handleMemorialSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setFeedback(null);

//     const activeEntries = memFormLines
//       .filter((l) => l.account_code && (l.debit > 0 || l.credit > 0))
//       .map((l) => ({
//         account_code: l.account_code,
//         debit: l.debit > 0 ? l.debit : 0,
//         credit: l.credit > 0 ? l.credit : 0,
//       }));

//     if (activeEntries.length < 2 || memTotals.debit <= 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errMemorialLines"),
//       });
//       return;
//     }

//     if (!memTotals.isBalanced) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errMemorialUnbalanced"),
//       });
//       return;
//     }

//     setSavingMemorial(true);
//     try {
//       const res = await api.post("/journals", {
//         date: memFormDate,
//         reference_no: memFormRefNo.trim() || null,
//         description: memFormDesc.trim(),
//         is_memorial: true,
//         entries: activeEntries,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setShowMemorialModal(false);
//       setMemDuplicatedDesc(null);
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       if (accountCode) {
//         await fetchData(accountCode, startDate, endDate, true);
//       }
//       await fetchMemorial(memScope, memStartDate, memEndDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSavingMemorial(false);
//     }
//   };

//   const handleMemorialFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchMemorial(memScope, memStartDate, memEndDate, false);
//   };

//   const handleResetMemorialDates = () => {
//     setMemStartDate("");
//     setMemEndDate("");
//     fetchMemorial(memScope, "", "", false);
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   // Hitung data Detail Modal Akun & Jurnal
//   const detailComputed = useMemo(() => {
//     if (!detailModal) return null;
//     const { journal, focusedEntryId, focusedAccountCode } = detailModal;
//     const totalDebit = journal.entries.reduce(
//       (sum, e) => sum + Number(e.debit || 0),
//       0
//     );
//     const totalCredit = journal.entries.reduce(
//       (sum, e) => sum + Number(e.credit || 0),
//       0
//     );
//     const diff = Math.abs(totalDebit - totalCredit);
//     const isBalanced = totalDebit > 0 && diff <= 0.01;

//     const focusedEntry =
//       journal.entries.find((e) => e.id === focusedEntryId) ??
//       journal.entries.find((e) => e.account_code === focusedAccountCode) ??
//       journal.entries[0] ??
//       null;

//     return { journal, totalDebit, totalCredit, diff, isBalanced, focusedEntry };
//   }, [detailModal]);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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

//       {/* HEADER + TAB SWITCHER */}
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//         <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//           {activeTab === "bank" ? (
//             <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />
//           ) : (
//             <FileSpreadsheet className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
//           )}
//           {activeTab === "bank"
//             ? t("journals.title")
//             : t("journals.memorialTitle")}
//         </h1>

//         <div className="inline-flex bg-slate-200/80 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={() => setActiveTab("bank")}
//             className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//               activeTab === "bank"
//                 ? "bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 shadow-sm"
//                 : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
//             }`}
//           >
//             <DollarSign className="w-4 h-4" /> {t("journals.tabBank")}
//           </button>
//           <button
//             type="button"
//             onClick={() => setActiveTab("memorial")}
//             className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//               activeTab === "memorial"
//                 ? "bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-400 shadow-sm"
//                 : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
//             }`}
//           >
//             <FileSpreadsheet className="w-4 h-4" /> {t("journals.tabMemorial")}
//           </button>
//         </div>
//       </div>

//       {/* ==================== TAB 1: MUTASI REKENING BANK ==================== */}
//       {activeTab === "bank" && (
//         <>
//           <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//             <form
//               onSubmit={handleFilterSubmit}
//               className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//             >
//               <div className="flex items-center gap-3 w-full sm:w-auto">
//                 <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//                   <Briefcase className="w-5 h-5" />
//                 </div>
//                 <select
//                   value={accountCode}
//                   onChange={(e) => handleBankChange(e.target.value)}
//                   className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//                 >
//                   <option value="" disabled>
//                     {t("journals.selectAccount")}
//                   </option>
//                   {banks.map((b) => (
//                     <option key={b.code} value={b.code}>
//                       {b.name} ({b.code})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//                   {t("journals.periodLabel")}
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//                 <span className="text-slate-400 font-bold">-</span>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <button
//                   type="submit"
//                   disabled={!accountCode}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//                 >
//                   <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//                 </button>
//                 {(startDate || endDate) && (
//                   <button
//                     type="button"
//                     onClick={handleResetDate}
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                     title={t("journals.clearFilterTitle")}
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>
//             </form>
//           </div>

//           {accountCode && selectedBank ? (
//             <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//               <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//                 <div>
//                   <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                     {selectedBank.name}
//                   </h2>
//                   <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                     {t("journals.ledgerSub")} {selectedBank.code}
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <div className="relative group z-20">
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                     >
//                       <Printer className="w-4 h-4" />{" "}
//                       {exporting
//                         ? t("journals.preparing")
//                         : t("journals.exportBtn")}
//                     </button>
//                     <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                       <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                         <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                           {t("journals.internalReport")}
//                         </div>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("internal", "csv")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.downloadExcel")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("internal", "pdf")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                         >
//                           {t("journals.printPdf")}
//                         </button>

//                         <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                           {t("journals.taxReport")}
//                         </div>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("pajak", "csv")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.downloadExcel")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("pajak", "pdf")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.printPdf")}
//                         </button>
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       fetchData(accountCode, startDate, endDate, true)
//                     }
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                     title={t("journals.refreshTitle")}
//                   >
//                     <RefreshCw className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>

//               {/* LIVE SEARCH 0ms + CHIP FILTER */}
//               <div className="mb-4 space-y-2.5">
//                 <div className="flex flex-col sm:flex-row items-center gap-3">
//                   <div className="relative flex-1 w-full">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                     <input
//                       type="text"
//                       value={search}
//                       onChange={(e) => setSearch(e.target.value)}
//                       placeholder={t("journals.searchPlaceholder")}
//                       className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                     />
//                     {search && (
//                       <button
//                         type="button"
//                         onClick={() => setSearch("")}
//                         className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                       >
//                         <X className="w-4 h-4" />
//                       </button>
//                     )}
//                   </div>

//                   {hasAnyTableFilterOrSort && (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSearch("");
//                         resetAllColumnControls();
//                       }}
//                       className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//                     >
//                       <RotateCcw className="w-3.5 h-3.5" />{" "}
//                       {t("journals.resetFilter")}
//                     </button>
//                   )}
//                 </div>

//                 {!loading && (
//                   <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                     <span>
//                       {t("journals.showingCount", {
//                         shown: displayedRows.length,
//                         total: tableRows.length,
//                       })}
//                     </span>

//                     {hasAnyTableFilterOrSort && (
//                       <div className="flex flex-wrap items-center gap-1.5">
//                         {JRN_TEXT_COLS.map((col) => {
//                           const f = columnFilters[col];
//                           if (!f.text.trim() && !f.firstLetter) return null;
//                           return (
//                             <span
//                               key={col}
//                               className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                             >
//                               {colLabels[col]}:
//                               {f.firstLetter &&
//                                 ` ${t("journals.startsWith")} "${
//                                   f.firstLetter
//                                 }"`}
//                               {f.firstLetter && f.text.trim() && " +"}
//                               {f.text.trim() && ` "${f.text.trim()}"`}
//                               <button
//                                 type="button"
//                                 onClick={() => resetColumnFilter(col)}
//                                 className="hover:text-red-500"
//                               >
//                                 <X className="w-3 h-3" />
//                               </button>
//                             </span>
//                           );
//                         })}
//                         {sortConfig && (
//                           <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                             {t("journals.sortPrefix")}{" "}
//                             {colLabels[sortConfig.key]} (
//                             {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                             <button
//                               type="button"
//                               onClick={() => setSortConfig(null)}
//                               className="hover:text-red-500"
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* TABEL RIWAYAT MUTASI (KLIK BARIS = DETAIL AKUN & JURNAL, TOMBOL DUPLIKAT) */}
//               <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[1040px] mb-8">
//                 <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                   <tr>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                       {t("journals.colNo")}
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.date}
//                         colKey="date"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2">
//                       <TextColumnHeader
//                         label={colLabels.desc}
//                         colKey="desc"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.desc}
//                         isOpen={openFilterCol?.key === "desc"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-28">
//                       <TextColumnHeader
//                         label={colLabels.accountCode}
//                         colKey="accountCode"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.accountCode}
//                         isOpen={openFilterCol?.key === "accountCode"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.debit}
//                         colKey="debit"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.credit}
//                         colKey="credit"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                       <NumericColumnHeader
//                         label={colLabels.balance}
//                         colKey="balance"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-3 bg-white dark:bg-transparent" />
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-44">
//                       <TextColumnHeader
//                         label={colLabels.accountName}
//                         colKey="accountName"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.accountName}
//                         isOpen={openFilterCol?.key === "accountName"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24">
//                       {t("journals.colAction")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading ? (
//                     Array.from({ length: 5 }).map((_, i) => (
//                       <tr key={i} className="animate-pulse">
//                         {Array.from({ length: 10 }).map((__, c) => (
//                           <td
//                             key={c}
//                             className="border border-slate-300 dark:border-slate-600 p-2.5"
//                           >
//                             {c !== 7 && (
//                               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                             )}
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   ) : (
//                     <>
//                       {startDate && (
//                         <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                             -
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                             {formatShortDate(startDate, shortDateLocale)}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                             {t("journals.openingBalance")}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td
//                             className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                               saldoAwal < 0
//                                 ? "text-red-600 dark:text-red-400"
//                                 : "text-blue-700 dark:text-blue-400"
//                             }`}
//                           >
//                             {formatSignedRp(saldoAwal)}
//                           </td>
//                           <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                             {t("journals.historicalAccum")}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                             -
//                           </td>
//                         </tr>
//                       )}

//                       {displayedRows.length === 0 ? (
//                         <tr>
//                           <td
//                             colSpan={10}
//                             className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                           >
//                             {hasAnyTableFilterOrSort
//                               ? t("journals.emptyFiltered")
//                               : t("journals.empty")}
//                           </td>
//                         </tr>
//                       ) : (
//                         displayedRows.map((row) => (
//                           <tr
//                             key={`${row.journalId}-${row.entryId}-${row.no}`}
//                             onClick={() =>
//                               openDetailModal(row.journal, row.entry)
//                             }
//                             title={t("journals.detailTitle")}
//                             className="hover:bg-blue-50/50 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
//                           >
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                               {row.no}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-center whitespace-nowrap">
//                               {formatShortDate(row.date, shortDateLocale)}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2">
//                               {row.desc}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-mono font-bold text-indigo-700 dark:text-indigo-400">
//                               {row.accountCode}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium whitespace-nowrap">
//                               {row.debit > 0 ? formatRp(row.debit) : ""}
//                             </td>
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium whitespace-nowrap">
//                               {row.credit > 0 ? formatRp(row.credit) : ""}
//                             </td>
//                             <td
//                               className={`border border-slate-400 dark:border-slate-600 p-2 text-right whitespace-nowrap ${
//                                 row.isBankRow
//                                   ? row.balance < 0
//                                     ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                     : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                                   : ""
//                               }`}
//                             >
//                               {row.isBankRow ? formatSignedRp(row.balance) : ""}
//                             </td>
//                             <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                             <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                               {row.accountName}
//                             </td>
//                             <td
//                               className="border border-slate-400 dark:border-slate-600 p-1.5 text-center"
//                               onClick={(e) => e.stopPropagation()}
//                             >
//                               <div className="flex items-center justify-center gap-1">
//                                 <button
//                                   type="button"
//                                   onClick={() =>
//                                     openDetailModal(row.journal, row.entry)
//                                   }
//                                   title={t("journals.detailTitle")}
//                                   className="p-1.5 rounded text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
//                                 >
//                                   <Eye className="w-4 h-4" />
//                                 </button>
//                                 <button
//                                   type="button"
//                                   onClick={() =>
//                                     handleDuplicateJournal(row.journal)
//                                   }
//                                   title={t("journals.duplicateTitle")}
//                                   className="p-1.5 rounded text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
//                                 >
//                                   <Copy className="w-4 h-4" />
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))
//                       )}
//                     </>
//                   )}
//                 </tbody>
//               </table>

//               {/* FORM MUTASI MANUAL */}
//               <div
//                 ref={manualFormRef}
//                 className={`mt-8 p-5 rounded-lg border transition-colors ${
//                   duplicatedFromDesc
//                     ? "bg-indigo-50/70 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-700 ring-2 ring-indigo-400/40"
//                     : "bg-blue-50/40 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30"
//                 }`}
//               >
//                 <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
//                   <h3 className="font-bold text-blue-800 dark:text-blue-400 flex items-center gap-2">
//                     <Edit3 className="w-4 h-4" /> {t("journals.manualTitle")}
//                   </h3>
//                   {duplicatedFromDesc && (
//                     <button
//                       type="button"
//                       onClick={resetManualForm}
//                       className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-red-600 inline-flex items-center gap-1 bg-white dark:bg-slate-800 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700"
//                     >
//                       <X className="w-3.5 h-3.5" />{" "}
//                       {t("journals.clearDuplicate")}
//                     </button>
//                   )}
//                 </div>

//                 {duplicatedFromDesc && (
//                   <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-indigo-100/80 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
//                     <Copy className="w-4 h-4 shrink-0" />
//                     <span>
//                       {t("journals.duplicateBanner", {
//                         desc: duplicatedFromDesc,
//                       })}
//                     </span>
//                   </div>
//                 )}

//                 <form onSubmit={handleManualSubmit}>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.colDate")}
//                       </label>
//                       <input
//                         type="date"
//                         required
//                         value={manualDate}
//                         onChange={(e) => setManualDate(e.target.value)}
//                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                       />
//                     </div>
//                     <div className="lg:col-span-2">
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.colDesc")}
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={manualDesc}
//                         onChange={(e) => setManualDesc(e.target.value)}
//                         placeholder={t("journals.manualDescPh")}
//                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.manualTargetAcc")}
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         value={targetAcc}
//                         onChange={(e) => setTargetAcc(e.target.value)}
//                         placeholder={t("journals.manualTargetPh")}
//                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.manualDebit")}
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           ref={manualDebitInputRef}
//                           type="number"
//                           min={0}
//                           value={manualDebit || ""}
//                           onChange={(e) => {
//                             setManualDebit(Number(e.target.value) || 0);
//                             setManualCredit(0);
//                           }}
//                           placeholder="0"
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold mb-1">
//                         {t("journals.manualCredit")}
//                       </label>
//                       <div className="relative">
//                         <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                           Rp
//                         </span>
//                         <input
//                           ref={manualCreditInputRef}
//                           type="number"
//                           min={0}
//                           value={manualCredit || ""}
//                           onChange={(e) => {
//                             setManualCredit(Number(e.target.value) || 0);
//                             setManualDebit(0);
//                           }}
//                           placeholder="0"
//                           className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex justify-end mt-4">
//                     <button
//                       type="submit"
//                       disabled={submitting}
//                       className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                     >
//                       <Save className="w-4 h-4" />{" "}
//                       {submitting
//                         ? t("journals.saving")
//                         : t("journals.saveMutationBtn")}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           ) : (
//             <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center transition-colors">
//               <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//               <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//                 {t("journals.emptySelectTitle")}
//               </h3>
//               <p className="text-slate-500 dark:text-slate-400">
//                 {t("journals.emptySelectDesc")}
//               </p>
//             </div>
//           )}

//           {/* POPOVER FILTER KOLOM */}
//           <ColumnFilterPopover
//             openFilterCol={openFilterCol}
//             columnLabels={colLabels}
//             columnFilters={columnFilters}
//             availableLetters={availableLetters}
//             sortConfig={sortConfig}
//             onClose={() => setOpenFilterCol(null)}
//             onExplicitSort={setExplicitSort}
//             onUpdateFilter={updateColumnFilter}
//             onResetColumn={resetColumnFilter}
//           />
//         </>
//       )}

//       {/* ==================== TAB 2: JURNAL UMUM / MEMORIAL (NON-KAS) ==================== */}
//       {activeTab === "memorial" && (
//         <div className="space-y-5">
//           {/* FILTER & ACTION BAR MEMORIAL */}
//           <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4 transition-colors">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
//               <p className="text-sm text-slate-500 dark:text-slate-400">
//                 {t("journals.memorialSubtitle")}
//               </p>

//               <div className="flex items-center gap-2 w-full md:w-auto">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     fetchMemorial(memScope, memStartDate, memEndDate, true)
//                   }
//                   className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                   title={t("journals.refreshTitle")}
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                 </button>
//                 {memCanCreate && (
//                   <button
//                     type="button"
//                     onClick={openMemorialModal}
//                     className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//                   >
//                     <Plus className="w-4 h-4" /> {t("journals.memorialNewBtn")}
//                   </button>
//                 )}
//               </div>
//             </div>

//             <form
//               onSubmit={handleMemorialFilterSubmit}
//               className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-700"
//             >
//               <select
//                 value={memScope}
//                 onChange={(e) => setMemScope(e.target.value as MemorialScope)}
//                 className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//               >
//                 <option value="memorial">{t("journals.scopeMemorial")}</option>
//                 <option value="all">{t("journals.scopeAll")}</option>
//               </select>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <input
//                   type="date"
//                   value={memStartDate}
//                   onChange={(e) => setMemStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//                 <span className="text-slate-400 font-bold">-</span>
//                 <input
//                   type="date"
//                   value={memEndDate}
//                   onChange={(e) => setMemEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   type="submit"
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1.5 transition-colors"
//                 >
//                   <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//                 </button>
//                 {(memStartDate || memEndDate) && (
//                   <button
//                     type="button"
//                     onClick={handleResetMemorialDates}
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3 py-2 rounded-lg transition-colors"
//                     title={t("journals.clearFilterTitle")}
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               <div className="relative flex-1 w-full sm:min-w-[240px]">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={memSearch}
//                   onChange={(e) => setMemSearch(e.target.value)}
//                   placeholder={t("journals.memorialSearchPh")}
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//                 {memSearch && (
//                   <button
//                     type="button"
//                     onClick={() => setMemSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>
//             </form>

//             {!memLoading && (
//               <div className="text-xs text-slate-500 dark:text-slate-400">
//                 {t("journals.memorialShowing", {
//                   shown: displayedMemorialJournals.length,
//                   total: memJournals.length,
//                 })}
//               </div>
//             )}
//           </div>

//           {/* DAFTAR VOUCHER JURNAL MEMORIAL */}
//           {memLoading ? (
//             <div className="space-y-4 animate-pulse">
//               {Array.from({ length: 3 }).map((_, i) => (
//                 <div
//                   key={i}
//                   className="h-36 bg-slate-200 dark:bg-slate-700 rounded-xl"
//                 />
//               ))}
//             </div>
//           ) : displayedMemorialJournals.length === 0 ? (
//             <div className="bg-white dark:bg-slate-800 p-12 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-2">
//               <FileSpreadsheet className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
//               <p className="text-slate-500 dark:text-slate-400 font-medium">
//                 {t("journals.memorialEmpty")}
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {displayedMemorialJournals.map((j) => {
//                 const jDebit =
//                   j.total_debit ??
//                   j.entries.reduce((s, e) => s + Number(e.debit ?? 0), 0);
//                 const jCredit =
//                   j.total_credit ??
//                   j.entries.reduce((s, e) => s + Number(e.credit ?? 0), 0);

//                 return (
//                   <div
//                     key={j.id}
//                     className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//                   >
//                     <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//                       <div className="space-y-0.5">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-200 dark:border-indigo-800">
//                             {j.reference_no || `JRN-${j.id}`}
//                           </span>
//                           <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
//                             {formatShortDate(j.date, shortDateLocale)}
//                           </span>
//                         </div>
//                         <p className="text-sm font-bold text-slate-800 dark:text-white">
//                           {j.description}
//                         </p>
//                       </div>

//                       <div className="flex flex-wrap items-center gap-2 shrink-0">
//                         <div className="text-xs font-bold text-right mr-2">
//                           <span className="text-emerald-700 dark:text-emerald-400">
//                             {formatRp(jDebit)}
//                           </span>
//                           <span className="text-slate-400 mx-1.5">/</span>
//                           <span className="text-blue-700 dark:text-blue-400">
//                             {formatRp(jCredit)}
//                           </span>
//                         </div>
//                         <button
//                           type="button"
//                           onClick={() => openDetailModal(j, j.entries[0])}
//                           className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 transition-colors"
//                           title={t("journals.detailTitle")}
//                         >
//                           <Eye className="w-3.5 h-3.5" /> Detail
//                         </button>
//                         {memCanCreate && (
//                           <button
//                             type="button"
//                             onClick={() => openDuplicateToMemorialModal(j)}
//                             className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 transition-colors"
//                             title={t("journals.duplicateTitle")}
//                           >
//                             <Copy className="w-3.5 h-3.5" />{" "}
//                             {t("journals.duplicateBtn")}
//                           </button>
//                         )}
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto">
//                       <table className="w-full text-sm border-collapse">
//                         <thead className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
//                           <tr>
//                             <th className="py-2 px-5 text-left w-32">
//                               {t("journals.colAccNo")}
//                             </th>
//                             <th className="py-2 px-5 text-left">
//                               {t("journals.colCounter")}
//                             </th>
//                             <th className="py-2 px-5 text-right w-40">
//                               {t("journals.colDebit")}
//                             </th>
//                             <th className="py-2 px-5 text-right w-40">
//                               {t("journals.colCredit")}
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {j.entries.map((entry) => (
//                             <tr
//                               key={entry.id}
//                               onClick={() => openDetailModal(j, entry)}
//                               title={t("journals.detailTitle")}
//                               className="border-b border-slate-50 dark:border-slate-700/60 last:border-b-0 hover:bg-blue-50/50 dark:hover:bg-slate-700/40 cursor-pointer transition-colors"
//                             >
//                               <td className="py-2 px-5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
//                                 {entry.account_code}
//                               </td>
//                               <td
//                                 className={`py-2 px-5 font-medium ${
//                                   entry.credit > 0
//                                     ? "pl-10 text-slate-600 dark:text-slate-300"
//                                     : "text-slate-800 dark:text-white"
//                                 }`}
//                               >
//                                 {entry.account?.name ||
//                                   t("journals.noDescription")}
//                               </td>
//                               <td className="py-2 px-5 text-right font-semibold text-emerald-700 dark:text-emerald-400">
//                                 {entry.debit > 0 ? formatRp(entry.debit) : "-"}
//                               </td>
//                               <td className="py-2 px-5 text-right font-semibold text-blue-700 dark:text-blue-400">
//                                 {entry.credit > 0
//                                   ? formatRp(entry.credit)
//                                   : "-"}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}

//       {/* ==================== MODAL DETAIL JURNAL & AKUN (STANDAR AKUNTANSI) ==================== */}
//       {detailComputed && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Header Modal */}
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 gap-3">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//                   {t("journals.detailModalTitle")}
//                 </h3>
//                 <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
//                   {detailComputed.journal.reference_no ||
//                     `JRN-#${detailComputed.journal.id}`}{" "}
//                   • {formatShortDate(detailComputed.journal.date, shortDateLocale)}
//                 </p>
//               </div>
//               <div className="flex items-center gap-2 shrink-0">
//                 {detailComputed.isBalanced ? (
//                   <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
//                     <CheckCircle className="w-3.5 h-3.5" />{" "}
//                     {t("journals.balancedBadge")}
//                   </span>
//                 ) : (
//                   <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
//                     <AlertCircle className="w-3.5 h-3.5" />{" "}
//                     {t("journals.unbalancedBadge")}
//                   </span>
//                 )}
//                 <button
//                   type="button"
//                   onClick={() => setDetailModal(null)}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>

//             {/* Body Modal */}
//             <div className="p-6 overflow-y-auto space-y-5">
//               {/* Grid Info Dokumen + Info Akun Terpilih */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {/* Box 1: Info Dokumen Jurnal */}
//                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
//                   <div className="font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 text-[11px]">
//                     {t("journals.detailVoucherInfo")}
//                   </div>
//                   <div className="flex justify-between gap-2">
//                     <span className="text-slate-500 dark:text-slate-400">
//                       {t("journals.detailRefNo")}
//                     </span>
//                     <span className="font-mono font-bold text-slate-800 dark:text-white">
//                       {detailComputed.journal.reference_no ||
//                         `JRN-#${detailComputed.journal.id}`}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-2">
//                     <span className="text-slate-500 dark:text-slate-400">
//                       {t("journals.colDate")}
//                     </span>
//                     <span className="font-bold text-slate-800 dark:text-white">
//                       {formatShortDate(
//                         detailComputed.journal.date,
//                         shortDateLocale
//                       )}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-2">
//                     <span className="text-slate-500 dark:text-slate-400">
//                       {t("journals.detailSource")}
//                     </span>
//                     <span className="font-bold text-indigo-700 dark:text-indigo-400 text-right">
//                       {detectJournalSource(
//                         detailComputed.journal.reference_no,
//                         locale === "en"
//                       )}
//                     </span>
//                   </div>
//                   <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
//                     <span className="text-slate-500 dark:text-slate-400 block mb-0.5">
//                       {t("journals.colDesc")}
//                     </span>
//                     <p className="font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
//                       {detailComputed.journal.description}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Box 2: Detail Akun yang Diklik */}
//                 {detailComputed.focusedEntry &&
//                   (() => {
//                     const fe = detailComputed.focusedEntry;
//                     const normalBal =
//                       fe.account?.normal_balance ||
//                       (fe.account_code.startsWith("1") ||
//                       fe.account_code.startsWith("6") ||
//                       fe.account_code.startsWith("7") ||
//                       fe.account_code.startsWith("8")
//                         ? "D"
//                         : "K");
//                     const isDebitSide = fe.debit > 0;
//                     const increasesBalance =
//                       (normalBal === "D" && isDebitSide) ||
//                       (normalBal === "K" && !isDebitSide);
//                     const isBankAcc =
//                       fe.account_code.startsWith("10") ||
//                       fe.account_code.startsWith("11");

//                     return (
//                       <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-900/15 border border-blue-200 dark:border-blue-800/50 space-y-2 text-xs">
//                         <div className="font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 text-[11px]">
//                           {t("journals.detailSelectedAcc")}
//                         </div>
//                         <div>
//                           <span className="font-mono font-bold text-sm text-indigo-700 dark:text-indigo-300">
//                             [{fe.account_code}]
//                           </span>{" "}
//                           <span className="font-bold text-sm text-slate-800 dark:text-white">
//                             {fe.account?.name || t("journals.noDescription")}
//                           </span>
//                         </div>
//                         <div className="flex justify-between gap-2 pt-1">
//                           <span className="text-slate-500 dark:text-slate-400">
//                             {t("journals.detailNormalBal")}
//                           </span>
//                           <span className="font-bold text-slate-800 dark:text-slate-200">
//                             {normalBal === "K"
//                               ? t("journals.detailNormalK")
//                               : t("journals.detailNormalD")}
//                           </span>
//                         </div>
//                         <div className="flex justify-between gap-2">
//                           <span className="text-slate-500 dark:text-slate-400">
//                             {t("journals.detailPosition")}
//                           </span>
//                           <span
//                             className={`font-bold ${
//                               isDebitSide
//                                 ? "text-emerald-700 dark:text-emerald-400"
//                                 : "text-blue-700 dark:text-blue-400"
//                             }`}
//                           >
//                             {isDebitSide
//                               ? `${t("journals.colDebit")} (${formatRp(
//                                   fe.debit
//                                 )})`
//                               : `${t("journals.colCredit")} (${formatRp(
//                                   fe.credit
//                                 )})`}
//                           </span>
//                         </div>
//                         <div className="flex justify-between gap-2">
//                           <span className="text-slate-500 dark:text-slate-400">
//                             {t("journals.detailEffect")}
//                           </span>
//                           <span
//                             className={`px-2 py-0.5 rounded font-bold ${
//                               increasesBalance
//                                 ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
//                                 : "bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300"
//                             }`}
//                           >
//                             {increasesBalance
//                               ? t("journals.detailEffectIncrease")
//                               : t("journals.detailEffectDecrease")}
//                           </span>
//                         </div>
//                         {isBankAcc && (
//                           <div className="flex justify-between gap-2 pt-1 border-t border-blue-200/70 dark:border-blue-800/40">
//                             <span className="text-slate-500 dark:text-slate-400">
//                               {t("journals.detailReconStatus")}
//                             </span>
//                             <span
//                               className={`font-bold ${
//                                 fe.is_reconciled
//                                   ? "text-emerald-700 dark:text-emerald-400"
//                                   : "text-amber-600 dark:text-amber-400"
//                               }`}
//                             >
//                               {fe.is_reconciled
//                                 ? t("journals.detailReconciled")
//                                 : t("journals.detailUnreconciled")}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })()}
//               </div>

//               {/* Tabel Pasangan Double-Entry Lengkap */}
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("journals.detailEntriesTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                   <table className="w-full text-sm border-collapse">
//                     <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3 text-left w-28">
//                           {t("journals.colAccNo")}
//                         </th>
//                         <th className="p-3 text-left">
//                           {t("journals.colCounter")}
//                         </th>
//                         <th className="p-3 text-center w-20">Normal</th>
//                         <th className="p-3 text-right w-36">
//                           {t("journals.colDebit")}
//                         </th>
//                         <th className="p-3 text-right w-36">
//                           {t("journals.colCredit")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                       {detailComputed.journal.entries.map((ent) => {
//                         const isFocused =
//                           detailComputed.focusedEntry?.id === ent.id;
//                         return (
//                           <tr
//                             key={ent.id}
//                             onClick={() =>
//                               setDetailModal({
//                                 journal: detailComputed.journal,
//                                 focusedEntryId: ent.id,
//                                 focusedAccountCode: ent.account_code,
//                               })
//                             }
//                             className={`cursor-pointer transition-colors ${
//                               isFocused
//                                 ? "bg-blue-50/80 dark:bg-blue-900/25"
//                                 : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                             }`}
//                           >
//                             <td className="p-3 font-mono font-bold text-indigo-700 dark:text-indigo-400">
//                               {ent.account_code}
//                             </td>
//                             <td
//                               className={`p-3 font-medium ${
//                                 ent.credit > 0
//                                   ? "pl-8 text-slate-600 dark:text-slate-300"
//                                   : "text-slate-800 dark:text-white font-semibold"
//                               }`}
//                             >
//                               {ent.account?.name || t("journals.noDescription")}
//                             </td>
//                             <td className="p-3 text-center">
//                               <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">
//                                 {ent.account?.normal_balance || "-"}
//                               </span>
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
//                               {ent.debit > 0 ? formatRp(ent.debit) : "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">
//                               {ent.credit > 0 ? formatRp(ent.credit) : "-"}
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t-2 border-slate-200 dark:border-slate-600">
//                       <tr>
//                         <th
//                           colSpan={3}
//                           className="p-3 text-right uppercase text-xs text-slate-600 dark:text-slate-300"
//                         >
//                           Total
//                         </th>
//                         <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
//                           {formatRp(detailComputed.totalDebit)}
//                         </th>
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 whitespace-nowrap">
//                           {formatRp(detailComputed.totalCredit)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>
//             </div>

//             {/* Footer Modal */}
//             <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex justify-between items-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => handleDuplicateJournal(detailComputed.journal)}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//               >
//                 <Copy className="w-4 h-4" />{" "}
//                 {t("journals.detailDuplicateAction")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setDetailModal(null)}
//                 className="px-5 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//               >
//                 {t("journals.close")}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==================== MODAL BUAT / DUPLIKAT JURNAL MEMORIAL MULTI-BARIS ==================== */}
//       {showMemorialModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowMemorialModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                 <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 {t("journals.memorialModalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowMemorialModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleMemorialSubmit}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-5">
//                 {memDuplicatedDesc && (
//                   <div className="px-3.5 py-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
//                     <Copy className="w-4 h-4 shrink-0" />
//                     <span>
//                       {t("journals.duplicateBanner", {
//                         desc: memDuplicatedDesc,
//                       })}
//                     </span>
//                   </div>
//                 )}

//                 {/* Header Dokumen */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       {t("journals.colDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={memFormDate}
//                       onChange={(e) => setMemFormDate(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       {t("journals.memorialRefLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={100}
//                       value={memFormRefNo}
//                       onChange={(e) => setMemFormRefNo(e.target.value)}
//                       placeholder={t("journals.memorialRefPh")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("journals.colDesc")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={500}
//                     value={memFormDesc}
//                     onChange={(e) => setMemFormDesc(e.target.value)}
//                     placeholder={t("journals.memorialDescPh")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>

//                 {/* Baris Multi-Akun */}
//                 <div className="space-y-3">
//                   <div className="flex items-center justify-between">
//                     <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                       {t("journals.memorialLinesTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addMemorialLine}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-3.5 h-3.5" /> {t("journals.addLineBtn")}
//                     </button>
//                   </div>

//                   <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                     <table className="w-full text-sm border-collapse min-w-[650px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                         <tr>
//                           <th className="p-2.5 text-center w-10">#</th>
//                           <th className="p-2.5 text-left">
//                             {t("journals.colAccNo")} / {t("journals.colCounter")}
//                           </th>
//                           <th className="p-2.5 text-right w-44">
//                             {t("journals.colDebit")} (Rp)
//                           </th>
//                           <th className="p-2.5 text-right w-44">
//                             {t("journals.colCredit")} (Rp)
//                           </th>
//                           <th className="p-2.5 text-center w-12" />
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                         {memFormLines.map((line, idx) => (
//                           <tr key={line.id}>
//                             <td className="p-2 text-center text-xs font-bold text-slate-400">
//                               {idx + 1}
//                             </td>
//                             <td className="p-2">
//                               <select
//                                 required
//                                 value={line.account_code}
//                                 onChange={(e) =>
//                                   updateMemorialLine(line.id, {
//                                     account_code: e.target.value,
//                                   })
//                                 }
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//                               >
//                                 <option value="" disabled>
//                                   {t("journals.selectCoaPh")}
//                                 </option>
//                                 {memAccounts.map((acc) => (
//                                   <option key={acc.code} value={acc.code}>
//                                     [{acc.code}] {acc.name}
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={line.debit || ""}
//                                 onChange={(e) => {
//                                   const val = Number(e.target.value) || 0;
//                                   updateMemorialLine(line.id, {
//                                     debit: val,
//                                     credit: val > 0 ? 0 : line.credit,
//                                   });
//                                 }}
//                                 placeholder="0"
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500"
//                               />
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={line.credit || ""}
//                                 onChange={(e) => {
//                                   const val = Number(e.target.value) || 0;
//                                   updateMemorialLine(line.id, {
//                                     credit: val,
//                                     debit: val > 0 ? 0 : line.debit,
//                                   });
//                                 }}
//                                 placeholder="0"
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                               />
//                             </td>
//                             <td className="p-2 text-center">
//                               <button
//                                 type="button"
//                                 disabled={memFormLines.length <= 2}
//                                 onClick={() => removeMemorialLine(line.id)}
//                                 className="text-slate-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed p-1 rounded"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Ringkasan Balance Real-Time */}
//                   <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//                     <div className="flex flex-wrap items-center gap-5 text-sm">
//                       <div>
//                         <span className="text-xs text-slate-500 dark:text-slate-400 block">
//                           {t("journals.totalDebit")}
//                         </span>
//                         <span className="font-black text-emerald-700 dark:text-emerald-400">
//                           {formatRp(memTotals.debit)}
//                         </span>
//                       </div>
//                       <div>
//                         <span className="text-xs text-slate-500 dark:text-slate-400 block">
//                           {t("journals.totalCredit")}
//                         </span>
//                         <span className="font-black text-blue-700 dark:text-blue-400">
//                           {formatRp(memTotals.credit)}
//                         </span>
//                       </div>
//                       {memTotals.diff > 0.01 && (
//                         <div>
//                           <span className="text-xs text-rose-500 block">
//                             {t("journals.diffLabel")}
//                           </span>
//                           <span className="font-black text-rose-600 dark:text-rose-400">
//                             {formatRp(memTotals.diff)}
//                           </span>
//                         </div>
//                       )}
//                     </div>

//                     {memTotals.isBalanced ? (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
//                         <CheckCircle className="w-4 h-4" />{" "}
//                         {t("journals.balancedBadge")}
//                       </span>
//                     ) : (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                         <AlertCircle className="w-4 h-4" />{" "}
//                         {t("journals.unbalancedBadge")}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowMemorialModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("journals.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingMemorial || !memTotals.isBalanced}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingMemorial
//                     ? t("journals.saving")
//                     : t("journals.saveMemorialBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/Journals.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   DollarSign,
//   Briefcase,
//   Filter,
//   X,
//   Printer,
//   RefreshCw,
//   Edit3,
//   Save,
//   BookOpen,
//   Search,
//   RotateCcw,
//   FileSpreadsheet,
//   Plus,
//   Trash2,
//   CheckCircle,
//   AlertCircle,
//   AlertTriangle,
//   Copy,
//   Eye,
//   Lock,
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
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type ActiveTab = "bank" | "memorial";
// type MemorialScope = "memorial" | "all";

// type BankOption = {
//   code: string;
//   name: string;
// };

// type CoaOption = {
//   code: string;
//   name: string;
//   normal_balance?: string;
// };

// type JournalPermissions = {
//   can_create: boolean;
//   can_update: boolean;
//   can_delete: boolean;
// };

// type JournalEntryRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   is_reconciled?: boolean;
//   account?: {
//     code: string;
//     name: string;
//     normal_balance?: string;
//   } | null;
// };

// type JournalDoc = {
//   id: number;
//   date: string;
//   description: string;
//   reference_no?: string | null;
//   total_debit?: number;
//   total_credit?: number;
//   is_locked?: boolean;
//   is_reconciled?: boolean;
//   source_module?: string;
//   lock_reason?: string | null;
//   entries: JournalEntryRow[];
// };

// type FlattenedJournalRow = {
//   no: number;
//   journalId: number;
//   entryId: number;
//   journal: JournalDoc;
//   entry: JournalEntryRow;
//   date: string;
//   desc: string;
//   accountCode: string;
//   debit: number;
//   credit: number;
//   isBankRow: boolean;
//   balance: number;
//   accountName: string;
// };

// type DetailModalState = {
//   journal: JournalDoc;
//   focusedEntryId?: number;
//   focusedAccountCode?: string;
// };

// type PrintPayload = {
//   reportName: string;
//   bank: BankOption;
//   saldoAwal: number;
//   startDate?: string | null;
//   endDate?: string | null;
//   journals: JournalDoc[];
// };

// type BankMutationPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   ledgerSub: string;
//   periodLabel: string;
//   printStart: string;
//   printEnd: string;
//   printTo: string;
//   printedAt: string;
//   openingBalance: string;
//   historicalAccum: string;
//   noDescription: string;
//   empty: string;
//   colNo: string;
//   colDate: string;
//   colDesc: string;
//   colAccNo: string;
//   colDebit: string;
//   colCredit: string;
//   colBalance: string;
//   colCounter: string;
// };

// type JournalsCache = {
//   banks: BankOption[];
//   accounts: CoaOption[];
//   journals: JournalDoc[];
//   saldoAwal: number;
//   permissions: JournalPermissions;
// };

// type MemorialCache = {
//   accounts: CoaOption[];
//   journals: JournalDoc[];
//   permissions: JournalPermissions;
// };

// type MemorialFormLine = {
//   id: string;
//   account_code: string;
//   debit: number;
//   credit: number;
// };

// type JrnTextCol = "desc" | "accountCode" | "accountName";
// type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

// const JRN_TEXT_COLS: readonly JrnTextCol[] = [
//   "desc",
//   "accountCode",
//   "accountName",
// ];

// const DEFAULT_PERMS: JournalPermissions = {
//   can_create: true,
//   can_update: true,
//   can_delete: true,
// };

// const CACHE_PREFIX = "bmp_journals_mutasi_v3_";
// const MEMORIAL_CACHE_PREFIX = "bmp_journals_memorial_v3_";

// const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

// const buildMemorialCacheKey = (
//   scope: MemorialScope,
//   sDate: string,
//   eDate: string
// ) => `${MEMORIAL_CACHE_PREFIX}${scope}_${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatShortDate = (s?: string | null, loc = "en-GB") => {
//   if (!s) return "-";
//   const d = new Date(s);
//   if (Number.isNaN(d.getTime())) return s;
//   return d.toLocaleDateString(loc, {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const todayStr = () => new Date().toISOString().split("T")[0];

// const createEmptyLine = (seed: number): MemorialFormLine => ({
//   id: `line_${Date.now()}_${seed}_${Math.random().toString(36).slice(2, 6)}`,
//   account_code: "",
//   debit: 0,
//   credit: 0,
// });

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const detectJournalSource = (refNo?: string | null, isEn = false): string => {
//   const ref = (refNo || "").toUpperCase();
//   if (ref.startsWith("MEM-") || ref.startsWith("JU-") || ref.startsWith("OB-"))
//     return isEn ? "General / Memorial Journal" : "Jurnal Umum / Memorial";
//   if (ref.startsWith("PAY-EXP-"))
//     return isEn ? "Expense Settlement" : "Pelunasan Biaya (KBD)";
//   if (ref.startsWith("EXP-"))
//     return isEn ? "Expense Entry" : "Pencatatan Biaya";
//   if (ref.startsWith("ADJ-BNK-"))
//     return isEn
//       ? "Bank Reconciliation Adjustment"
//       : "Penyesuaian Rekonsiliasi Bank";
//   if (ref.startsWith("IN-") || ref.startsWith("ADJ-"))
//     return isEn ? "Inventory Adjustment" : "Transaksi Inventori";
//   if (ref.includes("/GKP/") || ref.includes("/SJ/") || ref.includes("/SO/"))
//     return isEn ? "Sales Transaction" : "Transaksi Penjualan";
//   if (ref.includes("/PI/") || ref.startsWith("RCV-P-") || ref.includes("/PO/"))
//     return isEn ? "Purchase Transaction" : "Transaksi Pembelian";
//   if (ref.includes("/RET/"))
//     return isEn ? "Return Transaction" : "Transaksi Retur";
//   if (ref.startsWith("PAYROLL-") || ref.startsWith("GAJI-"))
//     return isEn ? "Payroll" : "Penggajian (Payroll)";
//   if (ref.startsWith("DEPR-") || ref.startsWith("FA-"))
//     return isEn ? "Fixed Assets" : "Aset Tetap & Penyusutan";
//   return isEn ? "Manual / General Entry" : "Jurnal Manual / Umum";
// };

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number,
//   noDescLabel: string
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         journalId: j.id,
//         entryId: entry.id,
//         journal: j,
//         entry,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || noDescLabel,
//       });
//     });
//   });

//   return rows;
// };

// const buildBankMutationHtml = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ): string => {
//   const shortLoc = labels.lang === "en" ? "en-GB" : "id-ID";
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const periodStart = data.startDate
//     ? new Date(data.startDate).toLocaleDateString(labels.dateLocale)
//     : labels.printStart;
//   const periodEnd = data.endDate
//     ? new Date(data.endDate).toLocaleDateString(labels.dateLocale)
//     : labels.printEnd;

//   const flattened = buildFlattenedRows(
//     data.journals,
//     data.bank.code,
//     data.saldoAwal,
//     labels.noDescription
//   );

//   const openingRowHtml = data.startDate
//     ? `
//       <tr class="opening-row">
//         <td class="center">-</td>
//         <td class="center">${escapeHtml(
//           formatShortDate(data.startDate, shortLoc)
//         )}</td>
//         <td class="bold">${escapeHtml(labels.openingBalance)}</td>
//         <td></td>
//         <td></td>
//         <td></td>
//         <td class="right bold ${
//           data.saldoAwal < 0 ? "text-red" : "text-blue"
//         }">${escapeHtml(formatSignedRp(data.saldoAwal))}</td>
//         <td class="spacer-cell"></td>
//         <td class="center italic text-muted">${escapeHtml(
//           labels.historicalAccum
//         )}</td>
//       </tr>`
//     : "";

//   const bodyRowsHtml =
//     flattened.length === 0
//       ? `<tr><td colspan="9" class="center" style="padding: 16px;">${escapeHtml(
//           labels.empty
//         )}</td></tr>`
//       : flattened
//           .map((row) => {
//             const balClass = row.isBankRow
//               ? row.balance < 0
//                 ? "text-red"
//                 : "text-blue"
//               : "";
//             return `
//               <tr>
//                 <td class="center">${row.no}</td>
//                 <td class="center">${escapeHtml(
//                   formatShortDate(row.date, shortLoc)
//                 )}</td>
//                 <td>${escapeHtml(row.desc)}</td>
//                 <td class="center bold font-mono">${escapeHtml(
//                   row.accountCode
//                 )}</td>
//                 <td class="right">${
//                   row.debit > 0 ? escapeHtml(formatRp(row.debit)) : ""
//                 }</td>
//                 <td class="right">${
//                   row.credit > 0 ? escapeHtml(formatRp(row.credit)) : ""
//                 }</td>
//                 <td class="right bold ${balClass}">${
//               row.isBankRow ? escapeHtml(formatSignedRp(row.balance)) : ""
//             }</td>
//                 <td class="spacer-cell"></td>
//                 <td class="center">${escapeHtml(row.accountName)}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)} - ${escapeHtml(data.bank.code)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 14px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .meta-bar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; font-size: 11px; }
//     .meta-left { font-weight: bold; line-height: 1.5; }
//     .meta-right { font-size: 10px; color: #64748b; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 7px; }
//     th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     .spacer-head, .spacer-cell { border: none !important; background: transparent !important; width: 12px; padding: 0; }
//     .opening-row { background-color: #eff6ff; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .italic { font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-red { color: #dc2626; }
//     .text-blue { color: #2563eb; }
//     .text-muted { color: #475569; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//   </div>

//   <div class="meta-bar">
//     <div class="meta-left">
//       <div>${escapeHtml(labels.ledgerSub)} ${escapeHtml(
//     data.bank.name
//   )} (${escapeHtml(data.bank.code)})</div>
//       <div>${escapeHtml(labels.periodLabel)} ${escapeHtml(
//     periodStart
//   )} ${escapeHtml(labels.printTo)} ${escapeHtml(periodEnd)}</div>
//     </div>
//     <div class="meta-right">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 34px;">${escapeHtml(labels.colNo)}</th>
//         <th style="width: 82px;">${escapeHtml(labels.colDate)}</th>
//         <th>${escapeHtml(labels.colDesc)}</th>
//         <th style="width: 68px;">${escapeHtml(labels.colAccNo)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colDebit)}</th>
//         <th style="width: 105px;">${escapeHtml(labels.colCredit)}</th>
//         <th style="width: 115px;">${escapeHtml(labels.colBalance)}</th>
//         <th class="spacer-head"></th>
//         <th style="width: 150px;">${escapeHtml(labels.colCounter)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${openingRowHtml}
//       ${bodyRowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printBankMutationDirect = (
//   data: PrintPayload,
//   labels: BankMutationPrintLabels
// ) => {
//   const html = buildBankMutationHtml(data, labels);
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
//   document.title = `Mutasi_${data.bank.code}_${data.reportName}`;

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

// export default function JournalsPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";
//   const shortDateLocale = isEn ? "en-GB" : "id-ID";

//   const tr = useCallback(
//     (key: string, idFallback: string, enFallback: string) => {
//       const translated = t(key);
//       if (translated && translated !== key) return translated;
//       return isEn ? enFallback : idFallback;
//     },
//     [t, isEn]
//   );

//   const [activeTab, setActiveTab] = useState<ActiveTab>("bank");

//   const colLabels = useMemo<Record<JrnSortCol, string>>(
//     () => ({
//       date: t("journals.colDate"),
//       desc: t("journals.colDesc"),
//       accountCode: t("journals.colAccNo"),
//       debit: t("journals.colDebit"),
//       credit: t("journals.colCredit"),
//       balance: t("journals.colBalance"),
//       accountName: t("journals.colCounter"),
//     }),
//     [t]
//   );

//   // ================= TAB 1: MUTASI BANK STATE =================
//   const initialCacheRef = useRef<JournalsCache | null>(
//     readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
//   );

//   const [banks, setBanks] = useState<BankOption[]>(
//     () => initialCacheRef.current?.banks ?? []
//   );
//   const [journals, setJournals] = useState<JournalDoc[]>(
//     () => initialCacheRef.current?.journals ?? []
//   );
//   const [permissions, setPermissions] = useState<JournalPermissions>(
//     () => initialCacheRef.current?.permissions ?? DEFAULT_PERMS
//   );
//   const [accountCode, setAccountCode] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [saldoAwal, setSaldoAwal] = useState<number>(
//     () => initialCacheRef.current?.saldoAwal ?? 0
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

//   // Form Mutasi Manual + Refs untuk smooth scroll & fokus harga saat Duplikat
//   const [manualDate, setManualDate] = useState(todayStr());
//   const [manualDesc, setManualDesc] = useState("");
//   const [targetAcc, setTargetAcc] = useState("");
//   const [manualDebit, setManualDebit] = useState<number>(0);
//   const [manualCredit, setManualCredit] = useState<number>(0);
//   const [duplicatedFromDesc, setDuplicatedFromDesc] = useState<string | null>(
//     null
//   );

//   const manualFormRef = useRef<HTMLDivElement | null>(null);
//   const manualDebitInputRef = useRef<HTMLInputElement | null>(null);
//   const manualCreditInputRef = useRef<HTMLInputElement | null>(null);

//   // ================= MODAL DETAIL & MODAL KONFIRMASI HAPUS =================
//   const [detailModal, setDetailModal] = useState<DetailModalState | null>(null);
//   const [deleteTarget, setDeleteTarget] = useState<JournalDoc | null>(null);
//   const [deletingJournal, setDeletingJournal] = useState(false);

//   // ================= TAB 2: JURNAL UMUM / MEMORIAL STATE =================
//   const initialMemorialCacheRef = useRef<MemorialCache | null>(
//     readSwrCache<MemorialCache>(buildMemorialCacheKey("memorial", "", ""))
//   );

//   const [memScope, setMemScope] = useState<MemorialScope>("memorial");
//   const [memStartDate, setMemStartDate] = useState("");
//   const [memEndDate, setMemEndDate] = useState("");
//   const [memSearch, setMemSearch] = useState("");
//   const [memAccounts, setMemAccounts] = useState<CoaOption[]>(
//     () =>
//       initialMemorialCacheRef.current?.accounts ??
//       initialCacheRef.current?.accounts ??
//       []
//   );
//   const [memJournals, setMemJournals] = useState<JournalDoc[]>(
//     () => initialMemorialCacheRef.current?.journals ?? []
//   );
//   const [memLoading, setMemLoading] = useState<boolean>(
//     () => initialMemorialCacheRef.current === null
//   );

//   // Modal Form Multi-Baris Jurnal (Mendukung Create, Duplicate, dan Edit!)
//   const [showMemorialModal, setShowMemorialModal] = useState(false);
//   const [editingJournalId, setEditingJournalId] = useState<number | null>(null);
//   const [memFormDate, setMemFormDate] = useState(todayStr());
//   const [memFormRefNo, setMemFormRefNo] = useState("");
//   const [memFormDesc, setMemFormDesc] = useState("");
//   const [memFormLines, setMemFormLines] = useState<MemorialFormLine[]>(() => [
//     createEmptyLine(1),
//     createEmptyLine(2),
//   ]);
//   const [memDuplicatedDesc, setMemDuplicatedDesc] = useState<string | null>(
//     null
//   );
//   const [savingMemorial, setSavingMemorial] = useState(false);

//   // ================= FETCHERS =================
//   const fetchData = useCallback(
//     async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(acc, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

//       if (cached) {
//         setBanks(cached.banks);
//         if (cached.accounts?.length) setMemAccounts(cached.accounts);
//         setJournals(cached.journals);
//         setSaldoAwal(cached.saldoAwal);
//         if (cached.permissions) setPermissions(cached.permissions);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (acc) params.account_code = acc;
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals", { params });
//         const d = res.data?.data;
//         const freshPerms: JournalPermissions = {
//           can_create: d?.permissions?.can_create ?? true,
//           can_update: d?.permissions?.can_update ?? true,
//           can_delete: d?.permissions?.can_delete ?? true,
//         };
//         const fresh: JournalsCache = {
//           banks: d?.banks ?? [],
//           accounts: d?.accounts ?? [],
//           journals: d?.journals ?? [],
//           saldoAwal: Number(d?.saldoAwal ?? 0),
//           permissions: freshPerms,
//         };
//         setBanks(fresh.banks);
//         if (fresh.accounts.length > 0) setMemAccounts(fresh.accounts);
//         setJournals(fresh.journals);
//         setSaldoAwal(fresh.saldoAwal);
//         setPermissions(freshPerms);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   const fetchMemorial = useCallback(
//     async (
//       scope: MemorialScope,
//       sDate = "",
//       eDate = "",
//       forceRefresh = false
//     ) => {
//       const key = buildMemorialCacheKey(scope, sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<MemorialCache>(key) : null;

//       if (cached) {
//         setMemAccounts(cached.accounts);
//         setMemJournals(cached.journals);
//         if (cached.permissions) setPermissions(cached.permissions);
//         setMemLoading(false);
//       } else if (!forceRefresh) {
//         setMemLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = { scope };
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/journals/memorial", { params });
//         const d = res.data?.data;
//         const freshPerms: JournalPermissions = {
//           can_create: d?.permissions?.can_create ?? true,
//           can_update: d?.permissions?.can_update ?? true,
//           can_delete: d?.permissions?.can_delete ?? true,
//         };
//         const fresh: MemorialCache = {
//           accounts: d?.accounts ?? [],
//           journals: d?.journals ?? [],
//           permissions: freshPerms,
//         };
//         setMemAccounts(fresh.accounts);
//         setMemJournals(fresh.journals);
//         setPermissions(freshPerms);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("journals.errMemorialLoad")),
//         });
//       } finally {
//         setMemLoading(false);
//       }
//     },
//     [t]
//   );

//   const invalidateAllRelatedCaches = useCallback(() => {
//     clearSwrCacheByPrefix("bmp_journals_");
//     clearSwrCacheByPrefix("bmp_accounts_");
//     clearSwrCacheByPrefix("bmp_ledger_");
//     clearSwrCacheByPrefix("bmp_dashboard_");
//   }, []);

//   useEffect(() => {
//     fetchData("", "", "", false);
//   }, [fetchData]);

//   useEffect(() => {
//     if (activeTab === "memorial") {
//       fetchMemorial(memScope, memStartDate, memEndDate, false);
//     }
//   }, [activeTab, memScope, memStartDate, memEndDate, fetchMemorial]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix(MEMORIAL_CACHE_PREFIX);
//       fetchData(accountCode, startDate, endDate, true);
//       if (activeTab === "memorial") {
//         fetchMemorial(memScope, memStartDate, memEndDate, true);
//       }
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [
//     accountCode,
//     startDate,
//     endDate,
//     activeTab,
//     memScope,
//     memStartDate,
//     memEndDate,
//     fetchData,
//     fetchMemorial,
//   ]);

//   // ================= MEMO TAB 1: BANK =================
//   const noDescLabel = t("journals.noDescription");

//   const tableRows = useMemo(
//     () =>
//       accountCode
//         ? buildFlattenedRows(journals, accountCode, saldoAwal, noDescLabel)
//         : [],
//     [journals, accountCode, saldoAwal, noDescLabel]
//   );

//   const extractTextCol = useCallback(
//     (row: FlattenedJournalRow, col: JrnTextCol): string =>
//       String(row[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
//     [tableRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = tableRows.filter((row) => {
//       if (q !== "") {
//         const haystack = [
//           formatShortDate(row.date, shortDateLocale),
//           row.desc,
//           row.accountCode,
//           row.accountName,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
//       if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
//         return false;
//       if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "debit" || key === "credit" || key === "balance") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     tableRows,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     shortDateLocale,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   // ================= MEMO TAB 2: MEMORIAL =================
//   const displayedMemorialJournals = useMemo(() => {
//     const q = memSearch.trim().toLowerCase();
//     if (!q) return memJournals;

//     return memJournals.filter((j) => {
//       const entriesText = j.entries
//         .map(
//           (e) =>
//             `${e.account_code} ${e.account?.name || ""} ${e.debit || ""} ${
//               e.credit || ""
//             }`
//         )
//         .join(" ");
//       const haystack = [
//         formatShortDate(j.date, shortDateLocale),
//         j.reference_no || "",
//         j.description || "",
//         entriesText,
//       ]
//         .join(" ")
//         .toLowerCase();
//       return haystack.includes(q);
//     });
//   }, [memJournals, memSearch, shortDateLocale]);

//   const memTotals = useMemo(() => {
//     let debit = 0;
//     let credit = 0;
//     let validCount = 0;

//     for (const line of memFormLines) {
//       const d = Number(line.debit) || 0;
//       const c = Number(line.credit) || 0;
//       debit += d;
//       credit += c;
//       if (line.account_code && (d > 0 || c > 0)) {
//         validCount++;
//       }
//     }

//     const diff = Math.abs(debit - credit);
//     const isBalanced = debit > 0 && diff <= 0.01 && validCount >= 2;
//     return { debit, credit, diff, validCount, isBalanced };
//   }, [memFormLines]);

//   // ================= HANDLER DETAIL, EDIT, HAPUS & DUPLIKAT =================
//   const openDetailModal = (
//     journal: JournalDoc,
//     focusedEntry?: JournalEntryRow
//   ) => {
//     setDetailModal({
//       journal,
//       focusedEntryId: focusedEntry?.id,
//       focusedAccountCode: focusedEntry?.account_code,
//     });
//   };

//   const openEditJournalModal = useCallback(
//     (journal: JournalDoc) => {
//       if (journal.is_locked) {
//         setFeedback({
//           type: "error",
//           msg:
//             journal.lock_reason ||
//             tr(
//               "journals.lockedEditMsg",
//               "Jurnal ini terkunci demi integritas modul terkait.",
//               "This journal is locked to preserve module integrity."
//             ),
//         });
//         return;
//       }

//       setDetailModal(null);
//       const cleanDate = journal.date ? journal.date.split("T")[0] : todayStr();
//       const lines: MemorialFormLine[] = journal.entries.map((ent, i) => ({
//         id: `edit_${journal.id}_${ent.id}_${i}`,
//         account_code: ent.account_code,
//         debit: Math.round(Number(ent.debit) || 0),
//         credit: Math.round(Number(ent.credit) || 0),
//       }));

//       while (lines.length < 2) {
//         lines.push(createEmptyLine(lines.length + 1));
//       }

//       setEditingJournalId(journal.id);
//       setMemFormDate(cleanDate);
//       setMemFormRefNo(journal.reference_no || "");
//       setMemFormDesc(journal.description);
//       setMemFormLines(lines);
//       setMemDuplicatedDesc(null);
//       setShowMemorialModal(true);

//       if (memAccounts.length === 0) {
//         fetchMemorial(memScope, memStartDate, memEndDate, false);
//       }
//     },
//     [
//       memAccounts.length,
//       fetchMemorial,
//       memScope,
//       memStartDate,
//       memEndDate,
//       tr,
//     ]
//   );

//   const openDeleteConfirm = useCallback(
//     (journal: JournalDoc) => {
//       if (journal.is_locked) {
//         setFeedback({
//           type: "error",
//           msg:
//             journal.lock_reason ||
//             tr(
//               "journals.lockedDeleteMsg",
//               "Jurnal ini tidak dapat dihapus dari sini karena terhubung dengan modul lain atau sudah terekonsiliasi.",
//               "This journal cannot be deleted here because it is linked to another module or already reconciled."
//             ),
//         });
//         return;
//       }
//       setDetailModal(null);
//       setDeleteTarget(journal);
//     },
//     [tr]
//   );

//   const handleConfirmDeleteJournal = async () => {
//     if (!deleteTarget || deletingJournal) return;
//     setDeletingJournal(true);
//     setFeedback(null);
//     try {
//       const res = await api.delete(`/journals/${deleteTarget.id}`);
//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           tr(
//             "journals.deleteSuccess",
//             "Jurnal berhasil dihapus dan saldo telah dihitung ulang.",
//             "Journal deleted successfully and balances recalculated."
//           ),
//       });
//       setDeleteTarget(null);
//       invalidateAllRelatedCaches();
//       if (accountCode) {
//         await fetchData(accountCode, startDate, endDate, true);
//       }
//       if (activeTab === "memorial") {
//         await fetchMemorial(memScope, memStartDate, memEndDate, true);
//       }
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(
//           err,
//           tr(
//             "journals.errDelete",
//             "Gagal menghapus jurnal.",
//             "Failed to delete journal."
//           )
//         ),
//       });
//       setDeleteTarget(null);
//     } finally {
//       setDeletingJournal(false);
//     }
//   };

//   const openDuplicateToMemorialModal = useCallback(
//     (journal: JournalDoc) => {
//       const cleanDate = journal.date ? journal.date.split("T")[0] : todayStr();
//       const clonedLines: MemorialFormLine[] = journal.entries.map((ent, i) => ({
//         id: `dup_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
//         account_code: ent.account_code,
//         debit: Math.round(Number(ent.debit) || 0),
//         credit: Math.round(Number(ent.credit) || 0),
//       }));

//       while (clonedLines.length < 2) {
//         clonedLines.push(createEmptyLine(clonedLines.length + 1));
//       }

//       setEditingJournalId(null);
//       setMemFormDate(cleanDate);
//       setMemFormRefNo("");
//       setMemFormDesc(journal.description);
//       setMemFormLines(clonedLines);
//       setMemDuplicatedDesc(journal.description);
//       setShowMemorialModal(true);

//       if (memAccounts.length === 0) {
//         fetchMemorial(memScope, memStartDate, memEndDate, false);
//       }
//     },
//     [memAccounts.length, fetchMemorial, memScope, memStartDate, memEndDate]
//   );

//   const handleDuplicateJournal = useCallback(
//     (journal: JournalDoc) => {
//       setDetailModal(null);

//       // Jika sedang di Tab 1 (Mutasi Bank) & jurnal terdiri dari 2 baris (Bank + 1 Akun Lawan):
//       // langsung isi Form Mutasi Manual di bawah, scroll, dan fokus ke nominal agar tinggal ubah harga!
//       if (activeTab === "bank" && accountCode && journal.entries.length === 2) {
//         const bankEntry = journal.entries.find(
//           (e) => e.account_code === accountCode
//         );
//         const contraEntry = journal.entries.find(
//           (e) => e.account_code !== accountCode
//         );

//         if (bankEntry && contraEntry) {
//           const cleanDate = journal.date
//             ? journal.date.split("T")[0]
//             : todayStr();
//           const debitVal = Math.round(Number(bankEntry.debit) || 0);
//           const creditVal = Math.round(Number(bankEntry.credit) || 0);

//           setManualDate(cleanDate);
//           setManualDesc(journal.description);
//           setTargetAcc(contraEntry.account_code);
//           setManualDebit(debitVal);
//           setManualCredit(creditVal);
//           setDuplicatedFromDesc(journal.description);

//           window.setTimeout(() => {
//             manualFormRef.current?.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//             const targetInput =
//               debitVal > 0
//                 ? manualDebitInputRef.current
//                 : manualCreditInputRef.current;
//             if (targetInput) {
//               targetInput.focus();
//               targetInput.select();
//             }
//           }, 80);
//           return;
//         }
//       }

//       // Untuk Tab 2 (Memorial) atau jurnal multi-baris (>2 akun): buka Modal Memorial terisi penuh
//       openDuplicateToMemorialModal(journal);
//     },
//     [activeTab, accountCode, openDuplicateToMemorialModal]
//   );

//   const resetManualForm = () => {
//     setManualDate(todayStr());
//     setManualDesc("");
//     setTargetAcc("");
//     setManualDebit(0);
//     setManualCredit(0);
//     setDuplicatedFromDesc(null);
//   };

//   // ================= HANDLERS TAB 1 =================
//   const handleBankChange = (newCode: string) => {
//     setAccountCode(newCode);
//     setSearch("");
//     setDuplicatedFromDesc(null);
//     resetAllColumnControls();
//     fetchData(newCode, startDate, endDate, false);
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchData(accountCode, startDate, endDate, false);
//   };

//   const handleResetDate = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchData(accountCode, "", "", false);
//   };

//   const handleManualSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (
//       !accountCode ||
//       !manualDate ||
//       !manualDesc.trim() ||
//       !targetAcc.trim() ||
//       (manualDebit === 0 && manualCredit === 0)
//     ) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errIncomplete"),
//       });
//       return;
//     }
//     if (manualDebit > 0 && manualCredit > 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errBothAmounts"),
//       });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/journals", {
//         date: manualDate,
//         description: manualDesc.trim(),
//         reference_no: "",
//         entries: [
//           {
//             account_code: accountCode,
//             debit: manualDebit > 0 ? manualDebit : 0,
//             credit: manualCredit > 0 ? manualCredit : 0,
//           },
//           {
//             account_code: targetAcc.trim(),
//             debit: manualCredit > 0 ? manualCredit : 0,
//             credit: manualDebit > 0 ? manualDebit : 0,
//           },
//         ],
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setManualDesc("");
//       setTargetAcc("");
//       setManualDebit(0);
//       setManualCredit(0);
//       setDuplicatedFromDesc(null);
//       invalidateAllRelatedCaches();
//       await fetchData(accountCode, startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (!accountCode || exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     const params: Record<string, string> = {
//       account_code: accountCode,
//       type,
//       format: format === "csv" ? "csv" : "json",
//     };
//     if (startDate) params.start_date = startDate;
//     if (endDate) params.end_date = endDate;

//     try {
//       if (format === "csv") {
//         const res = await api.get("/journals/export", {
//           params,
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Mutasi_${type}_${accountCode}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/journals/export", { params });
//         const d: PrintPayload | undefined = res.data?.data;
//         if (d) {
//           printBankMutationDirect(d, {
//             lang: isEn ? "en" : "id",
//             dateLocale,
//             ledgerSub: t("journals.ledgerSub"),
//             periodLabel: t("journals.periodLabel"),
//             printStart: t("journals.printStart"),
//             printEnd: t("journals.printEnd"),
//             printTo: t("journals.printTo"),
//             printedAt: t("journals.printedAt"),
//             openingBalance: t("journals.openingBalance"),
//             historicalAccum: t("journals.historicalAccum"),
//             noDescription: t("journals.noDescription"),
//             empty: t("journals.empty"),
//             colNo: t("journals.colNo"),
//             colDate: t("journals.colDate"),
//             colDesc: t("journals.colDesc"),
//             colAccNo: t("journals.colAccNo"),
//             colDebit: t("journals.colDebit"),
//             colCredit: t("journals.colCredit"),
//             colBalance: t("journals.colBalance"),
//             colCounter: t("journals.colCounter"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // ================= HANDLERS TAB 2: MEMORIAL & MODAL EDIT =================
//   const openMemorialModal = () => {
//     setEditingJournalId(null);
//     setMemFormDate(todayStr());
//     setMemFormRefNo("");
//     setMemFormDesc("");
//     setMemFormLines([createEmptyLine(1), createEmptyLine(2)]);
//     setMemDuplicatedDesc(null);
//     setShowMemorialModal(true);
//     if (memAccounts.length === 0) {
//       fetchMemorial(memScope, memStartDate, memEndDate, false);
//     }
//   };

//   const addMemorialLine = () => {
//     setMemFormLines((prev) => [...prev, createEmptyLine(prev.length + 1)]);
//   };

//   const removeMemorialLine = (lineId: string) => {
//     setMemFormLines((prev) =>
//       prev.length <= 2 ? prev : prev.filter((l) => l.id !== lineId)
//     );
//   };

//   const updateMemorialLine = (
//     lineId: string,
//     patch: Partial<Omit<MemorialFormLine, "id">>
//   ) => {
//     setMemFormLines((prev) =>
//       prev.map((l) => (l.id === lineId ? { ...l, ...patch } : l))
//     );
//   };

//   const handleMemorialSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setFeedback(null);

//     const activeEntries = memFormLines
//       .filter((l) => l.account_code && (l.debit > 0 || l.credit > 0))
//       .map((l) => ({
//         account_code: l.account_code,
//         debit: l.debit > 0 ? l.debit : 0,
//         credit: l.credit > 0 ? l.credit : 0,
//       }));

//     if (activeEntries.length < 2 || memTotals.debit <= 0) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errMemorialLines"),
//       });
//       return;
//     }

//     if (!memTotals.isBalanced) {
//       setFeedback({
//         type: "error",
//         msg: t("journals.errMemorialUnbalanced"),
//       });
//       return;
//     }

//     setSavingMemorial(true);
//     try {
//       const res = editingJournalId
//         ? await api.put(`/journals/${editingJournalId}`, {
//             date: memFormDate,
//             reference_no: memFormRefNo.trim() || null,
//             description: memFormDesc.trim(),
//             entries: activeEntries,
//           })
//         : await api.post("/journals", {
//             date: memFormDate,
//             reference_no: memFormRefNo.trim() || null,
//             description: memFormDesc.trim(),
//             is_memorial: true,
//             entries: activeEntries,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("journals.saveSuccess"),
//       });
//       setShowMemorialModal(false);
//       setEditingJournalId(null);
//       setMemDuplicatedDesc(null);
//       invalidateAllRelatedCaches();
//       if (accountCode) {
//         await fetchData(accountCode, startDate, endDate, true);
//       }
//       if (activeTab === "memorial") {
//         await fetchMemorial(memScope, memStartDate, memEndDate, true);
//       }
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("journals.errSave")),
//       });
//     } finally {
//       setSavingMemorial(false);
//     }
//   };

//   const handleMemorialFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchMemorial(memScope, memStartDate, memEndDate, false);
//   };

//   const handleResetMemorialDates = () => {
//     setMemStartDate("");
//     setMemEndDate("");
//     fetchMemorial(memScope, "", "", false);
//   };

//   const selectedBank = banks.find((b) => b.code === accountCode);

//   // Hitung data Detail Modal Akun & Jurnal
//   const detailComputed = useMemo(() => {
//     if (!detailModal) return null;
//     const { journal, focusedEntryId, focusedAccountCode } = detailModal;
//     const totalDebit = journal.entries.reduce(
//       (sum, e) => sum + Number(e.debit || 0),
//       0
//     );
//     const totalCredit = journal.entries.reduce(
//       (sum, e) => sum + Number(e.credit || 0),
//       0
//     );
//     const diff = Math.abs(totalDebit - totalCredit);
//     const isBalanced = totalDebit > 0 && diff <= 0.01;

//     const focusedEntry =
//       journal.entries.find((e) => e.id === focusedEntryId) ??
//       journal.entries.find((e) => e.account_code === focusedAccountCode) ??
//       journal.entries[0] ??
//       null;

//     return { journal, totalDebit, totalCredit, diff, isBalanced, focusedEntry };
//   }, [detailModal]);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
//             className="p-1 hover:opacity-70 shrink-0"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER + TAB SWITCHER */}
//       <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//         <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//           {activeTab === "bank" ? (
//             <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />
//           ) : (
//             <FileSpreadsheet className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
//           )}
//           {activeTab === "bank"
//             ? t("journals.title")
//             : t("journals.memorialTitle")}
//         </h1>

//         <div className="inline-flex bg-slate-200/80 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700 w-full sm:w-auto">
//           <button
//             type="button"
//             onClick={() => setActiveTab("bank")}
//             className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//               activeTab === "bank"
//                 ? "bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 shadow-sm"
//                 : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
//             }`}
//           >
//             <DollarSign className="w-4 h-4" /> {t("journals.tabBank")}
//           </button>
//           <button
//             type="button"
//             onClick={() => setActiveTab("memorial")}
//             className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
//               activeTab === "memorial"
//                 ? "bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-400 shadow-sm"
//                 : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
//             }`}
//           >
//             <FileSpreadsheet className="w-4 h-4" /> {t("journals.tabMemorial")}
//           </button>
//         </div>
//       </div>

//       {/* ==================== TAB 1: MUTASI REKENING BANK ==================== */}
//       {activeTab === "bank" && (
//         <>
//           <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//             <form
//               onSubmit={handleFilterSubmit}
//               className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//             >
//               <div className="flex items-center gap-3 w-full sm:w-auto">
//                 <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
//                   <Briefcase className="w-5 h-5" />
//                 </div>
//                 <select
//                   value={accountCode}
//                   onChange={(e) => handleBankChange(e.target.value)}
//                   className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
//                 >
//                   <option value="" disabled>
//                     {t("journals.selectAccount")}
//                   </option>
//                   {banks.map((b) => (
//                     <option key={b.code} value={b.code}>
//                       {b.name} ({b.code})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
//                   {t("journals.periodLabel")}
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//                 <span className="text-slate-400 font-bold">-</span>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <button
//                   type="submit"
//                   disabled={!accountCode}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
//                 >
//                   <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//                 </button>
//                 {(startDate || endDate) && (
//                   <button
//                     type="button"
//                     onClick={handleResetDate}
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
//                     title={t("journals.clearFilterTitle")}
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>
//             </form>
//           </div>

//           {accountCode && selectedBank ? (
//             <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//               <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//                 <div>
//                   <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
//                     {selectedBank.name}
//                   </h2>
//                   <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
//                     {t("journals.ledgerSub")} {selectedBank.code}
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <div className="relative group z-20">
//                     <button
//                       type="button"
//                       disabled={exporting}
//                       className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//                     >
//                       <Printer className="w-4 h-4" />{" "}
//                       {exporting
//                         ? t("journals.preparing")
//                         : t("journals.exportBtn")}
//                     </button>
//                     <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//                       <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                         <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                           {t("journals.internalReport")}
//                         </div>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("internal", "csv")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.downloadExcel")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("internal", "pdf")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                         >
//                           {t("journals.printPdf")}
//                         </button>

//                         <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                           {t("journals.taxReport")}
//                         </div>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("pajak", "csv")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.downloadExcel")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={exporting}
//                           onClick={() => handleExport("pajak", "pdf")}
//                           className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                         >
//                           {t("journals.printPdf")}
//                         </button>
//                       </div>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       fetchData(accountCode, startDate, endDate, true)
//                     }
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                     title={t("journals.refreshTitle")}
//                   >
//                     <RefreshCw className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>

//               {/* LIVE SEARCH 0ms + CHIP FILTER */}
//               <div className="mb-4 space-y-2.5">
//                 <div className="flex flex-col sm:flex-row items-center gap-3">
//                   <div className="relative flex-1 w-full">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                     <input
//                       type="text"
//                       value={search}
//                       onChange={(e) => setSearch(e.target.value)}
//                       placeholder={t("journals.searchPlaceholder")}
//                       className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                     />
//                     {search && (
//                       <button
//                         type="button"
//                         onClick={() => setSearch("")}
//                         className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                       >
//                         <X className="w-4 h-4" />
//                       </button>
//                     )}
//                   </div>

//                   {hasAnyTableFilterOrSort && (
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setSearch("");
//                         resetAllColumnControls();
//                       }}
//                       className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//                     >
//                       <RotateCcw className="w-3.5 h-3.5" />{" "}
//                       {t("journals.resetFilter")}
//                     </button>
//                   )}
//                 </div>

//                 {!loading && (
//                   <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                     <span>
//                       {t("journals.showingCount", {
//                         shown: displayedRows.length,
//                         total: tableRows.length,
//                       })}
//                     </span>

//                     {hasAnyTableFilterOrSort && (
//                       <div className="flex flex-wrap items-center gap-1.5">
//                         {JRN_TEXT_COLS.map((col) => {
//                           const f = columnFilters[col];
//                           if (!f.text.trim() && !f.firstLetter) return null;
//                           return (
//                             <span
//                               key={col}
//                               className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                             >
//                               {colLabels[col]}:
//                               {f.firstLetter &&
//                                 ` ${t("journals.startsWith")} "${
//                                   f.firstLetter
//                                 }"`}
//                               {f.firstLetter && f.text.trim() && " +"}
//                               {f.text.trim() && ` "${f.text.trim()}"`}
//                               <button
//                                 type="button"
//                                 onClick={() => resetColumnFilter(col)}
//                                 className="hover:text-red-500"
//                               >
//                                 <X className="w-3 h-3" />
//                               </button>
//                             </span>
//                           );
//                         })}
//                         {sortConfig && (
//                           <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                             {t("journals.sortPrefix")}{" "}
//                             {colLabels[sortConfig.key]} (
//                             {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                             <button
//                               type="button"
//                               onClick={() => setSortConfig(null)}
//                               className="hover:text-red-500"
//                             >
//                               <X className="w-3 h-3" />
//                             </button>
//                           </span>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* TABEL RIWAYAT MUTASI (KLIK BARIS = DETAIL, TOMBOL DUPLIKAT / EDIT / HAPUS / LOCK) */}
//               <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[1100px] mb-8">
//                 <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
//                   <tr>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
//                       {t("journals.colNo")}
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.date}
//                         colKey="date"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2">
//                       <TextColumnHeader
//                         label={colLabels.desc}
//                         colKey="desc"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.desc}
//                         isOpen={openFilterCol?.key === "desc"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-28">
//                       <TextColumnHeader
//                         label={colLabels.accountCode}
//                         colKey="accountCode"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.accountCode}
//                         isOpen={openFilterCol?.key === "accountCode"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.debit}
//                         colKey="debit"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
//                       <NumericColumnHeader
//                         label={colLabels.credit}
//                         colKey="credit"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
//                       <NumericColumnHeader
//                         label={colLabels.balance}
//                         colKey="balance"
//                         sortConfig={sortConfig}
//                         onToggleSort={toggleSort}
//                         align="right"
//                       />
//                     </th>
//                     <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-3 bg-white dark:bg-transparent" />
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 w-44">
//                       <TextColumnHeader
//                         label={colLabels.accountName}
//                         colKey="accountName"
//                         sortConfig={sortConfig}
//                         filter={columnFilters.accountName}
//                         isOpen={openFilterCol?.key === "accountName"}
//                         onToggleSort={toggleSort}
//                         onOpenPopover={openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36">
//                       {t("journals.colAction")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading ? (
//                     Array.from({ length: 5 }).map((_, i) => (
//                       <tr key={i} className="animate-pulse">
//                         {Array.from({ length: 10 }).map((__, c) => (
//                           <td
//                             key={c}
//                             className="border border-slate-300 dark:border-slate-600 p-2.5"
//                           >
//                             {c !== 7 && (
//                               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                             )}
//                           </td>
//                         ))}
//                       </tr>
//                     ))
//                   ) : (
//                     <>
//                       {startDate && (
//                         <tr className="bg-blue-50/60 dark:bg-blue-900/20">
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                             -
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                             {formatShortDate(startDate, shortDateLocale)}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
//                             {t("journals.openingBalance")}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2" />
//                           <td
//                             className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
//                               saldoAwal < 0
//                                 ? "text-red-600 dark:text-red-400"
//                                 : "text-blue-700 dark:text-blue-400"
//                             }`}
//                           >
//                             {formatSignedRp(saldoAwal)}
//                           </td>
//                           <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
//                             {t("journals.historicalAccum")}
//                           </td>
//                           <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
//                             -
//                           </td>
//                         </tr>
//                       )}

//                       {displayedRows.length === 0 ? (
//                         <tr>
//                           <td
//                             colSpan={10}
//                             className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
//                           >
//                             {hasAnyTableFilterOrSort
//                               ? t("journals.emptyFiltered")
//                               : t("journals.empty")}
//                           </td>
//                         </tr>
//                       ) : (
//                         displayedRows.map((row) => {
//                           const isLocked = Boolean(row.journal.is_locked);
//                           return (
//                             <tr
//                               key={`${row.journalId}-${row.entryId}-${row.no}`}
//                               onClick={() =>
//                                 openDetailModal(row.journal, row.entry)
//                               }
//                               title={t("journals.detailTitle")}
//                               className="hover:bg-blue-50/50 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
//                             >
//                               <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                                 {row.no}
//                               </td>
//                               <td className="border border-slate-400 dark:border-slate-600 p-2 text-center whitespace-nowrap">
//                                 {formatShortDate(row.date, shortDateLocale)}
//                               </td>
//                               <td className="border border-slate-400 dark:border-slate-600 p-2">
//                                 {row.desc}
//                               </td>
//                               <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-mono font-bold text-indigo-700 dark:text-indigo-400">
//                                 {row.accountCode}
//                               </td>
//                               <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium whitespace-nowrap">
//                                 {row.debit > 0 ? formatRp(row.debit) : ""}
//                               </td>
//                               <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium whitespace-nowrap">
//                                 {row.credit > 0 ? formatRp(row.credit) : ""}
//                               </td>
//                               <td
//                                 className={`border border-slate-400 dark:border-slate-600 p-2 text-right whitespace-nowrap ${
//                                   row.isBankRow
//                                     ? row.balance < 0
//                                       ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
//                                       : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
//                                     : ""
//                                 }`}
//                               >
//                                 {row.isBankRow
//                                   ? formatSignedRp(row.balance)
//                                   : ""}
//                               </td>
//                               <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
//                               <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
//                                 {row.accountName}
//                               </td>
//                               <td
//                                 className="border border-slate-400 dark:border-slate-600 p-1.5 text-center"
//                                 onClick={(e) => e.stopPropagation()}
//                               >
//                                 <div className="flex items-center justify-center gap-0.5">
//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       openDetailModal(row.journal, row.entry)
//                                     }
//                                     title={t("journals.detailTitle")}
//                                     className="p-1.5 rounded text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
//                                   >
//                                     <Eye className="w-4 h-4" />
//                                   </button>
//                                   {permissions.can_create && (
//                                     <button
//                                       type="button"
//                                       onClick={() =>
//                                         handleDuplicateJournal(row.journal)
//                                       }
//                                       title={t("journals.duplicateTitle")}
//                                       className="p-1.5 rounded text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
//                                     >
//                                       <Copy className="w-4 h-4" />
//                                     </button>
//                                   )}
//                                   {isLocked ? (
//                                     <span
//                                       title={
//                                         row.journal.lock_reason ||
//                                         tr(
//                                           "journals.lockedTooltip",
//                                           "Jurnal terkunci (otomatis dari sub-modul / sudah terekonsiliasi)",
//                                           "Locked journal (auto-generated from sub-module / reconciled)"
//                                         )
//                                       }
//                                       className="p-1.5 rounded text-slate-400 dark:text-slate-500 cursor-not-allowed"
//                                     >
//                                       <Lock className="w-3.5 h-3.5" />
//                                     </span>
//                                   ) : (
//                                     <>
//                                       {permissions.can_update && (
//                                         <button
//                                           type="button"
//                                           onClick={() =>
//                                             openEditJournalModal(row.journal)
//                                           }
//                                           title={tr(
//                                             "journals.editTitle",
//                                             "Edit Jurnal",
//                                             "Edit Journal"
//                                           )}
//                                           className="p-1.5 rounded text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"
//                                         >
//                                           <Edit3 className="w-4 h-4" />
//                                         </button>
//                                       )}
//                                       {permissions.can_delete && (
//                                         <button
//                                           type="button"
//                                           onClick={() =>
//                                             openDeleteConfirm(row.journal)
//                                           }
//                                           title={tr(
//                                             "journals.deleteTitle",
//                                             "Hapus Jurnal",
//                                             "Delete Journal"
//                                           )}
//                                           className="p-1.5 rounded text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors"
//                                         >
//                                           <Trash2 className="w-4 h-4" />
//                                         </button>
//                                       )}
//                                     </>
//                                   )}
//                                 </div>
//                               </td>
//                             </tr>
//                           );
//                         })
//                       )}
//                     </>
//                   )}
//                 </tbody>
//               </table>

//               {/* FORM MUTASI MANUAL */}
//               {permissions.can_create && (
//                 <div
//                   ref={manualFormRef}
//                   className={`mt-8 p-5 rounded-lg border transition-colors ${
//                     duplicatedFromDesc
//                       ? "bg-indigo-50/70 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-700 ring-2 ring-indigo-400/40"
//                       : "bg-blue-50/40 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30"
//                   }`}
//                 >
//                   <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
//                     <h3 className="font-bold text-blue-800 dark:text-blue-400 flex items-center gap-2">
//                       <Edit3 className="w-4 h-4" /> {t("journals.manualTitle")}
//                     </h3>
//                     {duplicatedFromDesc && (
//                       <button
//                         type="button"
//                         onClick={resetManualForm}
//                         className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-red-600 inline-flex items-center gap-1 bg-white dark:bg-slate-800 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700"
//                       >
//                         <X className="w-3.5 h-3.5" />{" "}
//                         {t("journals.clearDuplicate")}
//                       </button>
//                     )}
//                   </div>

//                   {duplicatedFromDesc && (
//                     <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-indigo-100/80 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
//                       <Copy className="w-4 h-4 shrink-0" />
//                       <span>
//                         {t("journals.duplicateBanner", {
//                           desc: duplicatedFromDesc,
//                         })}
//                       </span>
//                     </div>
//                   )}

//                   <form onSubmit={handleManualSubmit}>
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                       <div>
//                         <label className="block text-xs font-bold mb-1">
//                           {t("journals.colDate")}
//                         </label>
//                         <input
//                           type="date"
//                           required
//                           value={manualDate}
//                           onChange={(e) => setManualDate(e.target.value)}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
//                         />
//                       </div>
//                       <div className="lg:col-span-2">
//                         <label className="block text-xs font-bold mb-1">
//                           {t("journals.colDesc")}
//                         </label>
//                         <input
//                           type="text"
//                           required
//                           value={manualDesc}
//                           onChange={(e) => setManualDesc(e.target.value)}
//                           placeholder={t("journals.manualDescPh")}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-bold mb-1">
//                           {t("journals.manualTargetAcc")}
//                         </label>
//                         <input
//                           type="text"
//                           required
//                           value={targetAcc}
//                           onChange={(e) => setTargetAcc(e.target.value)}
//                           placeholder={t("journals.manualTargetPh")}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
//                         />
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
//                       <div>
//                         <label className="block text-xs font-bold mb-1">
//                           {t("journals.manualDebit")}
//                         </label>
//                         <div className="relative">
//                           <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                             Rp
//                           </span>
//                           <input
//                             ref={manualDebitInputRef}
//                             type="number"
//                             min={0}
//                             value={manualDebit || ""}
//                             onChange={(e) => {
//                               setManualDebit(Number(e.target.value) || 0);
//                               setManualCredit(0);
//                             }}
//                             placeholder="0"
//                             className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                           />
//                         </div>
//                       </div>
//                       <div>
//                         <label className="block text-xs font-bold mb-1">
//                           {t("journals.manualCredit")}
//                         </label>
//                         <div className="relative">
//                           <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
//                             Rp
//                           </span>
//                           <input
//                             ref={manualCreditInputRef}
//                             type="number"
//                             min={0}
//                             value={manualCredit || ""}
//                             onChange={(e) => {
//                               setManualCredit(Number(e.target.value) || 0);
//                               setManualDebit(0);
//                             }}
//                             placeholder="0"
//                             className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                           />
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex justify-end mt-4">
//                       <button
//                         type="submit"
//                         disabled={submitting}
//                         className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
//                       >
//                         <Save className="w-4 h-4" />{" "}
//                         {submitting
//                           ? t("journals.saving")
//                           : t("journals.saveMutationBtn")}
//                       </button>
//                     </div>
//                   </form>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center transition-colors">
//               <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//               <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
//                 {t("journals.emptySelectTitle")}
//               </h3>
//               <p className="text-slate-500 dark:text-slate-400">
//                 {t("journals.emptySelectDesc")}
//               </p>
//             </div>
//           )}

//           {/* POPOVER FILTER KOLOM */}
//           <ColumnFilterPopover
//             openFilterCol={openFilterCol}
//             columnLabels={colLabels}
//             columnFilters={columnFilters}
//             availableLetters={availableLetters}
//             sortConfig={sortConfig}
//             onClose={() => setOpenFilterCol(null)}
//             onExplicitSort={setExplicitSort}
//             onUpdateFilter={updateColumnFilter}
//             onResetColumn={resetColumnFilter}
//           />
//         </>
//       )}

//       {/* ==================== TAB 2: JURNAL UMUM / MEMORIAL (NON-KAS) ==================== */}
//       {activeTab === "memorial" && (
//         <div className="space-y-5">
//           {/* FILTER & ACTION BAR MEMORIAL */}
//           <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4 transition-colors">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
//               <p className="text-sm text-slate-500 dark:text-slate-400">
//                 {t("journals.memorialSubtitle")}
//               </p>

//               <div className="flex items-center gap-2 w-full md:w-auto">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     fetchMemorial(memScope, memStartDate, memEndDate, true)
//                   }
//                   className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
//                   title={t("journals.refreshTitle")}
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                 </button>
//                 {permissions.can_create && (
//                   <button
//                     type="button"
//                     onClick={openMemorialModal}
//                     className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
//                   >
//                     <Plus className="w-4 h-4" /> {t("journals.memorialNewBtn")}
//                   </button>
//                 )}
//               </div>
//             </div>

//             <form
//               onSubmit={handleMemorialFilterSubmit}
//               className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-700"
//             >
//               <select
//                 value={memScope}
//                 onChange={(e) => setMemScope(e.target.value as MemorialScope)}
//                 className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//               >
//                 <option value="memorial">{t("journals.scopeMemorial")}</option>
//                 <option value="all">{t("journals.scopeAll")}</option>
//               </select>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <input
//                   type="date"
//                   value={memStartDate}
//                   onChange={(e) => setMemStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//                 <span className="text-slate-400 font-bold">-</span>
//                 <input
//                   type="date"
//                   value={memEndDate}
//                   onChange={(e) => setMemEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   type="submit"
//                   className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1.5 transition-colors"
//                 >
//                   <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
//                 </button>
//                 {(memStartDate || memEndDate) && (
//                   <button
//                     type="button"
//                     onClick={handleResetMemorialDates}
//                     className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3 py-2 rounded-lg transition-colors"
//                     title={t("journals.clearFilterTitle")}
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               <div className="relative flex-1 w-full sm:min-w-[240px]">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={memSearch}
//                   onChange={(e) => setMemSearch(e.target.value)}
//                   placeholder={t("journals.memorialSearchPh")}
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//                 {memSearch && (
//                   <button
//                     type="button"
//                     onClick={() => setMemSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>
//             </form>

//             {!memLoading && (
//               <div className="text-xs text-slate-500 dark:text-slate-400">
//                 {t("journals.memorialShowing", {
//                   shown: displayedMemorialJournals.length,
//                   total: memJournals.length,
//                 })}
//               </div>
//             )}
//           </div>

//           {/* DAFTAR VOUCHER JURNAL MEMORIAL */}
//           {memLoading ? (
//             <div className="space-y-4 animate-pulse">
//               {Array.from({ length: 3 }).map((_, i) => (
//                 <div
//                   key={i}
//                   className="h-36 bg-slate-200 dark:bg-slate-700 rounded-xl"
//                 />
//               ))}
//             </div>
//           ) : displayedMemorialJournals.length === 0 ? (
//             <div className="bg-white dark:bg-slate-800 p-12 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-2">
//               <FileSpreadsheet className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
//               <p className="text-slate-500 dark:text-slate-400 font-medium">
//                 {t("journals.memorialEmpty")}
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {displayedMemorialJournals.map((j) => {
//                 const jDebit =
//                   j.total_debit ??
//                   j.entries.reduce((s, e) => s + Number(e.debit ?? 0), 0);
//                 const jCredit =
//                   j.total_credit ??
//                   j.entries.reduce((s, e) => s + Number(e.credit ?? 0), 0);
//                 const isLocked = Boolean(j.is_locked);

//                 return (
//                   <div
//                     key={j.id}
//                     className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
//                   >
//                     <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//                       <div className="space-y-0.5">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-200 dark:border-indigo-800">
//                             {j.reference_no || `JRN-${j.id}`}
//                           </span>
//                           <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
//                             {formatShortDate(j.date, shortDateLocale)}
//                           </span>
//                           {isLocked && (
//                             <span
//                               title={j.lock_reason || ""}
//                               className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
//                             >
//                               <Lock className="w-3 h-3" />{" "}
//                               {tr("journals.lockedBadge", "Terkunci", "Locked")}
//                             </span>
//                           )}
//                         </div>
//                         <p className="text-sm font-bold text-slate-800 dark:text-white">
//                           {j.description}
//                         </p>
//                       </div>

//                       <div className="flex flex-wrap items-center gap-2 shrink-0">
//                         <div className="text-xs font-bold text-right mr-2">
//                           <span className="text-emerald-700 dark:text-emerald-400">
//                             {formatRp(jDebit)}
//                           </span>
//                           <span className="text-slate-400 mx-1.5">/</span>
//                           <span className="text-blue-700 dark:text-blue-400">
//                             {formatRp(jCredit)}
//                           </span>
//                         </div>
//                         <button
//                           type="button"
//                           onClick={() => openDetailModal(j, j.entries[0])}
//                           className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 transition-colors"
//                           title={t("journals.detailTitle")}
//                         >
//                           <Eye className="w-3.5 h-3.5" /> Detail
//                         </button>
//                         {permissions.can_create && (
//                           <button
//                             type="button"
//                             onClick={() => openDuplicateToMemorialModal(j)}
//                             className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 transition-colors"
//                             title={t("journals.duplicateTitle")}
//                           >
//                             <Copy className="w-3.5 h-3.5" />{" "}
//                             {t("journals.duplicateBtn")}
//                           </button>
//                         )}
//                         {!isLocked && permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditJournalModal(j)}
//                             className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 transition-colors"
//                             title={tr("journals.editTitle", "Edit Jurnal", "Edit Journal")}
//                           >
//                             <Edit3 className="w-3.5 h-3.5" />{" "}
//                             {tr("journals.editBtn", "Edit", "Edit")}
//                           </button>
//                         )}
//                         {!isLocked && permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => openDeleteConfirm(j)}
//                             className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-900/30 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-800 transition-colors"
//                             title={tr("journals.deleteTitle", "Hapus Jurnal", "Delete Journal")}
//                           >
//                             <Trash2 className="w-3.5 h-3.5" />{" "}
//                             {tr("journals.deleteBtn", "Hapus", "Delete")}
//                           </button>
//                         )}
//                       </div>
//                     </div>

//                     <div className="overflow-x-auto">
//                       <table className="w-full text-sm border-collapse">
//                         <thead className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
//                           <tr>
//                             <th className="py-2 px-5 text-left w-32">
//                               {t("journals.colAccNo")}
//                             </th>
//                             <th className="py-2 px-5 text-left">
//                               {t("journals.colCounter")}
//                             </th>
//                             <th className="py-2 px-5 text-right w-40">
//                               {t("journals.colDebit")}
//                             </th>
//                             <th className="py-2 px-5 text-right w-40">
//                               {t("journals.colCredit")}
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {j.entries.map((entry) => (
//                             <tr
//                               key={entry.id}
//                               onClick={() => openDetailModal(j, entry)}
//                               title={t("journals.detailTitle")}
//                               className="border-b border-slate-50 dark:border-slate-700/60 last:border-b-0 hover:bg-blue-50/50 dark:hover:bg-slate-700/40 cursor-pointer transition-colors"
//                             >
//                               <td className="py-2 px-5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
//                                 {entry.account_code}
//                               </td>
//                               <td
//                                 className={`py-2 px-5 font-medium ${
//                                   entry.credit > 0
//                                     ? "pl-10 text-slate-600 dark:text-slate-300"
//                                     : "text-slate-800 dark:text-white"
//                                 }`}
//                               >
//                                 {entry.account?.name ||
//                                   t("journals.noDescription")}
//                               </td>
//                               <td className="py-2 px-5 text-right font-semibold text-emerald-700 dark:text-emerald-400">
//                                 {entry.debit > 0 ? formatRp(entry.debit) : "-"}
//                               </td>
//                               <td className="py-2 px-5 text-right font-semibold text-blue-700 dark:text-blue-400">
//                                 {entry.credit > 0
//                                   ? formatRp(entry.credit)
//                                   : "-"}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}

//       {/* ==================== MODAL DETAIL JURNAL & AKUN (STANDAR AKUNTANSI) ==================== */}
//       {detailComputed && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailModal(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Header Modal */}
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 gap-3">
//               <div>
//                 <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                   <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//                   {t("journals.detailModalTitle")}
//                 </h3>
//                 <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
//                   {detailComputed.journal.reference_no ||
//                     `JRN-#${detailComputed.journal.id}`}{" "}
//                   &bull;{" "}
//                   {formatShortDate(detailComputed.journal.date, shortDateLocale)}
//                 </p>
//               </div>
//               <div className="flex items-center gap-2 shrink-0">
//                 {detailComputed.isBalanced ? (
//                   <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
//                     <CheckCircle className="w-3.5 h-3.5" />{" "}
//                     {t("journals.balancedBadge")}
//                   </span>
//                 ) : (
//                   <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
//                     <AlertCircle className="w-3.5 h-3.5" />{" "}
//                     {t("journals.unbalancedBadge")}
//                   </span>
//                 )}
//                 <button
//                   type="button"
//                   onClick={() => setDetailModal(null)}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>

//             {/* Body Modal */}
//             <div className="p-6 overflow-y-auto space-y-5">
//               {/* Banner Pengamanan jika Jurnal Terkunci */}
//               {detailComputed.journal.is_locked &&
//                 detailComputed.journal.lock_reason && (
//                   <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/25 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
//                     <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
//                     <span>{detailComputed.journal.lock_reason}</span>
//                   </div>
//                 )}

//               {/* Grid Info Dokumen + Info Akun Terpilih */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {/* Box 1: Info Dokumen Jurnal */}
//                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
//                   <div className="font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 text-[11px]">
//                     {t("journals.detailVoucherInfo")}
//                   </div>
//                   <div className="flex justify-between gap-2">
//                     <span className="text-slate-500 dark:text-slate-400">
//                       {t("journals.detailRefNo")}
//                     </span>
//                     <span className="font-mono font-bold text-slate-800 dark:text-white">
//                       {detailComputed.journal.reference_no ||
//                         `JRN-#${detailComputed.journal.id}`}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-2">
//                     <span className="text-slate-500 dark:text-slate-400">
//                       {t("journals.colDate")}
//                     </span>
//                     <span className="font-bold text-slate-800 dark:text-white">
//                       {formatShortDate(
//                         detailComputed.journal.date,
//                         shortDateLocale
//                       )}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-2">
//                     <span className="text-slate-500 dark:text-slate-400">
//                       {t("journals.detailSource")}
//                     </span>
//                     <span className="font-bold text-indigo-700 dark:text-indigo-400 text-right">
//                       {detailComputed.journal.source_module ||
//                         detectJournalSource(
//                           detailComputed.journal.reference_no,
//                           isEn
//                         )}
//                     </span>
//                   </div>
//                   <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
//                     <span className="text-slate-500 dark:text-slate-400 block mb-0.5">
//                       {t("journals.colDesc")}
//                     </span>
//                     <p className="font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
//                       {detailComputed.journal.description}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Box 2: Detail Akun yang Diklik */}
//                 {detailComputed.focusedEntry &&
//                   (() => {
//                     const fe = detailComputed.focusedEntry;
//                     const normalBal =
//                       fe.account?.normal_balance ||
//                       (fe.account_code.startsWith("1") ||
//                       fe.account_code.startsWith("6") ||
//                       fe.account_code.startsWith("7") ||
//                       fe.account_code.startsWith("8")
//                         ? "D"
//                         : "K");
//                     const isDebitSide = fe.debit > 0;
//                     const increasesBalance =
//                       (normalBal === "D" && isDebitSide) ||
//                       (normalBal === "K" && !isDebitSide);
//                     const isBankAcc =
//                       fe.account_code.startsWith("10") ||
//                       fe.account_code.startsWith("11");

//                     return (
//                       <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-900/15 border border-blue-200 dark:border-blue-800/50 space-y-2 text-xs">
//                         <div className="font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 text-[11px]">
//                           {t("journals.detailSelectedAcc")}
//                         </div>
//                         <div>
//                           <span className="font-mono font-bold text-sm text-indigo-700 dark:text-indigo-300">
//                             [{fe.account_code}]
//                           </span>{" "}
//                           <span className="font-bold text-sm text-slate-800 dark:text-white">
//                             {fe.account?.name || t("journals.noDescription")}
//                           </span>
//                         </div>
//                         <div className="flex justify-between gap-2 pt-1">
//                           <span className="text-slate-500 dark:text-slate-400">
//                             {t("journals.detailNormalBal")}
//                           </span>
//                           <span className="font-bold text-slate-800 dark:text-slate-200">
//                             {normalBal === "K"
//                               ? t("journals.detailNormalK")
//                               : t("journals.detailNormalD")}
//                           </span>
//                         </div>
//                         <div className="flex justify-between gap-2">
//                           <span className="text-slate-500 dark:text-slate-400">
//                             {t("journals.detailPosition")}
//                           </span>
//                           <span
//                             className={`font-bold ${
//                               isDebitSide
//                                 ? "text-emerald-700 dark:text-emerald-400"
//                                 : "text-blue-700 dark:text-blue-400"
//                             }`}
//                           >
//                             {isDebitSide
//                               ? `${t("journals.colDebit")} (${formatRp(
//                                   fe.debit
//                                 )})`
//                               : `${t("journals.colCredit")} (${formatRp(
//                                   fe.credit
//                                 )})`}
//                           </span>
//                         </div>
//                         <div className="flex justify-between gap-2">
//                           <span className="text-slate-500 dark:text-slate-400">
//                             {t("journals.detailEffect")}
//                           </span>
//                           <span
//                             className={`px-2 py-0.5 rounded font-bold ${
//                               increasesBalance
//                                 ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
//                                 : "bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300"
//                             }`}
//                           >
//                             {increasesBalance
//                               ? t("journals.detailEffectIncrease")
//                               : t("journals.detailEffectDecrease")}
//                           </span>
//                         </div>
//                         {isBankAcc && (
//                           <div className="flex justify-between gap-2 pt-1 border-t border-blue-200/70 dark:border-blue-800/40">
//                             <span className="text-slate-500 dark:text-slate-400">
//                               {t("journals.detailReconStatus")}
//                             </span>
//                             <span
//                               className={`font-bold ${
//                                 fe.is_reconciled
//                                   ? "text-emerald-700 dark:text-emerald-400"
//                                   : "text-amber-600 dark:text-amber-400"
//                               }`}
//                             >
//                               {fe.is_reconciled
//                                 ? t("journals.detailReconciled")
//                                 : t("journals.detailUnreconciled")}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })()}
//               </div>

//               {/* Tabel Pasangan Double-Entry Lengkap */}
//               <div>
//                 <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
//                   {t("journals.detailEntriesTitle")}
//                 </h4>
//                 <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                   <table className="w-full text-sm border-collapse">
//                     <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3 text-left w-28">
//                           {t("journals.colAccNo")}
//                         </th>
//                         <th className="p-3 text-left">
//                           {t("journals.colCounter")}
//                         </th>
//                         <th className="p-3 text-center w-20">Normal</th>
//                         <th className="p-3 text-right w-36">
//                           {t("journals.colDebit")}
//                         </th>
//                         <th className="p-3 text-right w-36">
//                           {t("journals.colCredit")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                       {detailComputed.journal.entries.map((ent) => {
//                         const isFocused =
//                           detailComputed.focusedEntry?.id === ent.id;
//                         return (
//                           <tr
//                             key={ent.id}
//                             onClick={() =>
//                               setDetailModal({
//                                 journal: detailComputed.journal,
//                                 focusedEntryId: ent.id,
//                                 focusedAccountCode: ent.account_code,
//                               })
//                             }
//                             className={`cursor-pointer transition-colors ${
//                               isFocused
//                                 ? "bg-blue-50/80 dark:bg-blue-900/25"
//                                 : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
//                             }`}
//                           >
//                             <td className="p-3 font-mono font-bold text-indigo-700 dark:text-indigo-400">
//                               {ent.account_code}
//                             </td>
//                             <td
//                               className={`p-3 font-medium ${
//                                 ent.credit > 0
//                                   ? "pl-8 text-slate-600 dark:text-slate-300"
//                                   : "text-slate-800 dark:text-white font-semibold"
//                               }`}
//                             >
//                               {ent.account?.name || t("journals.noDescription")}
//                             </td>
//                             <td className="p-3 text-center">
//                               <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">
//                                 {ent.account?.normal_balance || "-"}
//                               </span>
//                             </td>
//                             <td className="p-3 text-right font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
//                               {ent.debit > 0 ? formatRp(ent.debit) : "-"}
//                             </td>
//                             <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">
//                               {ent.credit > 0 ? formatRp(ent.credit) : "-"}
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                     <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t-2 border-slate-200 dark:border-slate-600">
//                       <tr>
//                         <th
//                           colSpan={3}
//                           className="p-3 text-right uppercase text-xs text-slate-600 dark:text-slate-300"
//                         >
//                           Total
//                         </th>
//                         <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
//                           {formatRp(detailComputed.totalDebit)}
//                         </th>
//                         <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 whitespace-nowrap">
//                           {formatRp(detailComputed.totalCredit)}
//                         </th>
//                       </tr>
//                     </tfoot>
//                   </table>
//                 </div>
//               </div>
//             </div>

//             {/* Footer Modal */}
//             <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-wrap justify-between items-center gap-3">
//               <div className="flex flex-wrap items-center gap-2">
//                 {permissions.can_create && (
//                   <button
//                     type="button"
//                     onClick={() =>
//                       handleDuplicateJournal(detailComputed.journal)
//                     }
//                     className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//                   >
//                     <Copy className="w-4 h-4" />{" "}
//                     {t("journals.detailDuplicateAction")}
//                   </button>
//                 )}
//                 {!detailComputed.journal.is_locked && permissions.can_update && (
//                   <button
//                     type="button"
//                     onClick={() =>
//                       openEditJournalModal(detailComputed.journal)
//                     }
//                     className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//                   >
//                     <Edit3 className="w-4 h-4" />{" "}
//                     {tr("journals.editBtn", "Edit", "Edit")}
//                   </button>
//                 )}
//                 {!detailComputed.journal.is_locked && permissions.can_delete && (
//                   <button
//                     type="button"
//                     onClick={() => openDeleteConfirm(detailComputed.journal)}
//                     className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//                   >
//                     <Trash2 className="w-4 h-4" />{" "}
//                     {tr("journals.deleteBtn", "Hapus", "Delete")}
//                   </button>
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setDetailModal(null)}
//                 className="px-5 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//               >
//                 {t("journals.close")}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==================== MODAL KONFIRMASI HAPUS JURNAL ==================== */}
//       {deleteTarget && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => !deletingJournal && setDeleteTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50/70 dark:bg-rose-900/20">
//               <h3 className="text-lg font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
//                 <AlertTriangle className="w-5 h-5" />
//                 {tr(
//                   "journals.deleteModalTitle",
//                   "Konfirmasi Hapus Jurnal",
//                   "Confirm Delete Journal"
//                 )}
//               </h3>
//               <button
//                 type="button"
//                 disabled={deletingJournal}
//                 onClick={() => setDeleteTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
//                 {tr(
//                   "journals.deleteModalDesc",
//                   "Anda yakin ingin menghapus transaksi jurnal ini secara permanen? Seluruh saldo akun CoA, Buku Besar, dan mutasi bank terkait akan langsung dihitung ulang secara otomatis.",
//                   "Are you sure you want to permanently delete this journal? All related CoA balances, General Ledger, and bank mutation balances will be recalculated automatically."
//                 )}
//               </p>

//               <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
//                 <div className="flex justify-between gap-2">
//                   <span className="text-slate-500 dark:text-slate-400">
//                     {t("journals.detailRefNo")}
//                   </span>
//                   <span className="font-mono font-bold text-slate-800 dark:text-white">
//                     {deleteTarget.reference_no || `JRN-#${deleteTarget.id}`}
//                   </span>
//                 </div>
//                 <div className="flex justify-between gap-2">
//                   <span className="text-slate-500 dark:text-slate-400">
//                     {t("journals.colDate")}
//                   </span>
//                   <span className="font-bold text-slate-800 dark:text-white">
//                     {formatShortDate(deleteTarget.date, shortDateLocale)}
//                   </span>
//                 </div>
//                 <div className="flex justify-between gap-2">
//                   <span className="text-slate-500 dark:text-slate-400">
//                     Nominal
//                   </span>
//                   <span className="font-black text-rose-600 dark:text-rose-400">
//                     {formatRp(
//                       deleteTarget.total_debit ??
//                         deleteTarget.entries.reduce(
//                           (s, e) => s + Number(e.debit ?? 0),
//                           0
//                         )
//                     )}
//                   </span>
//                 </div>
//                 <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
//                   <span className="text-slate-500 dark:text-slate-400 block mb-0.5">
//                     {t("journals.colDesc")}
//                   </span>
//                   <p className="font-semibold text-slate-800 dark:text-white">
//                     {deleteTarget.description}
//                   </p>
//                 </div>
//                 <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
//                   {deleteTarget.entries.map((ent) => (
//                     <div
//                       key={ent.id}
//                       className="flex justify-between gap-2 text-[11px]"
//                     >
//                       <span className="truncate text-slate-600 dark:text-slate-300">
//                         <b className="font-mono">[{ent.account_code}]</b>{" "}
//                         {ent.account?.name || "-"}
//                       </span>
//                       <span
//                         className={`font-bold shrink-0 ${
//                           ent.debit > 0
//                             ? "text-emerald-700 dark:text-emerald-400"
//                             : "text-blue-700 dark:text-blue-400"
//                         }`}
//                       >
//                         {ent.debit > 0
//                           ? `D ${formatRp(ent.debit)}`
//                           : `K ${formatRp(ent.credit)}`}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex justify-end gap-3">
//               <button
//                 type="button"
//                 disabled={deletingJournal}
//                 onClick={() => setDeleteTarget(null)}
//                 className="px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
//               >
//                 {t("journals.cancel")}
//               </button>
//               <button
//                 type="button"
//                 disabled={deletingJournal}
//                 onClick={handleConfirmDeleteJournal}
//                 className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
//               >
//                 <Trash2 className="w-4 h-4" />
//                 {deletingJournal
//                   ? tr("journals.deleting", "Menghapus...", "Deleting...")
//                   : tr(
//                       "journals.confirmDeleteBtn",
//                       "Ya, Hapus Jurnal",
//                       "Yes, Delete Journal"
//                     )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==================== MODAL BUAT / EDIT / DUPLIKAT JURNAL MULTI-BARIS ==================== */}
//       {showMemorialModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => {
//             setShowMemorialModal(false);
//             setEditingJournalId(null);
//           }}
//         >
//           <div
//             className={`bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 transition-colors ${
//               editingJournalId ? "border-amber-500" : "border-indigo-600"
//             }`}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                 {editingJournalId ? (
//                   <Edit3 className="w-5 h-5 text-amber-500" />
//                 ) : (
//                   <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
//                 )}
//                 {editingJournalId
//                   ? tr(
//                       "journals.editModalTitle",
//                       "Edit Transaksi Jurnal",
//                       "Edit Journal Entry"
//                     )
//                   : t("journals.memorialModalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowMemorialModal(false);
//                   setEditingJournalId(null);
//                 }}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleMemorialSubmit}
//               className="flex flex-col flex-1 overflow-hidden"
//             >
//               <div className="p-6 overflow-y-auto space-y-5">
//                 {editingJournalId && (
//                   <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 text-xs font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-2">
//                     <AlertCircle className="w-4 h-4 shrink-0" />
//                     <span>
//                       {tr(
//                         "journals.editIntegrityHint",
//                         "Mode Edit: Total Debet dan Kredit harus tetap seimbang. Saldo CoA, Buku Besar, dan Mutasi Bank akan otomatis dihitung ulang setelah disimpan.",
//                         "Edit Mode: Total Debit and Credit must remain balanced. CoA, General Ledger, and Bank balances will recalculate automatically."
//                       )}
//                     </span>
//                   </div>
//                 )}

//                 {memDuplicatedDesc && !editingJournalId && (
//                   <div className="px-3.5 py-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
//                     <Copy className="w-4 h-4 shrink-0" />
//                     <span>
//                       {t("journals.duplicateBanner", {
//                         desc: memDuplicatedDesc,
//                       })}
//                     </span>
//                   </div>
//                 )}

//                 {/* Header Dokumen */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       {t("journals.colDate")}
//                     </label>
//                     <input
//                       type="date"
//                       required
//                       value={memFormDate}
//                       onChange={(e) => setMemFormDate(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold mb-1">
//                       {t("journals.memorialRefLabel")}
//                     </label>
//                     <input
//                       type="text"
//                       maxLength={100}
//                       value={memFormRefNo}
//                       onChange={(e) => setMemFormRefNo(e.target.value)}
//                       placeholder={t("journals.memorialRefPh")}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("journals.colDesc")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={500}
//                     value={memFormDesc}
//                     onChange={(e) => setMemFormDesc(e.target.value)}
//                     placeholder={t("journals.memorialDescPh")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>

//                 {/* Baris Multi-Akun */}
//                 <div className="space-y-3">
//                   <div className="flex items-center justify-between">
//                     <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                       {t("journals.memorialLinesTitle")}
//                     </h4>
//                     <button
//                       type="button"
//                       onClick={addMemorialLine}
//                       className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
//                     >
//                       <Plus className="w-3.5 h-3.5" /> {t("journals.addLineBtn")}
//                     </button>
//                   </div>

//                   <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                     <table className="w-full text-sm border-collapse min-w-[650px]">
//                       <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
//                         <tr>
//                           <th className="p-2.5 text-center w-10">#</th>
//                           <th className="p-2.5 text-left">
//                             {t("journals.colAccNo")} / {t("journals.colCounter")}
//                           </th>
//                           <th className="p-2.5 text-right w-44">
//                             {t("journals.colDebit")} (Rp)
//                           </th>
//                           <th className="p-2.5 text-right w-44">
//                             {t("journals.colCredit")} (Rp)
//                           </th>
//                           <th className="p-2.5 text-center w-12" />
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                         {memFormLines.map((line, idx) => (
//                           <tr key={line.id}>
//                             <td className="p-2 text-center text-xs font-bold text-slate-400">
//                               {idx + 1}
//                             </td>
//                             <td className="p-2">
//                               <select
//                                 required
//                                 value={line.account_code}
//                                 onChange={(e) =>
//                                   updateMemorialLine(line.id, {
//                                     account_code: e.target.value,
//                                   })
//                                 }
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//                               >
//                                 <option value="" disabled>
//                                   {t("journals.selectCoaPh")}
//                                 </option>
//                                 {memAccounts.map((acc) => (
//                                   <option key={acc.code} value={acc.code}>
//                                     [{acc.code}] {acc.name}
//                                   </option>
//                                 ))}
//                               </select>
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={line.debit || ""}
//                                 onChange={(e) => {
//                                   const val = Number(e.target.value) || 0;
//                                   updateMemorialLine(line.id, {
//                                     debit: val,
//                                     credit: val > 0 ? 0 : line.credit,
//                                   });
//                                 }}
//                                 placeholder="0"
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500"
//                               />
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="number"
//                                 min={0}
//                                 value={line.credit || ""}
//                                 onChange={(e) => {
//                                   const val = Number(e.target.value) || 0;
//                                   updateMemorialLine(line.id, {
//                                     credit: val,
//                                     debit: val > 0 ? 0 : line.debit,
//                                   });
//                                 }}
//                                 placeholder="0"
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                               />
//                             </td>
//                             <td className="p-2 text-center">
//                               <button
//                                 type="button"
//                                 disabled={memFormLines.length <= 2}
//                                 onClick={() => removeMemorialLine(line.id)}
//                                 className="text-slate-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed p-1 rounded"
//                               >
//                                 <Trash2 className="w-4 h-4" />
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Ringkasan Balance Real-Time */}
//                   <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//                     <div className="flex flex-wrap items-center gap-5 text-sm">
//                       <div>
//                         <span className="text-xs text-slate-500 dark:text-slate-400 block">
//                           {t("journals.totalDebit")}
//                         </span>
//                         <span className="font-black text-emerald-700 dark:text-emerald-400">
//                           {formatRp(memTotals.debit)}
//                         </span>
//                       </div>
//                       <div>
//                         <span className="text-xs text-slate-500 dark:text-slate-400 block">
//                           {t("journals.totalCredit")}
//                         </span>
//                         <span className="font-black text-blue-700 dark:text-blue-400">
//                           {formatRp(memTotals.credit)}
//                         </span>
//                       </div>
//                       {memTotals.diff > 0.01 && (
//                         <div>
//                           <span className="text-xs text-rose-500 block">
//                             {t("journals.diffLabel")}
//                           </span>
//                           <span className="font-black text-rose-600 dark:text-rose-400">
//                             {formatRp(memTotals.diff)}
//                           </span>
//                         </div>
//                       )}
//                     </div>

//                     {memTotals.isBalanced ? (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
//                         <CheckCircle className="w-4 h-4" />{" "}
//                         {t("journals.balancedBadge")}
//                       </span>
//                     ) : (
//                       <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                         <AlertCircle className="w-4 h-4" />{" "}
//                         {t("journals.unbalancedBadge")}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowMemorialModal(false);
//                     setEditingJournalId(null);
//                   }}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   {t("journals.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingMemorial || !memTotals.isBalanced}
//                   className={`disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors ${
//                     editingJournalId
//                       ? "bg-amber-500 hover:bg-amber-600"
//                       : "bg-indigo-600 hover:bg-indigo-700"
//                   }`}
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingMemorial
//                     ? t("journals.saving")
//                     : editingJournalId
//                     ? tr(
//                         "journals.saveEditBtn",
//                         "Simpan Perubahan",
//                         "Save Changes"
//                       )
//                     : t("journals.saveMemorialBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/Journals.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  DollarSign,
  Briefcase,
  Filter,
  X,
  Printer,
  RefreshCw,
  Edit3,
  Save,
  BookOpen,
  Search,
  RotateCcw,
  FileSpreadsheet,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Copy,
  Eye,
  Lock,
  ChevronLeft,
  ChevronRight,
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

type ActiveTab = "bank" | "memorial";
type MemorialScope = "memorial" | "all";

type BankOption = {
  code: string;
  name: string;
};

type CoaOption = {
  code: string;
  name: string;
  normal_balance?: string;
};

type JournalPermissions = {
  can_create: boolean;
  can_update: boolean;
  can_delete: boolean;
};

type JournalEntryRow = {
  id: number;
  account_code: string;
  debit: number;
  credit: number;
  is_reconciled?: boolean;
  account?: {
    code: string;
    name: string;
    normal_balance?: string;
  } | null;
};

type JournalDoc = {
  id: number;
  date: string;
  description: string;
  reference_no?: string | null;
  total_debit?: number;
  total_credit?: number;
  is_locked?: boolean;
  is_reconciled?: boolean;
  source_module?: string;
  lock_reason?: string | null;
  entries: JournalEntryRow[];
};

type FlattenedJournalRow = {
  no: number;
  journalId: number;
  entryId: number;
  journal: JournalDoc;
  entry: JournalEntryRow;
  date: string;
  desc: string;
  accountCode: string;
  debit: number;
  credit: number;
  isBankRow: boolean;
  isLastInJournal: boolean;
  balance: number;
  accountName: string;
};

type DetailModalState = {
  journal: JournalDoc;
  focusedEntryId?: number;
  focusedAccountCode?: string;
};

type PrintPayload = {
  reportName: string;
  bank: BankOption;
  saldoAwal: number;
  startDate?: string | null;
  endDate?: string | null;
  journals: JournalDoc[];
};

type BankMutationPrintLabels = {
  lang: string;
  dateLocale: string;
  ledgerSub: string;
  periodLabel: string;
  printStart: string;
  printEnd: string;
  printTo: string;
  printedAt: string;
  openingBalance: string;
  historicalAccum: string;
  noDescription: string;
  empty: string;
  colNo: string;
  colDate: string;
  colDesc: string;
  colAccNo: string;
  colDebit: string;
  colCredit: string;
  colBalance: string;
  colCounter: string;
};

type JournalsCache = {
  banks: BankOption[];
  accounts: CoaOption[];
  journals: JournalDoc[];
  saldoAwal: number;
  permissions: JournalPermissions;
};

type MemorialCache = {
  accounts: CoaOption[];
  journals: JournalDoc[];
  permissions: JournalPermissions;
};

type MemorialFormLine = {
  id: string;
  account_code: string;
  debit: number;
  credit: number;
};

type JrnTextCol = "desc" | "accountCode" | "accountName";
type JrnSortCol = JrnTextCol | "date" | "debit" | "credit" | "balance";

type PaginationToken =
  | { type: "page"; page: number }
  | { type: "ellipsis-left" }
  | { type: "ellipsis-right" };

const JRN_TEXT_COLS: readonly JrnTextCol[] = [
  "desc",
  "accountCode",
  "accountName",
];

const DEFAULT_PERMS: JournalPermissions = {
  can_create: true,
  can_update: true,
  can_delete: true,
};

const BANK_PAGE_SIZES = [10, 20, 50, 100] as const;
const MEMORIAL_PAGE_SIZES = [5, 10, 20, 50] as const;

const CACHE_PREFIX = "bmp_journals_mutasi_v4_";
const MEMORIAL_CACHE_PREFIX = "bmp_journals_memorial_v4_";

const buildCacheKey = (acc: string, sDate: string, eDate: string) =>
  `${CACHE_PREFIX}${acc || "none"}_${sDate || "all"}_${eDate || "all"}`;

const buildMemorialCacheKey = (
  scope: MemorialScope,
  sDate: string,
  eDate: string
) => `${MEMORIAL_CACHE_PREFIX}${scope}_${sDate || "all"}_${eDate || "all"}`;

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const formatSignedRp = (val: number) =>
  val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

const formatShortDate = (s?: string | null, loc = "en-GB") => {
  if (!s) return "-";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return s;
  return d.toLocaleDateString(loc, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const todayStr = () => new Date().toISOString().split("T")[0];

const createEmptyLine = (seed: number): MemorialFormLine => ({
  id: `line_${Date.now()}_${seed}_${Math.random().toString(36).slice(2, 6)}`,
  account_code: "",
  debit: 0,
  credit: 0,
});

/**
 * Menghasilkan maksimal 7 kotak pagination dengan logika titik-titik (...)
 * untuk melompati halaman ketika jumlah halaman besar (puluhan/ratusan).
 */
const getPaginationTokens = (
  currentPage: number,
  totalPages: number
): PaginationToken[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => ({
      type: "page" as const,
      page: i + 1,
    }));
  }

  // Dekat awal: [1] [2] [3] [4] [5] [...] [N]
  if (currentPage <= 4) {
    return [
      { type: "page", page: 1 },
      { type: "page", page: 2 },
      { type: "page", page: 3 },
      { type: "page", page: 4 },
      { type: "page", page: 5 },
      { type: "ellipsis-right" },
      { type: "page", page: totalPages },
    ];
  }

  // Dekat akhir: [1] [...] [N-4] [N-3] [N-2] [N-1] [N]
  if (currentPage >= totalPages - 3) {
    return [
      { type: "page", page: 1 },
      { type: "ellipsis-left" },
      { type: "page", page: totalPages - 4 },
      { type: "page", page: totalPages - 3 },
      { type: "page", page: totalPages - 2 },
      { type: "page", page: totalPages - 1 },
      { type: "page", page: totalPages },
    ];
  }

  // Di tengah: [1] [...] [p-1] [p] [p+1] [...] [N]
  return [
    { type: "page", page: 1 },
    { type: "ellipsis-left" },
    { type: "page", page: currentPage - 1 },
    { type: "page", page: currentPage },
    { type: "page", page: currentPage + 1 },
    { type: "ellipsis-right" },
    { type: "page", page: totalPages },
  ];
};

type PaginationBarProps = {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  pageSizeOptions: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  accent?: "blue" | "indigo";
  itemUnit: string;
  isEn: boolean;
};

function PaginationBar({
  currentPage,
  totalItems,
  pageSize,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
  accent = "blue",
  itemUnit,
  isEn,
}: PaginationBarProps) {
  if (totalItems === 0) return null;

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startItem = (safePage - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, safePage * pageSize);
  const tokens = getPaginationTokens(safePage, totalPages);

  const activeBtnClass =
    accent === "indigo"
      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
      : "bg-blue-600 text-white border-blue-600 shadow-sm";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-700 text-xs">
      {/* Info Rentang & Pilihan Baris per Halaman */}
      <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400">
        <span>
          {isEn ? (
            <>
              Showing{" "}
              <b className="text-slate-800 dark:text-white">
                {startItem.toLocaleString("id-ID")}-
                {endItem.toLocaleString("id-ID")}
              </b>{" "}
              of{" "}
              <b className="text-slate-800 dark:text-white">
                {totalItems.toLocaleString("id-ID")}
              </b>{" "}
              {itemUnit}
            </>
          ) : (
            <>
              Menampilkan{" "}
              <b className="text-slate-800 dark:text-white">
                {startItem.toLocaleString("id-ID")}-
                {endItem.toLocaleString("id-ID")}
              </b>{" "}
              dari{" "}
              <b className="text-slate-800 dark:text-white">
                {totalItems.toLocaleString("id-ID")}
              </b>{" "}
              {itemUnit}
            </>
          )}
        </span>

        <div className="flex items-center gap-1.5">
          <span>{isEn ? "Per page:" : "Per halaman:"}</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-md px-2 py-1 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigasi Halaman (Maks 7 Kotak + Tombol Prev/Next) */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex items-center gap-1 flex-wrap justify-center"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            title={isEn ? "Previous page" : "Halaman sebelumnya"}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {tokens.map((token, idx) => {
            if (token.type === "ellipsis-left") {
              const jumpTo = Math.max(1, safePage - 5);
              return (
                <button
                  key={`el-left-${idx}`}
                  type="button"
                  onClick={() => onPageChange(jumpTo)}
                  title={
                    isEn
                      ? `Jump back to page ${jumpTo}`
                      : `Lompat mundur ke halaman ${jumpTo}`
                  }
                  className="h-8 min-w-[32px] px-2 inline-flex items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white font-bold transition-colors"
                >
                  &hellip;
                </button>
              );
            }

            if (token.type === "ellipsis-right") {
              const jumpTo = Math.min(totalPages, safePage + 5);
              return (
                <button
                  key={`el-right-${idx}`}
                  type="button"
                  onClick={() => onPageChange(jumpTo)}
                  title={
                    isEn
                      ? `Jump forward to page ${jumpTo}`
                      : `Lompat maju ke halaman ${jumpTo}`
                  }
                  className="h-8 min-w-[32px] px-2 inline-flex items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-white font-bold transition-colors"
                >
                  &hellip;
                </button>
              );
            }

            const isActive = token.page === safePage;
            return (
              <button
                key={`page-${token.page}`}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onPageChange(token.page)}
                className={`h-8 min-w-[32px] px-2 inline-flex items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                  isActive
                    ? activeBtnClass
                    : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {token.page}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            title={isEn ? "Next page" : "Halaman berikutnya"}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      )}
    </div>
  );
}

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const detectJournalSource = (refNo?: string | null, isEn = false): string => {
  const ref = (refNo || "").toUpperCase();
  if (ref.startsWith("MEM-") || ref.startsWith("JU-") || ref.startsWith("OB-"))
    return isEn ? "General / Memorial Journal" : "Jurnal Umum / Memorial";
  if (ref.startsWith("PAY-EXP-"))
    return isEn ? "Expense Settlement" : "Pelunasan Biaya (KBD)";
  if (ref.startsWith("EXP-"))
    return isEn ? "Expense Entry" : "Pencatatan Biaya";
  if (ref.startsWith("ADJ-BNK-"))
    return isEn
      ? "Bank Reconciliation Adjustment"
      : "Penyesuaian Rekonsiliasi Bank";
  if (ref.startsWith("IN-") || ref.startsWith("ADJ-"))
    return isEn ? "Inventory Adjustment" : "Transaksi Inventori";
  if (ref.includes("/GKP/") || ref.includes("/SJ/") || ref.includes("/SO/"))
    return isEn ? "Sales Transaction" : "Transaksi Penjualan";
  if (ref.includes("/PI/") || ref.startsWith("RCV-P-") || ref.includes("/PO/"))
    return isEn ? "Purchase Transaction" : "Transaksi Pembelian";
  if (ref.includes("/RET/"))
    return isEn ? "Return Transaction" : "Transaksi Retur";
  if (ref.startsWith("PAYROLL-") || ref.startsWith("GAJI-"))
    return isEn ? "Payroll" : "Penggajian (Payroll)";
  if (ref.startsWith("DEPR-") || ref.startsWith("FA-"))
    return isEn ? "Fixed Assets" : "Aset Tetap & Penyusutan";
  return isEn ? "Manual / General Entry" : "Jurnal Manual / Umum";
};

const sortEntriesDebitFirst = <T extends { debit: number; credit: number }>(
  entries: T[]
): T[] => {
  return entries
    .map((entry, idx) => ({ entry, idx }))
    .sort((a, b) => {
      const rankA =
        Number(a.entry.debit) > 0 ? 0 : Number(a.entry.credit) > 0 ? 1 : 2;
      const rankB =
        Number(b.entry.debit) > 0 ? 0 : Number(b.entry.credit) > 0 ? 1 : 2;
      if (rankA !== rankB) return rankA - rankB;
      return a.idx - b.idx;
    })
    .map((item) => item.entry);
};

// const buildFlattenedRows = (
//   jList: JournalDoc[],
//   bankCode: string,
//   initBal: number,
//   noDescLabel: string
// ): FlattenedJournalRow[] => {
//   let running = initBal;
//   let rowNo = 1;
//   const rows: FlattenedJournalRow[] = [];

//   jList.forEach((j) => {
//     j.entries.forEach((entry) => {
//       const isBankRow = entry.account_code === bankCode;
//       if (isBankRow) {
//         running += Number(entry.debit) - Number(entry.credit);
//       }
//       let desc = j.description;
//       if (j.reference_no && !j.description.includes(j.reference_no)) {
//         desc += ` - ${j.reference_no}`;
//       }
//       rows.push({
//         no: rowNo++,
//         journalId: j.id,
//         entryId: entry.id,
//         journal: j,
//         entry,
//         date: j.date,
//         desc,
//         accountCode: entry.account_code,
//         debit: Number(entry.debit),
//         credit: Number(entry.credit),
//         isBankRow,
//         balance: running,
//         accountName: entry.account?.name || noDescLabel,
//       });
//     });
//   });

//   return rows;
// };

const buildFlattenedRows = (
  jList: JournalDoc[],
  bankCode: string,
  initBal: number,
  noDescLabel: string
): FlattenedJournalRow[] => {
  let running = initBal;
  let rowNo = 1;
  const rows: FlattenedJournalRow[] = [];

  jList.forEach((j) => {
    const orderedEntries = sortEntriesDebitFirst(j.entries);
    orderedEntries.forEach((entry, idx) => {
      const isBankRow = entry.account_code === bankCode;
      if (isBankRow) {
        running += Number(entry.debit) - Number(entry.credit);
      }
      let desc = j.description;
      if (j.reference_no && !j.description.includes(j.reference_no)) {
        desc += ` - ${j.reference_no}`;
      }
      rows.push({
        no: rowNo++,
        journalId: j.id,
        entryId: entry.id,
        journal: j,
        entry,
        date: j.date,
        desc,
        accountCode: entry.account_code,
        debit: Number(entry.debit),
        credit: Number(entry.credit),
        isBankRow,
        isLastInJournal: idx === orderedEntries.length - 1,
        balance: running,
        accountName: entry.account?.name || noDescLabel,
      });
    });
  });

  return rows;
};

const buildBankMutationHtml = (
  data: PrintPayload,
  labels: BankMutationPrintLabels
): string => {
  const shortLoc = labels.lang === "en" ? "en-GB" : "id-ID";
  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const periodStart = data.startDate
    ? new Date(data.startDate).toLocaleDateString(labels.dateLocale)
    : labels.printStart;
  const periodEnd = data.endDate
    ? new Date(data.endDate).toLocaleDateString(labels.dateLocale)
    : labels.printEnd;

  const flattened = buildFlattenedRows(
    data.journals,
    data.bank.code,
    data.saldoAwal,
    labels.noDescription
  );

  const openingRowHtml = data.startDate
    ? `
      <tr class="opening-row">
        <td class="center">-</td>
        <td class="center">${escapeHtml(
          formatShortDate(data.startDate, shortLoc)
        )}</td>
        <td class="bold">${escapeHtml(labels.openingBalance)}</td>
        <td></td>
        <td></td>
        <td></td>
        <td class="right bold ${
          data.saldoAwal < 0 ? "text-red" : "text-blue"
        }">${escapeHtml(formatSignedRp(data.saldoAwal))}</td>
        <td class="spacer-cell"></td>
        <td class="center italic text-muted">${escapeHtml(
          labels.historicalAccum
        )}</td>
      </tr>`
    : "";

  const bodyRowsHtml =
    flattened.length === 0
      ? `<tr><td colspan="9" class="center" style="padding: 16px;">${escapeHtml(
          labels.empty
        )}</td></tr>`
      : flattened
          .map((row) => {
            const balClass = row.isBankRow
              ? row.balance < 0
                ? "text-red"
                : "text-blue"
              : "";
            return `
              <tr class="${row.isLastInJournal ? "pair-end" : ""}">
                <td class="center">${row.no}</td>
                <td class="center">${escapeHtml(
                  formatShortDate(row.date, shortLoc)
                )}</td>
                <td>${escapeHtml(row.desc)}</td>
                <td class="center bold font-mono">${escapeHtml(
                  row.accountCode
                )}</td>
                <td class="right">${
                  row.debit > 0 ? escapeHtml(formatRp(row.debit)) : ""
                }</td>
                <td class="right">${
                  row.credit > 0 ? escapeHtml(formatRp(row.credit)) : ""
                }</td>
                <td class="right bold ${balClass}">${
              row.isBankRow ? escapeHtml(formatSignedRp(row.balance)) : ""
            }</td>
                <td class="spacer-cell"></td>
                <td class="center">${escapeHtml(row.accountName)}</td>
              </tr>`;
          })
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.reportName)} - ${escapeHtml(data.bank.code)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
    .header { text-align: center; margin-bottom: 14px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
    .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
    .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
    .meta-bar { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 12px; font-size: 11px; }
    .meta-left { font-weight: bold; line-height: 1.5; }
    .meta-right { font-size: 10px; color: #64748b; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #1e293b; padding: 5px 7px; }
    th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
    .spacer-head, .spacer-cell { border: none !important; background: transparent !important; width: 12px; padding: 0; }
    .opening-row { background-color: #eff6ff; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .italic { font-style: italic; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .text-red { color: #dc2626; }
    .text-blue { color: #2563eb; }
    .text-muted { color: #475569; }
  </style>
</head>
<body>
  <div class="header">
    <div class="company-name">PT. MEKATATA PERKASA MAKMUR</div>
    <div class="report-title">${escapeHtml(data.reportName)}</div>
  </div>

  <div class="meta-bar">
    <div class="meta-left">
      <div>${escapeHtml(labels.ledgerSub)} ${escapeHtml(
    data.bank.name
  )} (${escapeHtml(data.bank.code)})</div>
      <div>${escapeHtml(labels.periodLabel)} ${escapeHtml(
    periodStart
  )} ${escapeHtml(labels.printTo)} ${escapeHtml(periodEnd)}</div>
    </div>
    <div class="meta-right">${escapeHtml(labels.printedAt)} ${escapeHtml(
    printedAt
  )}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 34px;">${escapeHtml(labels.colNo)}</th>
        <th style="width: 82px;">${escapeHtml(labels.colDate)}</th>
        <th>${escapeHtml(labels.colDesc)}</th>
        <th style="width: 68px;">${escapeHtml(labels.colAccNo)}</th>
        <th style="width: 105px;">${escapeHtml(labels.colDebit)}</th>
        <th style="width: 105px;">${escapeHtml(labels.colCredit)}</th>
        <th style="width: 115px;">${escapeHtml(labels.colBalance)}</th>
        <th class="spacer-head"></th>
        <th style="width: 150px;">${escapeHtml(labels.colCounter)}</th>
      </tr>
    </thead>
    <tbody>
      ${openingRowHtml}
      ${bodyRowsHtml}
    </tbody>
  </table>
</body>
</html>`;
};

const printBankMutationDirect = (
  data: PrintPayload,
  labels: BankMutationPrintLabels
) => {
  const html = buildBankMutationHtml(data, labels);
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
  document.title = `Mutasi_${data.bank.code}_${data.reportName}`;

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

export default function JournalsPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";
  const shortDateLocale = isEn ? "en-GB" : "id-ID";

  const tr = useCallback(
    (key: string, idFallback: string, enFallback: string) => {
      const translated = t(key);
      if (translated && translated !== key) return translated;
      return isEn ? enFallback : idFallback;
    },
    [t, isEn]
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>("bank");

  const colLabels = useMemo<Record<JrnSortCol, string>>(
    () => ({
      date: t("journals.colDate"),
      desc: t("journals.colDesc"),
      accountCode: t("journals.colAccNo"),
      debit: t("journals.colDebit"),
      credit: t("journals.colCredit"),
      balance: t("journals.colBalance"),
      accountName: t("journals.colCounter"),
    }),
    [t]
  );

  // ================= TAB 1: MUTASI BANK STATE =================
  const initialCacheRef = useRef<JournalsCache | null>(
    readSwrCache<JournalsCache>(buildCacheKey("", "", ""))
  );

  const [banks, setBanks] = useState<BankOption[]>(
    () => initialCacheRef.current?.banks ?? []
  );
  const [journals, setJournals] = useState<JournalDoc[]>(
    () => initialCacheRef.current?.journals ?? []
  );
  const [permissions, setPermissions] = useState<JournalPermissions>(
    () => initialCacheRef.current?.permissions ?? DEFAULT_PERMS
  );
  const [accountCode, setAccountCode] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [saldoAwal, setSaldoAwal] = useState<number>(
    () => initialCacheRef.current?.saldoAwal ?? 0
  );

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const [search, setSearch] = useState("");
  const [bankPage, setBankPage] = useState(1);
  const [bankPageSize, setBankPageSize] = useState<number>(20);
  const bankTableTopRef = useRef<HTMLDivElement | null>(null);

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
  } = useTableColumnControls<JrnTextCol, JrnSortCol>(JRN_TEXT_COLS);

  // Form Mutasi Manual + Refs untuk smooth scroll & fokus harga saat Duplikat
  const [manualDate, setManualDate] = useState(todayStr());
  const [manualDesc, setManualDesc] = useState("");
  const [targetAcc, setTargetAcc] = useState("");
  const [manualDebit, setManualDebit] = useState<number>(0);
  const [manualCredit, setManualCredit] = useState<number>(0);
  const [duplicatedFromDesc, setDuplicatedFromDesc] = useState<string | null>(
    null
  );

  const manualFormRef = useRef<HTMLDivElement | null>(null);
  const manualDebitInputRef = useRef<HTMLInputElement | null>(null);
  const manualCreditInputRef = useRef<HTMLInputElement | null>(null);

  // ================= MODAL DETAIL & MODAL KONFIRMASI HAPUS =================
  const [detailModal, setDetailModal] = useState<DetailModalState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<JournalDoc | null>(null);
  const [deletingJournal, setDeletingJournal] = useState(false);

  // ================= TAB 2: JURNAL UMUM / MEMORIAL STATE =================
  const initialMemorialCacheRef = useRef<MemorialCache | null>(
    readSwrCache<MemorialCache>(buildMemorialCacheKey("memorial", "", ""))
  );

  const [memScope, setMemScope] = useState<MemorialScope>("memorial");
  const [memStartDate, setMemStartDate] = useState("");
  const [memEndDate, setMemEndDate] = useState("");
  const [memSearch, setMemSearch] = useState("");
  const [memPage, setMemPage] = useState(1);
  const [memPageSize, setMemPageSize] = useState<number>(10);
  const memListTopRef = useRef<HTMLDivElement | null>(null);

  const [memAccounts, setMemAccounts] = useState<CoaOption[]>(
    () =>
      initialMemorialCacheRef.current?.accounts ??
      initialCacheRef.current?.accounts ??
      []
  );
  const [memJournals, setMemJournals] = useState<JournalDoc[]>(
    () => initialMemorialCacheRef.current?.journals ?? []
  );
  const [memLoading, setMemLoading] = useState<boolean>(
    () => initialMemorialCacheRef.current === null
  );

  // Modal Form Multi-Baris Jurnal (Mendukung Create, Duplicate, dan Edit!)
  const [showMemorialModal, setShowMemorialModal] = useState(false);
  const [editingJournalId, setEditingJournalId] = useState<number | null>(null);
  const [memFormDate, setMemFormDate] = useState(todayStr());
  const [memFormRefNo, setMemFormRefNo] = useState("");
  const [memFormDesc, setMemFormDesc] = useState("");
  const [memFormLines, setMemFormLines] = useState<MemorialFormLine[]>(() => [
    createEmptyLine(1),
    createEmptyLine(2),
  ]);
  const [memDuplicatedDesc, setMemDuplicatedDesc] = useState<string | null>(
    null
  );
  const [savingMemorial, setSavingMemorial] = useState(false);

  // ================= FETCHERS =================
  const fetchData = useCallback(
    async (acc = "", sDate = "", eDate = "", forceRefresh = false) => {
      const key = buildCacheKey(acc, sDate, eDate);
      const cached = !forceRefresh ? readSwrCache<JournalsCache>(key) : null;

      if (cached) {
        setBanks(cached.banks);
        if (cached.accounts?.length) setMemAccounts(cached.accounts);
        setJournals(cached.journals);
        setSaldoAwal(cached.saldoAwal);
        if (cached.permissions) setPermissions(cached.permissions);
        setLoading(false);
      } else if (!forceRefresh) {
        setLoading(true);
      }

      try {
        const params: Record<string, string | number> = {};
        if (acc) params.account_code = acc;
        if (sDate) params.start_date = sDate;
        if (eDate) params.end_date = eDate;
        if (forceRefresh) params.refresh = 1;

        const res = await api.get("/journals", { params });
        const d = res.data?.data;
        const freshPerms: JournalPermissions = {
          can_create: d?.permissions?.can_create ?? true,
          can_update: d?.permissions?.can_update ?? true,
          can_delete: d?.permissions?.can_delete ?? true,
        };
        const fresh: JournalsCache = {
          banks: d?.banks ?? [],
          accounts: d?.accounts ?? [],
          journals: d?.journals ?? [],
          saldoAwal: Number(d?.saldoAwal ?? 0),
          permissions: freshPerms,
        };
        setBanks(fresh.banks);
        if (fresh.accounts.length > 0) setMemAccounts(fresh.accounts);
        setJournals(fresh.journals);
        setSaldoAwal(fresh.saldoAwal);
        setPermissions(freshPerms);
        writeSwrCache(key, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("journals.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  const fetchMemorial = useCallback(
    async (
      scope: MemorialScope,
      sDate = "",
      eDate = "",
      forceRefresh = false
    ) => {
      const key = buildMemorialCacheKey(scope, sDate, eDate);
      const cached = !forceRefresh ? readSwrCache<MemorialCache>(key) : null;

      if (cached) {
        setMemAccounts(cached.accounts);
        setMemJournals(cached.journals);
        if (cached.permissions) setPermissions(cached.permissions);
        setMemLoading(false);
      } else if (!forceRefresh) {
        setMemLoading(true);
      }

      try {
        const params: Record<string, string | number> = { scope };
        if (sDate) params.start_date = sDate;
        if (eDate) params.end_date = eDate;
        if (forceRefresh) params.refresh = 1;

        const res = await api.get("/journals/memorial", { params });
        const d = res.data?.data;
        const freshPerms: JournalPermissions = {
          can_create: d?.permissions?.can_create ?? true,
          can_update: d?.permissions?.can_update ?? true,
          can_delete: d?.permissions?.can_delete ?? true,
        };
        const fresh: MemorialCache = {
          accounts: d?.accounts ?? [],
          journals: d?.journals ?? [],
          permissions: freshPerms,
        };
        setMemAccounts(fresh.accounts);
        setMemJournals(fresh.journals);
        setPermissions(freshPerms);
        writeSwrCache(key, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("journals.errMemorialLoad")),
        });
      } finally {
        setMemLoading(false);
      }
    },
    [t]
  );

  const invalidateAllRelatedCaches = useCallback(() => {
    clearSwrCacheByPrefix("bmp_journals_");
    clearSwrCacheByPrefix("bmp_accounts_");
    clearSwrCacheByPrefix("bmp_ledger_");
    clearSwrCacheByPrefix("bmp_dashboard_");
  }, []);

  useEffect(() => {
    fetchData("", "", "", false);
  }, [fetchData]);

  useEffect(() => {
    if (activeTab === "memorial") {
      fetchMemorial(memScope, memStartDate, memEndDate, false);
    }
  }, [activeTab, memScope, memStartDate, memEndDate, fetchMemorial]);

  useEffect(() => {
    const handleUpdated = () => {
      clearSwrCacheByPrefix(CACHE_PREFIX);
      clearSwrCacheByPrefix(MEMORIAL_CACHE_PREFIX);
      fetchData(accountCode, startDate, endDate, true);
      if (activeTab === "memorial") {
        fetchMemorial(memScope, memStartDate, memEndDate, true);
      }
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [
    accountCode,
    startDate,
    endDate,
    activeTab,
    memScope,
    memStartDate,
    memEndDate,
    fetchData,
    fetchMemorial,
  ]);

  // ================= MEMO TAB 1: BANK =================
  const noDescLabel = t("journals.noDescription");

  const tableRows = useMemo(
    () =>
      accountCode
        ? buildFlattenedRows(journals, accountCode, saldoAwal, noDescLabel)
        : [],
    [journals, accountCode, saldoAwal, noDescLabel]
  );

  const extractTextCol = useCallback(
    (row: FlattenedJournalRow, col: JrnTextCol): string =>
      String(row[col] ?? ""),
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(tableRows, JRN_TEXT_COLS, extractTextCol),
    [tableRows, extractTextCol]
  );

  const displayedRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = tableRows.filter((row) => {
      if (q !== "") {
        const haystack = [
          formatShortDate(row.date, shortDateLocale),
          row.desc,
          row.accountCode,
          row.accountName,
          row.debit > 0 ? String(row.debit) : "",
          row.credit > 0 ? String(row.credit) : "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(row.desc, columnFilters.desc)) return false;
      if (!matchesTextColumnFilter(row.accountCode, columnFilters.accountCode))
        return false;
      if (!matchesTextColumnFilter(row.accountName, columnFilters.accountName))
        return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "date") {
        cmp = compareDateStrings(a.date, b.date);
      } else if (key === "debit" || key === "credit" || key === "balance") {
        cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    tableRows,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    shortDateLocale,
  ]);

  const bankTotalPages = Math.max(
    1,
    Math.ceil(displayedRows.length / bankPageSize)
  );

  const paginatedBankRows = useMemo(() => {
    const safePage = Math.min(bankPage, bankTotalPages);
    const startIdx = (safePage - 1) * bankPageSize;
    return displayedRows.slice(startIdx, startIdx + bankPageSize);
  }, [displayedRows, bankPage, bankPageSize, bankTotalPages]);

  // Reset halaman Tab 1 saat filter/sortir/ukuran halaman berubah
  useEffect(() => {
    setBankPage(1);
  }, [accountCode, search, columnFilters, sortConfig, bankPageSize]);

  // Jaga agar bankPage tidak melebihi total halaman jika ada baris dihapus
  useEffect(() => {
    if (bankPage > bankTotalPages) {
      setBankPage(bankTotalPages);
    }
  }, [bankPage, bankTotalPages]);

  const handleBankPageChange = (nextPage: number) => {
    setBankPage(nextPage);
    bankTableTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const hasAnyTableFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  // ================= MEMO TAB 2: MEMORIAL =================
  const displayedMemorialJournals = useMemo(() => {
    const q = memSearch.trim().toLowerCase();
    if (!q) return memJournals;

    return memJournals.filter((j) => {
      const entriesText = j.entries
        .map(
          (e) =>
            `${e.account_code} ${e.account?.name || ""} ${e.debit || ""} ${
              e.credit || ""
            }`
        )
        .join(" ");
      const haystack = [
        formatShortDate(j.date, shortDateLocale),
        j.reference_no || "",
        j.description || "",
        entriesText,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [memJournals, memSearch, shortDateLocale]);

  const memTotalPages = Math.max(
    1,
    Math.ceil(displayedMemorialJournals.length / memPageSize)
  );

  const paginatedMemorialJournals = useMemo(() => {
    const safePage = Math.min(memPage, memTotalPages);
    const startIdx = (safePage - 1) * memPageSize;
    return displayedMemorialJournals.slice(startIdx, startIdx + memPageSize);
  }, [displayedMemorialJournals, memPage, memPageSize, memTotalPages]);

  // Reset halaman Tab 2 saat scope/pencarian/ukuran halaman berubah
  useEffect(() => {
    setMemPage(1);
  }, [memScope, memSearch, memPageSize]);

  useEffect(() => {
    if (memPage > memTotalPages) {
      setMemPage(memTotalPages);
    }
  }, [memPage, memTotalPages]);

  const handleMemPageChange = (nextPage: number) => {
    setMemPage(nextPage);
    memListTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const memTotals = useMemo(() => {
    let debit = 0;
    let credit = 0;
    let validCount = 0;

    for (const line of memFormLines) {
      const d = Number(line.debit) || 0;
      const c = Number(line.credit) || 0;
      debit += d;
      credit += c;
      if (line.account_code && (d > 0 || c > 0)) {
        validCount++;
      }
    }

    const diff = Math.abs(debit - credit);
    const isBalanced = debit > 0 && diff <= 0.01 && validCount >= 2;
    return { debit, credit, diff, validCount, isBalanced };
  }, [memFormLines]);

  // ================= HANDLER DETAIL, EDIT, HAPUS & DUPLIKAT =================
  const openDetailModal = (
    journal: JournalDoc,
    focusedEntry?: JournalEntryRow
  ) => {
    setDetailModal({
      journal,
      focusedEntryId: focusedEntry?.id,
      focusedAccountCode: focusedEntry?.account_code,
    });
  };

  const openEditJournalModal = useCallback(
    (journal: JournalDoc) => {
      if (journal.is_locked) {
        setFeedback({
          type: "error",
          msg:
            journal.lock_reason ||
            tr(
              "journals.lockedEditMsg",
              "Jurnal ini terkunci demi integritas modul terkait.",
              "This journal is locked to preserve module integrity."
            ),
        });
        return;
      }

      setDetailModal(null);
      const cleanDate = journal.date ? journal.date.split("T")[0] : todayStr();
      const lines: MemorialFormLine[] = sortEntriesDebitFirst(journal.entries).map((ent, i) => ({
        id: `edit_${journal.id}_${ent.id}_${i}`,
        account_code: ent.account_code,
        debit: Math.round(Number(ent.debit) || 0),
        credit: Math.round(Number(ent.credit) || 0),
      }));

      while (lines.length < 2) {
        lines.push(createEmptyLine(lines.length + 1));
      }

      setEditingJournalId(journal.id);
      setMemFormDate(cleanDate);
      setMemFormRefNo(journal.reference_no || "");
      setMemFormDesc(journal.description);
      setMemFormLines(lines);
      setMemDuplicatedDesc(null);
      setShowMemorialModal(true);

      if (memAccounts.length === 0) {
        fetchMemorial(memScope, memStartDate, memEndDate, false);
      }
    },
    [
      memAccounts.length,
      fetchMemorial,
      memScope,
      memStartDate,
      memEndDate,
      tr,
    ]
  );

  const openDeleteConfirm = useCallback(
    (journal: JournalDoc) => {
      if (journal.is_locked) {
        setFeedback({
          type: "error",
          msg:
            journal.lock_reason ||
            tr(
              "journals.lockedDeleteMsg",
              "Jurnal ini tidak dapat dihapus dari sini karena terhubung dengan modul lain atau sudah terekonsiliasi.",
              "This journal cannot be deleted here because it is linked to another module or already reconciled."
            ),
        });
        return;
      }
      setDetailModal(null);
      setDeleteTarget(journal);
    },
    [tr]
  );

  const handleConfirmDeleteJournal = async () => {
    if (!deleteTarget || deletingJournal) return;
    setDeletingJournal(true);
    setFeedback(null);
    try {
      const res = await api.delete(`/journals/${deleteTarget.id}`);
      setFeedback({
        type: "success",
        msg:
          res.data?.message ||
          tr(
            "journals.deleteSuccess",
            "Jurnal berhasil dihapus dan saldo telah dihitung ulang.",
            "Journal deleted successfully and balances recalculated."
          ),
      });
      setDeleteTarget(null);
      invalidateAllRelatedCaches();
      if (accountCode) {
        await fetchData(accountCode, startDate, endDate, true);
      }
      if (activeTab === "memorial") {
        await fetchMemorial(memScope, memStartDate, memEndDate, true);
      }
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(
          err,
          tr(
            "journals.errDelete",
            "Gagal menghapus jurnal.",
            "Failed to delete journal."
          )
        ),
      });
      setDeleteTarget(null);
    } finally {
      setDeletingJournal(false);
    }
  };

  const openDuplicateToMemorialModal = useCallback(
    (journal: JournalDoc) => {
      const cleanDate = journal.date ? journal.date.split("T")[0] : todayStr();
      const clonedLines: MemorialFormLine[] = sortEntriesDebitFirst(journal.entries).map((ent, i) => ({
        id: `dup_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
        account_code: ent.account_code,
        debit: Math.round(Number(ent.debit) || 0),
        credit: Math.round(Number(ent.credit) || 0),
      }));

      while (clonedLines.length < 2) {
        clonedLines.push(createEmptyLine(clonedLines.length + 1));
      }

      setEditingJournalId(null);
      setMemFormDate(cleanDate);
      setMemFormRefNo("");
      setMemFormDesc(journal.description);
      setMemFormLines(clonedLines);
      setMemDuplicatedDesc(journal.description);
      setShowMemorialModal(true);

      if (memAccounts.length === 0) {
        fetchMemorial(memScope, memStartDate, memEndDate, false);
      }
    },
    [memAccounts.length, fetchMemorial, memScope, memStartDate, memEndDate]
  );

  const handleDuplicateJournal = useCallback(
    (journal: JournalDoc) => {
      setDetailModal(null);

      // Jika sedang di Tab 1 (Mutasi Bank) & jurnal terdiri dari 2 baris (Bank + 1 Akun Lawan):
      // langsung isi Form Mutasi Manual di bawah, scroll, dan fokus ke nominal agar tinggal ubah harga!
      if (activeTab === "bank" && accountCode && journal.entries.length === 2) {
        const bankEntry = journal.entries.find(
          (e) => e.account_code === accountCode
        );
        const contraEntry = journal.entries.find(
          (e) => e.account_code !== accountCode
        );

        if (bankEntry && contraEntry) {
          const cleanDate = journal.date
            ? journal.date.split("T")[0]
            : todayStr();
          const debitVal = Math.round(Number(bankEntry.debit) || 0);
          const creditVal = Math.round(Number(bankEntry.credit) || 0);

          setManualDate(cleanDate);
          setManualDesc(journal.description);
          setTargetAcc(contraEntry.account_code);
          setManualDebit(debitVal);
          setManualCredit(creditVal);
          setDuplicatedFromDesc(journal.description);

          window.setTimeout(() => {
            manualFormRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            const targetInput =
              debitVal > 0
                ? manualDebitInputRef.current
                : manualCreditInputRef.current;
            if (targetInput) {
              targetInput.focus();
              targetInput.select();
            }
          }, 80);
          return;
        }
      }

      // Untuk Tab 2 (Memorial) atau jurnal multi-baris (>2 akun): buka Modal Memorial terisi penuh
      openDuplicateToMemorialModal(journal);
    },
    [activeTab, accountCode, openDuplicateToMemorialModal]
  );

  const resetManualForm = () => {
    setManualDate(todayStr());
    setManualDesc("");
    setTargetAcc("");
    setManualDebit(0);
    setManualCredit(0);
    setDuplicatedFromDesc(null);
  };

  // ================= HANDLERS TAB 1 =================
  const handleBankChange = (newCode: string) => {
    setAccountCode(newCode);
    setSearch("");
    setBankPage(1);
    setDuplicatedFromDesc(null);
    resetAllColumnControls();
    fetchData(newCode, startDate, endDate, false);
  };

  const handleFilterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBankPage(1);
    fetchData(accountCode, startDate, endDate, false);
  };

  const handleResetDate = () => {
    setStartDate("");
    setEndDate("");
    setBankPage(1);
    fetchData(accountCode, "", "", false);
  };

  const handleManualSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (
      !accountCode ||
      !manualDate ||
      !manualDesc.trim() ||
      !targetAcc.trim() ||
      (manualDebit === 0 && manualCredit === 0)
    ) {
      setFeedback({
        type: "error",
        msg: t("journals.errIncomplete"),
      });
      return;
    }
    if (manualDebit > 0 && manualCredit > 0) {
      setFeedback({
        type: "error",
        msg: t("journals.errBothAmounts"),
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
    //   const res = await api.post("/journals", {
    //     date: manualDate,
    //     description: manualDesc.trim(),
    //     reference_no: "",
    //     entries: [
    //       {
    //         account_code: accountCode,
    //         debit: manualDebit > 0 ? manualDebit : 0,
    //         credit: manualCredit > 0 ? manualCredit : 0,
    //       },
    //       {
    //         account_code: targetAcc.trim(),
    //         debit: manualCredit > 0 ? manualCredit : 0,
    //         credit: manualDebit > 0 ? manualDebit : 0,
    //       },
    //     ],
    //   });

    const manualEntries =
        manualDebit > 0
          ? [
              { account_code: accountCode, debit: manualDebit, credit: 0 },
              { account_code: targetAcc.trim(), debit: 0, credit: manualDebit },
            ]
          : [
              { account_code: targetAcc.trim(), debit: manualCredit, credit: 0 },
              { account_code: accountCode, debit: 0, credit: manualCredit },
            ];

      const res = await api.post("/journals", {
        date: manualDate,
        description: manualDesc.trim(),
        reference_no: "",
        entries: manualEntries,
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || t("journals.saveSuccess"),
      });
      setManualDesc("");
      setTargetAcc("");
      setManualDebit(0);
      setManualCredit(0);
      setDuplicatedFromDesc(null);
      invalidateAllRelatedCaches();
      await fetchData(accountCode, startDate, endDate, true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("journals.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleExport = async (
    type: "internal" | "pajak",
    format: "csv" | "pdf"
  ) => {
    if (!accountCode || exporting) return;
    setExporting(true);
    setFeedback(null);
    const params: Record<string, string> = {
      account_code: accountCode,
      type,
      format: format === "csv" ? "csv" : "json",
    };
    if (startDate) params.start_date = startDate;
    if (endDate) params.end_date = endDate;

    try {
      if (format === "csv") {
        const res = await api.get("/journals/export", {
          params,
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `Mutasi_${type}_${accountCode}.xls`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        const res = await api.get("/journals/export", { params });
        const d: PrintPayload | undefined = res.data?.data;
        if (d) {
          printBankMutationDirect(d, {
            lang: isEn ? "en" : "id",
            dateLocale,
            ledgerSub: t("journals.ledgerSub"),
            periodLabel: t("journals.periodLabel"),
            printStart: t("journals.printStart"),
            printEnd: t("journals.printEnd"),
            printTo: t("journals.printTo"),
            printedAt: t("journals.printedAt"),
            openingBalance: t("journals.openingBalance"),
            historicalAccum: t("journals.historicalAccum"),
            noDescription: t("journals.noDescription"),
            empty: t("journals.empty"),
            colNo: t("journals.colNo"),
            colDate: t("journals.colDate"),
            colDesc: t("journals.colDesc"),
            colAccNo: t("journals.colAccNo"),
            colDebit: t("journals.colDebit"),
            colCredit: t("journals.colCredit"),
            colBalance: t("journals.colBalance"),
            colCounter: t("journals.colCounter"),
          });
        }
      }
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("journals.errExport")),
      });
    } finally {
      setExporting(false);
    }
  };

  // ================= HANDLERS TAB 2: MEMORIAL & MODAL EDIT =================
  const openMemorialModal = () => {
    setEditingJournalId(null);
    setMemFormDate(todayStr());
    setMemFormRefNo("");
    setMemFormDesc("");
    setMemFormLines([createEmptyLine(1), createEmptyLine(2)]);
    setMemDuplicatedDesc(null);
    setShowMemorialModal(true);
    if (memAccounts.length === 0) {
      fetchMemorial(memScope, memStartDate, memEndDate, false);
    }
  };

  const addMemorialLine = () => {
    setMemFormLines((prev) => [...prev, createEmptyLine(prev.length + 1)]);
  };

  const removeMemorialLine = (lineId: string) => {
    setMemFormLines((prev) =>
      prev.length <= 2 ? prev : prev.filter((l) => l.id !== lineId)
    );
  };

  const updateMemorialLine = (
    lineId: string,
    patch: Partial<Omit<MemorialFormLine, "id">>
  ) => {
    setMemFormLines((prev) =>
      prev.map((l) => (l.id === lineId ? { ...l, ...patch } : l))
    );
  };

  const handleMemorialSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    // const activeEntries = memFormLines
    //   .filter((l) => l.account_code && (l.debit > 0 || l.credit > 0))
    //   .map((l) => ({
    //     account_code: l.account_code,
    //     debit: l.debit > 0 ? l.debit : 0,
    //     credit: l.credit > 0 ? l.credit : 0,
    //   }));

    const activeEntries = sortEntriesDebitFirst(
      memFormLines
        .filter((l) => l.account_code && (l.debit > 0 || l.credit > 0))
        .map((l) => ({
          account_code: l.account_code,
          debit: l.debit > 0 ? l.debit : 0,
          credit: l.credit > 0 ? l.credit : 0,
        }))
    );

    if (activeEntries.length < 2 || memTotals.debit <= 0) {
      setFeedback({
        type: "error",
        msg: t("journals.errMemorialLines"),
      });
      return;
    }

    if (!memTotals.isBalanced) {
      setFeedback({
        type: "error",
        msg: t("journals.errMemorialUnbalanced"),
      });
      return;
    }

    setSavingMemorial(true);
    try {
      const res = editingJournalId
        ? await api.put(`/journals/${editingJournalId}`, {
            date: memFormDate,
            reference_no: memFormRefNo.trim() || null,
            description: memFormDesc.trim(),
            entries: activeEntries,
          })
        : await api.post("/journals", {
            date: memFormDate,
            reference_no: memFormRefNo.trim() || null,
            description: memFormDesc.trim(),
            is_memorial: true,
            entries: activeEntries,
          });

      setFeedback({
        type: "success",
        msg: res.data?.message || t("journals.saveSuccess"),
      });
      setShowMemorialModal(false);
      setEditingJournalId(null);
      setMemDuplicatedDesc(null);
      invalidateAllRelatedCaches();
      if (accountCode) {
        await fetchData(accountCode, startDate, endDate, true);
      }
      if (activeTab === "memorial") {
        await fetchMemorial(memScope, memStartDate, memEndDate, true);
      }
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("journals.errSave")),
      });
    } finally {
      setSavingMemorial(false);
    }
  };

  const handleMemorialFilterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMemPage(1);
    fetchMemorial(memScope, memStartDate, memEndDate, false);
  };

  const handleResetMemorialDates = () => {
    setMemStartDate("");
    setMemEndDate("");
    setMemPage(1);
    fetchMemorial(memScope, "", "", false);
  };

  const selectedBank = banks.find((b) => b.code === accountCode);

  // Hitung data Detail Modal Akun & Jurnal
  const detailComputed = useMemo(() => {
    if (!detailModal) return null;
    const { journal, focusedEntryId, focusedAccountCode } = detailModal;
    const sortedEntries = sortEntriesDebitFirst(journal.entries);
    const totalDebit = journal.entries.reduce(
      (sum, e) => sum + Number(e.debit || 0),
      0
    );
    const totalCredit = journal.entries.reduce(
      (sum, e) => sum + Number(e.credit || 0),
      0
    );
    const diff = Math.abs(totalDebit - totalCredit);
    const isBalanced = totalDebit > 0 && diff <= 0.01;

    const focusedEntry =
      journal.entries.find((e) => e.id === focusedEntryId) ??
      journal.entries.find((e) => e.account_code === focusedAccountCode) ??
      journal.entries[0] ??
      null;

    return { journal, totalDebit, totalCredit, diff, isBalanced, focusedEntry };
  }, [detailModal]);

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
            className="p-1 hover:opacity-70 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER + TAB SWITCHER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
          {activeTab === "bank" ? (
            <DollarSign className="w-7 h-7 text-green-600 dark:text-green-400" />
          ) : (
            <FileSpreadsheet className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          )}
          {activeTab === "bank"
            ? t("journals.title")
            : t("journals.memorialTitle")}
        </h1>

        <div className="inline-flex bg-slate-200/80 dark:bg-slate-800 p-1 rounded-xl border border-slate-300 dark:border-slate-700 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setActiveTab("bank")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === "bank"
                ? "bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <DollarSign className="w-4 h-4" /> {t("journals.tabBank")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("memorial")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === "memorial"
                ? "bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" /> {t("journals.tabMemorial")}
          </button>
        </div>
      </div>

      {/* ==================== TAB 1: MUTASI REKENING BANK ==================== */}
      {activeTab === "bank" && (
        <>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
            <form
              onSubmit={handleFilterSubmit}
              className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
            >
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <select
                  value={accountCode}
                  onChange={(e) => handleBankChange(e.target.value)}
                  className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                >
                  <option value="" disabled>
                    {t("journals.selectAccount")}
                  </option>
                  {banks.map((b) => (
                    <option key={b.code} value={b.code}>
                      {b.name} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="h-8 w-px bg-slate-200 dark:bg-slate-600 hidden sm:block" />

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <label className="font-semibold text-slate-500 dark:text-slate-400 text-sm">
                  {t("journals.periodLabel")}
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
                />
                <span className="text-slate-400 font-bold">-</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={!accountCode}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors"
                >
                  <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
                </button>
                {(startDate || endDate) && (
                  <button
                    type="button"
                    onClick={handleResetDate}
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2.5 rounded-lg transition-colors"
                    title={t("journals.clearFilterTitle")}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          </div>

          {accountCode && selectedBank ? (
            <div
              ref={bankTableTopRef}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 transition-colors"
            >
              <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold uppercase text-slate-800 dark:text-white">
                    {selectedBank.name}
                  </h2>
                  <p className="text-sm font-semibold mt-1 text-slate-600 dark:text-slate-400">
                    {t("journals.ledgerSub")} {selectedBank.code}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative group z-20">
                    <button
                      type="button"
                      disabled={exporting}
                      className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
                    >
                      <Printer className="w-4 h-4" />{" "}
                      {exporting
                        ? t("journals.preparing")
                        : t("journals.exportBtn")}
                    </button>
                    <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
                      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                        <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
                          {t("journals.internalReport")}
                        </div>
                        <button
                          type="button"
                          disabled={exporting}
                          onClick={() => handleExport("internal", "csv")}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {t("journals.downloadExcel")}
                        </button>
                        <button
                          type="button"
                          disabled={exporting}
                          onClick={() => handleExport("internal", "pdf")}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
                        >
                          {t("journals.printPdf")}
                        </button>

                        <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
                          {t("journals.taxReport")}
                        </div>
                        <button
                          type="button"
                          disabled={exporting}
                          onClick={() => handleExport("pajak", "csv")}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {t("journals.downloadExcel")}
                        </button>
                        <button
                          type="button"
                          disabled={exporting}
                          onClick={() => handleExport("pajak", "pdf")}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {t("journals.printPdf")}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      fetchData(accountCode, startDate, endDate, true)
                    }
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
                    title={t("journals.refreshTitle")}
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* LIVE SEARCH 0ms + CHIP FILTER */}
              <div className="mb-4 space-y-2.5">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={t("journals.searchPlaceholder")}
                      className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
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

                  {hasAnyTableFilterOrSort && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        resetAllColumnControls();
                      }}
                      className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3.5 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />{" "}
                      {t("journals.resetFilter")}
                    </button>
                  )}
                </div>

                {!loading && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {t("journals.showingCount", {
                        shown: displayedRows.length,
                        total: tableRows.length,
                      })}
                    </span>

                    {hasAnyTableFilterOrSort && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {JRN_TEXT_COLS.map((col) => {
                          const f = columnFilters[col];
                          if (!f.text.trim() && !f.firstLetter) return null;
                          return (
                            <span
                              key={col}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
                            >
                              {colLabels[col]}:
                              {f.firstLetter &&
                                ` ${t("journals.startsWith")} "${
                                  f.firstLetter
                                }"`}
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
                            {t("journals.sortPrefix")}{" "}
                            {colLabels[sortConfig.key]} (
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

              {/* TABEL RIWAYAT MUTASI */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[1100px]">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-12">
                        {t("journals.colNo")}
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
                        <NumericColumnHeader
                          label={colLabels.date}
                          colKey="date"
                          sortConfig={sortConfig}
                          onToggleSort={toggleSort}
                          align="center"
                        />
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2">
                        <TextColumnHeader
                          label={colLabels.desc}
                          colKey="desc"
                          sortConfig={sortConfig}
                          filter={columnFilters.desc}
                          isOpen={openFilterCol?.key === "desc"}
                          onToggleSort={toggleSort}
                          onOpenPopover={openPopover}
                        />
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 w-28">
                        <TextColumnHeader
                          label={colLabels.accountCode}
                          colKey="accountCode"
                          sortConfig={sortConfig}
                          filter={columnFilters.accountCode}
                          isOpen={openFilterCol?.key === "accountCode"}
                          onToggleSort={toggleSort}
                          onOpenPopover={openPopover}
                          align="center"
                        />
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
                        <NumericColumnHeader
                          label={colLabels.debit}
                          colKey="debit"
                          sortConfig={sortConfig}
                          onToggleSort={toggleSort}
                          align="right"
                        />
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 w-32">
                        <NumericColumnHeader
                          label={colLabels.credit}
                          colKey="credit"
                          sortConfig={sortConfig}
                          onToggleSort={toggleSort}
                          align="right"
                        />
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 w-36">
                        <NumericColumnHeader
                          label={colLabels.balance}
                          colKey="balance"
                          sortConfig={sortConfig}
                          onToggleSort={toggleSort}
                          align="right"
                        />
                      </th>
                      <th className="border-y border-slate-400 dark:border-slate-600 p-2 w-3 bg-white dark:bg-transparent" />
                      <th className="border border-slate-400 dark:border-slate-600 p-2 w-44">
                        <TextColumnHeader
                          label={colLabels.accountName}
                          colKey="accountName"
                          sortConfig={sortConfig}
                          filter={columnFilters.accountName}
                          isOpen={openFilterCol?.key === "accountName"}
                          onToggleSort={toggleSort}
                          onOpenPopover={openPopover}
                          align="center"
                        />
                      </th>
                      <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36">
                        {t("journals.colAction")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <tr key={i} className="animate-pulse">
                          {Array.from({ length: 10 }).map((__, c) => (
                            <td
                              key={c}
                              className="border border-slate-300 dark:border-slate-600 p-2.5"
                            >
                              {c !== 7 && (
                                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : (
                      <>
                        {startDate && bankPage === 1 && (
                          <tr className="bg-blue-50/60 dark:bg-blue-900/20">
                            <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
                              -
                            </td>
                            <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
                              {formatShortDate(startDate, shortDateLocale)}
                            </td>
                            <td className="border border-slate-400 dark:border-slate-600 p-2 font-bold text-blue-800 dark:text-blue-400">
                              {t("journals.openingBalance")}
                            </td>
                            <td className="border border-slate-400 dark:border-slate-600 p-2" />
                            <td className="border border-slate-400 dark:border-slate-600 p-2" />
                            <td className="border border-slate-400 dark:border-slate-600 p-2" />
                            <td
                              className={`border border-slate-400 dark:border-slate-600 p-2 text-right font-bold text-[15px] ${
                                saldoAwal < 0
                                  ? "text-red-600 dark:text-red-400"
                                  : "text-blue-700 dark:text-blue-400"
                              }`}
                            >
                              {formatSignedRp(saldoAwal)}
                            </td>
                            <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
                            <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-500 text-xs italic">
                              {t("journals.historicalAccum")}
                            </td>
                            <td className="border border-slate-400 dark:border-slate-600 p-2 text-center text-slate-400">
                              -
                            </td>
                          </tr>
                        )}

                        {displayedRows.length === 0 ? (
                          <tr>
                            <td
                              colSpan={10}
                              className="border border-slate-400 dark:border-slate-600 p-6 text-center text-slate-500 dark:text-slate-400"
                            >
                              {hasAnyTableFilterOrSort
                                ? t("journals.emptyFiltered")
                                : t("journals.empty")}
                            </td>
                          </tr>
                        ) : (
                          paginatedBankRows.map((row) => {
                            const isLocked = Boolean(row.journal.is_locked);
                            return (
                              <tr
                                key={`${row.journalId}-${row.entryId}-${row.no}`}
                                onClick={() =>
                                  openDetailModal(row.journal, row.entry)
                                }
                                title={t("journals.detailTitle")}
                                // className="hover:bg-blue-50/50 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                                className={`hover:bg-blue-50/50 dark:hover:bg-slate-700/60 transition-colors cursor-pointer ${
                                  row.isLastInJournal && !sortConfig
                                    ? "border-b-2 border-b-slate-500 dark:border-b-slate-400"
                                    : ""
                                }`}
                              >
                                <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
                                  {row.no}
                                </td>
                                <td className="border border-slate-400 dark:border-slate-600 p-2 text-center whitespace-nowrap">
                                  {formatShortDate(row.date, shortDateLocale)}
                                </td>
                                <td className="border border-slate-400 dark:border-slate-600 p-2">
                                  {row.desc}
                                </td>
                                <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-mono font-bold text-indigo-700 dark:text-indigo-400">
                                  {row.accountCode}
                                </td>
                                <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium whitespace-nowrap">
                                  {row.debit > 0 ? formatRp(row.debit) : ""}
                                </td>
                                <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium whitespace-nowrap">
                                  {row.credit > 0 ? formatRp(row.credit) : ""}
                                </td>
                                <td
                                  className={`border border-slate-400 dark:border-slate-600 p-2 text-right whitespace-nowrap ${
                                    row.isBankRow
                                      ? row.balance < 0
                                        ? "font-bold text-red-600 dark:text-red-400 text-[15px]"
                                        : "font-bold text-blue-600 dark:text-blue-400 text-[15px]"
                                      : ""
                                  }`}
                                >
                                  {row.isBankRow
                                    ? formatSignedRp(row.balance)
                                    : ""}
                                </td>
                                <td className="border-y border-slate-400 dark:border-slate-600 p-2 bg-white dark:bg-transparent" />
                                <td className="border border-slate-400 dark:border-slate-600 p-2 text-slate-600 dark:text-slate-400 font-medium text-center text-xs">
                                  {row.accountName}
                                </td>
                                <td
                                  className="border border-slate-400 dark:border-slate-600 p-1.5 text-center"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <div className="flex items-center justify-center gap-0.5">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openDetailModal(row.journal, row.entry)
                                      }
                                      title={t("journals.detailTitle")}
                                      className="p-1.5 rounded text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                                    >
                                      <Eye className="w-4 h-4" />
                                    </button>
                                    {permissions.can_create && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDuplicateJournal(row.journal)
                                        }
                                        title={t("journals.duplicateTitle")}
                                        className="p-1.5 rounded text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
                                      >
                                        <Copy className="w-4 h-4" />
                                      </button>
                                    )}
                                    {isLocked ? (
                                      <span
                                        title={
                                          row.journal.lock_reason ||
                                          tr(
                                            "journals.lockedTooltip",
                                            "Jurnal terkunci (otomatis dari sub-modul / sudah terekonsiliasi)",
                                            "Locked journal (auto-generated from sub-module / reconciled)"
                                          )
                                        }
                                        className="p-1.5 rounded text-slate-400 dark:text-slate-500 cursor-not-allowed"
                                      >
                                        <Lock className="w-3.5 h-3.5" />
                                      </span>
                                    ) : (
                                      <>
                                        {permissions.can_update && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openEditJournalModal(row.journal)
                                            }
                                            title={tr(
                                              "journals.editTitle",
                                              "Edit Jurnal",
                                              "Edit Journal"
                                            )}
                                            className="p-1.5 rounded text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"
                                          >
                                            <Edit3 className="w-4 h-4" />
                                          </button>
                                        )}
                                        {permissions.can_delete && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openDeleteConfirm(row.journal)
                                            }
                                            title={tr(
                                              "journals.deleteTitle",
                                              "Hapus Jurnal",
                                              "Delete Journal"
                                            )}
                                            className="p-1.5 rounded text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors"
                                          >
                                            <Trash2 className="w-4 h-4" />
                                          </button>
                                        )}
                                      </>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </>
                    )}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION TAB 1 (MAKS 7 KOTAK + ELLIPSIS) */}
              {!loading && (
                <PaginationBar
                  currentPage={bankPage}
                  totalItems={displayedRows.length}
                  pageSize={bankPageSize}
                  pageSizeOptions={BANK_PAGE_SIZES}
                  onPageChange={handleBankPageChange}
                  onPageSizeChange={(size) => {
                    setBankPageSize(size);
                    setBankPage(1);
                  }}
                  accent="blue"
                  itemUnit={isEn ? "rows" : "baris"}
                  isEn={isEn}
                />
              )}

              {/* FORM MUTASI MANUAL */}
              {permissions.can_create && (
                <div
                  ref={manualFormRef}
                  className={`mt-8 p-5 rounded-lg border transition-colors ${
                    duplicatedFromDesc
                      ? "bg-indigo-50/70 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-700 ring-2 ring-indigo-400/40"
                      : "bg-blue-50/40 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h3 className="font-bold text-blue-800 dark:text-blue-400 flex items-center gap-2">
                      <Edit3 className="w-4 h-4" /> {t("journals.manualTitle")}
                    </h3>
                    {duplicatedFromDesc && (
                      <button
                        type="button"
                        onClick={resetManualForm}
                        className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-red-600 inline-flex items-center gap-1 bg-white dark:bg-slate-800 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700"
                      >
                        <X className="w-3.5 h-3.5" />{" "}
                        {t("journals.clearDuplicate")}
                      </button>
                    )}
                  </div>

                  {duplicatedFromDesc && (
                    <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-indigo-100/80 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
                      <Copy className="w-4 h-4 shrink-0" />
                      <span>
                        {t("journals.duplicateBanner", {
                          desc: duplicatedFromDesc,
                        })}
                      </span>
                    </div>
                  )}

                  <form onSubmit={handleManualSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {t("journals.colDate")}
                        </label>
                        <input
                          type="date"
                          required
                          value={manualDate}
                          onChange={(e) => setManualDate(e.target.value)}
                          className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm dark:[color-scheme:dark]"
                        />
                      </div>
                      <div className="lg:col-span-2">
                        <label className="block text-xs font-bold mb-1">
                          {t("journals.colDesc")}
                        </label>
                        <input
                          type="text"
                          required
                          value={manualDesc}
                          onChange={(e) => setManualDesc(e.target.value)}
                          placeholder={t("journals.manualDescPh")}
                          className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {t("journals.manualTargetAcc")}
                        </label>
                        <input
                          type="text"
                          required
                          value={targetAcc}
                          onChange={(e) => setTargetAcc(e.target.value)}
                          placeholder={t("journals.manualTargetPh")}
                          className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded p-2 text-sm font-semibold text-center"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-slate-800/50 p-4 rounded border border-slate-200 dark:border-slate-700">
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {t("journals.manualDebit")}
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
                            Rp
                          </span>
                          <input
                            ref={manualDebitInputRef}
                            type="number"
                            min={0}
                            value={manualDebit || ""}
                            onChange={(e) => {
                              setManualDebit(Number(e.target.value) || 0);
                              setManualCredit(0);
                            }}
                            placeholder="0"
                            className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">
                          {t("journals.manualCredit")}
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xs">
                            Rp
                          </span>
                          <input
                            ref={manualCreditInputRef}
                            type="number"
                            min={0}
                            value={manualCredit || ""}
                            onChange={(e) => {
                              setManualCredit(Number(e.target.value) || 0);
                              setManualDebit(0);
                            }}
                            placeholder="0"
                            className="w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded text-right text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end mt-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2 rounded font-bold shadow flex items-center gap-2 transition-colors"
                      >
                        <Save className="w-4 h-4" />{" "}
                        {submitting
                          ? t("journals.saving")
                          : t("journals.saveMutationBtn")}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 text-center transition-colors">
              <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
                {t("journals.emptySelectTitle")}
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                {t("journals.emptySelectDesc")}
              </p>
            </div>
          )}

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
        </>
      )}

      {/* ==================== TAB 2: JURNAL UMUM / MEMORIAL (NON-KAS) ==================== */}
      {activeTab === "memorial" && (
        <div ref={memListTopRef} className="space-y-5">
          {/* FILTER & ACTION BAR MEMORIAL */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4 transition-colors">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t("journals.memorialSubtitle")}
              </p>

              <div className="flex items-center gap-2 w-full md:w-auto">
                <button
                  type="button"
                  onClick={() =>
                    fetchMemorial(memScope, memStartDate, memEndDate, true)
                  }
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 p-2.5 rounded-lg transition-colors"
                  title={t("journals.refreshTitle")}
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                {permissions.can_create && (
                  <button
                    type="button"
                    onClick={openMemorialModal}
                    className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" /> {t("journals.memorialNewBtn")}
                  </button>
                )}
              </div>
            </div>

            <form
              onSubmit={handleMemorialFilterSubmit}
              className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-700"
            >
              <select
                value={memScope}
                onChange={(e) => setMemScope(e.target.value as MemorialScope)}
                className="w-full sm:w-auto border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="memorial">{t("journals.scopeMemorial")}</option>
                <option value="all">{t("journals.scopeAll")}</option>
              </select>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="date"
                  value={memStartDate}
                  onChange={(e) => setMemStartDate(e.target.value)}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
                />
                <span className="text-slate-400 font-bold">-</span>
                <input
                  type="date"
                  value={memEndDate}
                  onChange={(e) => setMemEndDate(e.target.value)}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-medium dark:[color-scheme:dark]"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1.5 transition-colors"
                >
                  <Filter className="w-4 h-4" /> {t("journals.filterDateBtn")}
                </button>
                {(memStartDate || memEndDate) && (
                  <button
                    type="button"
                    onClick={handleResetMemorialDates}
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3 py-2 rounded-lg transition-colors"
                    title={t("journals.clearFilterTitle")}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="relative flex-1 w-full sm:min-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                <input
                  type="text"
                  value={memSearch}
                  onChange={(e) => setMemSearch(e.target.value)}
                  placeholder={t("journals.memorialSearchPh")}
                  className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {memSearch && (
                  <button
                    type="button"
                    onClick={() => setMemSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            {!memLoading && (
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t("journals.memorialShowing", {
                  shown: displayedMemorialJournals.length,
                  total: memJournals.length,
                })}
              </div>
            )}
          </div>

          {/* DAFTAR VOUCHER JURNAL MEMORIAL */}
          {memLoading ? (
            <div className="space-y-4 animate-pulse">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-36 bg-slate-200 dark:bg-slate-700 rounded-xl"
                />
              ))}
            </div>
          ) : displayedMemorialJournals.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 p-12 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-2">
              <FileSpreadsheet className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                {t("journals.memorialEmpty")}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedMemorialJournals.map((j) => {
                const jDebit =
                  j.total_debit ??
                  j.entries.reduce((s, e) => s + Number(e.debit ?? 0), 0);
                const jCredit =
                  j.total_credit ??
                  j.entries.reduce((s, e) => s + Number(e.credit ?? 0), 0);
                const isLocked = Boolean(j.is_locked);

                return (
                  <div
                    key={j.id}
                    className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors"
                  >
                    <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-200 dark:border-indigo-800">
                            {j.reference_no || `JRN-${j.id}`}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {formatShortDate(j.date, shortDateLocale)}
                          </span>
                          {isLocked && (
                            <span
                              title={j.lock_reason || ""}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                            >
                              <Lock className="w-3 h-3" />{" "}
                              {tr("journals.lockedBadge", "Terkunci", "Locked")}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white">
                          {j.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <div className="text-xs font-bold text-right mr-2">
                          <span className="text-emerald-700 dark:text-emerald-400">
                            {formatRp(jDebit)}
                          </span>
                          <span className="text-slate-400 mx-1.5">/</span>
                          <span className="text-blue-700 dark:text-blue-400">
                            {formatRp(jCredit)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openDetailModal(j, j.entries[0])}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 transition-colors"
                          title={t("journals.detailTitle")}
                        >
                          <Eye className="w-3.5 h-3.5" /> Detail
                        </button>
                        {permissions.can_create && (
                          <button
                            type="button"
                            onClick={() => openDuplicateToMemorialModal(j)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 transition-colors"
                            title={t("journals.duplicateTitle")}
                          >
                            <Copy className="w-3.5 h-3.5" />{" "}
                            {t("journals.duplicateBtn")}
                          </button>
                        )}
                        {!isLocked && permissions.can_update && (
                          <button
                            type="button"
                            onClick={() => openEditJournalModal(j)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 transition-colors"
                            title={tr(
                              "journals.editTitle",
                              "Edit Jurnal",
                              "Edit Journal"
                            )}
                          >
                            <Edit3 className="w-3.5 h-3.5" />{" "}
                            {tr("journals.editBtn", "Edit", "Edit")}
                          </button>
                        )}
                        {!isLocked && permissions.can_delete && (
                          <button
                            type="button"
                            onClick={() => openDeleteConfirm(j)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-900/30 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-800 transition-colors"
                            title={tr(
                              "journals.deleteTitle",
                              "Hapus Jurnal",
                              "Delete Journal"
                            )}
                          >
                            <Trash2 className="w-3.5 h-3.5" />{" "}
                            {tr("journals.deleteBtn", "Hapus", "Delete")}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border-collapse">
                        <thead className="bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
                          <tr>
                            <th className="py-2 px-5 text-left w-32">
                              {t("journals.colAccNo")}
                            </th>
                            <th className="py-2 px-5 text-left">
                              {t("journals.colCounter")}
                            </th>
                            <th className="py-2 px-5 text-right w-40">
                              {t("journals.colDebit")}
                            </th>
                            <th className="py-2 px-5 text-right w-40">
                              {t("journals.colCredit")}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {/* {j.entries.map((entry) => ( */}
                          {sortEntriesDebitFirst(j.entries).map((entry) => (
                            <tr
                              key={entry.id}
                              onClick={() => openDetailModal(j, entry)}
                              title={t("journals.detailTitle")}
                              className="border-b border-slate-50 dark:border-slate-700/60 last:border-b-0 hover:bg-blue-50/50 dark:hover:bg-slate-700/40 cursor-pointer transition-colors"
                            >
                              <td className="py-2 px-5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                                {entry.account_code}
                              </td>
                              <td
                                className={`py-2 px-5 font-medium ${
                                  entry.credit > 0
                                    ? "pl-10 text-slate-600 dark:text-slate-300"
                                    : "text-slate-800 dark:text-white"
                                }`}
                              >
                                {entry.account?.name ||
                                  t("journals.noDescription")}
                              </td>
                              <td className="py-2 px-5 text-right font-semibold text-emerald-700 dark:text-emerald-400">
                                {entry.debit > 0 ? formatRp(entry.debit) : "-"}
                              </td>
                              <td className="py-2 px-5 text-right font-semibold text-blue-700 dark:text-blue-400">
                                {entry.credit > 0
                                  ? formatRp(entry.credit)
                                  : "-"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}

              {/* PAGINATION TAB 2 (MAKS 7 KOTAK + ELLIPSIS) */}
              <div className="bg-white dark:bg-slate-800 px-5 pb-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <PaginationBar
                  currentPage={memPage}
                  totalItems={displayedMemorialJournals.length}
                  pageSize={memPageSize}
                  pageSizeOptions={MEMORIAL_PAGE_SIZES}
                  onPageChange={handleMemPageChange}
                  onPageSizeChange={(size) => {
                    setMemPageSize(size);
                    setMemPage(1);
                  }}
                  accent="indigo"
                  itemUnit={isEn ? "journals" : "jurnal"}
                  isEn={isEn}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== MODAL DETAIL JURNAL & AKUN (STANDAR AKUNTANSI) ==================== */}
      {detailComputed && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailModal(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-blue-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  {t("journals.detailModalTitle")}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {detailComputed.journal.reference_no ||
                    `JRN-#${detailComputed.journal.id}`}{" "}
                  &bull;{" "}
                  {formatShortDate(detailComputed.journal.date, shortDateLocale)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {detailComputed.isBalanced ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle className="w-3.5 h-3.5" />{" "}
                    {t("journals.balancedBadge")}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                    <AlertCircle className="w-3.5 h-3.5" />{" "}
                    {t("journals.unbalancedBadge")}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setDetailModal(null)}
                  className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body Modal */}
            <div className="p-6 overflow-y-auto space-y-5">
              {/* Banner Pengamanan jika Jurnal Terkunci */}
              {detailComputed.journal.is_locked &&
                detailComputed.journal.lock_reason && (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/25 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
                    <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>{detailComputed.journal.lock_reason}</span>
                  </div>
                )}

              {/* Grid Info Dokumen + Info Akun Terpilih */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Box 1: Info Dokumen Jurnal */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <div className="font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 text-[11px]">
                    {t("journals.detailVoucherInfo")}
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">
                      {t("journals.detailRefNo")}
                    </span>
                    <span className="font-mono font-bold text-slate-800 dark:text-white">
                      {detailComputed.journal.reference_no ||
                        `JRN-#${detailComputed.journal.id}`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">
                      {t("journals.colDate")}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-white">
                      {formatShortDate(
                        detailComputed.journal.date,
                        shortDateLocale
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">
                      {t("journals.detailSource")}
                    </span>
                    <span className="font-bold text-indigo-700 dark:text-indigo-400 text-right">
                      {detailComputed.journal.source_module ||
                        detectJournalSource(
                          detailComputed.journal.reference_no,
                          isEn
                        )}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 dark:text-slate-400 block mb-0.5">
                      {t("journals.colDesc")}
                    </span>
                    <p className="font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                      {detailComputed.journal.description}
                    </p>
                  </div>
                </div>

                {/* Box 2: Detail Akun yang Diklik */}
                {detailComputed.focusedEntry &&
                  (() => {
                    const fe = detailComputed.focusedEntry;
                    const normalBal =
                      fe.account?.normal_balance ||
                      (fe.account_code.startsWith("1") ||
                      fe.account_code.startsWith("6") ||
                      fe.account_code.startsWith("7") ||
                      fe.account_code.startsWith("8")
                        ? "D"
                        : "K");
                    const isDebitSide = fe.debit > 0;
                    const increasesBalance =
                      (normalBal === "D" && isDebitSide) ||
                      (normalBal === "K" && !isDebitSide);
                    const isBankAcc =
                      fe.account_code.startsWith("10") ||
                      fe.account_code.startsWith("11");

                    return (
                      <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-900/15 border border-blue-200 dark:border-blue-800/50 space-y-2 text-xs">
                        <div className="font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 text-[11px]">
                          {t("journals.detailSelectedAcc")}
                        </div>
                        <div>
                          <span className="font-mono font-bold text-sm text-indigo-700 dark:text-indigo-300">
                            [{fe.account_code}]
                          </span>{" "}
                          <span className="font-bold text-sm text-slate-800 dark:text-white">
                            {fe.account?.name || t("journals.noDescription")}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2 pt-1">
                          <span className="text-slate-500 dark:text-slate-400">
                            {t("journals.detailNormalBal")}
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">
                            {normalBal === "K"
                              ? t("journals.detailNormalK")
                              : t("journals.detailNormalD")}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500 dark:text-slate-400">
                            {t("journals.detailPosition")}
                          </span>
                          <span
                            className={`font-bold ${
                              isDebitSide
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-blue-700 dark:text-blue-400"
                            }`}
                          >
                            {isDebitSide
                              ? `${t("journals.colDebit")} (${formatRp(
                                  fe.debit
                                )})`
                              : `${t("journals.colCredit")} (${formatRp(
                                  fe.credit
                                )})`}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500 dark:text-slate-400">
                            {t("journals.detailEffect")}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded font-bold ${
                              increasesBalance
                                ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
                                : "bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300"
                            }`}
                          >
                            {increasesBalance
                              ? t("journals.detailEffectIncrease")
                              : t("journals.detailEffectDecrease")}
                          </span>
                        </div>
                        {isBankAcc && (
                          <div className="flex justify-between gap-2 pt-1 border-t border-blue-200/70 dark:border-blue-800/40">
                            <span className="text-slate-500 dark:text-slate-400">
                              {t("journals.detailReconStatus")}
                            </span>
                            <span
                              className={`font-bold ${
                                fe.is_reconciled
                                  ? "text-emerald-700 dark:text-emerald-400"
                                  : "text-amber-600 dark:text-amber-400"
                              }`}
                            >
                              {fe.is_reconciled
                                ? t("journals.detailReconciled")
                                : t("journals.detailUnreconciled")}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })()}
              </div>

              {/* Tabel Pasangan Double-Entry Lengkap */}
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
                  {t("journals.detailEntriesTitle")}
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                  <table className="w-full text-sm border-collapse">
                    <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
                      <tr>
                        <th className="p-3 text-left w-28">
                          {t("journals.colAccNo")}
                        </th>
                        <th className="p-3 text-left">
                          {t("journals.colCounter")}
                        </th>
                        <th className="p-3 text-center w-20">Normal</th>
                        <th className="p-3 text-right w-36">
                          {t("journals.colDebit")}
                        </th>
                        <th className="p-3 text-right w-36">
                          {t("journals.colCredit")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                      {/* {detailComputed.journal.entries.map((ent) => { */}
                      {sortEntriesDebitFirst(detailComputed.journal.entries).map((ent) => {
                        const isFocused =
                          detailComputed.focusedEntry?.id === ent.id;
                        return (
                          <tr
                            key={ent.id}
                            onClick={() =>
                              setDetailModal({
                                journal: detailComputed.journal,
                                focusedEntryId: ent.id,
                                focusedAccountCode: ent.account_code,
                              })
                            }
                            className={`cursor-pointer transition-colors ${
                              isFocused
                                ? "bg-blue-50/80 dark:bg-blue-900/25"
                                : "hover:bg-slate-50 dark:hover:bg-slate-700/30"
                            }`}
                          >
                            <td className="p-3 font-mono font-bold text-indigo-700 dark:text-indigo-400">
                              {ent.account_code}
                            </td>
                            <td
                              className={`p-3 font-medium ${
                                ent.credit > 0
                                  ? "pl-8 text-slate-600 dark:text-slate-300"
                                  : "text-slate-800 dark:text-white font-semibold"
                              }`}
                            >
                              {ent.account?.name || t("journals.noDescription")}
                            </td>
                            <td className="p-3 text-center">
                              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300">
                                {ent.account?.normal_balance || "-"}
                              </span>
                            </td>
                            <td className="p-3 text-right font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                              {ent.debit > 0 ? formatRp(ent.debit) : "-"}
                            </td>
                            <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">
                              {ent.credit > 0 ? formatRp(ent.credit) : "-"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot className="bg-slate-50 dark:bg-slate-700/50 border-t-2 border-slate-200 dark:border-slate-600">
                      <tr>
                        <th
                          colSpan={3}
                          className="p-3 text-right uppercase text-xs text-slate-600 dark:text-slate-300"
                        >
                          Total
                        </th>
                        <th className="p-3 text-right font-black text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                          {formatRp(detailComputed.totalDebit)}
                        </th>
                        <th className="p-3 text-right font-black text-blue-700 dark:text-blue-400 whitespace-nowrap">
                          {formatRp(detailComputed.totalCredit)}
                        </th>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-wrap justify-between items-center gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {permissions.can_create && (
                  <button
                    type="button"
                    onClick={() =>
                      handleDuplicateJournal(detailComputed.journal)
                    }
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Copy className="w-4 h-4" />{" "}
                    {t("journals.detailDuplicateAction")}
                  </button>
                )}
                {!detailComputed.journal.is_locked && permissions.can_update && (
                  <button
                    type="button"
                    onClick={() =>
                      openEditJournalModal(detailComputed.journal)
                    }
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />{" "}
                    {tr("journals.editBtn", "Edit", "Edit")}
                  </button>
                )}
                {!detailComputed.journal.is_locked && permissions.can_delete && (
                  <button
                    type="button"
                    onClick={() => openDeleteConfirm(detailComputed.journal)}
                    className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />{" "}
                    {tr("journals.deleteBtn", "Hapus", "Delete")}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setDetailModal(null)}
                className="px-5 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
              >
                {t("journals.close")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL KONFIRMASI HAPUS JURNAL ==================== */}
      {deleteTarget && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => !deletingJournal && setDeleteTarget(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50/70 dark:bg-rose-900/20">
              <h3 className="text-lg font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {tr(
                  "journals.deleteModalTitle",
                  "Konfirmasi Hapus Jurnal",
                  "Confirm Delete Journal"
                )}
              </h3>
              <button
                type="button"
                disabled={deletingJournal}
                onClick={() => setDeleteTarget(null)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {tr(
                  "journals.deleteModalDesc",
                  "Anda yakin ingin menghapus transaksi jurnal ini secara permanen? Seluruh saldo akun CoA, Buku Besar, dan mutasi bank terkait akan langsung dihitung ulang secara otomatis.",
                  "Are you sure you want to permanently delete this journal? All related CoA balances, General Ledger, and bank mutation balances will be recalculated automatically."
                )}
              </p>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t("journals.detailRefNo")}
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-white">
                    {deleteTarget.reference_no || `JRN-#${deleteTarget.id}`}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t("journals.colDate")}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-white">
                    {formatShortDate(deleteTarget.date, shortDateLocale)}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    Nominal
                  </span>
                  <span className="font-black text-rose-600 dark:text-rose-400">
                    {formatRp(
                      deleteTarget.total_debit ??
                        deleteTarget.entries.reduce(
                          (s, e) => s + Number(e.debit ?? 0),
                          0
                        )
                    )}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 dark:text-slate-400 block mb-0.5">
                    {t("journals.colDesc")}
                  </span>
                  <p className="font-semibold text-slate-800 dark:text-white">
                    {deleteTarget.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
                  {/* {deleteTarget.entries.map((ent) => ( */}
                  {sortEntriesDebitFirst(deleteTarget.entries).map((ent) => (
                    <div
                      key={ent.id}
                      className="flex justify-between gap-2 text-[11px]"
                    >
                      <span className="truncate text-slate-600 dark:text-slate-300">
                        <b className="font-mono">[{ent.account_code}]</b>{" "}
                        {ent.account?.name || "-"}
                      </span>
                      <span
                        className={`font-bold shrink-0 ${
                          ent.debit > 0
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-blue-700 dark:text-blue-400"
                        }`}
                      >
                        {ent.debit > 0
                          ? `D ${formatRp(ent.debit)}`
                          : `K ${formatRp(ent.credit)}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex justify-end gap-3">
              <button
                type="button"
                disabled={deletingJournal}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                {t("journals.cancel")}
              </button>
              <button
                type="button"
                disabled={deletingJournal}
                onClick={handleConfirmDeleteJournal}
                className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                {deletingJournal
                  ? tr("journals.deleting", "Menghapus...", "Deleting...")
                  : tr(
                      "journals.confirmDeleteBtn",
                      "Ya, Hapus Jurnal",
                      "Yes, Delete Journal"
                    )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL BUAT / EDIT / DUPLIKAT JURNAL MULTI-BARIS ==================== */}
      {showMemorialModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => {
            setShowMemorialModal(false);
            setEditingJournalId(null);
          }}
        >
          <div
            className={`bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 transition-colors ${
              editingJournalId ? "border-amber-500" : "border-indigo-600"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                {editingJournalId ? (
                  <Edit3 className="w-5 h-5 text-amber-500" />
                ) : (
                  <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                )}
                {editingJournalId
                  ? tr(
                      "journals.editModalTitle",
                      "Edit Transaksi Jurnal",
                      "Edit Journal Entry"
                    )
                  : t("journals.memorialModalTitle")}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowMemorialModal(false);
                  setEditingJournalId(null);
                }}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleMemorialSubmit}
              className="flex flex-col flex-1 overflow-hidden"
            >
              <div className="p-6 overflow-y-auto space-y-5">
                {editingJournalId && (
                  <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 text-xs font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {tr(
                        "journals.editIntegrityHint",
                        "Mode Edit: Total Debet dan Kredit harus tetap seimbang. Saldo CoA, Buku Besar, dan Mutasi Bank akan otomatis dihitung ulang setelah disimpan.",
                        "Edit Mode: Total Debit and Credit must remain balanced. CoA, General Ledger, and Bank balances will recalculate automatically."
                      )}
                    </span>
                  </div>
                )}

                {memDuplicatedDesc && !editingJournalId && (
                  <div className="px-3.5 py-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>
                      {t("journals.duplicateBanner", {
                        desc: memDuplicatedDesc,
                      })}
                    </span>
                  </div>
                )}

                {/* Header Dokumen */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">
                      {t("journals.colDate")}
                    </label>
                    <input
                      type="date"
                      required
                      value={memFormDate}
                      onChange={(e) => setMemFormDate(e.target.value)}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">
                      {t("journals.memorialRefLabel")}
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      value={memFormRefNo}
                      onChange={(e) => setMemFormRefNo(e.target.value)}
                      placeholder={t("journals.memorialRefPh")}
                      className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("journals.colDesc")}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={500}
                    value={memFormDesc}
                    onChange={(e) => setMemFormDesc(e.target.value)}
                    placeholder={t("journals.memorialDescPh")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Baris Multi-Akun */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      {t("journals.memorialLinesTitle")}
                    </h4>
                    <button
                      type="button"
                      onClick={addMemorialLine}
                      className="bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> {t("journals.addLineBtn")}
                    </button>
                  </div>

                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                    <table className="w-full text-sm border-collapse min-w-[650px]">
                      <thead className="bg-slate-100 dark:bg-slate-700/60 text-xs uppercase text-slate-600 dark:text-slate-300">
                        <tr>
                          <th className="p-2.5 text-center w-10">#</th>
                          <th className="p-2.5 text-left">
                            {t("journals.colAccNo")} / {t("journals.colCounter")}
                          </th>
                          <th className="p-2.5 text-right w-44">
                            {t("journals.colDebit")} (Rp)
                          </th>
                          <th className="p-2.5 text-right w-44">
                            {t("journals.colCredit")} (Rp)
                          </th>
                          <th className="p-2.5 text-center w-12" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {memFormLines.map((line, idx) => (
                          <tr key={line.id}>
                            <td className="p-2 text-center text-xs font-bold text-slate-400">
                              {idx + 1}
                            </td>
                            <td className="p-2">
                              <select
                                required
                                value={line.account_code}
                                onChange={(e) =>
                                  updateMemorialLine(line.id, {
                                    account_code: e.target.value,
                                  })
                                }
                                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                              >
                                <option value="" disabled>
                                  {t("journals.selectCoaPh")}
                                </option>
                                {memAccounts.map((acc) => (
                                  <option key={acc.code} value={acc.code}>
                                    [{acc.code}] {acc.name}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min={0}
                                value={line.debit || ""}
                                onChange={(e) => {
                                  const val = Number(e.target.value) || 0;
                                  updateMemorialLine(line.id, {
                                    debit: val,
                                    credit: val > 0 ? 0 : line.credit,
                                  });
                                }}
                                placeholder="0"
                                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min={0}
                                value={line.credit || ""}
                                onChange={(e) => {
                                  const val = Number(e.target.value) || 0;
                                  updateMemorialLine(line.id, {
                                    credit: val,
                                    debit: val > 0 ? 0 : line.debit,
                                  });
                                }}
                                placeholder="0"
                                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-400 rounded-lg p-2 text-right text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500"
                              />
                            </td>
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                disabled={memFormLines.length <= 2}
                                onClick={() => removeMemorialLine(line.id)}
                                className="text-slate-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed p-1 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Ringkasan Balance Real-Time */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="flex flex-wrap items-center gap-5 text-sm">
                      <div>
                        <span className="text-xs text-slate-500 dark:text-slate-400 block">
                          {t("journals.totalDebit")}
                        </span>
                        <span className="font-black text-emerald-700 dark:text-emerald-400">
                          {formatRp(memTotals.debit)}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 dark:text-slate-400 block">
                          {t("journals.totalCredit")}
                        </span>
                        <span className="font-black text-blue-700 dark:text-blue-400">
                          {formatRp(memTotals.credit)}
                        </span>
                      </div>
                      {memTotals.diff > 0.01 && (
                        <div>
                          <span className="text-xs text-rose-500 block">
                            {t("journals.diffLabel")}
                          </span>
                          <span className="font-black text-rose-600 dark:text-rose-400">
                            {formatRp(memTotals.diff)}
                          </span>
                        </div>
                      )}
                    </div>

                    {memTotals.isBalanced ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        <CheckCircle className="w-4 h-4" />{" "}
                        {t("journals.balancedBadge")}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                        <AlertCircle className="w-4 h-4" />{" "}
                        {t("journals.unbalancedBadge")}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowMemorialModal(false);
                    setEditingJournalId(null);
                  }}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
                >
                  {t("journals.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={savingMemorial || !memTotals.isBalanced}
                  className={`disabled:opacity-50 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md flex items-center gap-2 transition-colors ${
                    editingJournalId
                      ? "bg-amber-500 hover:bg-amber-600"
                      : "bg-indigo-600 hover:bg-indigo-700"
                  }`}
                >
                  <Save className="w-4 h-4" />{" "}
                  {savingMemorial
                    ? t("journals.saving")
                    : editingJournalId
                    ? tr(
                        "journals.saveEditBtn",
                        "Simpan Perubahan",
                        "Save Changes"
                      )
                    : t("journals.saveMemorialBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}