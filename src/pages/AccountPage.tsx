// import { formatRupiah } from "../lib/utils";

// export default function AccountsPage() {
//   const coaData = [
//     { code: "1", name: "AKTIVA", pos: "-", isHeader: true, level: 0 },
//     { code: "10", name: "AKTIVA LANCAR", pos: "-", isHeader: true, level: 1 },
//     { code: "100", name: "KAS", pos: "-", isHeader: true, level: 2 },
//     { code: "101", name: "Kas Kecil", pos: "D", debit: 5000000, kredit: 0, sisa: 5000000, level: 3 },
//     { code: "102", name: "Kas Utama", pos: "D", debit: 120000000, kredit: 0, sisa: 120000000, level: 3 },
//     { code: "103", name: "Kas Ko Rey", pos: "D", debit: 15000000, kredit: 0, sisa: 15000000, level: 3 },
//     { code: "110", name: "BANK", pos: "-", isHeader: true, level: 2 },
//     { code: "111", name: "BCA 5193336999", pos: "D", debit: 250000000, kredit: 0, sisa: 250000000, level: 3 },
//     { code: "112", name: "BRI 021102000141306", pos: "D", debit: 45000000, kredit: 0, sisa: 45000000, level: 3 },
//     { code: "113", name: "BRI 009601004488304", pos: "D", debit: 10000000, kredit: 0, sisa: 10000000, level: 3 },
//     { code: "114", name: "BRI BRITAMA 021101003124569", pos: "D", debit: 5000000, kredit: 0, sisa: 5000000, level: 3 },
//     { code: "120", name: "SURAT BERHARGA", pos: "-", isHeader: true, level: 2 },
//     { code: "121", name: "Deposito", pos: "D", debit: 500000000, kredit: 0, sisa: 500000000, level: 3 },
//     { code: "122", name: "Deposito Valas", pos: "D", debit: 0, kredit: 0, sisa: 0, level: 3 },
//     { code: "130", name: "PIUTANG USAHA", pos: "-", isHeader: true, level: 2 },
//   ];

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800">Chart of Accounts</h1>
//           <p className="text-slate-500 mt-1">Kelola master data akun keuangan</p>
//         </div>
//         <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm">
//           + Tambah Akun Baru
//         </button>
//       </div>

//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 text-center sm:text-left">
//           <h2 className="text-xl font-bold font-sans">PT. BERLIAN MANDIRI PERKASA</h2>
//           <p className="text-lg font-semibold mt-1">Chart of Account</p>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[800px]">
//           <thead className="bg-slate-200">
//             <tr>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">CoA</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center">Nama Account</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-16">Pos</th>
//               <th colSpan={2} className="border border-slate-400 p-2 text-center">Saldo</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-40">SISA SALDO</th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">D</th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">K</th>
//             </tr>
//           </thead>
//           <tbody>
//             {coaData.map((acc, index) => (
//               <tr key={index} className="hover:bg-slate-50 transition-colors">
//                 <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`}>
//                   {acc.code}
//                 </td>
//                 <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`} 
//                     style={{ paddingLeft: `${(acc.level * 1.5) + 0.5}rem` }}>
//                   {acc.name}
//                 </td>
//                 <td className="border border-slate-400 p-2 text-center font-medium">
//                   {acc.pos}
//                 </td>
//                 <td className="border border-slate-400 p-2 text-right">
//                   {acc.debit !== undefined ? formatRupiah(acc.debit) : ""}
//                 </td>
//                 <td className="border border-slate-400 p-2 text-right">
//                   {acc.kredit !== undefined ? formatRupiah(acc.kredit) : ""}
//                 </td>
//                 <td className={`border border-slate-400 p-2 text-right ${acc.sisa && acc.sisa > 0 ? 'font-semibold text-blue-700' : ''}`}>
//                   {acc.sisa !== undefined ? formatRupiah(acc.sisa) : ""}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // src/pages/Accounts.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { X, Loader2 } from "lucide-react";

// type Account = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: string;
//   level: number;
//   debit?: number;
//   kredit?: number;
//   sisa?: number;
// };

// export default function AccountsPage() {
//   const [coaData, setCoaData] = useState<Account[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   // State untuk Modal Tambah Akun
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     code: "",
//     name: "",
//     isHeader: false,
//     pos: "-",
//     level: 0,
//   });

//   const fetchAccounts = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const response = await api.get('/accounts');
//       setCoaData(response.data.data);
//     } catch (error) {
//       console.error("Gagal mengambil data CoA:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.code || !formData.name) {
//       alert("Kode dan Nama Akun wajib diisi!");
//       return;
//     }

//     setIsSaving(true);
//     try {
//       await api.post('/accounts', formData);
//       setIsModalOpen(false);
//       setFormData({ code: "", name: "", isHeader: false, pos: "-", level: 0 }); // Reset form
//       fetchAccounts(); // Refresh tabel
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Terjadi kesalahan saat menyimpan akun");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* --- HEADER --- */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800">Chart of Accounts</h1>
//           <p className="text-slate-500 mt-1">Kelola master data akun keuangan</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
//         >
//           + Tambah Akun Baru
//         </button>
//       </div>

//       {/* --- TABEL COA --- */}
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 text-center sm:text-left">
//           <h2 className="text-xl font-bold font-sans">PT. BERLIAN MANDIRI PERKASA</h2>
//           <p className="text-lg font-semibold mt-1">Chart of Account</p>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[800px]">
//           <thead className="bg-slate-200">
//             <tr>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">CoA</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center">Nama Account</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-16">Pos</th>
//               <th colSpan={2} className="border border-slate-400 p-2 text-center">Saldo</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-40">SISA SALDO</th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">D</th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">K</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading ? (
//               <tr><td colSpan={6} className="text-center p-4 text-slate-500">Memuat data dari database...</td></tr>
//             ) : coaData.length === 0 ? (
//               <tr><td colSpan={6} className="text-center p-4 text-slate-500">Belum ada data akun.</td></tr>
//             ) : (
//               coaData.map((acc, index) => (
//                 <tr key={index} className="hover:bg-slate-50 transition-colors">
//                   <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`}>{acc.code}</td>
//                   <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`} style={{ paddingLeft: `${(acc.level * 1.5) + 0.5}rem` }}>
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center font-medium">{acc.pos}</td>
//                   <td className="border border-slate-400 p-2 text-right">{acc.debit ? formatRupiah(acc.debit) : ""}</td>
//                   <td className="border border-slate-400 p-2 text-right">{acc.kredit ? formatRupiah(acc.kredit) : ""}</td>
//                   <td className={`border border-slate-400 p-2 text-right ${acc.sisa && acc.sisa > 0 ? 'font-semibold text-blue-700' : ''}`}>
//                     {acc.sisa ? formatRupiah(acc.sisa) : ""}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* --- MODAL TAMBAH AKUN --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800">Tambah Akun Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 overflow-y-auto custom-scrollbar">
//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Kode Akun</label>
//                   <input type="text" required placeholder="Misal: 115"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                     value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value})}
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Akun</label>
//                   <input type="text" required placeholder="Misal: Bank BNI"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                     value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
//                   />
//                 </div>

//                 <div className="flex items-center gap-2 mt-2">
//                   <input type="checkbox" id="isHeader" className="w-4 h-4 text-blue-600 rounded border-gray-300"
//                     checked={formData.isHeader} onChange={(e) => setFormData({...formData, isHeader: e.target.checked})}
//                   />
//                   <label htmlFor="isHeader" className="text-sm font-medium text-slate-700 cursor-pointer">
//                     Akun Induk (Header)
//                   </label>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Pos Saldo</label>
//                     <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.pos} onChange={(e) => setFormData({...formData, pos: e.target.value})}
//                     >
//                       <option value="-">- (Netral)</option>
//                       <option value="D">D (Debit)</option>
//                       <option value="K">K (Kredit)</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Level Indentasi</label>
//                     <input type="number" min="0" max="10"
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.level} onChange={(e) => setFormData({...formData, level: parseInt(e.target.value) || 0})}
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-8 flex justify-end gap-3">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors">
//                   Batal
//                 </button>
//                 <button type="submit" disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center justify-center min-w-[100px] transition-colors">
//                   {isSaving ? <Loader2 size={16} className="animate-spin" /> : "Simpan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type FormState = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function AccountPage() {
//   const [accounts, setAccounts] = useState<AccountRow[]>([]);
//   const [grandTotalDebit, setGrandTotalDebit] = useState(0);
//   const [grandTotalKredit, setGrandTotalKredit] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Notifikasi banner
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   // Modal Tambah / Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [saving, setSaving] = useState(false);
//   const [form, setForm] = useState<FormState>({
//     code: "",
//     name: "",
//     isHeader: false,
//     pos: "-",
//     level: 0,
//   });

//   const getAuthHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchAccounts = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//       // const res = await fetch("https://backend-mpm-accounting-system.vercel.app/api/accounts", {
//         headers: getAuthHeaders(),
//       });
//       if (!res.ok) throw new Error("Gagal mengambil data Chart of Accounts");
//       const json = await res.json();
//       setAccounts(json.data || []);
//       setGrandTotalDebit(Number(json.grandTotalDebit || 0));
//       setGrandTotalKredit(Number(json.grandTotalKredit || 0));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Terjadi kesalahan",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   const openCreateModal = () => {
//     setForm({ code: "", name: "", isHeader: false, pos: "-", level: 0 });
//     setModalMode("create");
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setForm({
//       code: acc.code,
//       name: acc.name,
//       isHeader: Boolean(acc.isHeader),
//       pos: acc.pos,
//       level: acc.level,
//     });
//     setModalMode("edit");
//   };

//   const closeModal = () => {
//     setModalMode(null);
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     setFeedback(null);

//     try {
//       const isEdit = modalMode === "edit";
//       const url = isEdit
//         ? `${API_BASE}/accounts/${encodeURIComponent(form.code)}`
//         : `${API_BASE}/accounts`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: getAuthHeaders(),
//         body: JSON.stringify({
//           code: form.code.trim(),
//           name: form.name.trim(),
//           isHeader: form.isHeader,
//           pos: form.pos,
//           level: Number(form.level),
//         }),
//       });

//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || "Gagal menyimpan akun");
//       }

//       setFeedback({
//         type: "success",
//         message:
//           json.message ||
//           (isEdit ? "Akun berhasil diperbarui" : "Akun berhasil ditambahkan"),
//       });
//       closeModal();
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Gagal menyimpan akun",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       `Hapus akun [${acc.code}] ${acc.name} secara permanen?\n\nPerhatian: Akun yang sudah memiliki riwayat jurnal tidak dapat dihapus.`
//     );
//     if (!confirmed) return;

//     setFeedback(null);
//     try {
//       const res = await fetch(
//         `${API_BASE}/accounts/${encodeURIComponent(acc.code)}`,
//         {
//           method: "DELETE",
//           headers: getAuthHeaders(),
//         }
//       );
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || "Gagal menghapus akun");
//       }

//       setFeedback({
//         type: "success",
//         message: json.message || "Akun berhasil dihapus",
//       });
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Gagal menghapus akun",
//       });
//     }
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF / LAYAR ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     const reportName =
//       type === "pajak"
//         ? "CHART OF ACCOUNTS (PAJAK)"
//         : "CHART OF ACCOUNTS (INTERNAL)";
//     const isBalanced =
//       Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//     const statusText = isBalanced ? "SEIMBANG (BALANCE)" : "TIDAK SEIMBANG";
//     const statusColor = isBalanced ? "#10b981" : "#ef4444";

//     const rowsHtml = accounts
//       .map((acc) => {
//         const fw = acc.isHeader ? "font-weight:bold;" : "font-weight:normal;";
//         const indent = `${acc.level * 15}px`;
//         const debit = acc.debit && acc.debit > 0 ? formatRp(acc.debit) : "";
//         const kredit = acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : "";
//         const balColor = acc.sisa < 0 ? "#dc2626" : "#1d4ed8";
//         let balStr = "";
//         if (acc.sisa > 0) balStr = formatRp(acc.sisa);
//         else if (acc.sisa < 0) balStr = `(${formatRp(Math.abs(acc.sisa))})`;

//         return `<tr>
//           <td style="padding:6px; text-align:center; ${fw}">${acc.code}</td>
//           <td style="padding:6px; padding-left:${indent}; ${fw}">${acc.name}</td>
//           <td style="padding:6px; text-align:center;">${acc.pos}</td>
//           <td style="padding:6px; text-align:right;">${debit}</td>
//           <td style="padding:6px; text-align:right;">${kredit}</td>
//           <td style="padding:6px; text-align:right; font-weight:bold; color:${balColor};">${balStr}</td>
//         </tr>`;
//       })
//       .join("");

//     return `<!DOCTYPE html>
// <html lang="id" ${!forPrint ? 'xmlns:x="urn:schemas-microsoft-com:office:excel"' : ""}>
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Chart of Accounts</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
//     .header { text-align: center; margin-bottom: 20px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .grand-total { background-color: #1e293b; color: white; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body ${forPrint ? 'onload="window.print()"' : ""}>
//   ${forPrint ? '<button class="no-print" onclick="window.print()" style="padding:8px 14px; margin-bottom:16px; cursor:pointer;">🖨️ Cetak Dokumen</button>' : ""}
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${reportName}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th rowspan="2" style="width:80px;">CoA</th>
//         <th rowspan="2">Nama Account</th>
//         <th rowspan="2" style="width:50px;">Pos</th>
//         <th colspan="2">Saldo</th>
//         <th rowspan="2" style="width:130px;">SISA SALDO</th>
//       </tr>
//       <tr>
//         <th style="width:120px;">D</th>
//         <th style="width:120px;">K</th>
//       </tr>
//     </thead>
//     <tbody>${rowsHtml}</tbody>
//     <tfoot>
//       <tr class="grand-total">
//         <td colspan="3" style="text-align:right;">TOTAL NERACA SALDO (MUTASI DETAIL)</td>
//         <td style="text-align:right;">${formatRp(grandTotalDebit)}</td>
//         <td style="text-align:right;">${formatRp(grandTotalKredit)}</td>
//         <td style="text-align:center; color:${statusColor};">${statusText}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `CoA_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, true);
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   // --- FILTER PENCARIAN CEPAT ---
//   const filteredAccounts = accounts.filter((acc) => {
//     const q = searchQuery.trim().toLowerCase();
//     if (!q) return true;
//     return `${acc.code} ${acc.name}`.toLowerCase().includes(q);
//   });

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* NOTIFIKASI FEEDBACK */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <div className="flex items-center gap-2 text-sm">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5" />
//             ) : (
//               <AlertCircle className="w-5 h-5" />
//             )}
//             <span>{feedback.message}</span>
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

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Book className="w-7 h-7 text-blue-600" /> Chart of Accounts
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola master data akun keuangan
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* Dropdown Ekspor Laporan CoA */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Laporan CoA
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b border-slate-200"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b border-slate-200 font-bold text-xs text-purple-600 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {/* Tombol Tambah Akun */}
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition-colors flex items-center gap-2 text-sm"
//           >
//             <Plus className="w-4 h-4" /> Tambah Akun
//           </button>
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
//           <div className="text-center sm:text-left">
//             <h2 className="text-xl font-bold text-slate-800">
//               PT. MEKATATA PERKASA MAKMUR
//             </h2>
//             <p className="text-lg font-semibold mt-1 text-slate-700">
//               Chart of Account
//             </p>
//           </div>

//           {/* Pencarian Cepat */}
//           <div className="relative w-full sm:w-72">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
//               <Search className="w-4 h-4" />
//             </div>
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Cari kode atau nama akun..."
//               className="w-full pl-9 pr-8 py-2 border border-slate-300 bg-slate-50 text-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             {searchQuery && (
//               <button
//                 type="button"
//                 onClick={() => setSearchQuery("")}
//                 className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[900px]">
//           <thead className="bg-slate-200 text-slate-800">
//             <tr>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">
//                 CoA
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center">
//                 Nama Account
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-16">
//                 Pos
//               </th>
//               <th colSpan={2} className="border border-slate-400 p-2 text-center">
//                 Saldo
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-40">
//                 SISA SALDO
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">
//                 Aksi
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
//                 D
//               </th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
//                 K
//               </th>
//             </tr>
//           </thead>

//           <tbody className="text-slate-800 bg-white">
//             {loading ? (
//               <tr>
//                 <td colSpan={7} className="text-center p-8 text-slate-500 font-medium animate-pulse">
//                   Memuat data Chart of Accounts...
//                 </td>
//               </tr>
//             ) : filteredAccounts.length > 0 ? (
//               filteredAccounts.map((acc) => (
//                 <tr key={acc.code} className="hover:bg-slate-50 transition-colors">
//                   <td
//                     className={`border border-slate-400 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 p-2 ${
//                       acc.isHeader ? "font-bold text-slate-900" : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600"
//                         : "font-bold text-slate-500"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center">
//                     <div className="flex items-center justify-center gap-2">
//                       <button
//                         type="button"
//                         onClick={() => openEditModal(acc)}
//                         title="Edit Akun"
//                         className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-colors border border-transparent hover:border-blue-200 shadow-sm"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => handleDelete(acc)}
//                         title="Hapus Akun"
//                         className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={7} className="text-center p-8 text-slate-500 font-medium">
//                   {accounts.length === 0
//                     ? "Belum ada data akun. Silakan tambah data."
//                     : "Akun tidak ditemukan untuk kata kunci tersebut."}
//                 </td>
//               </tr>
//             )}
//           </tbody>

//           {/* BARIS TOTAL NERACA SALDO */}
//           {accounts.length > 0 && (
//             <tfoot className="bg-slate-800 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   TOTAL NERACA SALDO (MUTASI DETAIL)
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold tracking-wide shadow-sm">
//                       SEIMBANG (BALANCE)
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold shadow-sm"
//                       title={`Selisih: ${formatRp(selisih)}`}
//                     >
//                       TIDAK SEIMBANG
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3"></td>
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit" ? "Edit Data Akun" : "Tambah Akun CoA Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Kode Akun (CoA)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={modalMode === "edit"}
//                   value={form.code}
//                   onChange={(e) => setForm({ ...form, code: e.target.value })}
//                   placeholder="Misal: 115"
//                   className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-mono text-slate-800 bg-slate-50 read-only:bg-slate-200 read-only:text-slate-500 read-only:cursor-not-allowed"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   placeholder="Misal: Bank BNI"
//                   className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-800"
//                 />
//               </div>

//               <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
//                 <input
//                   type="checkbox"
//                   id="inputIsHeader"
//                   checked={form.isHeader}
//                   onChange={(e) => setForm({ ...form, isHeader: e.target.checked })}
//                   className="w-5 h-5 text-blue-600 bg-white border-gray-300 rounded cursor-pointer focus:ring-blue-500"
//                 />
//                 <label
//                   htmlFor="inputIsHeader"
//                   className="text-sm font-bold text-slate-700 cursor-pointer"
//                 >
//                   Jadikan Sebagai Akun Induk (Header)
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={form.pos}
//                     onChange={(e) =>
//                       setForm({ ...form, pos: e.target.value as "D" | "K" | "-" })
//                     }
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-700"
//                   >
//                     <option value="-">- (Netral)</option>
//                     <option value="D">D (Debit)</option>
//                     <option value="K">K (Kredit)</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Level Indentasi
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={form.level}
//                     onChange={(e) =>
//                       setForm({ ...form, level: Number(e.target.value) })
//                     }
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-center text-slate-700"
//                   />
//                 </div>
//               </div>

//               <div className="pt-5 flex justify-end gap-3 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />
//                   {saving ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/AccountPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type FormState = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function AccountPage() {
//   const { locale, t } = useLanguage();
//   const [accounts, setAccounts] = useState<AccountRow[]>([]);
//   const [grandTotalDebit, setGrandTotalDebit] = useState(0);
//   const [grandTotalKredit, setGrandTotalKredit] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [saving, setSaving] = useState(false);
//   const [form, setForm] = useState<FormState>({
//     code: "",
//     name: "",
//     isHeader: false,
//     pos: "-",
//     level: 0,
//   });

//   const getAuthHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchAccounts = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         headers: getAuthHeaders(),
//       });
//       if (!res.ok) throw new Error(t("account.errFetch"));
//       const json = await res.json();
//       setAccounts(json.data || []);
//       setGrandTotalDebit(Number(json.grandTotalDebit || 0));
//       setGrandTotalKredit(Number(json.grandTotalKredit || 0));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : t("account.errGeneral"),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [t]);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   const openCreateModal = () => {
//     setForm({ code: "", name: "", isHeader: false, pos: "-", level: 0 });
//     setModalMode("create");
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setForm({
//       code: acc.code,
//       name: acc.name,
//       isHeader: Boolean(acc.isHeader),
//       pos: acc.pos,
//       level: acc.level,
//     });
//     setModalMode("edit");
//   };

//   const closeModal = () => {
//     setModalMode(null);
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     setFeedback(null);

//     try {
//       const isEdit = modalMode === "edit";
//       const url = isEdit
//         ? `${API_BASE}/accounts/${encodeURIComponent(form.code)}`
//         : `${API_BASE}/accounts`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: getAuthHeaders(),
//         body: JSON.stringify({
//           code: form.code.trim(),
//           name: form.name.trim(),
//           isHeader: form.isHeader,
//           pos: form.pos,
//           level: Number(form.level),
//         }),
//       });

//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || t("account.errSave"));
//       }

//       setFeedback({
//         type: "success",
//         message:
//           json.message ||
//           (isEdit ? t("account.successUpdate") : t("account.successCreate")),
//       });
//       closeModal();
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : t("account.errSave"),
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       t("account.confirmDelete", { code: acc.code, name: acc.name })
//     );
//     if (!confirmed) return;

//     setFeedback(null);
//     try {
//       const res = await fetch(
//         `${API_BASE}/accounts/${encodeURIComponent(acc.code)}`,
//         {
//           method: "DELETE",
//           headers: getAuthHeaders(),
//         }
//       );
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || t("account.errDelete"));
//       }

//       setFeedback({
//         type: "success",
//         message: json.message || t("account.successDelete"),
//       });
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : t("account.errDelete"),
//       });
//     }
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF / LAYAR ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     const reportName =
//       type === "pajak"
//         ? "CHART OF ACCOUNTS (PAJAK)"
//         : "CHART OF ACCOUNTS (INTERNAL)";
//     const isBalanced =
//       Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//     const statusText = isBalanced
//       ? t("account.balanced")
//       : t("account.unbalanced");
//     const statusColor = isBalanced ? "#10b981" : "#ef4444";

//     const rowsHtml = accounts
//       .map((acc) => {
//         const fw = acc.isHeader ? "font-weight:bold;" : "font-weight:normal;";
//         const indent = `${acc.level * 15}px`;
//         const debit = acc.debit && acc.debit > 0 ? formatRp(acc.debit) : "";
//         const kredit = acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : "";
//         const balColor = acc.sisa < 0 ? "#dc2626" : "#1d4ed8";
//         let balStr = "";
//         if (acc.sisa > 0) balStr = formatRp(acc.sisa);
//         else if (acc.sisa < 0) balStr = `(${formatRp(Math.abs(acc.sisa))})`;

//         return `<tr>
//           <td style="padding:6px; text-align:center; ${fw}">${acc.code}</td>
//           <td style="padding:6px; padding-left:${indent}; ${fw}">${acc.name}</td>
//           <td style="padding:6px; text-align:center;">${acc.pos}</td>
//           <td style="padding:6px; text-align:right;">${debit}</td>
//           <td style="padding:6px; text-align:right;">${kredit}</td>
//           <td style="padding:6px; text-align:right; font-weight:bold; color:${balColor};">${balStr}</td>
//         </tr>`;
//       })
//       .join("");

//     return `<!DOCTYPE html>
// <html lang="${locale}" ${!forPrint ? 'xmlns:x="urn:schemas-microsoft-com:office:excel"' : ""}>
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Chart of Accounts</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
//     .header { text-align: center; margin-bottom: 20px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .grand-total { background-color: #1e293b; color: white; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body ${forPrint ? 'onload="window.print()"' : ""}>
//   ${forPrint ? '<button class="no-print" onclick="window.print()" style="padding:8px 14px; margin-bottom:16px; cursor:pointer;">🖨️ Cetak Dokumen</button>' : ""}
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${reportName}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th rowspan="2" style="width:80px;">${t("account.colCoa")}</th>
//         <th rowspan="2">${t("account.colName")}</th>
//         <th rowspan="2" style="width:50px;">${t("account.colPos")}</th>
//         <th colspan="2">${t("account.colBalance")}</th>
//         <th rowspan="2" style="width:130px;">${t("account.colRemaining")}</th>
//       </tr>
//       <tr>
//         <th style="width:120px;">D</th>
//         <th style="width:120px;">K</th>
//       </tr>
//     </thead>
//     <tbody>${rowsHtml}</tbody>
//     <tfoot>
//       <tr class="grand-total">
//         <td colspan="3" style="text-align:right;">${t("account.totalTrialBalance")}</td>
//         <td style="text-align:right;">${formatRp(grandTotalDebit)}</td>
//         <td style="text-align:right;">${formatRp(grandTotalKredit)}</td>
//         <td style="text-align:center; color:${statusColor};">${statusText}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], {
//       type: "application/vnd.ms-excel;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `CoA_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, true);
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   const filteredAccounts = accounts.filter((acc) => {
//     const q = searchQuery.trim().toLowerCase();
//     if (!q) return true;
//     return `${acc.code} ${acc.name}`.toLowerCase().includes(q);
//   });

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* NOTIFIKASI FEEDBACK */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <div className="flex items-center gap-2 text-sm">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5" />
//             ) : (
//               <AlertCircle className="w-5 h-5" />
//             )}
//             <span>{feedback.message}</span>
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

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Book className="w-7 h-7 text-blue-600" /> {t("account.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("account.subtitle")}</p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* Dropdown Ekspor Laporan CoA */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> {t("account.exportBtn")}
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase">
//                 {t("expense.internalReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 {t("product.downloadXls")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b border-slate-200"
//               >
//                 {t("expense.printPdf")}
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b border-slate-200 font-bold text-xs text-purple-600 uppercase">
//                 {t("expense.taxReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 {t("product.downloadXls")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 {t("expense.printPdf")}
//               </button>
//             </div>
//           </div>

//           {/* Tombol Tambah Akun */}
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition-colors flex items-center gap-2 text-sm"
//           >
//             <Plus className="w-4 h-4" /> {t("account.addBtn")}
//           </button>
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
//           <div className="text-center sm:text-left">
//             <h2 className="text-xl font-bold text-slate-800">
//               PT. MEKATATA PERKASA MAKMUR
//             </h2>
//             <p className="text-lg font-semibold mt-1 text-slate-700">
//               {t("account.tableSubtitle")}
//             </p>
//           </div>

//           {/* Pencarian Cepat */}
//           <div className="relative w-full sm:w-72">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
//               <Search className="w-4 h-4" />
//             </div>
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder={t("account.searchPlaceholder")}
//               className="w-full pl-9 pr-8 py-2 border border-slate-300 bg-slate-50 text-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             {searchQuery && (
//               <button
//                 type="button"
//                 onClick={() => setSearchQuery("")}
//                 className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[900px]">
//           <thead className="bg-slate-200 text-slate-800">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 p-2 text-center w-24"
//               >
//                 {t("account.colCoa")}
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 p-2 text-center"
//               >
//                 {t("account.colName")}
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 p-2 text-center w-16"
//               >
//                 {t("account.colPos")}
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 p-2 text-center"
//               >
//                 {t("account.colBalance")}
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 p-2 text-center w-40"
//               >
//                 {t("account.colRemaining")}
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 p-2 text-center w-24"
//               >
//                 {t("account.colAction")}
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
//                 D
//               </th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
//                 K
//               </th>
//             </tr>
//           </thead>

//           <tbody className="text-slate-800 bg-white">
//             {loading ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 font-medium animate-pulse"
//                 >
//                   {t("account.loading")}
//                 </td>
//               </tr>
//             ) : filteredAccounts.length > 0 ? (
//               filteredAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   className="hover:bg-slate-50 transition-colors"
//                 >
//                   <td
//                     className={`border border-slate-400 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 p-2 ${
//                       acc.isHeader ? "font-bold text-slate-900" : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600"
//                         : "font-bold text-slate-500"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center">
//                     <div className="flex items-center justify-center gap-2">
//                       <button
//                         type="button"
//                         onClick={() => openEditModal(acc)}
//                         title={t("account.editTitle")}
//                         className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-colors border border-transparent hover:border-blue-200 shadow-sm"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => handleDelete(acc)}
//                         title={t("account.deleteTitle")}
//                         className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 font-medium"
//                 >
//                   {accounts.length === 0
//                     ? t("account.empty")
//                     : t("account.notFound")}
//                 </td>
//               </tr>
//             )}
//           </tbody>

//           {/* BARIS TOTAL NERACA SALDO */}
//           {accounts.length > 0 && (
//             <tfoot className="bg-slate-800 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   {t("account.totalTrialBalance")}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold tracking-wide shadow-sm">
//                       {t("account.balanced")}
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold shadow-sm"
//                       title={t("account.diffTooltip", {
//                         amount: formatRp(selisih),
//                       })}
//                     >
//                       {t("account.unbalanced")}
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3"></td>
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? t("account.modalEditTitle")
//                   : t("account.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="p-6 overflow-y-auto space-y-5"
//             >
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("account.codeLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={modalMode === "edit"}
//                   value={form.code}
//                   onChange={(e) => setForm({ ...form, code: e.target.value })}
//                   placeholder={t("account.codePlaceholder")}
//                   className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-mono text-slate-800 bg-slate-50 read-only:bg-slate-200 read-only:text-slate-500 read-only:cursor-not-allowed"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("account.nameLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   placeholder={t("account.namePlaceholder")}
//                   className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-800"
//                 />
//               </div>

//               <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
//                 <input
//                   type="checkbox"
//                   id="inputIsHeader"
//                   checked={form.isHeader}
//                   onChange={(e) =>
//                     setForm({ ...form, isHeader: e.target.checked })
//                   }
//                   className="w-5 h-5 text-blue-600 bg-white border-gray-300 rounded cursor-pointer focus:ring-blue-500"
//                 />
//                 <label
//                   htmlFor="inputIsHeader"
//                   className="text-sm font-bold text-slate-700 cursor-pointer"
//                 >
//                   {t("account.isHeaderLabel")}
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("account.posLabel")}
//                   </label>
//                   <select
//                     value={form.pos}
//                     onChange={(e) =>
//                       setForm({
//                         ...form,
//                         pos: e.target.value as "D" | "K" | "-",
//                       })
//                     }
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-700"
//                   >
//                     <option value="-">{t("expense.posNeutral")}</option>
//                     <option value="D">{t("expense.posDebit")}</option>
//                     <option value="K">{t("expense.posCredit")}</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("account.levelLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={form.level}
//                     onChange={(e) =>
//                       setForm({ ...form, level: Number(e.target.value) })
//                     }
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-center text-slate-700"
//                   />
//                 </div>
//               </div>

//               <div className="pt-5 flex justify-end gap-3 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />
//                   {saving ? t("expense.saving") : t("account.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function AccountPage() {
//   const [accounts, setAccounts] = useState<AccountRow[]>([]);
//   const [grandTotalDebit, setGrandTotalDebit] = useState(0);
//   const [grandTotalKredit, setGrandTotalKredit] = useState(0);
//   const [permissions, setPermissions] = useState({
//     can_create: true,
//     can_update: true,
//     can_delete: true,
//   });

//   const [searchQuery, setSearchQuery] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit
//   const [showModal, setShowModal] = useState(false);
//   const [editingCode, setEditingCode] = useState<string | null>(null);
//   const [formCode, setFormCode] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formIsHeader, setFormIsHeader] = useState(false);
//   const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
//   const [formLevel, setFormLevel] = useState<number>(0);

//   // Print Preview Overlay (Pengganti export_print.blade.php)
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchAccounts = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/accounts");
//       const d = res.data?.data;
//       setAccounts(d?.accounts ?? []);
//       setGrandTotalDebit(Number(d?.grandTotalDebit ?? 0));
//       setGrandTotalKredit(Number(d?.grandTotalKredit ?? 0));
//       if (d?.permissions) setPermissions(d.permissions);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data Chart of Accounts."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   const openCreateModal = () => {
//     setEditingCode(null);
//     setFormCode("");
//     setFormName("");
//     setFormIsHeader(false);
//     setFormPos("-");
//     setFormLevel(0);
//     setShowModal(true);
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setEditingCode(acc.code);
//     setFormCode(acc.code);
//     setFormName(acc.name);
//     setFormIsHeader(Boolean(acc.isHeader));
//     setFormPos(acc.pos);
//     setFormLevel(acc.level);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = editingCode
//         ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           })
//         : await api.post("/accounts", {
//             code: formCode.trim(),
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil disimpan.",
//       });
//       setShowModal(false);
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan akun CoA."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       `Hapus Akun [${acc.code}] ${acc.name} secara permanen?\nPastikan belum ada transaksi Buku Besar yang menggunakan akun ini.`
//     );
//     if (!confirmed) return;

//     setFeedback(null);
//     try {
//       const res = await api.delete(
//         `/accounts/${encodeURIComponent(acc.code)}`
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil dihapus.",
//       });
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus akun CoA."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `CoA_${type}.xls`;
//         a.click();
//       } else {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "json" },
//         });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan CoA."),
//       });
//     }
//   };

//   const normalizedQuery = searchQuery.trim().toLowerCase();
//   const filteredAccounts = normalizedQuery
//     ? accounts.filter((acc) =>
//         `${acc.code} ${acc.name}`.toLowerCase().includes(normalizedQuery)
//       )
//     : accounts;

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative">
//       {/* FEEDBACK */}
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
//             <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Chart
//             of Accounts
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola master data akun keuangan
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Laporan CoA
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center"
//             >
//               <Plus className="w-4 h-4" /> Tambah Akun
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto print:hidden">
//         <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
//           <div className="text-center sm:text-left">
//             <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//               PT. BERLIAN MANDIRI PERKASA
//             </h2>
//             <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
//               Chart of Account
//             </p>
//           </div>

//           {/* PENCARIAN CEPAT */}
//           <div className="relative w-full sm:w-72">
//             <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Cari kode atau nama akun..."
//               className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             {searchQuery && (
//               <button
//                 type="button"
//                 onClick={() => setSearchQuery("")}
//                 className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[900px]">
//           <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24"
//               >
//                 CoA
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 Nama Account
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-16"
//               >
//                 Pos
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 Saldo
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-40"
//               >
//                 SISA SALDO
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24"
//               >
//                 Aksi
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36 bg-slate-100 dark:bg-slate-700">
//                 D
//               </th>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36 bg-slate-100 dark:bg-slate-700">
//                 K
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               Array.from({ length: 8 }).map((_, i) => (
//                 <tr key={i} className="animate-pulse">
//                   {Array.from({ length: 7 }).map((__, c) => (
//                     <td
//                       key={c}
//                       className="border border-slate-300 dark:border-slate-600 p-2.5"
//                     >
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : accounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 font-medium"
//                 >
//                   Belum ada data akun. Silakan tambah data.
//                 </td>
//               </tr>
//             ) : filteredAccounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 font-medium"
//                 >
//                   Akun tidak ditemukan untuk kata kunci &quot;{searchQuery}
//                   &quot;.
//                 </td>
//               </tr>
//             ) : (
//               filteredAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader
//                         ? "font-bold text-slate-900 dark:text-white"
//                         : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700 dark:text-blue-400"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600 dark:text-red-400"
//                         : "font-bold"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1.5">
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg"
//                           title="Edit Akun"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg"
//                           title="Hapus Akun"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//           {/* FOOTER TOTAL NERACA SALDO */}
//           {!loading && accounts.length > 0 && (
//             <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   TOTAL NERACA SALDO (MUTASI DETAIL)
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
//                       SEIMBANG (BALANCE)
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
//                       title={`Selisih: ${formatRp(selisih)}`}
//                     >
//                       TIDAK SEIMBANG
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3" />
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingCode ? "Edit Data Akun" : "Tambah Akun CoA Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Kode Akun (CoA)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={Boolean(editingCode)}
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder="Misal: 115"
//                   className={`w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-mono ${
//                     editingCode
//                       ? "bg-slate-200 dark:bg-slate-600 text-slate-500 cursor-not-allowed"
//                       : "bg-slate-50 dark:bg-slate-700"
//                   }`}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Misal: Bank BNI"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-3 font-bold"
//                 />
//               </div>

//               <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formIsHeader}
//                   onChange={(e) => setFormIsHeader(e.target.checked)}
//                   className="w-5 h-5 text-blue-600 rounded cursor-pointer"
//                 />
//                 <span className="text-sm font-bold">
//                   Jadikan Sebagai Akun Induk (Header)
//                 </span>
//               </label>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={formPos}
//                     onChange={(e) =>
//                       setFormPos(e.target.value as "-" | "D" | "K")
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-3 font-bold"
//                   >
//                     <option value="-">- (Netral)</option>
//                     <option value="D">D (Debit)</option>
//                     <option value="K">K (Kredit)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Level Indentasi
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={formLevel}
//                     onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-3 font-bold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW COA (Pengganti accounts/export_print.blade.php) */}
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
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-20"
//                     >
//                       CoA
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center"
//                     >
//                       Nama Account
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-12"
//                     >
//                       Pos
//                     </th>
//                     <th
//                       colSpan={2}
//                       className="border border-slate-800 p-1.5 text-center"
//                     >
//                       Saldo
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-32"
//                     >
//                       SISA SALDO
//                     </th>
//                   </tr>
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center w-28">
//                       D
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center w-28">
//                       K
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.accounts.map((acc) => (
//                     <tr key={acc.code}>
//                       <td
//                         className={`border border-slate-800 p-1.5 text-center ${
//                           acc.isHeader ? "font-bold" : ""
//                         }`}
//                       >
//                         {acc.code}
//                       </td>
//                       <td
//                         className={`border border-slate-800 p-1.5 ${
//                           acc.isHeader ? "font-bold" : ""
//                         }`}
//                         style={{ paddingLeft: `${acc.level * 15 + 6}px` }}
//                       >
//                         {acc.name}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {acc.pos}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {acc.debit ? formatRp(acc.debit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {acc.kredit ? formatRp(acc.kredit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right font-bold">
//                         {acc.sisa > 0 ? (
//                           <span className="text-blue-600">
//                             {formatRp(acc.sisa)}
//                           </span>
//                         ) : acc.sisa < 0 ? (
//                           <span className="text-red-600">
//                             ({formatRp(Math.abs(acc.sisa))})
//                           </span>
//                         ) : (
//                           ""
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot>
//                   {(() => {
//                     const bal =
//                       Math.round(printData.grandTotalDebit * 100) ===
//                       Math.round(printData.grandTotalKredit * 100);
//                     return (
//                       <tr className="bg-slate-800 text-white font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-800 p-2 text-right"
//                         >
//                           TOTAL NERACA SALDO (MUTASI DETAIL)
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(printData.grandTotalDebit)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(printData.grandTotalKredit)}
//                         </td>
//                         <td
//                           className={`border border-slate-800 p-2 text-center ${
//                             bal ? "text-emerald-400" : "text-red-400"
//                           }`}
//                         >
//                           {bal ? "SEIMBANG (BALANCE)" : "TIDAK SEIMBANG"}
//                         </td>
//                       </tr>
//                     );
//                   })()}
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
// };

// type AccountPageCache = {
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// const CACHE_KEY = "bmp_accounts_coa_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function AccountPage() {
//   const initialCacheRef = useRef<AccountPageCache | null>(
//     readSwrCache<AccountPageCache>(CACHE_KEY)
//   );

//   const [accounts, setAccounts] = useState<AccountRow[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [grandTotalDebit, setGrandTotalDebit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalDebit ?? 0
//   );
//   const [grandTotalKredit, setGrandTotalKredit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalKredit ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [searchQuery, setSearchQuery] = useState("");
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
//   const [editingCode, setEditingCode] = useState<string | null>(null);
//   const [formCode, setFormCode] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formIsHeader, setFormIsHeader] = useState(false);
//   const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
//   const [formLevel, setFormLevel] = useState<number>(0);

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchAccounts = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/accounts", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AccountPageCache = {
//         accounts: d?.accounts ?? [],
//         grandTotalDebit: Number(d?.grandTotalDebit ?? 0),
//         grandTotalKredit: Number(d?.grandTotalKredit ?? 0),
//         permissions: d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         },
//       };

//       setAccounts(fresh.accounts);
//       setGrandTotalDebit(fresh.grandTotalDebit);
//       setGrandTotalKredit(fresh.grandTotalKredit);
//       setPermissions(fresh.permissions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data Chart of Accounts."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts(false);

//     const handleUpdated = () => fetchAccounts(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAccounts]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix("bmp_accounts_");
//     clearSwrCacheByPrefix("bmp_journals_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_fixed_assets_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_sales_");
//   };

//   const openCreateModal = () => {
//     setEditingCode(null);
//     setFormCode("");
//     setFormName("");
//     setFormIsHeader(false);
//     setFormPos("-");
//     setFormLevel(0);
//     setShowModal(true);
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setEditingCode(acc.code);
//     setFormCode(acc.code);
//     setFormName(acc.name);
//     setFormIsHeader(Boolean(acc.isHeader));
//     setFormPos(acc.pos);
//     setFormLevel(acc.level);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = editingCode
//         ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           })
//         : await api.post("/accounts", {
//             code: formCode.trim(),
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil disimpan.",
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan akun CoA."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika akun masih punya riwayat jurnal)
//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       `Hapus Akun [${acc.code}] ${acc.name} secara permanen?\nPastikan belum ada transaksi Buku Besar yang menggunakan akun ini.`
//     );
//     if (!confirmed) return;

//     const prevAccounts = accounts;
//     const nextAccounts = accounts.filter((a) => a.code !== acc.code);

//     setFeedback(null);
//     setAccounts(nextAccounts);
//     writeSwrCache(CACHE_KEY, {
//       accounts: nextAccounts,
//       grandTotalDebit,
//       grandTotalKredit,
//       permissions,
//     });

//     try {
//       const res = await api.delete(
//         `/accounts/${encodeURIComponent(acc.code)}`
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       writeSwrCache(CACHE_KEY, {
//         accounts: nextAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setAccounts(prevAccounts);
//       writeSwrCache(CACHE_KEY, {
//         accounts: prevAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus akun CoA."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `CoA_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "json" },
//         });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan CoA."),
//       });
//     }
//   };

//   const filteredAccounts = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();
//     if (!q) return accounts;
//     return accounts.filter((acc) =>
//       `${acc.code} ${acc.name}`.toLowerCase().includes(q)
//     );
//   }, [accounts, searchQuery]);

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//             <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Chart
//             of Accounts
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola master data akun keuangan
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Laporan CoA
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Tambah Akun
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto print:hidden transition-colors">
//         <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
//           <div className="text-center sm:text-left">
//             <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//               PT. BERLIAN MANDIRI PERKASA
//             </h2>
//             <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
//               Chart of Account
//             </p>
//           </div>

//           {/* PENCARIAN CEPAT */}
//           <div className="relative w-full sm:w-72">
//             <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Cari kode atau nama akun..."
//               className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             {searchQuery && (
//               <button
//                 type="button"
//                 onClick={() => setSearchQuery("")}
//                 className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[900px]">
//           <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24"
//               >
//                 CoA
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 Nama Account
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-16"
//               >
//                 Pos
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 Saldo
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-40"
//               >
//                 SISA SALDO
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24"
//               >
//                 Aksi
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36 bg-slate-100 dark:bg-slate-700">
//                 D
//               </th>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 text-center w-36 bg-slate-100 dark:bg-slate-700">
//                 K
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               Array.from({ length: 8 }).map((_, i) => (
//                 <tr key={i} className="animate-pulse">
//                   {Array.from({ length: 7 }).map((__, c) => (
//                     <td
//                       key={c}
//                       className="border border-slate-300 dark:border-slate-600 p-2.5"
//                     >
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : accounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   Belum ada data akun. Silakan tambah data.
//                 </td>
//               </tr>
//             ) : filteredAccounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   Akun tidak ditemukan untuk kata kunci &quot;{searchQuery}
//                   &quot;.
//                 </td>
//               </tr>
//             ) : (
//               filteredAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader
//                         ? "font-bold text-slate-900 dark:text-white"
//                         : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700 dark:text-blue-400"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600 dark:text-red-400"
//                         : "font-bold"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1.5">
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Edit Akun"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           title="Hapus Akun"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//           {/* FOOTER TOTAL NERACA SALDO */}
//           {!loading && accounts.length > 0 && (
//             <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   TOTAL NERACA SALDO (MUTASI DETAIL)
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
//                       SEIMBANG (BALANCE)
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
//                       title={`Selisih: ${formatRp(selisih)}`}
//                     >
//                       TIDAK SEIMBANG
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3" />
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingCode ? "Edit Data Akun" : "Tambah Akun CoA Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun (CoA)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={Boolean(editingCode)}
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder="Misal: 115"
//                   className={`w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-mono outline-none focus:ring-2 focus:ring-blue-500 ${
//                     editingCode
//                       ? "bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-300 cursor-not-allowed"
//                       : "bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
//                   }`}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Misal: Bank BNI"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formIsHeader}
//                   onChange={(e) => setFormIsHeader(e.target.checked)}
//                   className="w-5 h-5 text-blue-600 rounded cursor-pointer"
//                 />
//                 <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                   Jadikan Sebagai Akun Induk (Header)
//                 </span>
//               </label>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={formPos}
//                     onChange={(e) =>
//                       setFormPos(e.target.value as "-" | "D" | "K")
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">- (Netral)</option>
//                     <option value="D">D (Debit)</option>
//                     <option value="K">K (Kredit)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Level Indentasi
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={formLevel}
//                     onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW COA */}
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
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-20"
//                     >
//                       CoA
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center"
//                     >
//                       Nama Account
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-12"
//                     >
//                       Pos
//                     </th>
//                     <th
//                       colSpan={2}
//                       className="border border-slate-800 p-1.5 text-center"
//                     >
//                       Saldo
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-32"
//                     >
//                       SISA SALDO
//                     </th>
//                   </tr>
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center w-28">
//                       D
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center w-28">
//                       K
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.accounts.map((acc) => (
//                     <tr key={acc.code}>
//                       <td
//                         className={`border border-slate-800 p-1.5 text-center ${
//                           acc.isHeader ? "font-bold" : ""
//                         }`}
//                       >
//                         {acc.code}
//                       </td>
//                       <td
//                         className={`border border-slate-800 p-1.5 ${
//                           acc.isHeader ? "font-bold" : ""
//                         }`}
//                         style={{ paddingLeft: `${acc.level * 15 + 6}px` }}
//                       >
//                         {acc.name}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {acc.pos}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {acc.debit ? formatRp(acc.debit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {acc.kredit ? formatRp(acc.kredit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right font-bold">
//                         {acc.sisa > 0 ? (
//                           <span className="text-blue-600">
//                             {formatRp(acc.sisa)}
//                           </span>
//                         ) : acc.sisa < 0 ? (
//                           <span className="text-red-600">
//                             ({formatRp(Math.abs(acc.sisa))})
//                           </span>
//                         ) : (
//                           ""
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot>
//                   {(() => {
//                     const bal =
//                       Math.round(printData.grandTotalDebit * 100) ===
//                       Math.round(printData.grandTotalKredit * 100);
//                     return (
//                       <tr className="bg-slate-800 text-white font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-800 p-2 text-right"
//                         >
//                           TOTAL NERACA SALDO (MUTASI DETAIL)
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(printData.grandTotalDebit)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(printData.grandTotalKredit)}
//                         </td>
//                         <td
//                           className={`border border-slate-800 p-2 text-center ${
//                             bal ? "text-emerald-400" : "text-red-400"
//                           }`}
//                         >
//                           {bal ? "SEIMBANG (BALANCE)" : "TIDAK SEIMBANG"}
//                         </td>
//                       </tr>
//                     );
//                   })()}
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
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
// } from "../components/TableColumnTools";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
// };

// type AccountPageCache = {
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type AccTextCol = "code" | "name" | "pos";
// type AccSortCol = AccTextCol | "debit" | "kredit" | "sisa";

// const ACC_TEXT_COLS: readonly AccTextCol[] = ["code", "name", "pos"];

// const ACC_COL_LABELS: Record<AccSortCol, string> = {
//   code: "CoA",
//   name: "Nama Account",
//   pos: "Pos",
//   debit: "Saldo D",
//   kredit: "Saldo K",
//   sisa: "SISA SALDO",
// };

// const CACHE_KEY = "bmp_accounts_coa_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function AccountPage() {
//   const initialCacheRef = useRef<AccountPageCache | null>(
//     readSwrCache<AccountPageCache>(CACHE_KEY)
//   );

//   const [accounts, setAccounts] = useState<AccountRow[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [grandTotalDebit, setGrandTotalDebit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalDebit ?? 0
//   );
//   const [grandTotalKredit, setGrandTotalKredit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalKredit ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   // Real-time 0ms Search & Per-Column Filter/Sort
//   const [searchQuery, setSearchQuery] = useState("");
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
//   } = useTableColumnControls<AccTextCol, AccSortCol>(ACC_TEXT_COLS);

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
//   const [editingCode, setEditingCode] = useState<string | null>(null);
//   const [formCode, setFormCode] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formIsHeader, setFormIsHeader] = useState(false);
//   const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
//   const [formLevel, setFormLevel] = useState<number>(0);

//   // Print Preview Overlay
//   const [printData, setPrintData] = useState<ExportPrintPayload | null>(null);

//   const fetchAccounts = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/accounts", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AccountPageCache = {
//         accounts: d?.accounts ?? [],
//         grandTotalDebit: Number(d?.grandTotalDebit ?? 0),
//         grandTotalKredit: Number(d?.grandTotalKredit ?? 0),
//         permissions: d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         },
//       };

//       setAccounts(fresh.accounts);
//       setGrandTotalDebit(fresh.grandTotalDebit);
//       setGrandTotalKredit(fresh.grandTotalKredit);
//       setPermissions(fresh.permissions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data Chart of Accounts."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts(false);

//     const handleUpdated = () => fetchAccounts(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAccounts]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix("bmp_accounts_");
//     clearSwrCacheByPrefix("bmp_journals_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_fixed_assets_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_sales_");
//   };

//   const extractTextCol = useCallback(
//     (acc: AccountRow, col: AccTextCol): string => String(acc[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(accounts, ACC_TEXT_COLS, extractTextCol),
//     [accounts, extractTextCol]
//   );

//   const displayedAccounts = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     const filtered = accounts.filter((acc) => {
//       if (q !== "") {
//         const haystack = `${acc.code} ${acc.name} ${acc.pos}`.toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(acc.code, columnFilters.code)) return false;
//       if (!matchesTextColumnFilter(acc.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(acc.pos, columnFilters.pos)) return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "debit" || key === "kredit" || key === "sisa") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [accounts, searchQuery, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     searchQuery.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const openCreateModal = () => {
//     setEditingCode(null);
//     setFormCode("");
//     setFormName("");
//     setFormIsHeader(false);
//     setFormPos("-");
//     setFormLevel(0);
//     setShowModal(true);
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setEditingCode(acc.code);
//     setFormCode(acc.code);
//     setFormName(acc.name);
//     setFormIsHeader(Boolean(acc.isHeader));
//     setFormPos(acc.pos);
//     setFormLevel(acc.level);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = editingCode
//         ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           })
//         : await api.post("/accounts", {
//             code: formCode.trim(),
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil disimpan.",
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan akun CoA."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika akun masih punya riwayat jurnal)
//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       `Hapus Akun [${acc.code}] ${acc.name} secara permanen?\nPastikan belum ada transaksi Buku Besar yang menggunakan akun ini.`
//     );
//     if (!confirmed) return;

//     const prevAccounts = accounts;
//     const nextAccounts = accounts.filter((a) => a.code !== acc.code);

//     setFeedback(null);
//     setAccounts(nextAccounts);
//     writeSwrCache(CACHE_KEY, {
//       accounts: nextAccounts,
//       grandTotalDebit,
//       grandTotalKredit,
//       permissions,
//     });

//     try {
//       const res = await api.delete(
//         `/accounts/${encodeURIComponent(acc.code)}`
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       writeSwrCache(CACHE_KEY, {
//         accounts: nextAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setAccounts(prevAccounts);
//       writeSwrCache(CACHE_KEY, {
//         accounts: prevAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus akun CoA."),
//       });
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `CoA_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "json" },
//         });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan CoA."),
//       });
//     }
//   };

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//             <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Chart
//             of Accounts
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola master data akun keuangan
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Laporan CoA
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Tambah Akun
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto print:hidden transition-colors">
//         <div className="mb-4 space-y-3">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             <div className="text-center sm:text-left">
//               <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//                 PT. BERLIAN MANDIRI PERKASA
//               </h2>
//               <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
//                 Chart of Account
//               </p>
//             </div>

//             {/* PENCARIAN REAL-TIME 0ms */}
//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-80">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Cari kode, nama akun, atau pos (real-time)..."
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 {searchQuery && (
//                   <button
//                     type="button"
//                     onClick={() => setSearchQuery("")}
//                     className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearchQuery("");
//                     resetAllColumnControls();
//                   }}
//                   className="px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> Reset
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {displayedAccounts.length}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {accounts.length}
//                 </b>{" "}
//                 akun
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {ACC_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {ACC_COL_LABELS[col]}:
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
//                       Urut: {ACC_COL_LABELS[sortConfig.key]} (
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

//         <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[920px]">
//           <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-28"
//               >
//                 <TextColumnHeader
//                   label="CoA"
//                   colKey="code"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.code}
//                   isOpen={openFilterCol?.key === "code"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2"
//               >
//                 <TextColumnHeader
//                   label="Nama Account"
//                   colKey="name"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.name}
//                   isOpen={openFilterCol?.key === "name"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-24"
//               >
//                 <TextColumnHeader
//                   label="Pos"
//                   colKey="pos"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.pos}
//                   isOpen={openFilterCol?.key === "pos"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 Saldo
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-40"
//               >
//                 <NumericColumnHeader
//                   label="SISA SALDO"
//                   colKey="sisa"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24"
//               >
//                 Aksi
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="D"
//                   colKey="debit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="K"
//                   colKey="kredit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               Array.from({ length: 8 }).map((_, i) => (
//                 <tr key={i} className="animate-pulse">
//                   {Array.from({ length: 7 }).map((__, c) => (
//                     <td
//                       key={c}
//                       className="border border-slate-300 dark:border-slate-600 p-2.5"
//                     >
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : accounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   Belum ada data akun. Silakan tambah data.
//                 </td>
//               </tr>
//             ) : displayedAccounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   Tidak ada akun yang cocok dengan pencarian atau filter kolom.
//                 </td>
//               </tr>
//             ) : (
//               displayedAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader
//                         ? "font-bold text-slate-900 dark:text-white"
//                         : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700 dark:text-blue-400"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600 dark:text-red-400"
//                         : "font-bold"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1.5">
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Edit Akun"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           title="Hapus Akun"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//           {/* FOOTER TOTAL NERACA SALDO */}
//           {!loading && accounts.length > 0 && (
//             <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   TOTAL NERACA SALDO (MUTASI DETAIL)
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
//                       SEIMBANG (BALANCE)
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
//                       title={`Selisih: ${formatRp(selisih)}`}
//                     >
//                       TIDAK SEIMBANG
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3" />
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={ACC_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingCode ? "Edit Data Akun" : "Tambah Akun CoA Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun (CoA)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={Boolean(editingCode)}
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder="Misal: 115"
//                   className={`w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-mono outline-none focus:ring-2 focus:ring-blue-500 ${
//                     editingCode
//                       ? "bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-300 cursor-not-allowed"
//                       : "bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
//                   }`}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Misal: Bank BNI"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formIsHeader}
//                   onChange={(e) => setFormIsHeader(e.target.checked)}
//                   className="w-5 h-5 text-blue-600 rounded cursor-pointer"
//                 />
//                 <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                   Jadikan Sebagai Akun Induk (Header)
//                 </span>
//               </label>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={formPos}
//                     onChange={(e) =>
//                       setFormPos(e.target.value as "-" | "D" | "K")
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">- (Netral)</option>
//                     <option value="D">D (Debit)</option>
//                     <option value="K">K (Kredit)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Level Indentasi
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={formLevel}
//                     onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW COA */}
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
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-20"
//                     >
//                       CoA
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center"
//                     >
//                       Nama Account
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-12"
//                     >
//                       Pos
//                     </th>
//                     <th
//                       colSpan={2}
//                       className="border border-slate-800 p-1.5 text-center"
//                     >
//                       Saldo
//                     </th>
//                     <th
//                       rowSpan={2}
//                       className="border border-slate-800 p-1.5 text-center w-32"
//                     >
//                       SISA SALDO
//                     </th>
//                   </tr>
//                   <tr>
//                     <th className="border border-slate-800 p-1.5 text-center w-28">
//                       D
//                     </th>
//                     <th className="border border-slate-800 p-1.5 text-center w-28">
//                       K
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {printData.accounts.map((acc) => (
//                     <tr key={acc.code}>
//                       <td
//                         className={`border border-slate-800 p-1.5 text-center ${
//                           acc.isHeader ? "font-bold" : ""
//                         }`}
//                       >
//                         {acc.code}
//                       </td>
//                       <td
//                         className={`border border-slate-800 p-1.5 ${
//                           acc.isHeader ? "font-bold" : ""
//                         }`}
//                         style={{ paddingLeft: `${acc.level * 15 + 6}px` }}
//                       >
//                         {acc.name}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-center">
//                         {acc.pos}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {acc.debit ? formatRp(acc.debit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right">
//                         {acc.kredit ? formatRp(acc.kredit) : ""}
//                       </td>
//                       <td className="border border-slate-800 p-1.5 text-right font-bold">
//                         {acc.sisa > 0 ? (
//                           <span className="text-blue-600">
//                             {formatRp(acc.sisa)}
//                           </span>
//                         ) : acc.sisa < 0 ? (
//                           <span className="text-red-600">
//                             ({formatRp(Math.abs(acc.sisa))})
//                           </span>
//                         ) : (
//                           ""
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot>
//                   {(() => {
//                     const bal =
//                       Math.round(printData.grandTotalDebit * 100) ===
//                       Math.round(printData.grandTotalKredit * 100);
//                     return (
//                       <tr className="bg-slate-800 text-white font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-800 p-2 text-right"
//                         >
//                           TOTAL NERACA SALDO (MUTASI DETAIL)
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(printData.grandTotalDebit)}
//                         </td>
//                         <td className="border border-slate-800 p-2 text-right">
//                           {formatRp(printData.grandTotalKredit)}
//                         </td>
//                         <td
//                           className={`border border-slate-800 p-2 text-center ${
//                             bal ? "text-emerald-400" : "text-red-400"
//                           }`}
//                         >
//                           {bal ? "SEIMBANG (BALANCE)" : "TIDAK SEIMBANG"}
//                         </td>
//                       </tr>
//                     );
//                   })()}
//                 </tfoot>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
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
// } from "../components/TableColumnTools";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
// };

// type AccountPageCache = {
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type AccTextCol = "code" | "name" | "pos";
// type AccSortCol = AccTextCol | "debit" | "kredit" | "sisa";

// const ACC_TEXT_COLS: readonly AccTextCol[] = ["code", "name", "pos"];

// const ACC_COL_LABELS: Record<AccSortCol, string> = {
//   code: "CoA",
//   name: "Nama Account",
//   pos: "Pos",
//   debit: "Saldo D",
//   kredit: "Saldo K",
//   sisa: "SISA SALDO",
// };

// const CACHE_KEY = "bmp_accounts_coa_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildCoaReportHtml = (data: ExportPrintPayload): string => {
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const isBal =
//     Math.round(Number(data.grandTotalDebit ?? 0) * 100) ===
//     Math.round(Number(data.grandTotalKredit ?? 0) * 100);

//   const rowsHtml =
//     data.accounts.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px;">Belum ada data akun.</td></tr>`
//       : data.accounts
//           .map((acc) => {
//             const debitVal = Number(acc.debit ?? 0);
//             const kreditVal = Number(acc.kredit ?? 0);
//             const sisaVal = Number(acc.sisa ?? 0);
//             const indentPx = Number(acc.level ?? 0) * 14 + 6;

//             let sisaHtml = "";
//             if (sisaVal > 0) {
//               sisaHtml = `<span class="text-blue">${escapeHtml(
//                 formatRp(sisaVal)
//               )}</span>`;
//             } else if (sisaVal < 0) {
//               sisaHtml = `<span class="text-red">(${escapeHtml(
//                 formatRp(Math.abs(sisaVal))
//               )})</span>`;
//             }

//             return `
//               <tr>
//                 <td class="center font-mono ${
//                   acc.isHeader ? "bold" : ""
//                 }">${escapeHtml(acc.code)}</td>
//                 <td class="${
//                   acc.isHeader ? "bold" : ""
//                 }" style="padding-left: ${indentPx}px;">${escapeHtml(
//               acc.name
//             )}</td>
//                 <td class="center">${escapeHtml(acc.pos)}</td>
//                 <td class="right">${
//                   debitVal > 0 ? escapeHtml(formatRp(debitVal)) : ""
//                 }</td>
//                 <td class="right">${
//                   kreditVal > 0 ? escapeHtml(formatRp(kreditVal)) : ""
//                 }</td>
//                 <td class="right bold">${sisaHtml}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 6px; }
//     thead th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
//     tfoot td { padding: 7px 6px; border-color: #1e293b; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-blue { color: #2563eb; }
//     .text-red { color: #dc2626; }
//     .bal-ok { color: #34d399; }
//     .bal-err { color: #f87171; }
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
//         <th rowspan="2" style="width: 11%;">CoA</th>
//         <th rowspan="2" style="width: 35%;">Nama Account</th>
//         <th rowspan="2" style="width: 6%;">Pos</th>
//         <th colspan="2" style="width: 32%;">Saldo</th>
//         <th rowspan="2" style="width: 16%;">SISA SALDO</th>
//       </tr>
//       <tr>
//         <th style="width: 16%;">D</th>
//         <th style="width: 16%;">K</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="3" class="right">TOTAL NERACA SALDO (MUTASI DETAIL)</td>
//         <td class="right">${escapeHtml(
//           formatRp(Number(data.grandTotalDebit ?? 0))
//         )}</td>
//         <td class="right">${escapeHtml(
//           formatRp(Number(data.grandTotalKredit ?? 0))
//         )}</td>
//         <td class="center ${isBal ? "bal-ok" : "bal-err"}">${
//     isBal ? "SEIMBANG (BALANCE)" : "TIDAK SEIMBANG"
//   }</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printCoaReportDirect = (data: ExportPrintPayload) => {
//   const html = buildCoaReportHtml(data);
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
//   document.title = data.reportName || "Chart of Accounts";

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

// export default function AccountPage() {
//   const initialCacheRef = useRef<AccountPageCache | null>(
//     readSwrCache<AccountPageCache>(CACHE_KEY)
//   );

//   const [accounts, setAccounts] = useState<AccountRow[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [grandTotalDebit, setGrandTotalDebit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalDebit ?? 0
//   );
//   const [grandTotalKredit, setGrandTotalKredit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalKredit ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   // Real-time 0ms Search & Per-Column Filter/Sort
//   const [searchQuery, setSearchQuery] = useState("");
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
//   } = useTableColumnControls<AccTextCol, AccSortCol>(ACC_TEXT_COLS);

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
//   const [editingCode, setEditingCode] = useState<string | null>(null);
//   const [formCode, setFormCode] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formIsHeader, setFormIsHeader] = useState(false);
//   const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
//   const [formLevel, setFormLevel] = useState<number>(0);

//   const fetchAccounts = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/accounts", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AccountPageCache = {
//         accounts: d?.accounts ?? [],
//         grandTotalDebit: Number(d?.grandTotalDebit ?? 0),
//         grandTotalKredit: Number(d?.grandTotalKredit ?? 0),
//         permissions: d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         },
//       };

//       setAccounts(fresh.accounts);
//       setGrandTotalDebit(fresh.grandTotalDebit);
//       setGrandTotalKredit(fresh.grandTotalKredit);
//       setPermissions(fresh.permissions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data Chart of Accounts."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts(false);

//     const handleUpdated = () => fetchAccounts(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAccounts]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix("bmp_accounts_");
//     clearSwrCacheByPrefix("bmp_journals_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_fixed_assets_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_sales_");
//   };

//   const extractTextCol = useCallback(
//     (acc: AccountRow, col: AccTextCol): string => String(acc[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(accounts, ACC_TEXT_COLS, extractTextCol),
//     [accounts, extractTextCol]
//   );

//   const displayedAccounts = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     const filtered = accounts.filter((acc) => {
//       if (q !== "") {
//         const haystack = `${acc.code} ${acc.name} ${acc.pos}`.toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(acc.code, columnFilters.code)) return false;
//       if (!matchesTextColumnFilter(acc.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(acc.pos, columnFilters.pos)) return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "debit" || key === "kredit" || key === "sisa") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [accounts, searchQuery, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     searchQuery.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const openCreateModal = () => {
//     setEditingCode(null);
//     setFormCode("");
//     setFormName("");
//     setFormIsHeader(false);
//     setFormPos("-");
//     setFormLevel(0);
//     setShowModal(true);
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setEditingCode(acc.code);
//     setFormCode(acc.code);
//     setFormName(acc.name);
//     setFormIsHeader(Boolean(acc.isHeader));
//     setFormPos(acc.pos);
//     setFormLevel(acc.level);
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = editingCode
//         ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           })
//         : await api.post("/accounts", {
//             code: formCode.trim(),
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil disimpan.",
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan akun CoA."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika akun masih punya riwayat jurnal)
//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       `Hapus Akun [${acc.code}] ${acc.name} secara permanen?\nPastikan belum ada transaksi Buku Besar yang menggunakan akun ini.`
//     );
//     if (!confirmed) return;

//     const prevAccounts = accounts;
//     const nextAccounts = accounts.filter((a) => a.code !== acc.code);

//     setFeedback(null);
//     setAccounts(nextAccounts);
//     writeSwrCache(CACHE_KEY, {
//       accounts: nextAccounts,
//       grandTotalDebit,
//       grandTotalKredit,
//       permissions,
//     });

//     try {
//       const res = await api.delete(
//         `/accounts/${encodeURIComponent(acc.code)}`
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Akun berhasil dihapus.",
//       });
//       invalidateDependentSwr();
//       writeSwrCache(CACHE_KEY, {
//         accounts: nextAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setAccounts(prevAccounts);
//       writeSwrCache(CACHE_KEY, {
//         accounts: prevAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus akun CoA."),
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
//     try {
//       if (format === "csv") {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `CoA_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "json" },
//         });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printCoaReportDirect(d);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor laporan CoA."),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//             <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" /> Chart
//             of Accounts
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola master data akun keuangan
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
//               {exporting ? "Menyiapkan..." : "Ekspor Laporan CoA"}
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
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> Tambah Akun
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//         <div className="mb-4 space-y-3">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             <div className="text-center sm:text-left">
//               <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//                 PT. BERLIAN MANDIRI PERKASA
//               </h2>
//               <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
//                 Chart of Account
//               </p>
//             </div>

//             {/* PENCARIAN REAL-TIME 0ms */}
//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-80">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Cari kode, nama akun, atau pos (real-time)..."
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 {searchQuery && (
//                   <button
//                     type="button"
//                     onClick={() => setSearchQuery("")}
//                     className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearchQuery("");
//                     resetAllColumnControls();
//                   }}
//                   className="px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> Reset
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {displayedAccounts.length}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {accounts.length}
//                 </b>{" "}
//                 akun
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {ACC_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {ACC_COL_LABELS[col]}:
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
//                       Urut: {ACC_COL_LABELS[sortConfig.key]} (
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

//         <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[920px]">
//           <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-28"
//               >
//                 <TextColumnHeader
//                   label="CoA"
//                   colKey="code"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.code}
//                   isOpen={openFilterCol?.key === "code"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2"
//               >
//                 <TextColumnHeader
//                   label="Nama Account"
//                   colKey="name"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.name}
//                   isOpen={openFilterCol?.key === "name"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-24"
//               >
//                 <TextColumnHeader
//                   label="Pos"
//                   colKey="pos"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.pos}
//                   isOpen={openFilterCol?.key === "pos"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 Saldo
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-40"
//               >
//                 <NumericColumnHeader
//                   label="SISA SALDO"
//                   colKey="sisa"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-24"
//               >
//                 Aksi
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="D"
//                   colKey="debit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="K"
//                   colKey="kredit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               Array.from({ length: 8 }).map((_, i) => (
//                 <tr key={i} className="animate-pulse">
//                   {Array.from({ length: 7 }).map((__, c) => (
//                     <td
//                       key={c}
//                       className="border border-slate-300 dark:border-slate-600 p-2.5"
//                     >
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : accounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   Belum ada data akun. Silakan tambah data.
//                 </td>
//               </tr>
//             ) : displayedAccounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   Tidak ada akun yang cocok dengan pencarian atau filter kolom.
//                 </td>
//               </tr>
//             ) : (
//               displayedAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader
//                         ? "font-bold text-slate-900 dark:text-white"
//                         : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700 dark:text-blue-400"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600 dark:text-red-400"
//                         : "font-bold"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1.5">
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title="Edit Akun"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           title="Hapus Akun"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//           {/* FOOTER TOTAL NERACA SALDO */}
//           {!loading && accounts.length > 0 && (
//             <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   TOTAL NERACA SALDO (MUTASI DETAIL)
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
//                       SEIMBANG (BALANCE)
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
//                       title={`Selisih: ${formatRp(selisih)}`}
//                     >
//                       TIDAK SEIMBANG
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3" />
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={ACC_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingCode ? "Edit Data Akun" : "Tambah Akun CoA Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun (CoA)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={Boolean(editingCode)}
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder="Misal: 115"
//                   className={`w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-mono outline-none focus:ring-2 focus:ring-blue-500 ${
//                     editingCode
//                       ? "bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-300 cursor-not-allowed"
//                       : "bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
//                   }`}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder="Misal: Bank BNI"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formIsHeader}
//                   onChange={(e) => setFormIsHeader(e.target.checked)}
//                   className="w-5 h-5 text-blue-600 rounded cursor-pointer"
//                 />
//                 <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                   Jadikan Sebagai Akun Induk (Header)
//                 </span>
//               </label>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={formPos}
//                     onChange={(e) =>
//                       setFormPos(e.target.value as "-" | "D" | "K")
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">- (Netral)</option>
//                     <option value="D">D (Debit)</option>
//                     <option value="K">K (Kredit)</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Level Indentasi
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={formLevel}
//                     onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   RotateCcw,
//   Eye,
//   Calendar,
//   ArrowUpDown,
//   Clock,
//   CheckCircle2,
//   Ban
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
// } from "../components/TableColumnTools";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
//   excludeFromReport?: boolean;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
// };

// type CoaPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   printedAt: string;
//   printEmpty: string;
//   colCode: string;
//   colName: string;
//   colPos: string;
//   colBalanceGroup: string;
//   colNetBalance: string;
//   footerTotal: string;
//   balanced: string;
//   unbalanced: string;
// };

// type AccountPageCache = {
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContraAccountItem = {
//   id: number;
//   account_code: string;
//   account_name: string;
//   debit: number;
//   credit: number;
// };

// type AccountActivityRow = {
//   entry_id: number;
//   journal_id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   source: string;
//   account_code: string;
//   account_name: string;
//   debit: number;
//   credit: number;
//   running_balance: number;
//   is_reconciled: boolean;
//   contra_accounts: ContraAccountItem[];
// };

// type PendingExpenseActivity = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   account_code: string;
//   status: string;
//   amount: number;
//   ppn_amount: number;
//   pph_amount: number;
//   net_amount: number;
//   description: string;
//   reimbursement_title?: string | null;
// };

// type AccountActivityPayload = {
//   account: {
//     code: string;
//     name: string;
//     isHeader: boolean;
//     pos: "D" | "K" | "-";
//     effectivePos: "D" | "K";
//     level: number;
//     childCodeCount: number;
//   };
//   summary: {
//     opening_balance: number;
//     total_debit: number;
//     total_credit: number;
//     ending_balance: number;
//     activity_count: number;
//   };
//   activities: AccountActivityRow[];
//   pendingExpenses: PendingExpenseActivity[];
// };

// type AccTextCol = "code" | "name" | "pos";
// type AccSortCol = AccTextCol | "debit" | "kredit" | "sisa";

// const ACC_TEXT_COLS: readonly AccTextCol[] = ["code", "name", "pos"];

// // const CACHE_KEY = "bmp_accounts_coa_v1";
// const CACHE_KEY = "bmp_accounts_coa_v2";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildCoaReportHtml = (
//   data: ExportPrintPayload,
//   labels: CoaPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const isBal =
//     Math.round(Number(data.grandTotalDebit ?? 0) * 100) ===
//     Math.round(Number(data.grandTotalKredit ?? 0) * 100);

//   const rowsHtml =
//     data.accounts.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px;">${escapeHtml(
//         labels.printEmpty
//       )}</td></tr>`
//       : data.accounts
//         .map((acc) => {
//           const debitVal = Number(acc.debit ?? 0);
//           const kreditVal = Number(acc.kredit ?? 0);
//           const sisaVal = Number(acc.sisa ?? 0);
//           const indentPx = Number(acc.level ?? 0) * 14 + 6;

//           let sisaHtml = "";
//           if (sisaVal > 0) {
//             sisaHtml = `<span class="text-blue">${escapeHtml(
//               formatRp(sisaVal)
//             )}</span>`;
//           } else if (sisaVal < 0) {
//             sisaHtml = `<span class="text-red">(${escapeHtml(
//               formatRp(Math.abs(sisaVal))
//             )})</span>`;
//           }

//           return `
//               <tr>
//                 <td class="center font-mono ${acc.isHeader ? "bold" : ""
//             }">${escapeHtml(acc.code)}</td>
//                 <td class="${acc.isHeader ? "bold" : ""
//             }" style="padding-left: ${indentPx}px;">${escapeHtml(
//               acc.name
//             )}</td>
//                 <td class="center">${escapeHtml(acc.pos)}</td>
//                 <td class="right">${debitVal > 0 ? escapeHtml(formatRp(debitVal)) : ""
//             }</td>
//                 <td class="right">${kreditVal > 0 ? escapeHtml(formatRp(kreditVal)) : ""
//             }</td>
//                 <td class="right bold">${sisaHtml}</td>
//               </tr>`;
//         })
//         .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 6px; }
//     thead th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
//     tfoot td { padding: 7px 6px; border-color: #1e293b; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-blue { color: #2563eb; }
//     .text-red { color: #dc2626; }
//     .bal-ok { color: #34d399; }
//     .bal-err { color: #f87171; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//     <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th rowspan="2" style="width: 11%;">${escapeHtml(labels.colCode)}</th>
//         <th rowspan="2" style="width: 35%;">${escapeHtml(labels.colName)}</th>
//         <th rowspan="2" style="width: 6%;">${escapeHtml(labels.colPos)}</th>
//         <th colspan="2" style="width: 32%;">${escapeHtml(
//     labels.colBalanceGroup
//   )}</th>
//         <th rowspan="2" style="width: 16%;">${escapeHtml(
//     labels.colNetBalance
//   )}</th>
//       </tr>
//       <tr>
//         <th style="width: 16%;">D</th>
//         <th style="width: 16%;">K</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="3" class="right">${escapeHtml(labels.footerTotal)}</td>
//         <td class="right">${escapeHtml(
//     formatRp(Number(data.grandTotalDebit ?? 0))
//   )}</td>
//         <td class="right">${escapeHtml(
//     formatRp(Number(data.grandTotalKredit ?? 0))
//   )}</td>
//         <td class="center ${isBal ? "bal-ok" : "bal-err"}">${escapeHtml(
//     isBal ? labels.balanced : labels.unbalanced
//   )}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printCoaReportDirect = (
//   data: ExportPrintPayload,
//   labels: CoaPrintLabels
// ) => {
//   const html = buildCoaReportHtml(data, labels);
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
//   document.title = data.reportName || "Chart of Accounts";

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

// export default function AccountPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const isEn = locale === "en";

//   const colLabels = useMemo<Record<AccSortCol, string>>(
//     () => ({
//       code: t("accounts.colCode"),
//       name: t("accounts.colName"),
//       pos: t("accounts.colPos"),
//       debit: t("accounts.colDebit"),
//       kredit: t("accounts.colCredit"),
//       sisa: t("accounts.colNetBalance"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<AccountPageCache | null>(
//     readSwrCache<AccountPageCache>(CACHE_KEY)
//   );

//   const [accounts, setAccounts] = useState<AccountRow[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [grandTotalDebit, setGrandTotalDebit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalDebit ?? 0
//   );
//   const [grandTotalKredit, setGrandTotalKredit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalKredit ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [searchQuery, setSearchQuery] = useState("");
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
//   } = useTableColumnControls<AccTextCol, AccSortCol>(ACC_TEXT_COLS);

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
//   const [editingCode, setEditingCode] = useState<string | null>(null);
//   const [formCode, setFormCode] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formIsHeader, setFormIsHeader] = useState(false);
//   const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
//   const [formLevel, setFormLevel] = useState<number>(0);

//   const [formExcludeFromReport, setFormExcludeFromReport] = useState(false);
//   const [togglingReportCode, setTogglingReportCode] = useState<string | null>(
//     null
//   );
//   const [showExcludedOnly, setShowExcludedOnly] = useState(false);

//   // ================= MODAL DETAIL RIWAYAT AKTIVITAS AKUN =================
//   const [detailAccount, setDetailAccount] = useState<AccountRow | null>(null);
//   const [detailStartDate, setDetailStartDate] = useState("");
//   const [detailEndDate, setDetailEndDate] = useState("");
//   const [detailSearch, setDetailSearch] = useState("");
//   const [detailSourceFilter, setDetailSourceFilter] = useState("");
//   const [detailOrder, setDetailOrder] = useState<"desc" | "asc">("desc");
//   const [detailLoading, setDetailLoading] = useState(false);
//   const [detailError, setDetailError] = useState("");
//   const [detailData, setDetailData] = useState<AccountActivityPayload | null>(
//     null
//   );
//   const detailSeqRef = useRef(0);

//   const isDetailDateInvalid = Boolean(
//     detailStartDate && detailEndDate && detailStartDate > detailEndDate
//   );

//   const formatActivityDate = useCallback(
//     (s?: string | null) => {
//       if (!s) return "-";
//       const d = new Date(s);
//       if (Number.isNaN(d.getTime())) return s;
//       return d.toLocaleDateString(dateLocale, {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       });
//     },
//     [dateLocale]
//   );

//   const fetchAccountActivities = useCallback(
//     async (accCode: string, sDate: string, eDate: string) => {
//       const seq = ++detailSeqRef.current;
//       setDetailLoading(true);
//       setDetailError("");

//       try {
//         const params: Record<string, string> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;

//         const res = await api.get(
//           `/accounts/${encodeURIComponent(accCode)}/activities`,
//           { params }
//         );
//         if (seq !== detailSeqRef.current) return;
//         setDetailData(res.data?.data ?? null);
//       } catch (err) {
//         if (seq !== detailSeqRef.current) return;
//         setDetailError(
//           extractApiError(
//             err,
//             isEn
//               ? "Failed to load account activity history."
//               : "Gagal memuat riwayat aktivitas akun."
//           )
//         );
//       } finally {
//         if (seq === detailSeqRef.current) {
//           setDetailLoading(false);
//         }
//       }
//     },
//     [isEn]
//   );

//   const openDetailModal = (acc: AccountRow) => {
//     setDetailAccount(acc);
//     setDetailStartDate("");
//     setDetailEndDate("");
//     setDetailSearch("");
//     setDetailSourceFilter("");
//     setDetailOrder("desc");
//     setDetailData(null);
//     setDetailError("");
//   };

//   const closeDetailModal = () => {
//     detailSeqRef.current += 1;
//     setDetailAccount(null);
//     setDetailData(null);
//     setDetailError("");
//   };

//   // Auto-fetch setiap kali modal dibuka atau rentang tanggal diubah
//   useEffect(() => {
//     if (!detailAccount) return;
//     if (isDetailDateInvalid) return;
//     fetchAccountActivities(detailAccount.code, detailStartDate, detailEndDate);
//   }, [
//     detailAccount,
//     detailStartDate,
//     detailEndDate,
//     isDetailDateInvalid,
//     fetchAccountActivities,
//   ]);

//   const applyQuickRange = (preset: "all" | "this-month" | "this-year") => {
//     if (preset === "all") {
//       setDetailStartDate("");
//       setDetailEndDate("");
//       return;
//     }
//     const now = new Date();
//     const y = now.getFullYear();
//     const m = String(now.getMonth() + 1).padStart(2, "0");
//     const today = `${y}-${m}-${String(now.getDate()).padStart(2, "0")}`;

//     if (preset === "this-month") {
//       setDetailStartDate(`${y}-${m}-01`);
//       setDetailEndDate(today);
//     } else {
//       setDetailStartDate(`${y}-01-01`);
//       setDetailEndDate(today);
//     }
//   };

//   const detailSourceOptions = useMemo(() => {
//     const list = detailData?.activities ?? [];
//     return Array.from(new Set(list.map((a) => a.source))).sort();
//   }, [detailData?.activities]);

//   const filteredDetailActivities = useMemo(() => {
//     const list = detailData?.activities ?? [];
//     const q = detailSearch.trim().toLowerCase();

//     const matched = list.filter((row) => {
//       if (detailSourceFilter && row.source !== detailSourceFilter) {
//         return false;
//       }
//       if (q !== "") {
//         const contraText = row.contra_accounts
//           .map((c) => `${c.account_code} ${c.account_name}`)
//           .join(" ");
//         const hay = [
//           formatActivityDate(row.date),
//           row.reference_no,
//           row.description,
//           row.source,
//           row.account_code,
//           row.account_name,
//           contraText,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!hay.includes(q)) return false;
//       }
//       return true;
//     });

//     return detailOrder === "desc" ? [...matched].reverse() : matched;
//   }, [
//     detailData?.activities,
//     detailSearch,
//     detailSourceFilter,
//     detailOrder,
//     formatActivityDate,
//   ]);

//   const formatSignedRp = (val: number) =>
//     val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

//   const fetchAccounts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/accounts", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: AccountPageCache = {
//           accounts: d?.accounts ?? [],
//           grandTotalDebit: Number(d?.grandTotalDebit ?? 0),
//           grandTotalKredit: Number(d?.grandTotalKredit ?? 0),
//           permissions: d?.permissions ?? {
//             can_create: true,
//             can_update: true,
//             can_delete: true,
//           },
//         };

//         setAccounts(fresh.accounts);
//         setGrandTotalDebit(fresh.grandTotalDebit);
//         setGrandTotalKredit(fresh.grandTotalKredit);
//         setPermissions(fresh.permissions);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("accounts.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchAccounts(false);

//     const handleUpdated = () => fetchAccounts(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAccounts]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix("bmp_accounts_");
//     clearSwrCacheByPrefix("bmp_journals_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_fixed_assets_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_reports_");
//   };

//   const extractTextCol = useCallback(
//     (acc: AccountRow, col: AccTextCol): string => String(acc[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(accounts, ACC_TEXT_COLS, extractTextCol),
//     [accounts, extractTextCol]
//   );

//   const excludedCount = useMemo(
//     () => accounts.filter((a) => !a.isHeader && a.excludeFromReport).length,
//     [accounts]
//   );

//   const displayedAccounts = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     const filtered = accounts.filter((acc) => {
//       if (showExcludedOnly && !acc.excludeFromReport) return false;
//       if (q !== "") {
//         const haystack = `${acc.code} ${acc.name} ${acc.pos}`.toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(acc.code, columnFilters.code)) return false;
//       if (!matchesTextColumnFilter(acc.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(acc.pos, columnFilters.pos)) return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "debit" || key === "kredit" || key === "sisa") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [accounts, searchQuery, columnFilters, sortConfig, extractTextCol, showExcludedOnly]);

//   const hasAnyFilterOrSort =
//     searchQuery.trim() !== "" || hasActiveColumnFilters || sortConfig || showExcludedOnly !== null;

//   const openCreateModal = () => {
//     setEditingCode(null);
//     setFormCode("");
//     setFormName("");
//     setFormIsHeader(false);
//     setFormPos("-");
//     setFormLevel(0);
//     setShowModal(true);
//     setFormExcludeFromReport(false);
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setEditingCode(acc.code);
//     setFormCode(acc.code);
//     setFormName(acc.name);
//     setFormIsHeader(Boolean(acc.isHeader));
//     setFormPos(acc.pos);
//     setFormLevel(acc.level);
//     setShowModal(true);
//     setFormExcludeFromReport(Boolean(acc.excludeFromReport));
//   };

//   // const handleSave = async (e: FormEvent) => {
//   //   e.preventDefault();
//   //   setSubmitting(true);
//   //   setFeedback(null);

//   //   try {
//   //     const res = editingCode
//   //       ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//   //           name: formName.trim(),
//   //           is_header: formIsHeader,
//   //           normal_balance: formPos,
//   //           level: formLevel,
//   //         })
//   //       : await api.post("/accounts", {
//   //           code: formCode.trim(),
//   //           name: formName.trim(),
//   //           is_header: formIsHeader,
//   //           normal_balance: formPos,
//   //           level: formLevel,
//   //         });

//   //     setFeedback({
//   //       type: "success",
//   //       msg: res.data?.message || t("accounts.saveSuccess"),
//   //     });
//   //     setShowModal(false);
//   //     invalidateDependentSwr();
//   //     await fetchAccounts(true);
//   //     window.dispatchEvent(new CustomEvent("finance-updated"));
//   //   } catch (err) {
//   //     setFeedback({
//   //       type: "error",
//   //       msg: extractApiError(err, t("accounts.errSave")),
//   //     });
//   //   } finally {
//   //     setSubmitting(false);
//   //   }
//   // };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const trimmedCode = formCode.trim();
//       const res = editingCode
//         ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//           code: trimmedCode,
//           name: formName.trim(),
//           is_header: formIsHeader,
//           normal_balance: formPos,
//           level: formLevel,
//           exclude_from_report: formExcludeFromReport
//         })
//         : await api.post("/accounts", {
//           code: trimmedCode,
//           name: formName.trim(),
//           is_header: formIsHeader,
//           normal_balance: formPos,
//           level: formLevel,
//           exclude_from_report: formExcludeFromReport
//         });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("accounts.saveSuccess"),
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("accounts.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       t("accounts.confirmDelete", { code: acc.code, name: acc.name })
//     );
//     if (!confirmed) return;

//     const prevAccounts = accounts;
//     const nextAccounts = accounts.filter((a) => a.code !== acc.code);

//     setFeedback(null);
//     setAccounts(nextAccounts);
//     writeSwrCache(CACHE_KEY, {
//       accounts: nextAccounts,
//       grandTotalDebit,
//       grandTotalKredit,
//       permissions,
//     });

//     try {
//       const res = await api.delete(
//         `/accounts/${encodeURIComponent(acc.code)}`
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("accounts.deleteSuccess"),
//       });
//       invalidateDependentSwr();
//       writeSwrCache(CACHE_KEY, {
//         accounts: nextAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setAccounts(prevAccounts);
//       writeSwrCache(CACHE_KEY, {
//         accounts: prevAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("accounts.errDelete")),
//       });
//     }
//   };

//   const handleToggleExcludeReport = async (acc: AccountRow) => {
//     if (togglingReportCode) return;
//     const nextExclude = !Boolean(acc.excludeFromReport);

//     setTogglingReportCode(acc.code);
//     setFeedback(null);
//     try {
//       const res = await api.post(
//         `/accounts/${encodeURIComponent(acc.code)}/toggle-report-exclude`,
//         { exclude_from_report: nextExclude }
//       );
//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           (nextExclude
//             ? isEn
//               ? `Account [${acc.code}] excluded from financial reports.`
//               : `Akun [${acc.code}] berhasil diabaikan dari Laporan Keuangan.`
//             : isEn
//               ? `Account [${acc.code}] re-included in financial reports.`
//               : `Akun [${acc.code}] diikutsertakan kembali di Laporan Keuangan.`),
//       });
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(
//           err,
//           isEn
//             ? "Failed to update report exclusion status."
//             : "Gagal memperbarui status pengabaian laporan."
//         ),
//       });
//     } finally {
//       setTogglingReportCode(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `CoA_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "json" },
//         });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printCoaReportDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             printedAt: t("accounts.printedAt"),
//             printEmpty: t("accounts.printEmpty"),
//             colCode: t("accounts.colCode"),
//             colName: t("accounts.colName"),
//             colPos: t("accounts.colPos"),
//             colBalanceGroup: t("accounts.colBalanceGroup"),
//             colNetBalance: t("accounts.colNetBalance"),
//             footerTotal: t("accounts.footerTotal"),
//             balanced: t("accounts.balanced"),
//             unbalanced: t("accounts.unbalanced"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("accounts.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${feedback.type === "success"
//             ? "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-800 text-green-800 dark:text-green-300"
//             : "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-800 text-red-800 dark:text-red-300"
//             }`}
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
//             <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("accounts.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("accounts.subtitle")}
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
//               {exporting ? t("accounts.preparing") : t("accounts.exportBtn")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("accounts.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("accounts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("accounts.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("accounts.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("accounts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("accounts.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> {t("accounts.addBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//         <div className="mb-4 space-y-3">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             <div className="text-center sm:text-left">
//               <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//                 PT. BERLIAN MANDIRI PERKASA
//               </h2>
//               <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
//                 {t("accounts.tableSubtitle")}
//               </p>
//             </div>

//             {/* PENCARIAN REAL-TIME 0ms */}
//             <div className="flex items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-80">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder={t("accounts.searchPlaceholder")}
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 {searchQuery && (
//                   <button
//                     type="button"
//                     onClick={() => setSearchQuery("")}
//                     className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearchQuery("");
//                     resetAllColumnControls();
//                     setShowExcludedOnly(false)
//                   }}
//                   className="px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> {t("accounts.reset")}
//                 </button>
//               )}
//             </div>

//             {excludedCount > 0 && (
//               <button
//                 type="button"
//                 onClick={() => setShowExcludedOnly((prev) => !prev)}
//                 className={`px-3 py-2 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 shrink-0 transition-colors ${showExcludedOnly
//                   ? "bg-amber-600 text-white border-amber-600"
//                   : "bg-amber-50 dark:bg-amber-900/25 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100"
//                   }`}
//               >
//                 <Ban className="w-3.5 h-3.5" />
//                 {isEn
//                   ? `Ignored (${excludedCount})`
//                   : `Diabaikan (${excludedCount})`}
//               </button>
//             )}
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("accounts.showingCount", {
//                   shown: displayedAccounts.length,
//                   total: accounts.length,
//                 })}
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {ACC_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("accounts.startsWith")} "${f.firstLetter}"`}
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
//                       {t("accounts.sortPrefix")} {colLabels[sortConfig.key]} (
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

//         <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[920px]">
//           <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-28"
//               >
//                 <TextColumnHeader
//                   label={colLabels.code}
//                   colKey="code"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.code}
//                   isOpen={openFilterCol?.key === "code"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2"
//               >
//                 <TextColumnHeader
//                   label={colLabels.name}
//                   colKey="name"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.name}
//                   isOpen={openFilterCol?.key === "name"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-24"
//               >
//                 <TextColumnHeader
//                   label={colLabels.pos}
//                   colKey="pos"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.pos}
//                   isOpen={openFilterCol?.key === "pos"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 {t("accounts.colBalanceGroup")}
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-40"
//               >
//                 <NumericColumnHeader
//                   label={colLabels.sisa}
//                   colKey="sisa"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-40"
//               >
//                 {t("accounts.colAction")}
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="D"
//                   colKey="debit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="K"
//                   colKey="kredit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               Array.from({ length: 8 }).map((_, i) => (
//                 <tr key={i} className="animate-pulse">
//                   {Array.from({ length: 7 }).map((__, c) => (
//                     <td
//                       key={c}
//                       className="border border-slate-300 dark:border-slate-600 p-2.5"
//                     >
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : accounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   {t("accounts.empty")}
//                 </td>
//               </tr>
//             ) : displayedAccounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   {t("accounts.emptyFiltered")}
//                 </td>
//               </tr>
//             ) : (
//               displayedAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   // className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   className={`transition-colors ${acc.excludeFromReport
//                     ? "bg-amber-50/50 dark:bg-amber-900/15 hover:bg-amber-50 dark:hover:bg-amber-900/25"
//                     : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     }`}
//                 >
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${acc.isHeader ? "font-bold" : ""
//                       }`}
//                   >
//                     {acc.code}
//                   </td>
//                   {/* <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${acc.isHeader
//                       ? "font-bold text-slate-900 dark:text-white"
//                       : ""
//                       }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td> */}
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${acc.isHeader
//                       ? "font-bold text-slate-900 dark:text-white"
//                       : ""
//                       }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     <div className="flex flex-wrap items-center gap-2">
//                       <span className={acc.excludeFromReport ? "opacity-75" : ""}>
//                         {acc.name}
//                       </span>
//                       {acc.excludeFromReport && (
//                         <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300/70 dark:border-amber-700/60">
//                           <Ban className="w-2.5 h-2.5" />
//                           {isEn ? "Excluded from Reports" : "Diabaikan di Laporan"}
//                         </span>
//                       )}
//                     </div>
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${acc.sisa > 0
//                       ? "font-black text-blue-700 dark:text-blue-400"
//                       : acc.sisa < 0
//                         ? "font-black text-red-600 dark:text-red-400"
//                         : "font-bold"
//                       }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                         ? `(${formatRp(Math.abs(acc.sisa))})`
//                         : "-"}
//                   </td>
//                   {/* <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1.5">
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("accounts.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           title={t("accounts.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td> */}
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1">
//                       <button
//                         type="button"
//                         onClick={() => openDetailModal(acc)}
//                         className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                         title={
//                           isEn
//                             ? "View Account Activity History"
//                             : "Lihat Riwayat Aktivitas Akun"
//                         }
//                       >
//                         <Eye className="w-4 h-4" />
//                       </button>
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           disabled={togglingReportCode === acc.code}
//                           onClick={() => handleToggleExcludeReport(acc)}
//                           className={`p-2 rounded-lg transition-colors disabled:opacity-50 ${acc.excludeFromReport
//                               ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60"
//                               : "text-slate-400 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20"
//                             }`}
//                           title={
//                             acc.excludeFromReport
//                               ? isEn
//                                 ? "Include back in Financial Reports"
//                                 : "Sertakan kembali di Laporan Keuangan"
//                               : isEn
//                                 ? "Ignore / Exclude from Financial Reports"
//                                 : "Abaikan akun ini dari Laporan Keuangan"
//                           }
//                         >
//                           <Ban className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("accounts.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           title={t("accounts.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//           {/* FOOTER TOTAL NERACA SALDO */}
//           {!loading && accounts.length > 0 && (
//             <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   {t("accounts.footerTotal")}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
//                       {t("accounts.balanced")}
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
//                       title={t("accounts.diffTooltip", {
//                         amount: formatRp(selisih),
//                       })}
//                     >
//                       {t("accounts.unbalanced")}
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3" />
//               </tr>
//             </tfoot>
//           )}
//         </table>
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

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingCode
//                   ? t("accounts.modalEditTitle")
//                   : t("accounts.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-6 space-y-5">
//               {/* <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("accounts.labelCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={Boolean(editingCode)}
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder={t("accounts.codePlaceholder")}
//                   className={`w-full border border-slate-300 dark:border-slate-600 rounded-lg p-3 font-mono outline-none focus:ring-2 focus:ring-blue-500 ${
//                     editingCode
//                       ? "bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-300 cursor-not-allowed"
//                       : "bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white"
//                   }`}
//                 />
//               </div> */}

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("accounts.labelCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder={t("accounts.codePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-mono font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 {editingCode && formCode.trim() !== editingCode && (
//                   <p className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 rounded-lg px-2.5 py-1.5">
//                     Kode akan diubah dari{" "}
//                     <span className="font-mono font-bold">{editingCode}</span>{" "}
//                     menjadi{" "}
//                     <span className="font-mono font-bold">
//                       {formCode.trim() || "-"}
//                     </span>
//                     . Seluruh saldo, jurnal, dan transaksi terkait akan otomatis
//                     mengikuti kode baru.
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("accounts.labelName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder={t("accounts.namePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formIsHeader}
//                   onChange={(e) => setFormIsHeader(e.target.checked)}
//                   className="w-5 h-5 text-blue-600 rounded cursor-pointer"
//                 />
//                 <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                   {t("accounts.labelIsHeader")}
//                 </span>
//               </label>

//               <label className="flex items-start gap-2.5 p-3 bg-amber-50/60 dark:bg-amber-900/15 rounded-lg border border-amber-200 dark:border-amber-800/40 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formExcludeFromReport}
//                   onChange={(e) => setFormExcludeFromReport(e.target.checked)}
//                   className="w-4 h-4 mt-0.5 text-amber-600 rounded cursor-pointer"
//                 />
//                 <div className="text-xs">
//                   <span className="font-bold text-amber-900 dark:text-amber-300 block">
//                     {isEn
//                       ? "Exclude from Financial Reports"
//                       : "Abaikan dari Laporan Keuangan"}
//                   </span>
//                   <span className="text-amber-700/90 dark:text-amber-400/80">
//                     {isEn
//                       ? "Excluded from Profit & Loss, Balance Sheet, and Cash Flow, but remains active in Journals & other modules."
//                       : "Tidak dihitung di Laba Rugi, Neraca, & Arus Kas, namun tetap aktif di Jurnal dan modul lainnya."}
//                   </span>
//                 </div>
//               </label>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("accounts.labelPos")}
//                   </label>
//                   <select
//                     value={formPos}
//                     onChange={(e) =>
//                       setFormPos(e.target.value as "-" | "D" | "K")
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">{t("accounts.posNeutral")}</option>
//                     <option value="D">{t("accounts.posDebit")}</option>
//                     <option value="K">{t("accounts.posCredit")}</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("accounts.labelLevel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={formLevel}
//                     onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("accounts.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("accounts.saving") : t("accounts.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       {/* MODAL DETAIL RIWAYAT AKTIVITAS AKUN COA */}
//       {detailAccount && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
//           onClick={closeDetailModal}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Header Modal */}
//             <div className="flex justify-between items-start gap-4 p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 shrink-0">
//               <div className="min-w-0">
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-extrabold border border-indigo-200 dark:border-indigo-800">
//                     {detailAccount.code}
//                   </span>
//                   <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white truncate">
//                     {detailAccount.name}
//                   </h3>
//                   <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
//                     {detailAccount.isHeader
//                       ? isEn
//                         ? `Header (${detailData?.account.childCodeCount ?? 0} sub-accounts)`
//                         : `Header (${detailData?.account.childCodeCount ?? 0} sub-akun)`
//                       : isEn
//                         ? "Detail Account"
//                         : "Akun Detail"}
//                   </span>
//                   <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
//                     Normal:{" "}
//                     {(detailData?.account.effectivePos ?? detailAccount.pos) === "K"
//                       ? isEn
//                         ? "Credit (K)"
//                         : "Kredit (K)"
//                       : isEn
//                         ? "Debit (D)"
//                         : "Debit (D)"}
//                   </span>
//                 </div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
//                   {isEn
//                     ? "Complete chronological history of all transactions and events associated with this account."
//                     : "Seluruh riwayat aktivitas, mutasi, dan kejadian transaksi yang terkait dengan akun ini."}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={closeDetailModal}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1.5 shadow-sm shrink-0"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Filter Rentang Tanggal + Preset + Search */}
//             <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 space-y-3 shrink-0">
//               <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
//                 {/* Rentang Tanggal */}
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
//                     <Calendar className="w-4 h-4 text-indigo-500" />
//                     {isEn ? "Period:" : "Periode:"}
//                   </span>
//                   <input
//                     type="date"
//                     value={detailStartDate}
//                     max={detailEndDate || undefined}
//                     onChange={(e) => setDetailStartDate(e.target.value)}
//                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//                   />
//                   <span className="text-slate-400 font-bold">-</span>
//                   <input
//                     type="date"
//                     value={detailEndDate}
//                     min={detailStartDate || undefined}
//                     onChange={(e) => setDetailEndDate(e.target.value)}
//                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//                   />

//                   <div className="inline-flex items-center gap-1 ml-1">
//                     <button
//                       type="button"
//                       onClick={() => applyQuickRange("all")}
//                       className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${!detailStartDate && !detailEndDate
//                         ? "bg-indigo-600 text-white border-indigo-600"
//                         : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200"
//                         }`}
//                     >
//                       {isEn ? "All" : "Semua"}
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => applyQuickRange("this-month")}
//                       className="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
//                     >
//                       {isEn ? "This Month" : "Bulan Ini"}
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => applyQuickRange("this-year")}
//                       className="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
//                     >
//                       {isEn ? "This Year" : "Tahun Ini"}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Search + Filter Sumber Kejadian + Urutan */}
//                 <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
//                   <select
//                     value={detailSourceFilter}
//                     onChange={(e) => setDetailSourceFilter(e.target.value)}
//                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//                   >
//                     <option value="">
//                       {isEn ? "All Event Types" : "Semua Sumber Kejadian"}
//                     </option>
//                     {detailSourceOptions.map((src) => (
//                       <option key={src} value={src}>
//                         {src}
//                       </option>
//                     ))}
//                   </select>

//                   <div className="relative flex-1 sm:w-56">
//                     <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//                     <input
//                       type="text"
//                       value={detailSearch}
//                       onChange={(e) => setDetailSearch(e.target.value)}
//                       placeholder={
//                         isEn
//                           ? "Search ref, desc, contra..."
//                           : "Cari ref, uraian, akun lawan..."
//                       }
//                       className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                     {detailSearch && (
//                       <button
//                         type="button"
//                         onClick={() => setDetailSearch("")}
//                         className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                       >
//                         <X className="w-3.5 h-3.5" />
//                       </button>
//                     )}
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setDetailOrder((prev) => (prev === "desc" ? "asc" : "desc"))
//                     }
//                     className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
//                     title={isEn ? "Toggle sort order" : "Ubah urutan tanggal"}
//                   >
//                     <ArrowUpDown className="w-3.5 h-3.5" />
//                     {detailOrder === "desc"
//                       ? isEn
//                         ? "Newest"
//                         : "Terbaru"
//                       : isEn
//                         ? "Oldest"
//                         : "Terlama"}
//                   </button>
//                 </div>
//               </div>

//               {isDetailDateInvalid && (
//                 <p className="text-xs font-semibold text-red-600 dark:text-red-400">
//                   {isEn
//                     ? "Start date cannot be later than end date."
//                     : "Tanggal awal tidak boleh lebih besar dari tanggal akhir."}
//                 </p>
//               )}

//               {detailError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {detailError}
//                 </div>
//               )}

//               {/* Ringkasan Saldo 4 Kartu */}
//               <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//                 <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
//                   <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
//                     {isEn ? "Opening Balance" : "Saldo Awal"}
//                   </div>
//                   <div className="text-sm sm:text-base font-black text-slate-800 dark:text-white mt-0.5">
//                     {detailLoading
//                       ? "..."
//                       : formatSignedRp(detailData?.summary.opening_balance ?? 0)}
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50">
//                   <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
//                     {isEn ? "Period Debit" : "Mutasi Debit"}
//                   </div>
//                   <div className="text-sm sm:text-base font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
//                     {detailLoading
//                       ? "..."
//                       : formatRp(detailData?.summary.total_debit ?? 0)}
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50">
//                   <div className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-400">
//                     {isEn ? "Period Credit" : "Mutasi Kredit"}
//                   </div>
//                   <div className="text-sm sm:text-base font-black text-blue-700 dark:text-blue-300 mt-0.5">
//                     {detailLoading
//                       ? "..."
//                       : formatRp(detailData?.summary.total_credit ?? 0)}
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-lg bg-indigo-50/80 dark:bg-indigo-900/25 border border-indigo-200 dark:border-indigo-800/60">
//                   <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
//                     {isEn ? "Ending Balance" : "Saldo Akhir"}
//                   </div>
//                   <div
//                     className={`text-sm sm:text-base font-black mt-0.5 ${(detailData?.summary.ending_balance ?? 0) < 0
//                       ? "text-red-600 dark:text-red-400"
//                       : "text-indigo-700 dark:text-indigo-300"
//                       }`}
//                   >
//                     {detailLoading
//                       ? "..."
//                       : formatSignedRp(detailData?.summary.ending_balance ?? 0)}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Body Scrollable: Tabel Riwayat Aktivitas */}
//             <div className="overflow-y-auto flex-1 p-4 space-y-4">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                 <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[820px]">
//                   <thead className="bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 sticky top-0 z-10">
//                     <tr>
//                       <th className="p-3 w-28 text-center">
//                         {isEn ? "Date" : "Tanggal"}
//                       </th>
//                       <th className="p-3 w-44">
//                         {isEn ? "Reference & Event" : "No. Ref & Kejadian"}
//                       </th>
//                       <th className="p-3">
//                         {isEn
//                           ? "Description & Counter Account"
//                           : "Uraian Aktivitas & Akun Lawan"}
//                       </th>
//                       <th className="p-3 w-32 text-right">Debit</th>
//                       <th className="p-3 w-32 text-right">
//                         {isEn ? "Credit" : "Kredit"}
//                       </th>
//                       <th className="p-3 w-36 text-right bg-indigo-50/80 dark:bg-indigo-900/30">
//                         {isEn ? "Balance" : "Saldo"}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                     {detailLoading ? (
//                       Array.from({ length: 5 }).map((_, i) => (
//                         <tr key={i} className="animate-pulse">
//                           {Array.from({ length: 6 }).map((__, c) => (
//                             <td key={c} className="p-3">
//                               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                             </td>
//                           ))}
//                         </tr>
//                       ))
//                     ) : filteredDetailActivities.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={6}
//                           className="p-10 text-center text-slate-500 dark:text-slate-400"
//                         >
//                           {detailSearch || detailSourceFilter
//                             ? isEn
//                               ? "No activities match your current search/filter."
//                               : "Tidak ada aktivitas yang cocok dengan pencarian/filter."
//                             : isEn
//                               ? "No recorded journal activity for this account in the selected period."
//                               : "Belum ada riwayat aktivitas jurnal untuk akun ini pada periode yang dipilih."}
//                         </td>
//                       </tr>
//                     ) : (
//                       <>
//                         {detailStartDate &&
//                           detailOrder === "asc" &&
//                           !detailSearch &&
//                           !detailSourceFilter && (
//                             <tr className="bg-amber-50/60 dark:bg-amber-900/15 font-semibold">
//                               <td className="p-3 text-center text-slate-500">
//                                 {formatActivityDate(detailStartDate)}
//                               </td>
//                               <td className="p-3 text-slate-400">-</td>
//                               <td className="p-3 font-bold uppercase text-amber-800 dark:text-amber-300">
//                                 {isEn
//                                   ? "Opening Balance (Before Period)"
//                                   : "Saldo Awal (Sebelum Periode)"}
//                               </td>
//                               <td className="p-3 text-right text-slate-400">-</td>
//                               <td className="p-3 text-right text-slate-400">-</td>
//                               <td className="p-3 text-right font-black bg-indigo-50/40 dark:bg-indigo-900/20">
//                                 {formatSignedRp(
//                                   detailData?.summary.opening_balance ?? 0
//                                 )}
//                               </td>
//                             </tr>
//                           )}

//                         {filteredDetailActivities.map((act) => (
//                           <tr
//                             key={act.entry_id}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
//                           >
//                             <td className="p-3 text-center whitespace-nowrap font-medium text-slate-600 dark:text-slate-300">
//                               {formatActivityDate(act.date)}
//                             </td>
//                             <td className="p-3">
//                               <div className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 break-all">
//                                 {act.reference_no}
//                               </div>
//                               <div className="flex flex-wrap items-center gap-1 mt-1">
//                                 <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                                   {act.source}
//                                 </span>
//                                 {act.is_reconciled && (
//                                   <span
//                                     title={
//                                       isEn ? "Reconciled" : "Sudah Terekonsiliasi"
//                                     }
//                                     className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
//                                   >
//                                     <CheckCircle2 className="w-2.5 h-2.5" /> Rekonsil
//                                   </span>
//                                 )}
//                               </div>
//                             </td>
//                             <td className="p-3">
//                               <div className="font-medium text-slate-800 dark:text-slate-100 whitespace-pre-line">
//                                 {act.description}
//                               </div>
//                               {detailAccount.isHeader && (
//                                 <div className="mt-1 text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400">
//                                   {isEn ? "Sub-account:" : "Akun:"} [{act.account_code}]{" "}
//                                   {act.account_name}
//                                 </div>
//                               )}
//                               {act.contra_accounts.length > 0 && (
//                                 <div className="mt-1.5 flex flex-wrap items-center gap-1">
//                                   <span className="text-[10px] font-semibold text-slate-400">
//                                     {isEn ? "Counter:" : "Lawan:"}
//                                   </span>
//                                   {act.contra_accounts.map((c) => (
//                                     <span
//                                       key={c.id}
//                                       className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700/80 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
//                                     >
//                                       <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
//                                         [{c.account_code}]
//                                       </span>
//                                       <span>{c.account_name}</span>
//                                     </span>
//                                   ))}
//                                 </div>
//                               )}
//                             </td>
//                             <td className="p-3 text-right font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
//                               {act.debit > 0 ? formatRp(act.debit) : "-"}
//                             </td>
//                             <td className="p-3 text-right font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap">
//                               {act.credit > 0 ? formatRp(act.credit) : "-"}
//                             </td>
//                             <td
//                               className={`p-3 text-right font-bold whitespace-nowrap bg-indigo-50/30 dark:bg-indigo-900/15 ${act.running_balance < 0
//                                 ? "text-red-600 dark:text-red-400"
//                                 : "text-slate-800 dark:text-white"
//                                 }`}
//                             >
//                               {formatSignedRp(act.running_balance)}
//                             </td>
//                           </tr>
//                         ))}
//                       </>
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pengajuan Biaya Belum Dibayar (Belum Masuk Jurnal) jika ada */}
//               {!detailLoading &&
//                 detailData &&
//                 detailData.pendingExpenses.length > 0 && (
//                   <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-900/15 p-4 space-y-2.5">
//                     <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300 uppercase">
//                       <Clock className="w-4 h-4 shrink-0" />
//                       <span>
//                         {isEn
//                           ? `Unpaid Expenses Linked to This Account (${detailData.pendingExpenses.length} items — Not Yet Posted to Journal)`
//                           : `Pengajuan Biaya Belum Dibayar Terkait Akun Ini (${detailData.pendingExpenses.length} item — Belum Terjurnal)`}
//                       </span>
//                     </div>
//                     <div className="space-y-1.5">
//                       {detailData.pendingExpenses.map((pe) => (
//                         <div
//                           key={pe.id}
//                           className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-slate-800 border border-amber-200/70 dark:border-amber-800/40 rounded-lg px-3 py-2 text-xs"
//                         >
//                           <div className="min-w-0">
//                             <div className="font-bold text-slate-800 dark:text-white">
//                               {pe.description}
//                             </div>
//                             <div className="text-slate-500 dark:text-slate-400 mt-0.5">
//                               {formatActivityDate(pe.date)}
//                               {pe.kbd_no ? ` • KBD: ${pe.kbd_no}` : ""}
//                               {pe.reimbursement_title
//                                 ? ` • ${pe.reimbursement_title}`
//                                 : ""}
//                             </div>
//                           </div>
//                           <div className="font-extrabold text-amber-700 dark:text-amber-400 whitespace-nowrap">
//                             {formatRp(pe.net_amount)}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//             </div>

//             {/* Footer Modal */}
//             <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
//               <span className="text-slate-500 dark:text-slate-400 font-semibold">
//                 {isEn
//                   ? `Showing ${filteredDetailActivities.length} of ${detailData?.summary.activity_count ?? 0
//                   } recorded journal activities`
//                   : `Menampilkan ${filteredDetailActivities.length} dari ${detailData?.summary.activity_count ?? 0
//                   } aktivitas jurnal tercatat`}
//               </span>
//               <button
//                 type="button"
//                 onClick={closeDetailModal}
//                 className="px-5 py-2 rounded-lg bg-slate-800 dark:bg-slate-600 hover:bg-slate-900 dark:hover:bg-slate-500 text-white font-bold transition-colors"
//               >
//                 {isEn ? "Close" : "Tutup"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   RotateCcw,
//   Eye,
//   Calendar,
//   ArrowUpDown,
//   Clock,
//   CheckCircle2,
//   Ban,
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
// } from "../components/TableColumnTools";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
//   excludeFromReport?: boolean;
// };

// type ExportPrintPayload = {
//   reportName: string;
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
// };

// type CoaPrintLabels = {
//   lang: string;
//   dateLocale: string;
//   printedAt: string;
//   printEmpty: string;
//   colCode: string;
//   colName: string;
//   colPos: string;
//   colBalanceGroup: string;
//   colNetBalance: string;
//   footerTotal: string;
//   balanced: string;
//   unbalanced: string;
// };

// type AccountPageCache = {
//   accounts: AccountRow[];
//   grandTotalDebit: number;
//   grandTotalKredit: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type ContraAccountItem = {
//   id: number;
//   account_code: string;
//   account_name: string;
//   debit: number;
//   credit: number;
// };

// type AccountActivityRow = {
//   entry_id: number;
//   journal_id: number;
//   date: string;
//   reference_no: string;
//   description: string;
//   source: string;
//   account_code: string;
//   account_name: string;
//   debit: number;
//   credit: number;
//   running_balance: number;
//   is_reconciled: boolean;
//   contra_accounts: ContraAccountItem[];
// };

// type PendingExpenseActivity = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   account_code: string;
//   status: string;
//   amount: number;
//   ppn_amount: number;
//   pph_amount: number;
//   net_amount: number;
//   description: string;
//   reimbursement_title?: string | null;
// };

// type AccountActivityPayload = {
//   account: {
//     code: string;
//     name: string;
//     isHeader: boolean;
//     pos: "D" | "K" | "-";
//     effectivePos: "D" | "K";
//     level: number;
//     childCodeCount: number;
//   };
//   summary: {
//     opening_balance: number;
//     total_debit: number;
//     total_credit: number;
//     ending_balance: number;
//     activity_count: number;
//   };
//   activities: AccountActivityRow[];
//   pendingExpenses: PendingExpenseActivity[];
// };

// type AccTextCol = "code" | "name" | "pos";
// type AccSortCol = AccTextCol | "debit" | "kredit" | "sisa";

// const ACC_TEXT_COLS: readonly AccTextCol[] = ["code", "name", "pos"];

// const CACHE_KEY = "bmp_accounts_coa_v2";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildCoaReportHtml = (
//   data: ExportPrintPayload,
//   labels: CoaPrintLabels
// ): string => {
//   const printedAt = new Date().toLocaleString(labels.dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const isBal =
//     Math.round(Number(data.grandTotalDebit ?? 0) * 100) ===
//     Math.round(Number(data.grandTotalKredit ?? 0) * 100);

//   const rowsHtml =
//     data.accounts.length === 0
//       ? `<tr><td colspan="6" class="center" style="padding: 16px;">${escapeHtml(
//           labels.printEmpty
//         )}</td></tr>`
//       : data.accounts
//           .map((acc) => {
//             const debitVal = Number(acc.debit ?? 0);
//             const kreditVal = Number(acc.kredit ?? 0);
//             const sisaVal = Number(acc.sisa ?? 0);
//             const indentPx = Number(acc.level ?? 0) * 14 + 6;

//             let sisaHtml = "";
//             if (sisaVal > 0) {
//               sisaHtml = `<span class="text-blue">${escapeHtml(
//                 formatRp(sisaVal)
//               )}</span>`;
//             } else if (sisaVal < 0) {
//               sisaHtml = `<span class="text-red">(${escapeHtml(
//                 formatRp(Math.abs(sisaVal))
//               )})</span>`;
//             }

//             return `
//               <tr>
//                 <td class="center font-mono ${
//                   acc.isHeader ? "bold" : ""
//                 }">${escapeHtml(acc.code)}</td>
//                 <td class="${
//                   acc.isHeader ? "bold" : ""
//                 }" style="padding-left: ${indentPx}px;">${escapeHtml(
//               acc.name
//             )}</td>
//                 <td class="center">${escapeHtml(acc.pos)}</td>
//                 <td class="right">${
//                   debitVal > 0 ? escapeHtml(formatRp(debitVal)) : ""
//                 }</td>
//                 <td class="right">${
//                   kreditVal > 0 ? escapeHtml(formatRp(kreditVal)) : ""
//                 }</td>
//                 <td class="right bold">${sisaHtml}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportName)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
//     .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
//     .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #1e293b; padding: 5px 6px; }
//     thead th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
//     tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
//     tfoot td { padding: 7px 6px; border-color: #1e293b; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
//     .text-blue { color: #2563eb; }
//     .text-red { color: #dc2626; }
//     .bal-ok { color: #34d399; }
//     .bal-err { color: #f87171; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="report-title">${escapeHtml(data.reportName)}</div>
//     <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     printedAt
//   )}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th rowspan="2" style="width: 11%;">${escapeHtml(labels.colCode)}</th>
//         <th rowspan="2" style="width: 35%;">${escapeHtml(labels.colName)}</th>
//         <th rowspan="2" style="width: 6%;">${escapeHtml(labels.colPos)}</th>
//         <th colspan="2" style="width: 32%;">${escapeHtml(
//           labels.colBalanceGroup
//         )}</th>
//         <th rowspan="2" style="width: 16%;">${escapeHtml(
//           labels.colNetBalance
//         )}</th>
//       </tr>
//       <tr>
//         <th style="width: 16%;">D</th>
//         <th style="width: 16%;">K</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="3" class="right">${escapeHtml(labels.footerTotal)}</td>
//         <td class="right">${escapeHtml(
//           formatRp(Number(data.grandTotalDebit ?? 0))
//         )}</td>
//         <td class="right">${escapeHtml(
//           formatRp(Number(data.grandTotalKredit ?? 0))
//         )}</td>
//         <td class="center ${isBal ? "bal-ok" : "bal-err"}">${escapeHtml(
//     isBal ? labels.balanced : labels.unbalanced
//   )}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printCoaReportDirect = (
//   data: ExportPrintPayload,
//   labels: CoaPrintLabels
// ) => {
//   const html = buildCoaReportHtml(data, labels);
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
//   document.title = data.reportName || "Chart of Accounts";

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

// export default function AccountPage() { 
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const colLabels = useMemo<Record<AccSortCol, string>>(
//     () => ({
//       code: t("accounts.colCode"),
//       name: t("accounts.colName"),
//       pos: t("accounts.colPos"),
//       debit: t("accounts.colDebit"),
//       kredit: t("accounts.colCredit"),
//       sisa: t("accounts.colNetBalance"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<AccountPageCache | null>(
//     readSwrCache<AccountPageCache>(CACHE_KEY)
//   );

//   const [accounts, setAccounts] = useState<AccountRow[]>(
//     () => initialCacheRef.current?.accounts ?? []
//   );
//   const [grandTotalDebit, setGrandTotalDebit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalDebit ?? 0
//   );
//   const [grandTotalKredit, setGrandTotalKredit] = useState<number>(
//     () => initialCacheRef.current?.grandTotalKredit ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [searchQuery, setSearchQuery] = useState("");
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
//   } = useTableColumnControls<AccTextCol, AccSortCol>(ACC_TEXT_COLS);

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
//   const [editingCode, setEditingCode] = useState<string | null>(null);
//   const [formCode, setFormCode] = useState("");
//   const [formName, setFormName] = useState("");
//   const [formIsHeader, setFormIsHeader] = useState(false);
//   const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
//   const [formLevel, setFormLevel] = useState<number>(0);

//   const [formExcludeFromReport, setFormExcludeFromReport] = useState(false);
//   const [togglingReportCode, setTogglingReportCode] = useState<string | null>(
//     null
//   );
//   const [confirmExcludeTarget, setConfirmExcludeTarget] =
//     useState<AccountRow | null>(null);
//   const [showExcludedOnly, setShowExcludedOnly] = useState(false);

//   // ================= MODAL DETAIL RIWAYAT AKTIVITAS AKUN =================
//   const [detailAccount, setDetailAccount] = useState<AccountRow | null>(null);
//   const [detailStartDate, setDetailStartDate] = useState("");
//   const [detailEndDate, setDetailEndDate] = useState("");
//   const [detailSearch, setDetailSearch] = useState("");
//   const [detailSourceFilter, setDetailSourceFilter] = useState("");
//   const [detailOrder, setDetailOrder] = useState<"desc" | "asc">("desc");
//   const [detailLoading, setDetailLoading] = useState(false);
//   const [detailError, setDetailError] = useState("");
//   const [detailData, setDetailData] = useState<AccountActivityPayload | null>(
//     null
//   );
//   const detailSeqRef = useRef(0);

//   const isDetailDateInvalid = Boolean(
//     detailStartDate && detailEndDate && detailStartDate > detailEndDate
//   );

//   const formatActivityDate = useCallback(
//     (s?: string | null) => {
//       if (!s) return "-";
//       const d = new Date(s);
//       if (Number.isNaN(d.getTime())) return s;
//       return d.toLocaleDateString(dateLocale, {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       });
//     },
//     [dateLocale]
//   );

//   const fetchAccountActivities = useCallback(
//     async (accCode: string, sDate: string, eDate: string) => {
//       const seq = ++detailSeqRef.current;
//       setDetailLoading(true);
//       setDetailError("");

//       try {
//         const params: Record<string, string> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;

//         const res = await api.get(
//           `/accounts/${encodeURIComponent(accCode)}/activities`,
//           { params }
//         );
//         if (seq !== detailSeqRef.current) return;
//         setDetailData(res.data?.data ?? null);
//       } catch (err) {
//         if (seq !== detailSeqRef.current) return;
//         setDetailError(
//           extractApiError(
//             err,
//             isEn
//               ? "Failed to load account activity history."
//               : "Gagal memuat riwayat aktivitas akun."
//           )
//         );
//       } finally {
//         if (seq === detailSeqRef.current) {
//           setDetailLoading(false);
//         }
//       }
//     },
//     [isEn]
//   );

//   const openDetailModal = (acc: AccountRow) => {
//     setDetailAccount(acc);
//     setDetailStartDate("");
//     setDetailEndDate("");
//     setDetailSearch("");
//     setDetailSourceFilter("");
//     setDetailOrder("desc");
//     setDetailData(null);
//     setDetailError("");
//   };

//   const closeDetailModal = () => {
//     detailSeqRef.current += 1;
//     setDetailAccount(null);
//     setDetailData(null);
//     setDetailError("");
//   };

//   // Auto-fetch setiap kali modal dibuka atau rentang tanggal diubah
//   useEffect(() => {
//     if (!detailAccount) return;
//     if (isDetailDateInvalid) return;
//     fetchAccountActivities(detailAccount.code, detailStartDate, detailEndDate);
//   }, [
//     detailAccount,
//     detailStartDate,
//     detailEndDate,
//     isDetailDateInvalid,
//     fetchAccountActivities,
//   ]);

//   const applyQuickRange = (preset: "all" | "this-month" | "this-year") => {
//     if (preset === "all") {
//       setDetailStartDate("");
//       setDetailEndDate("");
//       return;
//     }
//     const now = new Date();
//     const y = now.getFullYear();
//     const m = String(now.getMonth() + 1).padStart(2, "0");
//     const today = `${y}-${m}-${String(now.getDate()).padStart(2, "0")}`;

//     if (preset === "this-month") {
//       setDetailStartDate(`${y}-${m}-01`);
//       setDetailEndDate(today);
//     } else {
//       setDetailStartDate(`${y}-01-01`);
//       setDetailEndDate(today);
//     }
//   };

//   const detailSourceOptions = useMemo(() => {
//     const list = detailData?.activities ?? [];
//     return Array.from(new Set(list.map((a) => a.source))).sort();
//   }, [detailData?.activities]);

//   const filteredDetailActivities = useMemo(() => {
//     const list = detailData?.activities ?? [];
//     const q = detailSearch.trim().toLowerCase();

//     const matched = list.filter((row) => {
//       if (detailSourceFilter && row.source !== detailSourceFilter) {
//         return false;
//       }
//       if (q !== "") {
//         const contraText = row.contra_accounts
//           .map((c) => `${c.account_code} ${c.account_name}`)
//           .join(" ");
//         const hay = [
//           formatActivityDate(row.date),
//           row.reference_no,
//           row.description,
//           row.source,
//           row.account_code,
//           row.account_name,
//           contraText,
//           row.debit > 0 ? String(row.debit) : "",
//           row.credit > 0 ? String(row.credit) : "",
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!hay.includes(q)) return false;
//       }
//       return true;
//     });

//     return detailOrder === "desc" ? [...matched].reverse() : matched;
//   }, [
//     detailData?.activities,
//     detailSearch,
//     detailSourceFilter,
//     detailOrder,
//     formatActivityDate,
//   ]);

//   const formatSignedRp = (val: number) =>
//     val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

//   const fetchAccounts = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/accounts", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: AccountPageCache = {
//           accounts: d?.accounts ?? [],
//           grandTotalDebit: Number(d?.grandTotalDebit ?? 0),
//           grandTotalKredit: Number(d?.grandTotalKredit ?? 0),
//           permissions: d?.permissions ?? {
//             can_create: true,
//             can_update: true,
//             can_delete: true,
//           },
//         };

//         setAccounts(fresh.accounts);
//         setGrandTotalDebit(fresh.grandTotalDebit);
//         setGrandTotalKredit(fresh.grandTotalKredit);
//         setPermissions(fresh.permissions);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("accounts.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchAccounts(false);

//     const handleUpdated = () => fetchAccounts(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAccounts]);

//   const invalidateDependentSwr = () => {
//     clearSwrCacheByPrefix("bmp_accounts_");
//     clearSwrCacheByPrefix("bmp_journals_");
//     clearSwrCacheByPrefix("bmp_expenses_");
//     clearSwrCacheByPrefix("bmp_fixed_assets_");
//     clearSwrCacheByPrefix("bmp_purchase_");
//     clearSwrCacheByPrefix("bmp_sales_");
//     clearSwrCacheByPrefix("bmp_reports_");
//   };

//   const extractTextCol = useCallback(
//     (acc: AccountRow, col: AccTextCol): string => String(acc[col] ?? ""),
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(accounts, ACC_TEXT_COLS, extractTextCol),
//     [accounts, extractTextCol]
//   );

//   const excludedCount = useMemo(
//     () => accounts.filter((a) => !a.isHeader && a.excludeFromReport).length,
//     [accounts]
//   );

//   // Auto-matikan filter "Diabaikan" bila sudah tidak ada akun yang diabaikan
//   useEffect(() => {
//     if (!loading && showExcludedOnly && excludedCount === 0) {
//       setShowExcludedOnly(false);
//     }
//   }, [loading, showExcludedOnly, excludedCount]);

//   const displayedAccounts = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     const filtered = accounts.filter((acc) => {
//       if (showExcludedOnly && !acc.excludeFromReport) return false;
//       if (q !== "") {
//         const haystack = `${acc.code} ${acc.name} ${acc.pos}`.toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(acc.code, columnFilters.code)) return false;
//       if (!matchesTextColumnFilter(acc.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(acc.pos, columnFilters.pos)) return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "debit" || key === "kredit" || key === "sisa") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     accounts,
//     searchQuery,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     showExcludedOnly,
//   ]);

//   const hasAnyFilterOrSort =
//     searchQuery.trim() !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null ||
//     showExcludedOnly;

//   const openCreateModal = () => {
//     setEditingCode(null);
//     setFormCode("");
//     setFormName("");
//     setFormIsHeader(false);
//     setFormPos("-");
//     setFormLevel(0);
//     setFormExcludeFromReport(false);
//     setShowModal(true);
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setEditingCode(acc.code);
//     setFormCode(acc.code);
//     setFormName(acc.name);
//     setFormIsHeader(Boolean(acc.isHeader));
//     setFormPos(acc.pos);
//     setFormLevel(acc.level);
//     setFormExcludeFromReport(Boolean(acc.excludeFromReport));
//     setShowModal(true);
//   };

//   const handleSave = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const trimmedCode = formCode.trim();
//       const res = editingCode
//         ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
//             code: trimmedCode,
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//             exclude_from_report: formExcludeFromReport,
//           })
//         : await api.post("/accounts", {
//             code: trimmedCode,
//             name: formName.trim(),
//             is_header: formIsHeader,
//             normal_balance: formPos,
//             level: formLevel,
//             exclude_from_report: formExcludeFromReport,
//           });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("accounts.saveSuccess"),
//       });
//       setShowModal(false);
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("accounts.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       t("accounts.confirmDelete", { code: acc.code, name: acc.name })
//     );
//     if (!confirmed) return;

//     const prevAccounts = accounts;
//     const nextAccounts = accounts.filter((a) => a.code !== acc.code);

//     setFeedback(null);
//     setAccounts(nextAccounts);
//     writeSwrCache(CACHE_KEY, {
//       accounts: nextAccounts,
//       grandTotalDebit,
//       grandTotalKredit,
//       permissions,
//     });

//     try {
//       const res = await api.delete(
//         `/accounts/${encodeURIComponent(acc.code)}`
//       );
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("accounts.deleteSuccess"),
//       });
//       invalidateDependentSwr();
//       writeSwrCache(CACHE_KEY, {
//         accounts: nextAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setAccounts(prevAccounts);
//       writeSwrCache(CACHE_KEY, {
//         accounts: prevAccounts,
//         grandTotalDebit,
//         grandTotalKredit,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("accounts.errDelete")),
//       });
//     }
//   };

//   // const handleToggleExcludeReport = async (acc: AccountRow) => {
//   //   if (togglingReportCode) return;
//   //   const nextExclude = !Boolean(acc.excludeFromReport);

//   //   setTogglingReportCode(acc.code);
//   //   setFeedback(null);
//   //   try {
//   //     const res = await api.post(
//   //       `/accounts/${encodeURIComponent(acc.code)}/toggle-report-exclude`,
//   //       { exclude_from_report: nextExclude }
//   //     );
//   //     setFeedback({
//   //       type: "success",
//   //       msg:
//   //         res.data?.message ||
//   //         (nextExclude
//   //           ? isEn
//   //             ? `Account [${acc.code}] excluded from financial reports.`
//   //             : `Akun [${acc.code}] berhasil diabaikan dari Laporan Keuangan.`
//   //           : isEn
//   //           ? `Account [${acc.code}] re-included in financial reports.`
//   //           : `Akun [${acc.code}] diikutsertakan kembali di Laporan Keuangan.`),
//   //     });
//   //     invalidateDependentSwr();
//   //     await fetchAccounts(true);
//   //     window.dispatchEvent(new CustomEvent("finance-updated"));
//   //   } catch (err) {
//   //     setFeedback({
//   //       type: "error",
//   //       msg: extractApiError(
//   //         err,
//   //         isEn
//   //           ? "Failed to update report exclusion status."
//   //           : "Gagal memperbarui status pengabaian laporan."
//   //       ),
//   //     });
//   //   } finally {
//   //     setTogglingReportCode(null);
//   //   }
//   // };

//   const handleToggleExcludeReport = async (acc: AccountRow) => {
//     if (togglingReportCode) return;
//     const nextExclude = !Boolean(acc.excludeFromReport);

//     setTogglingReportCode(acc.code);
//     setFeedback(null);
//     try {
//       const res = await api.post(
//         `/accounts/${encodeURIComponent(acc.code)}/toggle-report-exclude`,
//         { exclude_from_report: nextExclude }
//       );
//       setFeedback({
//         type: "success",
//         msg:
//           res.data?.message ||
//           (nextExclude
//             ? isEn
//               ? `Account [${acc.code}] excluded from financial reports.`
//               : `Akun [${acc.code}] berhasil diabaikan dari Laporan Keuangan.`
//             : isEn
//             ? `Account [${acc.code}] re-included in financial reports.`
//             : `Akun [${acc.code}] diikutsertakan kembali di Laporan Keuangan.`),
//       });
//       setConfirmExcludeTarget(null);
//       invalidateDependentSwr();
//       await fetchAccounts(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(
//           err,
//           isEn
//             ? "Failed to update report exclusion status."
//             : "Gagal memperbarui status pengabaian laporan."
//         ),
//       });
//     } finally {
//       setTogglingReportCode(null);
//     }
//   };

//   const handleExport = async (
//     type: "internal" | "pajak",
//     format: "csv" | "pdf"
//   ) => {
//     if (exporting) return;
//     setExporting(true);
//     setFeedback(null);
//     try {
//       if (format === "csv") {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `CoA_${type}.xls`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/accounts/export", {
//           params: { type, format: "json" },
//         });
//         const d: ExportPrintPayload | undefined = res.data?.data;
//         if (d) {
//           printCoaReportDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             dateLocale,
//             printedAt: t("accounts.printedAt"),
//             printEmpty: t("accounts.printEmpty"),
//             colCode: t("accounts.colCode"),
//             colName: t("accounts.colName"),
//             colPos: t("accounts.colPos"),
//             colBalanceGroup: t("accounts.colBalanceGroup"),
//             colNetBalance: t("accounts.colNetBalance"),
//             footerTotal: t("accounts.footerTotal"),
//             balanced: t("accounts.balanced"),
//             unbalanced: t("accounts.unbalanced"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("accounts.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK */}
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
//             <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
//             {t("accounts.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("accounts.subtitle")}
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
//               {exporting ? t("accounts.preparing") : t("accounts.exportBtn")}
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("accounts.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("accounts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("internal", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
//                 >
//                   {t("accounts.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("accounts.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "csv")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("accounts.downloadExcel")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExport("pajak", "pdf")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
//                 >
//                   {t("accounts.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {permissions.can_create && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
//             >
//               <Plus className="w-4 h-4" /> {t("accounts.addBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
//         <div className="mb-4 space-y-3">
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             <div className="text-center sm:text-left">
//               <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//                 PT. BERLIAN MANDIRI PERKASA
//               </h2>
//               <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
//                 {t("accounts.tableSubtitle")}
//               </p>
//             </div>

//             {/* PENCARIAN REAL-TIME 0ms */}
//             <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//               <div className="relative flex-1 sm:w-80">
//                 <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder={t("accounts.searchPlaceholder")}
//                   className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//                 />
//                 {searchQuery && (
//                   <button
//                     type="button"
//                     onClick={() => setSearchQuery("")}
//                     className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-4 h-4" />
//                   </button>
//                 )}
//               </div>

//               {excludedCount > 0 && (
//                 <button
//                   type="button"
//                   onClick={() => setShowExcludedOnly((prev) => !prev)}
//                   className={`px-3 py-2 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 shrink-0 transition-colors ${
//                     showExcludedOnly
//                       ? "bg-amber-600 text-white border-amber-600"
//                       : "bg-amber-50 dark:bg-amber-900/25 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100"
//                   }`}
//                 >
//                   <Ban className="w-3.5 h-3.5" />
//                   {isEn
//                     ? `Ignored (${excludedCount})`
//                     : `Diabaikan (${excludedCount})`}
//                 </button>
//               )}

//               {hasAnyFilterOrSort && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearchQuery("");
//                     resetAllColumnControls();
//                     setShowExcludedOnly(false);
//                   }}
//                   className="px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
//                 >
//                   <RotateCcw className="w-3.5 h-3.5" /> {t("accounts.reset")}
//                 </button>
//               )}
//             </div>
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("accounts.showingCount", {
//                   shown: displayedAccounts.length,
//                   total: accounts.length,
//                 })}
//               </span>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {showExcludedOnly && (
//                     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold">
//                       <Ban className="w-3 h-3" />
//                       {isEn ? "Excluded Only" : "Hanya Diabaikan"}
//                       <button
//                         type="button"
//                         onClick={() => setShowExcludedOnly(false)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   )}
//                   {ACC_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("accounts.startsWith")} "${f.firstLetter}"`}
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
//                       {t("accounts.sortPrefix")} {colLabels[sortConfig.key]} (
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

//         <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[920px]">
//           <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
//             <tr>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-28"
//               >
//                 <TextColumnHeader
//                   label={colLabels.code}
//                   colKey="code"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.code}
//                   isOpen={openFilterCol?.key === "code"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2"
//               >
//                 <TextColumnHeader
//                   label={colLabels.name}
//                   colKey="name"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.name}
//                   isOpen={openFilterCol?.key === "name"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-24"
//               >
//                 <TextColumnHeader
//                   label={colLabels.pos}
//                   colKey="pos"
//                   sortConfig={sortConfig}
//                   filter={columnFilters.pos}
//                   isOpen={openFilterCol?.key === "pos"}
//                   onToggleSort={toggleSort}
//                   onOpenPopover={openPopover}
//                   align="center"
//                 />
//               </th>
//               <th
//                 colSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center"
//               >
//                 {t("accounts.colBalanceGroup")}
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 w-40"
//               >
//                 <NumericColumnHeader
//                   label={colLabels.sisa}
//                   colKey="sisa"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th
//                 rowSpan={2}
//                 className="border border-slate-400 dark:border-slate-600 p-2 text-center w-40"
//               >
//                 {t("accounts.colAction")}
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="D"
//                   colKey="debit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//               <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
//                 <NumericColumnHeader
//                   label="K"
//                   colKey="kredit"
//                   sortConfig={sortConfig}
//                   onToggleSort={toggleSort}
//                   align="right"
//                 />
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               Array.from({ length: 8 }).map((_, i) => (
//                 <tr key={i} className="animate-pulse">
//                   {Array.from({ length: 7 }).map((__, c) => (
//                     <td
//                       key={c}
//                       className="border border-slate-300 dark:border-slate-600 p-2.5"
//                     >
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : accounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   {t("accounts.empty")}
//                 </td>
//               </tr>
//             ) : displayedAccounts.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
//                 >
//                   {t("accounts.emptyFiltered")}
//                 </td>
//               </tr>
//             ) : (
//               displayedAccounts.map((acc) => (
//                 <tr
//                   key={acc.code}
//                   className={`transition-colors ${
//                     acc.excludeFromReport
//                       ? "bg-amber-50/50 dark:bg-amber-900/15 hover:bg-amber-50 dark:hover:bg-amber-900/25"
//                       : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                   }`}
//                 >
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 ${
//                       acc.isHeader
//                         ? "font-bold text-slate-900 dark:text-white"
//                         : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     <div className="flex flex-wrap items-center gap-2">
//                       <span className={acc.excludeFromReport ? "opacity-75" : ""}>
//                         {acc.name}
//                       </span>
//                       {acc.excludeFromReport && (
//                         <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300/70 dark:border-amber-700/60">
//                           <Ban className="w-2.5 h-2.5" />
//                           {isEn ? "Excluded from Reports" : "Diabaikan di Laporan"}
//                         </span>
//                       )}
//                     </div>
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700 dark:text-blue-400"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600 dark:text-red-400"
//                         : "font-bold"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
//                     <div className="flex items-center justify-center gap-1">
//                       <button
//                         type="button"
//                         onClick={() => openDetailModal(acc)}
//                         className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
//                         title={
//                           isEn
//                             ? "View Account Activity History"
//                             : "Lihat Riwayat Aktivitas Akun"
//                         }
//                       >
//                         <Eye className="w-4 h-4" />
//                       </button>
//                       {/* {permissions.can_update && (
//                         <button
//                           type="button"
//                           disabled={togglingReportCode === acc.code}
//                           onClick={() => handleToggleExcludeReport(acc)}
//                           className={`p-2 rounded-lg transition-colors disabled:opacity-50 ${
//                             acc.excludeFromReport
//                               ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60"
//                               : "text-slate-400 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20"
//                           }`}
//                           title={
//                             acc.excludeFromReport
//                               ? isEn
//                                 ? "Include back in Financial Reports"
//                                 : "Sertakan kembali di Laporan Keuangan"
//                               : isEn
//                               ? "Ignore / Exclude from Financial Reports"
//                               : "Abaikan akun ini dari Laporan Keuangan"
//                           }
//                         >
//                           <Ban className="w-4 h-4" />
//                         </button>
//                       )} */}
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           disabled={togglingReportCode === acc.code}
//                           onClick={() => setConfirmExcludeTarget(acc)}
//                           className={`p-2 rounded-lg transition-colors disabled:opacity-50 ${
//                             acc.excludeFromReport
//                               ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60"
//                               : "text-slate-400 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20"
//                           }`}
//                           title={
//                             acc.excludeFromReport
//                               ? isEn
//                                 ? "Include back in Financial Reports"
//                                 : "Sertakan kembali di Laporan Keuangan"
//                               : isEn
//                               ? "Ignore / Exclude from Financial Reports"
//                               : "Abaikan akun ini dari Laporan Keuangan"
//                           }
//                         >
//                           <Ban className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_update && (
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(acc)}
//                           className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
//                           title={t("accounts.editTitle")}
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                       )}
//                       {permissions.can_delete && (
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(acc)}
//                           className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
//                           title={t("accounts.deleteTitle")}
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>

//           {/* FOOTER TOTAL NERACA SALDO */}
//           {!loading && accounts.length > 0 && (
//             <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   {t("accounts.footerTotal")}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
//                       {t("accounts.balanced")}
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
//                       title={t("accounts.diffTooltip", {
//                         amount: formatRp(selisih),
//                       })}
//                     >
//                       {t("accounts.unbalanced")}
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3" />
//               </tr>
//             </tfoot>
//           )}
//         </table>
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

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold text-slate-800 dark:text-white">
//                 {editingCode
//                   ? t("accounts.modalEditTitle")
//                   : t("accounts.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("accounts.labelCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formCode}
//                   onChange={(e) => setFormCode(e.target.value)}
//                   placeholder={t("accounts.codePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-mono font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 {editingCode && formCode.trim() !== editingCode && (
//                   <p className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 rounded-lg px-2.5 py-1.5">
//                     Kode akan diubah dari{" "}
//                     <span className="font-mono font-bold">{editingCode}</span>{" "}
//                     menjadi{" "}
//                     <span className="font-mono font-bold">
//                       {formCode.trim() || "-"}
//                     </span>
//                     . Seluruh saldo, jurnal, dan transaksi terkait akan otomatis
//                     mengikuti kode baru.
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("accounts.labelName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formName}
//                   onChange={(e) => setFormName(e.target.value)}
//                   placeholder={t("accounts.namePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formIsHeader}
//                   onChange={(e) => setFormIsHeader(e.target.checked)}
//                   className="w-5 h-5 text-blue-600 rounded cursor-pointer"
//                 />
//                 <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
//                   {t("accounts.labelIsHeader")}
//                 </span>
//               </label>

//               <label className="flex items-start gap-2.5 p-3 bg-amber-50/60 dark:bg-amber-900/15 rounded-lg border border-amber-200 dark:border-amber-800/40 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={formExcludeFromReport}
//                   onChange={(e) => setFormExcludeFromReport(e.target.checked)}
//                   className="w-4 h-4 mt-0.5 text-amber-600 rounded cursor-pointer"
//                 />
//                 <div className="text-xs">
//                   <span className="font-bold text-amber-900 dark:text-amber-300 block">
//                     {isEn
//                       ? "Exclude from Financial Reports"
//                       : "Abaikan dari Laporan Keuangan"}
//                   </span>
//                   <span className="text-amber-700/90 dark:text-amber-400/80">
//                     {isEn
//                       ? "Excluded from Profit & Loss, Balance Sheet, and Cash Flow, but remains active in Journals & other modules."
//                       : "Tidak dihitung di Laba Rugi, Neraca, & Arus Kas, namun tetap aktif di Jurnal dan modul lainnya."}
//                   </span>
//                 </div>
//               </label>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("accounts.labelPos")}
//                   </label>
//                   <select
//                     value={formPos}
//                     onChange={(e) =>
//                       setFormPos(e.target.value as "-" | "D" | "K")
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">{t("accounts.posNeutral")}</option>
//                     <option value="D">{t("accounts.posDebit")}</option>
//                     <option value="K">{t("accounts.posCredit")}</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("accounts.labelLevel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={formLevel}
//                     onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("accounts.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("accounts.saving") : t("accounts.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL RIWAYAT AKTIVITAS AKUN COA */}
//       {detailAccount && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
//           onClick={closeDetailModal}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Header Modal */}
//             <div className="flex justify-between items-start gap-4 p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 shrink-0">
//               <div className="min-w-0">
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-extrabold border border-indigo-200 dark:border-indigo-800">
//                     {detailAccount.code}
//                   </span>
//                   <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white truncate">
//                     {detailAccount.name}
//                   </h3>
//                   <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
//                     {detailAccount.isHeader
//                       ? isEn
//                         ? `Header (${detailData?.account.childCodeCount ?? 0} sub-accounts)`
//                         : `Header (${detailData?.account.childCodeCount ?? 0} sub-akun)`
//                       : isEn
//                       ? "Detail Account"
//                       : "Akun Detail"}
//                   </span>
//                   <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
//                     Normal:{" "}
//                     {(detailData?.account.effectivePos ?? detailAccount.pos) === "K"
//                       ? isEn
//                         ? "Credit (K)"
//                         : "Kredit (K)"
//                       : isEn
//                       ? "Debit (D)"
//                       : "Debit (D)"}
//                   </span>
//                 </div>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
//                   {isEn
//                     ? "Complete chronological history of all transactions and events associated with this account."
//                     : "Seluruh riwayat aktivitas, mutasi, dan kejadian transaksi yang terkait dengan akun ini."}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={closeDetailModal}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1.5 shadow-sm shrink-0"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Filter Rentang Tanggal + Preset + Search */}
//             <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 space-y-3 shrink-0">
//               <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
//                 {/* Rentang Tanggal */}
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
//                     <Calendar className="w-4 h-4 text-indigo-500" />
//                     {isEn ? "Period:" : "Periode:"}
//                   </span>
//                   <input
//                     type="date"
//                     value={detailStartDate}
//                     max={detailEndDate || undefined}
//                     onChange={(e) => setDetailStartDate(e.target.value)}
//                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//                   />
//                   <span className="text-slate-400 font-bold">-</span>
//                   <input
//                     type="date"
//                     value={detailEndDate}
//                     min={detailStartDate || undefined}
//                     onChange={(e) => setDetailEndDate(e.target.value)}
//                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
//                   />

//                   <div className="inline-flex items-center gap-1 ml-1">
//                     <button
//                       type="button"
//                       onClick={() => applyQuickRange("all")}
//                       className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
//                         !detailStartDate && !detailEndDate
//                           ? "bg-indigo-600 text-white border-indigo-600"
//                           : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200"
//                       }`}
//                     >
//                       {isEn ? "All" : "Semua"}
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => applyQuickRange("this-month")}
//                       className="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
//                     >
//                       {isEn ? "This Month" : "Bulan Ini"}
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => applyQuickRange("this-year")}
//                       className="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
//                     >
//                       {isEn ? "This Year" : "Tahun Ini"}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Search + Filter Sumber Kejadian + Urutan */}
//                 <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
//                   <select
//                     value={detailSourceFilter}
//                     onChange={(e) => setDetailSourceFilter(e.target.value)}
//                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
//                   >
//                     <option value="">
//                       {isEn ? "All Event Types" : "Semua Sumber Kejadian"}
//                     </option>
//                     {detailSourceOptions.map((src) => (
//                       <option key={src} value={src}>
//                         {src}
//                       </option>
//                     ))}
//                   </select>

//                   <div className="relative flex-1 sm:w-56">
//                     <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//                     <input
//                       type="text"
//                       value={detailSearch}
//                       onChange={(e) => setDetailSearch(e.target.value)}
//                       placeholder={
//                         isEn
//                           ? "Search ref, desc, contra..."
//                           : "Cari ref, uraian, akun lawan..."
//                       }
//                       className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                     {detailSearch && (
//                       <button
//                         type="button"
//                         onClick={() => setDetailSearch("")}
//                         className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                       >
//                         <X className="w-3.5 h-3.5" />
//                       </button>
//                     )}
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setDetailOrder((prev) => (prev === "desc" ? "asc" : "desc"))
//                     }
//                     className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
//                     title={isEn ? "Toggle sort order" : "Ubah urutan tanggal"}
//                   >
//                     <ArrowUpDown className="w-3.5 h-3.5" />
//                     {detailOrder === "desc"
//                       ? isEn
//                         ? "Newest"
//                         : "Terbaru"
//                       : isEn
//                       ? "Oldest"
//                       : "Terlama"}
//                   </button>
//                 </div>
//               </div>

//               {isDetailDateInvalid && (
//                 <p className="text-xs font-semibold text-red-600 dark:text-red-400">
//                   {isEn
//                     ? "Start date cannot be later than end date."
//                     : "Tanggal awal tidak boleh lebih besar dari tanggal akhir."}
//                 </p>
//               )}

//               {detailError && (
//                 <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
//                   {detailError}
//                 </div>
//               )}

//               {/* Ringkasan Saldo 4 Kartu */}
//               <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
//                 <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
//                   <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
//                     {isEn ? "Opening Balance" : "Saldo Awal"}
//                   </div>
//                   <div className="text-sm sm:text-base font-black text-slate-800 dark:text-white mt-0.5">
//                     {detailLoading
//                       ? "..."
//                       : formatSignedRp(detailData?.summary.opening_balance ?? 0)}
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50">
//                   <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
//                     {isEn ? "Period Debit" : "Mutasi Debit"}
//                   </div>
//                   <div className="text-sm sm:text-base font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
//                     {detailLoading
//                       ? "..."
//                       : formatRp(detailData?.summary.total_debit ?? 0)}
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50">
//                   <div className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-400">
//                     {isEn ? "Period Credit" : "Mutasi Kredit"}
//                   </div>
//                   <div className="text-sm sm:text-base font-black text-blue-700 dark:text-blue-300 mt-0.5">
//                     {detailLoading
//                       ? "..."
//                       : formatRp(detailData?.summary.total_credit ?? 0)}
//                   </div>
//                 </div>
//                 <div className="p-3 rounded-lg bg-indigo-50/80 dark:bg-indigo-900/25 border border-indigo-200 dark:border-indigo-800/60">
//                   <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
//                     {isEn ? "Ending Balance" : "Saldo Akhir"}
//                   </div>
//                   <div
//                     className={`text-sm sm:text-base font-black mt-0.5 ${
//                       (detailData?.summary.ending_balance ?? 0) < 0
//                         ? "text-red-600 dark:text-red-400"
//                         : "text-indigo-700 dark:text-indigo-300"
//                     }`}
//                   >
//                     {detailLoading
//                       ? "..."
//                       : formatSignedRp(detailData?.summary.ending_balance ?? 0)}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Body Scrollable: Tabel Riwayat Aktivitas */}
//             <div className="overflow-y-auto flex-1 p-4 space-y-4">
//               <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
//                 <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[820px]">
//                   <thead className="bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 sticky top-0 z-10">
//                     <tr>
//                       <th className="p-3 w-28 text-center">
//                         {isEn ? "Date" : "Tanggal"}
//                       </th>
//                       <th className="p-3 w-44">
//                         {isEn ? "Reference & Event" : "No. Ref & Kejadian"}
//                       </th>
//                       <th className="p-3">
//                         {isEn
//                           ? "Description & Counter Account"
//                           : "Uraian Aktivitas & Akun Lawan"}
//                       </th>
//                       <th className="p-3 w-32 text-right">Debit</th>
//                       <th className="p-3 w-32 text-right">
//                         {isEn ? "Credit" : "Kredit"}
//                       </th>
//                       <th className="p-3 w-36 text-right bg-indigo-50/80 dark:bg-indigo-900/30">
//                         {isEn ? "Balance" : "Saldo"}
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
//                     {detailLoading ? (
//                       Array.from({ length: 5 }).map((_, i) => (
//                         <tr key={i} className="animate-pulse">
//                           {Array.from({ length: 6 }).map((__, c) => (
//                             <td key={c} className="p-3">
//                               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
//                             </td>
//                           ))}
//                         </tr>
//                       ))
//                     ) : filteredDetailActivities.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={6}
//                           className="p-10 text-center text-slate-500 dark:text-slate-400"
//                         >
//                           {detailSearch || detailSourceFilter
//                             ? isEn
//                               ? "No activities match your current search/filter."
//                               : "Tidak ada aktivitas yang cocok dengan pencarian/filter."
//                             : isEn
//                             ? "No recorded journal activity for this account in the selected period."
//                             : "Belum ada riwayat aktivitas jurnal untuk akun ini pada periode yang dipilih."}
//                         </td>
//                       </tr>
//                     ) : (
//                       <>
//                         {detailStartDate &&
//                           detailOrder === "asc" &&
//                           !detailSearch &&
//                           !detailSourceFilter && (
//                             <tr className="bg-amber-50/60 dark:bg-amber-900/15 font-semibold">
//                               <td className="p-3 text-center text-slate-500">
//                                 {formatActivityDate(detailStartDate)}
//                               </td>
//                               <td className="p-3 text-slate-400">-</td>
//                               <td className="p-3 font-bold uppercase text-amber-800 dark:text-amber-300">
//                                 {isEn
//                                   ? "Opening Balance (Before Period)"
//                                   : "Saldo Awal (Sebelum Periode)"}
//                               </td>
//                               <td className="p-3 text-right text-slate-400">-</td>
//                               <td className="p-3 text-right text-slate-400">-</td>
//                               <td className="p-3 text-right font-black bg-indigo-50/40 dark:bg-indigo-900/20">
//                                 {formatSignedRp(
//                                   detailData?.summary.opening_balance ?? 0
//                                 )}
//                               </td>
//                             </tr>
//                           )}

//                         {filteredDetailActivities.map((act) => (
//                           <tr
//                             key={act.entry_id}
//                             className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
//                           >
//                             <td className="p-3 text-center whitespace-nowrap font-medium text-slate-600 dark:text-slate-300">
//                               {formatActivityDate(act.date)}
//                             </td>
//                             <td className="p-3">
//                               <div className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 break-all">
//                                 {act.reference_no}
//                               </div>
//                               <div className="flex flex-wrap items-center gap-1 mt-1">
//                                 <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
//                                   {act.source}
//                                 </span>
//                                 {act.is_reconciled && (
//                                   <span
//                                     title={
//                                       isEn ? "Reconciled" : "Sudah Terekonsiliasi"
//                                     }
//                                     className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
//                                   >
//                                     <CheckCircle2 className="w-2.5 h-2.5" /> Rekonsil
//                                   </span>
//                                 )}
//                               </div>
//                             </td>
//                             <td className="p-3">
//                               <div className="font-medium text-slate-800 dark:text-slate-100 whitespace-pre-line">
//                                 {act.description}
//                               </div>
//                               {detailAccount.isHeader && (
//                                 <div className="mt-1 text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400">
//                                   {isEn ? "Sub-account:" : "Akun:"} [{act.account_code}]{" "}
//                                   {act.account_name}
//                                 </div>
//                               )}
//                               {act.contra_accounts.length > 0 && (
//                                 <div className="mt-1.5 flex flex-wrap items-center gap-1">
//                                   <span className="text-[10px] font-semibold text-slate-400">
//                                     {isEn ? "Counter:" : "Lawan:"}
//                                   </span>
//                                   {act.contra_accounts.map((c) => (
//                                     <span
//                                       key={c.id}
//                                       className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700/80 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
//                                     >
//                                       <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
//                                         [{c.account_code}]
//                                       </span>
//                                       <span>{c.account_name}</span>
//                                     </span>
//                                   ))}
//                                 </div>
//                               )}
//                             </td>
//                             <td className="p-3 text-right font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
//                               {act.debit > 0 ? formatRp(act.debit) : "-"}
//                             </td>
//                             <td className="p-3 text-right font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap">
//                               {act.credit > 0 ? formatRp(act.credit) : "-"}
//                             </td>
//                             <td
//                               className={`p-3 text-right font-bold whitespace-nowrap bg-indigo-50/30 dark:bg-indigo-900/15 ${
//                                 act.running_balance < 0
//                                   ? "text-red-600 dark:text-red-400"
//                                   : "text-slate-800 dark:text-white"
//                               }`}
//                             >
//                               {formatSignedRp(act.running_balance)}
//                             </td>
//                           </tr>
//                         ))}
//                       </>
//                     )}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pengajuan Biaya Belum Dibayar (Belum Masuk Jurnal) jika ada */}
//               {!detailLoading &&
//                 detailData &&
//                 detailData.pendingExpenses.length > 0 && (
//                   <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-900/15 p-4 space-y-2.5">
//                     <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300 uppercase">
//                       <Clock className="w-4 h-4 shrink-0" />
//                       <span>
//                         {isEn
//                           ? `Unpaid Expenses Linked to This Account (${detailData.pendingExpenses.length} items — Not Yet Posted to Journal)`
//                           : `Pengajuan Biaya Belum Dibayar Terkait Akun Ini (${detailData.pendingExpenses.length} item — Belum Terjurnal)`}
//                       </span>
//                     </div>
//                     <div className="space-y-1.5">
//                       {detailData.pendingExpenses.map((pe) => (
//                         <div
//                           key={pe.id}
//                           className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-slate-800 border border-amber-200/70 dark:border-amber-800/40 rounded-lg px-3 py-2 text-xs"
//                         >
//                           <div className="min-w-0">
//                             <div className="font-bold text-slate-800 dark:text-white">
//                               {pe.description}
//                             </div>
//                             <div className="text-slate-500 dark:text-slate-400 mt-0.5">
//                               {formatActivityDate(pe.date)}
//                               {pe.kbd_no ? ` • KBD: ${pe.kbd_no}` : ""}
//                               {pe.reimbursement_title
//                                 ? ` • ${pe.reimbursement_title}`
//                                 : ""}
//                             </div>
//                           </div>
//                           <div className="font-extrabold text-amber-700 dark:text-amber-400 whitespace-nowrap">
//                             {formatRp(pe.net_amount)}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//             </div>

//             {/* Footer Modal */}
//             <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
//               <span className="text-slate-500 dark:text-slate-400 font-semibold">
//                 {isEn
//                   ? `Showing ${filteredDetailActivities.length} of ${
//                       detailData?.summary.activity_count ?? 0
//                     } recorded journal activities`
//                   : `Menampilkan ${filteredDetailActivities.length} dari ${
//                       detailData?.summary.activity_count ?? 0
//                     } aktivitas jurnal tercatat`}
//               </span>
//               <button
//                 type="button"
//                 onClick={closeDetailModal}
//                 className="px-5 py-2 rounded-lg bg-slate-800 dark:bg-slate-600 hover:bg-slate-900 dark:hover:bg-slate-500 text-white font-bold transition-colors"
//               >
//                 {isEn ? "Close" : "Tutup"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {/* MODAL KONFIRMASI ABAIKAN / SERTAKAN KEMBALI AKUN DI LAPORAN */}
//       {confirmExcludeTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => {
//             if (!togglingReportCode) setConfirmExcludeTarget(null);
//           }}
//         >
//           <div
//             className={`bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 transition-colors ${
//               confirmExcludeTarget.excludeFromReport
//                 ? "border-emerald-600"
//                 : "border-amber-500"
//             }`}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//               <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                 {confirmExcludeTarget.excludeFromReport ? (
//                   <>
//                     <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
//                     {isEn
//                       ? "Include Account in Reports?"
//                       : "Sertakan Akun di Laporan?"}
//                   </>
//                 ) : (
//                   <>
//                     <Ban className="w-5 h-5 text-amber-500 shrink-0" />
//                     {isEn
//                       ? "Exclude Account from Reports?"
//                       : "Abaikan Akun dari Laporan?"}
//                   </>
//                 )}
//               </h3>
//               <button
//                 type="button"
//                 disabled={Boolean(togglingReportCode)}
//                 onClick={() => setConfirmExcludeTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1 disabled:opacity-40"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             <div className="p-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
//               <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
//                 <div className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
//                   {confirmExcludeTarget.code}
//                 </div>
//                 <div className="font-bold text-slate-800 dark:text-white mt-0.5">
//                   {confirmExcludeTarget.name}
//                 </div>
//               </div>

//               {confirmExcludeTarget.excludeFromReport ? (
//                 <p>
//                   {isEn
//                     ? "Do you want to include this account back into Financial Report calculations (Profit & Loss, Balance Sheet, and Cash Flow)?"
//                     : "Apakah Anda yakin ingin menyertakan kembali akun ini ke dalam perhitungan Laporan Keuangan (Laba Rugi, Neraca, dan Arus Kas)?"}
//                 </p>
//               ) : (
//                 <p>
//                   {isEn
//                     ? "Do you want to exclude this account from Financial Report calculations? This account will remain active in Journals and other modules."
//                     : "Apakah Anda yakin ingin mengabaikan akun ini dari perhitungan Laporan Keuangan? Akun ini tetap aktif di Jurnal dan modul lainnya."}
//                 </p>
//               )}

//               {confirmExcludeTarget.isHeader && (
//                 <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-lg px-3 py-2">
//                   {isEn
//                     ? "Note: This is a Header account. All sub-accounts under it will also be updated."
//                     : "Catatan: Ini adalah akun Header. Seluruh sub-akun di bawahnya juga akan ikut diperbarui."}
//                 </p>
//               )}
//             </div>

//             <div className="flex justify-end gap-2.5 px-5 py-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50">
//               <button
//                 type="button"
//                 disabled={Boolean(togglingReportCode)}
//                 onClick={() => setConfirmExcludeTarget(null)}
//                 className="px-5 py-2 rounded-lg text-sm font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
//               >
//                 {isEn ? "No" : "Tidak"}
//               </button>
//               <button
//                 type="button"
//                 disabled={Boolean(togglingReportCode)}
//                 onClick={() => handleToggleExcludeReport(confirmExcludeTarget)}
//                 className={`px-5 py-2 rounded-lg text-sm font-bold text-white shadow-sm disabled:opacity-50 transition-colors ${
//                   confirmExcludeTarget.excludeFromReport
//                     ? "bg-emerald-600 hover:bg-emerald-700"
//                     : "bg-amber-600 hover:bg-amber-700"
//                 }`}
//               >
//                 {togglingReportCode === confirmExcludeTarget.code
//                   ? isEn
//                     ? "Processing..."
//                     : "Memproses..."
//                   : isEn
//                   ? "Yes"
//                   : "Ya"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/AccountPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  Book,
  Printer,
  Plus,
  Search,
  X,
  Edit,
  Trash2,
  Save,
  RotateCcw,
  Eye,
  Calendar,
  ArrowUpDown,
  Clock,
  CheckCircle2,
  Ban,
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
} from "../components/TableColumnTools";
import {
  swalSuccess,
  swalError,
  swalConfirm,
  swalConfirmDelete,
} from "../lib/swal";

type AccountRow = {
  code: string;
  name: string;
  isHeader: boolean;
  pos: "D" | "K" | "-";
  level: number;
  debit: number | null;
  kredit: number | null;
  sisa: number;
  excludeFromReport?: boolean;
};

type ExportPrintPayload = {
  reportName: string;
  accounts: AccountRow[];
  grandTotalDebit: number;
  grandTotalKredit: number;
};

type CoaPrintLabels = {
  lang: string;
  dateLocale: string;
  printedAt: string;
  printEmpty: string;
  colCode: string;
  colName: string;
  colPos: string;
  colBalanceGroup: string;
  colNetBalance: string;
  footerTotal: string;
  balanced: string;
  unbalanced: string;
};

type AccountPageCache = {
  accounts: AccountRow[];
  grandTotalDebit: number;
  grandTotalKredit: number;
  permissions: {
    can_create: boolean;
    can_update: boolean;
    can_delete: boolean;
  };
};

type ContraAccountItem = {
  id: number;
  account_code: string;
  account_name: string;
  debit: number;
  credit: number;
};

type AccountActivityRow = {
  entry_id: number;
  journal_id: number;
  date: string;
  reference_no: string;
  description: string;
  source: string;
  account_code: string;
  account_name: string;
  debit: number;
  credit: number;
  running_balance: number;
  is_reconciled: boolean;
  contra_accounts: ContraAccountItem[];
};

type PendingExpenseActivity = {
  id: number;
  date: string;
  kbd_no?: string | null;
  reference_no?: string | null;
  account_code: string;
  status: string;
  amount: number;
  ppn_amount: number;
  pph_amount: number;
  net_amount: number;
  description: string;
  reimbursement_title?: string | null;
};

type AccountActivityPayload = {
  account: {
    code: string;
    name: string;
    isHeader: boolean;
    pos: "D" | "K" | "-";
    effectivePos: "D" | "K";
    level: number;
    childCodeCount: number;
  };
  summary: {
    opening_balance: number;
    total_debit: number;
    total_credit: number;
    ending_balance: number;
    activity_count: number;
  };
  activities: AccountActivityRow[];
  pendingExpenses: PendingExpenseActivity[];
};

type AccTextCol = "code" | "name" | "pos";
type AccSortCol = AccTextCol | "debit" | "kredit" | "sisa";

const ACC_TEXT_COLS: readonly AccTextCol[] = ["code", "name", "pos"];

const CACHE_KEY = "bmp_accounts_coa_v2";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildCoaReportHtml = (
  data: ExportPrintPayload,
  labels: CoaPrintLabels
): string => {
  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const isBal =
    Math.round(Number(data.grandTotalDebit ?? 0) * 100) ===
    Math.round(Number(data.grandTotalKredit ?? 0) * 100);

  const rowsHtml =
    data.accounts.length === 0
      ? `<tr><td colspan="6" class="center" style="padding: 16px;">${escapeHtml(
          labels.printEmpty
        )}</td></tr>`
      : data.accounts
          .map((acc) => {
            const debitVal = Number(acc.debit ?? 0);
            const kreditVal = Number(acc.kredit ?? 0);
            const sisaVal = Number(acc.sisa ?? 0);
            const indentPx = Number(acc.level ?? 0) * 14 + 6;

            let sisaHtml = "";
            if (sisaVal > 0) {
              sisaHtml = `<span class="text-blue">${escapeHtml(
                formatRp(sisaVal)
              )}</span>`;
            } else if (sisaVal < 0) {
              sisaHtml = `<span class="text-red">(${escapeHtml(
                formatRp(Math.abs(sisaVal))
              )})</span>`;
            }

            return `
              <tr>
                <td class="center font-mono ${
                  acc.isHeader ? "bold" : ""
                }">${escapeHtml(acc.code)}</td>
                <td class="${
                  acc.isHeader ? "bold" : ""
                }" style="padding-left: ${indentPx}px;">${escapeHtml(
              acc.name
            )}</td>
                <td class="center">${escapeHtml(acc.pos)}</td>
                <td class="right">${
                  debitVal > 0 ? escapeHtml(formatRp(debitVal)) : ""
                }</td>
                <td class="right">${
                  kreditVal > 0 ? escapeHtml(formatRp(kreditVal)) : ""
                }</td>
                <td class="right bold">${sisaHtml}</td>
              </tr>`;
          })
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.reportName)}</title>
  <style>
    @page { size: A4 portrait; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
    .header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1e293b; padding-bottom: 8px; }
    .company-name { font-size: 16px; font-weight: bold; letter-spacing: 0.5px; }
    .report-title { font-size: 13px; font-weight: bold; margin-top: 4px; }
    .print-meta { font-size: 9.5px; color: #64748b; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tfoot { display: table-row-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #1e293b; padding: 5px 6px; }
    thead th { background-color: #f1f5f9; font-size: 10px; font-weight: bold; text-align: center; }
    tfoot tr { background-color: #1e293b; color: #ffffff; font-weight: bold; }
    tfoot td { padding: 7px 6px; border-color: #1e293b; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .text-blue { color: #2563eb; }
    .text-red { color: #dc2626; }
    .bal-ok { color: #34d399; }
    .bal-err { color: #f87171; }
  </style>
</head>
<body>
  <div class="header">
    <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
    <div class="report-title">${escapeHtml(data.reportName)}</div>
    <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
    printedAt
  )}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th rowspan="2" style="width: 11%;">${escapeHtml(labels.colCode)}</th>
        <th rowspan="2" style="width: 35%;">${escapeHtml(labels.colName)}</th>
        <th rowspan="2" style="width: 6%;">${escapeHtml(labels.colPos)}</th>
        <th colspan="2" style="width: 32%;">${escapeHtml(
          labels.colBalanceGroup
        )}</th>
        <th rowspan="2" style="width: 16%;">${escapeHtml(
          labels.colNetBalance
        )}</th>
      </tr>
      <tr>
        <th style="width: 16%;">D</th>
        <th style="width: 16%;">K</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="3" class="right">${escapeHtml(labels.footerTotal)}</td>
        <td class="right">${escapeHtml(
          formatRp(Number(data.grandTotalDebit ?? 0))
        )}</td>
        <td class="right">${escapeHtml(
          formatRp(Number(data.grandTotalKredit ?? 0))
        )}</td>
        <td class="center ${isBal ? "bal-ok" : "bal-err"}">${escapeHtml(
    isBal ? labels.balanced : labels.unbalanced
  )}</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;
};

const printCoaReportDirect = (
  data: ExportPrintPayload,
  labels: CoaPrintLabels
) => {
  const html = buildCoaReportHtml(data, labels);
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
  document.title = data.reportName || "Chart of Accounts";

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

export default function AccountPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const colLabels = useMemo<Record<AccSortCol, string>>(
    () => ({
      code: t("accounts.colCode"),
      name: t("accounts.colName"),
      pos: t("accounts.colPos"),
      debit: t("accounts.colDebit"),
      kredit: t("accounts.colCredit"),
      sisa: t("accounts.colNetBalance"),
    }),
    [t]
  );

  const initialCacheRef = useRef<AccountPageCache | null>(
    readSwrCache<AccountPageCache>(CACHE_KEY)
  );

  const [accounts, setAccounts] = useState<AccountRow[]>(
    () => initialCacheRef.current?.accounts ?? []
  );
  const [grandTotalDebit, setGrandTotalDebit] = useState<number>(
    () => initialCacheRef.current?.grandTotalDebit ?? 0
  );
  const [grandTotalKredit, setGrandTotalKredit] = useState<number>(
    () => initialCacheRef.current?.grandTotalKredit ?? 0
  );
  const [permissions, setPermissions] = useState(
    () =>
      initialCacheRef.current?.permissions ?? {
        can_create: true,
        can_update: true,
        can_delete: true,
      }
  );

  const [searchQuery, setSearchQuery] = useState("");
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
  } = useTableColumnControls<AccTextCol, AccSortCol>(ACC_TEXT_COLS);

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [formCode, setFormCode] = useState("");
  const [formName, setFormName] = useState("");
  const [formIsHeader, setFormIsHeader] = useState(false);
  const [formPos, setFormPos] = useState<"-" | "D" | "K">("-");
  const [formLevel, setFormLevel] = useState<number>(0);

  const [formExcludeFromReport, setFormExcludeFromReport] = useState(false);
  const [togglingReportCode, setTogglingReportCode] = useState<string | null>(
    null
  );
  const [showExcludedOnly, setShowExcludedOnly] = useState(false);

  // ================= MODAL DETAIL RIWAYAT AKTIVITAS AKUN =================
  const [detailAccount, setDetailAccount] = useState<AccountRow | null>(null);
  const [detailStartDate, setDetailStartDate] = useState("");
  const [detailEndDate, setDetailEndDate] = useState("");
  const [detailSearch, setDetailSearch] = useState("");
  const [detailSourceFilter, setDetailSourceFilter] = useState("");
  const [detailOrder, setDetailOrder] = useState<"desc" | "asc">("desc");
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [detailData, setDetailData] = useState<AccountActivityPayload | null>(
    null
  );
  const detailSeqRef = useRef(0);

  const isDetailDateInvalid = Boolean(
    detailStartDate && detailEndDate && detailStartDate > detailEndDate
  );

  const formatActivityDate = useCallback(
    (s?: string | null) => {
      if (!s) return "-";
      const d = new Date(s);
      if (Number.isNaN(d.getTime())) return s;
      return d.toLocaleDateString(dateLocale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    },
    [dateLocale]
  );

  const fetchAccountActivities = useCallback(
    async (accCode: string, sDate: string, eDate: string) => {
      const seq = ++detailSeqRef.current;
      setDetailLoading(true);
      setDetailError("");

      try {
        const params: Record<string, string> = {};
        if (sDate) params.start_date = sDate;
        if (eDate) params.end_date = eDate;

        const res = await api.get(
          `/accounts/${encodeURIComponent(accCode)}/activities`,
          { params }
        );
        if (seq !== detailSeqRef.current) return;
        setDetailData(res.data?.data ?? null);
      } catch (err) {
        if (seq !== detailSeqRef.current) return;
        setDetailError(
          extractApiError(
            err,
            isEn
              ? "Failed to load account activity history."
              : "Gagal memuat riwayat aktivitas akun."
          )
        );
      } finally {
        if (seq === detailSeqRef.current) {
          setDetailLoading(false);
        }
      }
    },
    [isEn]
  );

  const openDetailModal = (acc: AccountRow) => {
    setDetailAccount(acc);
    setDetailStartDate("");
    setDetailEndDate("");
    setDetailSearch("");
    setDetailSourceFilter("");
    setDetailOrder("desc");
    setDetailData(null);
    setDetailError("");
  };

  const closeDetailModal = () => {
    detailSeqRef.current += 1;
    setDetailAccount(null);
    setDetailData(null);
    setDetailError("");
  };

  // Auto-fetch setiap kali modal dibuka atau rentang tanggal diubah
  useEffect(() => {
    if (!detailAccount) return;
    if (isDetailDateInvalid) return;
    fetchAccountActivities(detailAccount.code, detailStartDate, detailEndDate);
  }, [
    detailAccount,
    detailStartDate,
    detailEndDate,
    isDetailDateInvalid,
    fetchAccountActivities,
  ]);

  const applyQuickRange = (preset: "all" | "this-month" | "this-year") => {
    if (preset === "all") {
      setDetailStartDate("");
      setDetailEndDate("");
      return;
    }
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const today = `${y}-${m}-${String(now.getDate()).padStart(2, "0")}`;

    if (preset === "this-month") {
      setDetailStartDate(`${y}-${m}-01`);
      setDetailEndDate(today);
    } else {
      setDetailStartDate(`${y}-01-01`);
      setDetailEndDate(today);
    }
  };

  const detailSourceOptions = useMemo(() => {
    const list = detailData?.activities ?? [];
    return Array.from(new Set(list.map((a) => a.source))).sort();
  }, [detailData?.activities]);

  const filteredDetailActivities = useMemo(() => {
    const list = detailData?.activities ?? [];
    const q = detailSearch.trim().toLowerCase();

    const matched = list.filter((row) => {
      if (detailSourceFilter && row.source !== detailSourceFilter) {
        return false;
      }
      if (q !== "") {
        const contraText = row.contra_accounts
          .map((c) => `${c.account_code} ${c.account_name}`)
          .join(" ");
        const hay = [
          formatActivityDate(row.date),
          row.reference_no,
          row.description,
          row.source,
          row.account_code,
          row.account_name,
          contraText,
          row.debit > 0 ? String(row.debit) : "",
          row.credit > 0 ? String(row.credit) : "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return detailOrder === "desc" ? [...matched].reverse() : matched;
  }, [
    detailData?.activities,
    detailSearch,
    detailSourceFilter,
    detailOrder,
    formatActivityDate,
  ]);

  const formatSignedRp = (val: number) =>
    val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

  const fetchAccounts = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/accounts", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: AccountPageCache = {
          accounts: d?.accounts ?? [],
          grandTotalDebit: Number(d?.grandTotalDebit ?? 0),
          grandTotalKredit: Number(d?.grandTotalKredit ?? 0),
          permissions: d?.permissions ?? {
            can_create: true,
            can_update: true,
            can_delete: true,
          },
        };

        setAccounts(fresh.accounts);
        setGrandTotalDebit(fresh.grandTotalDebit);
        setGrandTotalKredit(fresh.grandTotalKredit);
        setPermissions(fresh.permissions);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        void swalError(extractApiError(err, t("accounts.errLoad")), { isEn });
      } finally {
        setLoading(false);
      }
    },
    [t, isEn]
  );

  useEffect(() => {
    fetchAccounts(false);

    const handleUpdated = () => fetchAccounts(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchAccounts]);

  const invalidateDependentSwr = () => {
    clearSwrCacheByPrefix("bmp_accounts_");
    clearSwrCacheByPrefix("bmp_journals_");
    clearSwrCacheByPrefix("bmp_expenses_");
    clearSwrCacheByPrefix("bmp_fixed_assets_");
    clearSwrCacheByPrefix("bmp_purchase_");
    clearSwrCacheByPrefix("bmp_sales_");
    clearSwrCacheByPrefix("bmp_reports_");
  };

  const extractTextCol = useCallback(
    (acc: AccountRow, col: AccTextCol): string => String(acc[col] ?? ""),
    []
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(accounts, ACC_TEXT_COLS, extractTextCol),
    [accounts, extractTextCol]
  );

  const excludedCount = useMemo(
    () => accounts.filter((a) => !a.isHeader && a.excludeFromReport).length,
    [accounts]
  );

  // Auto-matikan filter "Diabaikan" bila sudah tidak ada akun yang diabaikan
  useEffect(() => {
    if (!loading && showExcludedOnly && excludedCount === 0) {
      setShowExcludedOnly(false);
    }
  }, [loading, showExcludedOnly, excludedCount]);

  const displayedAccounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = accounts.filter((acc) => {
      if (showExcludedOnly && !acc.excludeFromReport) return false;
      if (q !== "") {
        const haystack = `${acc.code} ${acc.name} ${acc.pos}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(acc.code, columnFilters.code)) return false;
      if (!matchesTextColumnFilter(acc.name, columnFilters.name)) return false;
      if (!matchesTextColumnFilter(acc.pos, columnFilters.pos)) return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "debit" || key === "kredit" || key === "sisa") {
        cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    accounts,
    searchQuery,
    columnFilters,
    sortConfig,
    extractTextCol,
    showExcludedOnly,
  ]);

  const hasAnyFilterOrSort =
    searchQuery.trim() !== "" ||
    hasActiveColumnFilters ||
    sortConfig !== null ||
    showExcludedOnly;

  const openCreateModal = () => {
    setEditingCode(null);
    setFormCode("");
    setFormName("");
    setFormIsHeader(false);
    setFormPos("-");
    setFormLevel(0);
    setFormExcludeFromReport(false);
    setShowModal(true);
  };

  const openEditModal = (acc: AccountRow) => {
    setEditingCode(acc.code);
    setFormCode(acc.code);
    setFormName(acc.name);
    setFormIsHeader(Boolean(acc.isHeader));
    setFormPos(acc.pos);
    setFormLevel(acc.level);
    setFormExcludeFromReport(Boolean(acc.excludeFromReport));
    setShowModal(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const trimmedCode = formCode.trim();
      const res = editingCode
        ? await api.put(`/accounts/${encodeURIComponent(editingCode)}`, {
            code: trimmedCode,
            name: formName.trim(),
            is_header: formIsHeader,
            normal_balance: formPos,
            level: formLevel,
            exclude_from_report: formExcludeFromReport,
          })
        : await api.post("/accounts", {
            code: trimmedCode,
            name: formName.trim(),
            is_header: formIsHeader,
            normal_balance: formPos,
            level: formLevel,
            exclude_from_report: formExcludeFromReport,
          });

      setShowModal(false);
      invalidateDependentSwr();
      await fetchAccounts(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("accounts.saveSuccess"), {
        isEn,
      });
    } catch (err) {
      void swalError(extractApiError(err, t("accounts.errSave")), { isEn });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (acc: AccountRow) => {
    const confirmed = await swalConfirmDelete({
      title: isEn ? "Delete Account?" : "Hapus Akun CoA?",
      text: t("accounts.confirmDelete", { code: acc.code, name: acc.name }),
      isEn,
    });
    if (!confirmed) return;

    const prevAccounts = accounts;
    const nextAccounts = accounts.filter((a) => a.code !== acc.code);

    setAccounts(nextAccounts);
    writeSwrCache(CACHE_KEY, {
      accounts: nextAccounts,
      grandTotalDebit,
      grandTotalKredit,
      permissions,
    });

    try {
      const res = await api.delete(
        `/accounts/${encodeURIComponent(acc.code)}`
      );
      invalidateDependentSwr();
      writeSwrCache(CACHE_KEY, {
        accounts: nextAccounts,
        grandTotalDebit,
        grandTotalKredit,
        permissions,
      });
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(res.data?.message || t("accounts.deleteSuccess"), {
        isEn,
      });
    } catch (err) {
      setAccounts(prevAccounts);
      writeSwrCache(CACHE_KEY, {
        accounts: prevAccounts,
        grandTotalDebit,
        grandTotalKredit,
        permissions,
      });
      void swalError(extractApiError(err, t("accounts.errDelete")), { isEn });
    }
  };

  const handleToggleExcludeReport = async (acc: AccountRow) => {
    if (togglingReportCode) return;
    const nextExclude = !Boolean(acc.excludeFromReport);

    const headerNoteHtml = acc.isHeader
      ? `<p style="margin-top:10px;padding:8px 10px;border-radius:8px;background:rgba(245,158,11,0.14);color:#b45309;font-size:12px;font-weight:600;">${
          isEn
            ? "Note: This is a Header account. All sub-accounts under it will also be updated."
            : "Catatan: Ini adalah akun Header. Seluruh sub-akun di bawahnya juga akan ikut diperbarui."
        }</p>`
      : "";

    const bodyText = nextExclude
      ? isEn
        ? "Do you want to exclude this account from Financial Report calculations? This account will remain active in Journals and other modules."
        : "Apakah Anda yakin ingin mengabaikan akun ini dari perhitungan Laporan Keuangan? Akun ini tetap aktif di Jurnal dan modul lainnya."
      : isEn
      ? "Do you want to include this account back into Financial Report calculations (Profit & Loss, Balance Sheet, and Cash Flow)?"
      : "Apakah Anda yakin ingin menyertakan kembali akun ini ke dalam perhitungan Laporan Keuangan (Laba Rugi, Neraca, dan Arus Kas)?";

    const confirmed = await swalConfirm({
      icon: nextExclude ? "warning" : "question",
      variant: nextExclude ? "warning" : "success",
      title: nextExclude
        ? isEn
          ? "Exclude Account from Reports?"
          : "Abaikan Akun dari Laporan?"
        : isEn
        ? "Include Account in Reports?"
        : "Sertakan Akun di Laporan?",
      text: bodyText,
      html: `
        <div style="text-align:left;font-size:14px;line-height:1.5;">
          <div style="padding:10px 12px;border-radius:8px;border:1px solid rgba(148,163,184,0.35);margin-bottom:12px;">
            <div style="font-family:monospace;font-size:12px;font-weight:700;color:#2563eb;">${escapeHtml(
              acc.code
            )}</div>
            <div style="font-weight:700;margin-top:2px;">${escapeHtml(
              acc.name
            )}</div>
          </div>
          <p style="margin:0;">${escapeHtml(bodyText)}</p>
          ${headerNoteHtml}
        </div>
      `,
      isEn,
    });

    if (!confirmed) return;

    setTogglingReportCode(acc.code);
    try {
      const res = await api.post(
        `/accounts/${encodeURIComponent(acc.code)}/toggle-report-exclude`,
        { exclude_from_report: nextExclude }
      );
      invalidateDependentSwr();
      await fetchAccounts(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (nextExclude
            ? isEn
              ? `Account [${acc.code}] excluded from financial reports.`
              : `Akun [${acc.code}] berhasil diabaikan dari Laporan Keuangan.`
            : isEn
            ? `Account [${acc.code}] re-included in financial reports.`
            : `Akun [${acc.code}] diikutsertakan kembali di Laporan Keuangan.`),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn
            ? "Failed to update report exclusion status."
            : "Gagal memperbarui status pengabaian laporan."
        ),
        { isEn }
      );
    } finally {
      setTogglingReportCode(null);
    }
  };

  const handleExport = async (
    type: "internal" | "pajak",
    format: "csv" | "pdf"
  ) => {
    if (exporting) return;
    setExporting(true);
    try {
      if (format === "csv") {
        const res = await api.get("/accounts/export", {
          params: { type, format: "csv" },
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `CoA_${type}.xls`;
        a.click();
        window.URL.revokeObjectURL(url);

        void swalSuccess(
          isEn
            ? "Chart of Accounts Excel file downloaded."
            : "File Excel Chart of Accounts berhasil diunduh.",
          { isEn }
        );
      } else {
        const res = await api.get("/accounts/export", {
          params: { type, format: "json" },
        });
        const d: ExportPrintPayload | undefined = res.data?.data;
        if (d) {
          printCoaReportDirect(d, {
            lang: locale === "en" ? "en" : "id",
            dateLocale,
            printedAt: t("accounts.printedAt"),
            printEmpty: t("accounts.printEmpty"),
            colCode: t("accounts.colCode"),
            colName: t("accounts.colName"),
            colPos: t("accounts.colPos"),
            colBalanceGroup: t("accounts.colBalanceGroup"),
            colNetBalance: t("accounts.colNetBalance"),
            footerTotal: t("accounts.footerTotal"),
            balanced: t("accounts.balanced"),
            unbalanced: t("accounts.unbalanced"),
          });
        }
      }
    } catch (err) {
      void swalError(extractApiError(err, t("accounts.errExport")), { isEn });
    } finally {
      setExporting(false);
    }
  };

  const isBalanced =
    Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
  const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <Book className="w-7 h-7 text-blue-600 dark:text-blue-400" />{" "}
            {t("accounts.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("accounts.subtitle")}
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
              {exporting ? t("accounts.preparing") : t("accounts.exportBtn")}
            </button>
            <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
                  {t("accounts.internalReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("accounts.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("internal", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700"
                >
                  {t("accounts.printPdf")}
                </button>

                <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
                  {t("accounts.taxReport")}
                </div>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "csv")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("accounts.downloadExcel")}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("pajak", "pdf")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t("accounts.printPdf")}
                </button>
              </div>
            </div>
          </div>

          {permissions.can_create && (
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 flex-1 sm:flex-none justify-center transition-colors"
            >
              <Plus className="w-4 h-4" /> {t("accounts.addBtn")}
            </button>
          )}
        </div>
      </div>

      {/* TABEL COA */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors">
        <div className="mb-4 space-y-3">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                PT. BERLIAN MANDIRI PERKASA
              </h2>
              <p className="text-lg font-semibold mt-1 text-slate-700 dark:text-slate-300">
                {t("accounts.tableSubtitle")}
              </p>
            </div>

            {/* PENCARIAN REAL-TIME 0ms */}
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("accounts.searchPlaceholder")}
                  className="w-full pl-9 pr-8 py-2 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {excludedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowExcludedOnly((prev) => !prev)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                    showExcludedOnly
                      ? "bg-amber-600 text-white border-amber-600"
                      : "bg-amber-50 dark:bg-amber-900/25 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100"
                  }`}
                >
                  <Ban className="w-3.5 h-3.5" />
                  {isEn
                    ? `Ignored (${excludedCount})`
                    : `Diabaikan (${excludedCount})`}
                </button>
              )}

              {hasAnyFilterOrSort && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    resetAllColumnControls();
                    setShowExcludedOnly(false);
                  }}
                  className="px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> {t("accounts.reset")}
                </button>
              )}
            </div>
          </div>

          {!loading && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {t("accounts.showingCount", {
                  shown: displayedAccounts.length,
                  total: accounts.length,
                })}
              </span>

              {hasAnyFilterOrSort && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {showExcludedOnly && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold">
                      <Ban className="w-3 h-3" />
                      {isEn ? "Excluded Only" : "Hanya Diabaikan"}
                      <button
                        type="button"
                        onClick={() => setShowExcludedOnly(false)}
                        className="hover:text-red-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {ACC_TEXT_COLS.map((col) => {
                    const f = columnFilters[col];
                    if (!f.text.trim() && !f.firstLetter) return null;
                    return (
                      <span
                        key={col}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
                      >
                        {colLabels[col]}:
                        {f.firstLetter &&
                          ` ${t("accounts.startsWith")} "${f.firstLetter}"`}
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
                      {t("accounts.sortPrefix")} {colLabels[sortConfig.key]} (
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

        <table className="w-full text-sm border-collapse border border-slate-400 dark:border-slate-600 min-w-[920px]">
          <thead className="bg-slate-200 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200">
            <tr>
              <th
                rowSpan={2}
                className="border border-slate-400 dark:border-slate-600 p-2 w-28"
              >
                <TextColumnHeader
                  label={colLabels.code}
                  colKey="code"
                  sortConfig={sortConfig}
                  filter={columnFilters.code}
                  isOpen={openFilterCol?.key === "code"}
                  onToggleSort={toggleSort}
                  onOpenPopover={openPopover}
                  align="center"
                />
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 dark:border-slate-600 p-2"
              >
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
              <th
                rowSpan={2}
                className="border border-slate-400 dark:border-slate-600 p-2 w-24"
              >
                <TextColumnHeader
                  label={colLabels.pos}
                  colKey="pos"
                  sortConfig={sortConfig}
                  filter={columnFilters.pos}
                  isOpen={openFilterCol?.key === "pos"}
                  onToggleSort={toggleSort}
                  onOpenPopover={openPopover}
                  align="center"
                />
              </th>
              <th
                colSpan={2}
                className="border border-slate-400 dark:border-slate-600 p-2 text-center"
              >
                {t("accounts.colBalanceGroup")}
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 dark:border-slate-600 p-2 w-40"
              >
                <NumericColumnHeader
                  label={colLabels.sisa}
                  colKey="sisa"
                  sortConfig={sortConfig}
                  onToggleSort={toggleSort}
                  align="right"
                />
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 dark:border-slate-600 p-2 text-center w-40"
              >
                {t("accounts.colAction")}
              </th>
            </tr>
            <tr>
              <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
                <NumericColumnHeader
                  label="D"
                  colKey="debit"
                  sortConfig={sortConfig}
                  onToggleSort={toggleSort}
                  align="right"
                />
              </th>
              <th className="border border-slate-400 dark:border-slate-600 p-2 w-36 bg-slate-100 dark:bg-slate-700">
                <NumericColumnHeader
                  label="K"
                  colKey="kredit"
                  sortConfig={sortConfig}
                  onToggleSort={toggleSort}
                  align="right"
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  {Array.from({ length: 7 }).map((__, c) => (
                    <td
                      key={c}
                      className="border border-slate-300 dark:border-slate-600 p-2.5"
                    >
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                    </td>
                  ))}
                </tr>
              ))
            ) : accounts.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
                >
                  {t("accounts.empty")}
                </td>
              </tr>
            ) : displayedAccounts.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="text-center p-8 text-slate-500 dark:text-slate-400 font-medium"
                >
                  {t("accounts.emptyFiltered")}
                </td>
              </tr>
            ) : (
              displayedAccounts.map((acc) => (
                <tr
                  key={acc.code}
                  className={`transition-colors ${
                    acc.excludeFromReport
                      ? "bg-amber-50/50 dark:bg-amber-900/15 hover:bg-amber-50 dark:hover:bg-amber-900/25"
                      : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  }`}
                >
                  <td
                    className={`border border-slate-400 dark:border-slate-600 p-2 ${
                      acc.isHeader ? "font-bold" : ""
                    }`}
                  >
                    {acc.code}
                  </td>
                  <td
                    className={`border border-slate-400 dark:border-slate-600 p-2 ${
                      acc.isHeader
                        ? "font-bold text-slate-900 dark:text-white"
                        : ""
                    }`}
                    style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={acc.excludeFromReport ? "opacity-75" : ""}
                      >
                        {acc.name}
                      </span>
                      {acc.excludeFromReport && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-300/70 dark:border-amber-700/60">
                          <Ban className="w-2.5 h-2.5" />
                          {isEn
                            ? "Excluded from Reports"
                            : "Diabaikan di Laporan"}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="border border-slate-400 dark:border-slate-600 p-2 text-center font-medium">
                    {acc.pos}
                  </td>
                  <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
                    {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
                  </td>
                  <td className="border border-slate-400 dark:border-slate-600 p-2 text-right font-medium">
                    {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
                  </td>
                  <td
                    className={`border border-slate-400 dark:border-slate-600 p-2 text-right ${
                      acc.sisa > 0
                        ? "font-black text-blue-700 dark:text-blue-400"
                        : acc.sisa < 0
                        ? "font-black text-red-600 dark:text-red-400"
                        : "font-bold"
                    }`}
                  >
                    {acc.sisa > 0
                      ? formatRp(acc.sisa)
                      : acc.sisa < 0
                      ? `(${formatRp(Math.abs(acc.sisa))})`
                      : "-"}
                  </td>
                  <td className="border border-slate-400 dark:border-slate-600 p-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => openDetailModal(acc)}
                        className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg transition-colors"
                        title={
                          isEn
                            ? "View Account Activity History"
                            : "Lihat Riwayat Aktivitas Akun"
                        }
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {permissions.can_update && (
                        <button
                          type="button"
                          disabled={togglingReportCode === acc.code}
                          onClick={() => handleToggleExcludeReport(acc)}
                          className={`p-2 rounded-lg transition-colors disabled:opacity-50 ${
                            acc.excludeFromReport
                              ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60"
                              : "text-slate-400 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                          }`}
                          title={
                            acc.excludeFromReport
                              ? isEn
                                ? "Include back in Financial Reports"
                                : "Sertakan kembali di Laporan Keuangan"
                              : isEn
                              ? "Ignore / Exclude from Financial Reports"
                              : "Abaikan akun ini dari Laporan Keuangan"
                          }
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      )}
                      {permissions.can_update && (
                        <button
                          type="button"
                          onClick={() => openEditModal(acc)}
                          className="text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded-lg transition-colors"
                          title={t("accounts.editTitle")}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      )}
                      {permissions.can_delete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(acc)}
                          className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded-lg transition-colors"
                          title={t("accounts.deleteTitle")}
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

          {/* FOOTER TOTAL NERACA SALDO */}
          {!loading && accounts.length > 0 && (
            <tfoot className="bg-slate-800 dark:bg-slate-900 text-white font-bold border-t-4 border-slate-600">
              <tr>
                <td
                  colSpan={3}
                  className="border border-slate-600 p-4 text-right uppercase tracking-wider"
                >
                  {t("accounts.footerTotal")}
                </td>
                <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
                  {formatRp(grandTotalDebit)}
                </td>
                <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
                  {formatRp(grandTotalKredit)}
                </td>
                <td className="border border-slate-600 p-4 text-center">
                  {isBalanced ? (
                    <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold">
                      {t("accounts.balanced")}
                    </span>
                  ) : (
                    <span
                      className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold"
                      title={t("accounts.diffTooltip", {
                        amount: formatRp(selisih),
                      })}
                    >
                      {t("accounts.unbalanced")}
                    </span>
                  )}
                </td>
                <td className="border border-slate-600 p-3" />
              </tr>
            </tfoot>
          )}
        </table>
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

      {/* MODAL TAMBAH / EDIT AKUN */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {editingCode
                  ? t("accounts.modalEditTitle")
                  : t("accounts.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("accounts.labelCode")}
                </label>
                <input
                  type="text"
                  required
                  value={formCode}
                  onChange={(e) => setFormCode(e.target.value)}
                  placeholder={t("accounts.codePlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-mono font-bold outline-none focus:ring-2 focus:ring-blue-500"
                />
                {editingCode && formCode.trim() !== editingCode && (
                  <p className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 rounded-lg px-2.5 py-1.5">
                    Kode akan diubah dari{" "}
                    <span className="font-mono font-bold">{editingCode}</span>{" "}
                    menjadi{" "}
                    <span className="font-mono font-bold">
                      {formCode.trim() || "-"}
                    </span>
                    . Seluruh saldo, jurnal, dan transaksi terkait akan otomatis
                    mengikuti kode baru.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t("accounts.labelName")}
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={t("accounts.namePlaceholder")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <label className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formIsHeader}
                  onChange={(e) => setFormIsHeader(e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded cursor-pointer"
                />
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {t("accounts.labelIsHeader")}
                </span>
              </label>

              <label className="flex items-start gap-2.5 p-3 bg-amber-50/60 dark:bg-amber-900/15 rounded-lg border border-amber-200 dark:border-amber-800/40 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formExcludeFromReport}
                  onChange={(e) => setFormExcludeFromReport(e.target.checked)}
                  className="w-4 h-4 mt-0.5 text-amber-600 rounded cursor-pointer"
                />
                <div className="text-xs">
                  <span className="font-bold text-amber-900 dark:text-amber-300 block">
                    {isEn
                      ? "Exclude from Financial Reports"
                      : "Abaikan dari Laporan Keuangan"}
                  </span>
                  <span className="text-amber-700/90 dark:text-amber-400/80">
                    {isEn
                      ? "Excluded from Profit & Loss, Balance Sheet, and Cash Flow, but remains active in Journals & other modules."
                      : "Tidak dihitung di Laba Rugi, Neraca, & Arus Kas, namun tetap aktif di Jurnal dan modul lainnya."}
                  </span>
                </div>
              </label>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("accounts.labelPos")}
                  </label>
                  <select
                    value={formPos}
                    onChange={(e) =>
                      setFormPos(e.target.value as "-" | "D" | "K")
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="-">{t("accounts.posNeutral")}</option>
                    <option value="D">{t("accounts.posDebit")}</option>
                    <option value="K">{t("accounts.posCredit")}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("accounts.labelLevel")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={formLevel}
                    onChange={(e) => setFormLevel(Number(e.target.value) || 0)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-3 font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-700 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
                >
                  {t("accounts.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("accounts.saving") : t("accounts.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETAIL RIWAYAT AKTIVITAS AKUN COA */}
      {detailAccount && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
          onClick={closeDetailModal}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden border-t-4 border-indigo-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex justify-between items-start gap-4 p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-extrabold border border-indigo-200 dark:border-indigo-800">
                    {detailAccount.code}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white truncate">
                    {detailAccount.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                    {detailAccount.isHeader
                      ? isEn
                        ? `Header (${
                            detailData?.account.childCodeCount ?? 0
                          } sub-accounts)`
                        : `Header (${
                            detailData?.account.childCodeCount ?? 0
                          } sub-akun)`
                      : isEn
                      ? "Detail Account"
                      : "Akun Detail"}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                    Normal:{" "}
                    {(detailData?.account.effectivePos ?? detailAccount.pos) ===
                    "K"
                      ? isEn
                        ? "Credit (K)"
                        : "Kredit (K)"
                      : isEn
                      ? "Debit (D)"
                      : "Debit (D)"}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isEn
                    ? "Complete chronological history of all transactions and events associated with this account."
                    : "Seluruh riwayat aktivitas, mutasi, dan kejadian transaksi yang terkait dengan akun ini."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDetailModal}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1.5 shadow-sm shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Rentang Tanggal + Preset + Search */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 space-y-3 shrink-0">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                {/* Rentang Tanggal */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    {isEn ? "Period:" : "Periode:"}
                  </span>
                  <input
                    type="date"
                    value={detailStartDate}
                    max={detailEndDate || undefined}
                    onChange={(e) => setDetailStartDate(e.target.value)}
                    className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
                  />
                  <span className="text-slate-400 font-bold">-</span>
                  <input
                    type="date"
                    value={detailEndDate}
                    min={detailStartDate || undefined}
                    onChange={(e) => setDetailEndDate(e.target.value)}
                    className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500 dark:[color-scheme:dark]"
                  />

                  <div className="inline-flex items-center gap-1 ml-1">
                    <button
                      type="button"
                      onClick={() => applyQuickRange("all")}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        !detailStartDate && !detailEndDate
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {isEn ? "All" : "Semua"}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuickRange("this-month")}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      {isEn ? "This Month" : "Bulan Ini"}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuickRange("this-year")}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      {isEn ? "This Year" : "Tahun Ini"}
                    </button>
                  </div>
                </div>

                {/* Search + Filter Sumber Kejadian + Urutan */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <select
                    value={detailSourceFilter}
                    onChange={(e) => setDetailSourceFilter(e.target.value)}
                    className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">
                      {isEn ? "All Event Types" : "Semua Sumber Kejadian"}
                    </option>
                    {detailSourceOptions.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>

                  <div className="relative flex-1 sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={detailSearch}
                      onChange={(e) => setDetailSearch(e.target.value)}
                      placeholder={
                        isEn
                          ? "Search ref, desc, contra..."
                          : "Cari ref, uraian, akun lawan..."
                      }
                      className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    {detailSearch && (
                      <button
                        type="button"
                        onClick={() => setDetailSearch("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setDetailOrder((prev) =>
                        prev === "desc" ? "asc" : "desc"
                      )
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
                    title={isEn ? "Toggle sort order" : "Ubah urutan tanggal"}
                  >
                    <ArrowUpDown className="w-3.5 h-3.5" />
                    {detailOrder === "desc"
                      ? isEn
                        ? "Newest"
                        : "Terbaru"
                      : isEn
                      ? "Oldest"
                      : "Terlama"}
                  </button>
                </div>
              </div>

              {isDetailDateInvalid && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                  {isEn
                    ? "Start date cannot be later than end date."
                    : "Tanggal awal tidak boleh lebih besar dari tanggal akhir."}
                </p>
              )}

              {detailError && (
                <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-xs font-semibold text-red-700 dark:text-red-300">
                  {detailError}
                </div>
              )}

              {/* Ringkasan Saldo 4 Kartu */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
                  <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    {isEn ? "Opening Balance" : "Saldo Awal"}
                  </div>
                  <div className="text-sm sm:text-base font-black text-slate-800 dark:text-white mt-0.5">
                    {detailLoading
                      ? "..."
                      : formatSignedRp(
                          detailData?.summary.opening_balance ?? 0
                        )}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50">
                  <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                    {isEn ? "Period Debit" : "Mutasi Debit"}
                  </div>
                  <div className="text-sm sm:text-base font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {detailLoading
                      ? "..."
                      : formatRp(detailData?.summary.total_debit ?? 0)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50">
                  <div className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-400">
                    {isEn ? "Period Credit" : "Mutasi Kredit"}
                  </div>
                  <div className="text-sm sm:text-base font-black text-blue-700 dark:text-blue-300 mt-0.5">
                    {detailLoading
                      ? "..."
                      : formatRp(detailData?.summary.total_credit ?? 0)}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-indigo-50/80 dark:bg-indigo-900/25 border border-indigo-200 dark:border-indigo-800/60">
                  <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
                    {isEn ? "Ending Balance" : "Saldo Akhir"}
                  </div>
                  <div
                    className={`text-sm sm:text-base font-black mt-0.5 ${
                      (detailData?.summary.ending_balance ?? 0) < 0
                        ? "text-red-600 dark:text-red-400"
                        : "text-indigo-700 dark:text-indigo-300"
                    }`}
                  >
                    {detailLoading
                      ? "..."
                      : formatSignedRp(detailData?.summary.ending_balance ?? 0)}
                  </div>
                </div>
              </div>
            </div>

            {/* Body Scrollable: Tabel Riwayat Aktivitas */}
            <div className="overflow-y-auto flex-1 p-4 space-y-4">
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[820px]">
                  <thead className="bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 sticky top-0 z-10">
                    <tr>
                      <th className="p-3 w-28 text-center">
                        {isEn ? "Date" : "Tanggal"}
                      </th>
                      <th className="p-3 w-44">
                        {isEn ? "Reference & Event" : "No. Ref & Kejadian"}
                      </th>
                      <th className="p-3">
                        {isEn
                          ? "Description & Counter Account"
                          : "Uraian Aktivitas & Akun Lawan"}
                      </th>
                      <th className="p-3 w-32 text-right">Debit</th>
                      <th className="p-3 w-32 text-right">
                        {isEn ? "Credit" : "Kredit"}
                      </th>
                      <th className="p-3 w-36 text-right bg-indigo-50/80 dark:bg-indigo-900/30">
                        {isEn ? "Balance" : "Saldo"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {detailLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <tr key={i} className="animate-pulse">
                          {Array.from({ length: 6 }).map((__, c) => (
                            <td key={c} className="p-3">
                              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : filteredDetailActivities.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="p-10 text-center text-slate-500 dark:text-slate-400"
                        >
                          {detailSearch || detailSourceFilter
                            ? isEn
                              ? "No activities match your current search/filter."
                              : "Tidak ada aktivitas yang cocok dengan pencarian/filter."
                            : isEn
                            ? "No recorded journal activity for this account in the selected period."
                            : "Belum ada riwayat aktivitas jurnal untuk akun ini pada periode yang dipilih."}
                        </td>
                      </tr>
                    ) : (
                      <>
                        {detailStartDate &&
                          detailOrder === "asc" &&
                          !detailSearch &&
                          !detailSourceFilter && (
                            <tr className="bg-amber-50/60 dark:bg-amber-900/15 font-semibold">
                              <td className="p-3 text-center text-slate-500">
                                {formatActivityDate(detailStartDate)}
                              </td>
                              <td className="p-3 text-slate-400">-</td>
                              <td className="p-3 font-bold uppercase text-amber-800 dark:text-amber-300">
                                {isEn
                                  ? "Opening Balance (Before Period)"
                                  : "Saldo Awal (Sebelum Periode)"}
                              </td>
                              <td className="p-3 text-right text-slate-400">
                                -
                              </td>
                              <td className="p-3 text-right text-slate-400">
                                -
                              </td>
                              <td className="p-3 text-right font-black bg-indigo-50/40 dark:bg-indigo-900/20">
                                {formatSignedRp(
                                  detailData?.summary.opening_balance ?? 0
                                )}
                              </td>
                            </tr>
                          )}

                        {filteredDetailActivities.map((act) => (
                          <tr
                            key={act.entry_id}
                            className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
                          >
                            <td className="p-3 text-center whitespace-nowrap font-medium text-slate-600 dark:text-slate-300">
                              {formatActivityDate(act.date)}
                            </td>
                            <td className="p-3">
                              <div className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400 break-all">
                                {act.reference_no}
                              </div>
                              <div className="flex flex-wrap items-center gap-1 mt-1">
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
                                  {act.source}
                                </span>
                                {act.is_reconciled && (
                                  <span
                                    title={
                                      isEn
                                        ? "Reconciled"
                                        : "Sudah Terekonsiliasi"
                                    }
                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                                  >
                                    <CheckCircle2 className="w-2.5 h-2.5" />{" "}
                                    Rekonsil
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-3">
                              <div className="font-medium text-slate-800 dark:text-slate-100 whitespace-pre-line">
                                {act.description}
                              </div>
                              {detailAccount.isHeader && (
                                <div className="mt-1 text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400">
                                  {isEn ? "Sub-account:" : "Akun:"} [
                                  {act.account_code}] {act.account_name}
                                </div>
                              )}
                              {act.contra_accounts.length > 0 && (
                                <div className="mt-1.5 flex flex-wrap items-center gap-1">
                                  <span className="text-[10px] font-semibold text-slate-400">
                                    {isEn ? "Counter:" : "Lawan:"}
                                  </span>
                                  {act.contra_accounts.map((c) => (
                                    <span
                                      key={c.id}
                                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700/80 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                                    >
                                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                                        [{c.account_code}]
                                      </span>
                                      <span>{c.account_name}</span>
                                    </span>
                                  ))}
                                </div>
                              )}
                            </td>
                            <td className="p-3 text-right font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                              {act.debit > 0 ? formatRp(act.debit) : "-"}
                            </td>
                            <td className="p-3 text-right font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap">
                              {act.credit > 0 ? formatRp(act.credit) : "-"}
                            </td>
                            <td
                              className={`p-3 text-right font-bold whitespace-nowrap bg-indigo-50/30 dark:bg-indigo-900/15 ${
                                act.running_balance < 0
                                  ? "text-red-600 dark:text-red-400"
                                  : "text-slate-800 dark:text-white"
                              }`}
                            >
                              {formatSignedRp(act.running_balance)}
                            </td>
                          </tr>
                        ))}
                      </>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pengajuan Biaya Belum Dibayar (Belum Masuk Jurnal) jika ada */}
              {!detailLoading &&
                detailData &&
                detailData.pendingExpenses.length > 0 && (
                  <div className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-900/15 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300 uppercase">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>
                        {isEn
                          ? `Unpaid Expenses Linked to This Account (${detailData.pendingExpenses.length} items — Not Yet Posted to Journal)`
                          : `Pengajuan Biaya Belum Dibayar Terkait Akun Ini (${detailData.pendingExpenses.length} item — Belum Terjurnal)`}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {detailData.pendingExpenses.map((pe) => (
                        <div
                          key={pe.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-slate-800 border border-amber-200/70 dark:border-amber-800/40 rounded-lg px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-slate-800 dark:text-white">
                              {pe.description}
                            </div>
                            <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                              {formatActivityDate(pe.date)}
                              {pe.kbd_no ? ` • KBD: ${pe.kbd_no}` : ""}
                              {pe.reimbursement_title
                                ? ` • ${pe.reimbursement_title}`
                                : ""}
                            </div>
                          </div>
                          <div className="font-extrabold text-amber-700 dark:text-amber-400 whitespace-nowrap">
                            {formatRp(pe.net_amount)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>

            {/* Footer Modal */}
            <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">
                {isEn
                  ? `Showing ${filteredDetailActivities.length} of ${
                      detailData?.summary.activity_count ?? 0
                    } recorded journal activities`
                  : `Menampilkan ${filteredDetailActivities.length} dari ${
                      detailData?.summary.activity_count ?? 0
                    } aktivitas jurnal tercatat`}
              </span>
              <button
                type="button"
                onClick={closeDetailModal}
                className="px-5 py-2 rounded-lg bg-slate-800 dark:bg-slate-600 hover:bg-slate-900 dark:hover:bg-slate-500 text-white font-bold transition-colors"
              >
                {isEn ? "Close" : "Tutup"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}