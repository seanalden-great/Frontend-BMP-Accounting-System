// // src/pages/Expenses.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { Receipt, Search, Plus, X, Loader2, Trash2 } from "lucide-react";

// type Account = { code: string; name: string; type: string; };
// type Expense = { 
//   id: number; date: string; reference_no: string; amount: number; description: string;
//   contact?: { name: string; }; account: Account; payment_account: Account;
// };

// export default function ExpensePage() {
//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<Account[]>([]);
//   const [cashAccounts, setCashAccounts] = useState<Account[]>([]);

//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     date: new Date().toISOString().split('T')[0],
//     reference_no: "",
//     account_code: "",
//     payment_code: "",
//     amount: "",
//     description: ""
//   });

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [expRes, accRes] = await Promise.all([
//         api.get('/expenses'),
//         api.get('/accounts')
//       ]);
//       setExpenses(expRes.data.data || []);

//       const allAccs = accRes.data.data || [];
//       setExpenseAccounts(allAccs.filter((a: Account) => a.code.startsWith('6'))); // Akun Beban/Biaya
//       setCashAccounts(allAccs.filter((a: Account) => a.code.startsWith('111')));  // Akun Kas/Bank
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       await api.post('/expenses', {
//         ...formData,
//         amount: Number(formData.amount)
//       });
//       setIsModalOpen(false);
//       setFormData({ date: new Date().toISOString().split('T')[0], reference_no: "", account_code: "", payment_code: "", amount: "", description: "" });
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan pengeluaran");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if(!confirm("Yakin ingin menghapus catatan biaya ini? (Jurnal akuntansi tidak akan terhapus otomatis)")) return;
//     try {
//       await api.delete(`/expenses/${id}`);
//       fetchData();
//     } catch (error) {
//       alert("Gagal menghapus biaya");
//     }
//   };

//   const filteredExpenses = expenses.filter(e => 
//     e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     e.account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (e.reference_no && e.reference_no.toLowerCase().includes(searchTerm.toLowerCase()))
//   );

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Receipt className="text-orange-600" size={28} /> Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 mt-1">Catat biaya operasional dan otomatis bayar dari Kas/Bank</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Catat Biaya
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari deskripsi atau akun..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <table className="w-full text-left border-collapse">
//           <thead className="bg-white border-b border-slate-200">
//             <tr>
//               <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Akun Biaya</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Bayar Dari</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Deskripsi</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nominal (Rp)</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat...</td></tr>
//             ) : filteredExpenses.length === 0 ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada catatan biaya.</td></tr>
//             ) : (
//               filteredExpenses.map((exp) => (
//                 <tr key={exp.id} className="border-b border-slate-50 hover:bg-slate-50">
//                   <td className="p-4 text-sm">{new Date(exp.date).toLocaleDateString('id-ID')}</td>
//                   <td className="p-4 text-sm font-bold text-slate-700">[{exp.account.code}] {exp.account.name}</td>
//                   <td className="p-4 text-sm text-slate-600">{exp.payment_account.name}</td>
//                   <td className="p-4 text-sm text-slate-800">{exp.description} <br/><span className="text-xs text-slate-400">{exp.reference_no}</span></td>
//                   <td className="p-4 text-sm font-bold text-red-600 text-right">{formatRupiah(exp.amount)}</td>
//                   <td className="p-4 text-center">
//                     <button onClick={() => handleDelete(exp.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Catat Pengeluaran Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
//                   <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Nomor Referensi (Opsional)</label>
//                   <input type="text" placeholder="Cth: INV-PLN-12" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.reference_no} onChange={(e) => setFormData({...formData, reference_no: e.target.value})} />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100">
//                 <div>
//                   <label className="block text-sm font-bold text-orange-900 mb-1">Akun Biaya (Debit)</label>
//                   <select required className="w-full border border-orange-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.account_code} onChange={(e) => setFormData({...formData, account_code: e.target.value})}>
//                     <option value="" disabled>-- Pilih Beban --</option>
//                     {expenseAccounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Bayar Dari Akun (Kredit)</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.payment_code} onChange={(e) => setFormData({...formData, payment_code: e.target.value})}>
//                     <option value="" disabled>-- Pilih Kas/Bank --</option>
//                     {cashAccounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Total Nominal Pengeluaran</label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">Rp</span>
//                   <input type="number" required min="1" className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 rounded-lg font-bold text-lg outline-none focus:border-orange-500"
//                     value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Deskripsi / Keterangan Singkat</label>
//                 <textarea required rows={2} placeholder="Cth: Pembayaran token listrik bulan Agustus" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none"
//                   value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
//               </div>

//               <div className="flex justify-end gap-3 pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ExpensePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   Minus,
// } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
// };

// type Expense = {
//   id: number;
//   date: string;
//   reference_no: string;
//   kbd_no: string | null;
//   contact_id: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount: number;
//   pph_amount: number;
//   description: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function ExpensePage() {
//   const { user } = useAuth();

//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Filter tanggal
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // Checkbox KBD
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Modal Tambah/Edit Biaya
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [saving, setSaving] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [formDate, setFormDate] = useState(today);
//   const [formRef, setFormRef] = useState("");
//   const [formAccCode, setFormAccCode] = useState("");
//   const [formPayCode, setFormPayCode] = useState("");
//   const [formAmount, setFormAmount] = useState("");
//   const [formPpn, setFormPpn] = useState("");
//   const [formPph, setFormPph] = useState("");
//   const [formDesc, setFormDesc] = useState("");

//   // Modal Tambah Akun CoA Cepat
//   const [showQuickAcc, setShowQuickAcc] = useState(false);
//   const [qaCode, setQaCode] = useState("");
//   const [qaName, setQaName] = useState("");
//   const [qaIsHeader, setQaIsHeader] = useState(false);
//   const [qaPos, setQaPos] = useState<"-" | "D" | "K">("D");
//   const [qaLevel, setQaLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchExpenses = useCallback(
//     async (sd = startDate, ed = endDate) => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         if (sd) params.set("start_date", sd);
//         if (ed) params.set("end_date", ed);
//         const qs = params.toString() ? `?${params.toString()}` : "";

//         const res = await fetch(`${API_BASE}/expenses${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         setExpenses(json.data || []);
//         setSelectedIds([]);
//       } finally {
//         setLoading(false);
//       }
//     },
//     [startDate, endDate]
//   );

//   const fetchAccounts = useCallback(async () => {
//     const res = await fetch(`${API_BASE}/accounts`, { headers: authHeaders() });
//     const json = await res.json();
//     const all: AccountOption[] = (json.data || []).filter(
//       (a: AccountOption) => !a.isHeader
//     );
//     setExpenseAccounts(all.filter((a) => a.code.startsWith("7")));
//     setPaymentAccounts(
//       all.filter((a) => a.code.startsWith("10") || a.code.startsWith("11"))
//     );
//   }, []);

//   useEffect(() => {
//     fetchExpenses("", "");
//     fetchAccounts();
//   }, [fetchAccounts]);

//   // --- CHECKBOX ---
//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   // --- MODAL BIAYA ---
//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setFormDate(today);
//     setFormRef("");
//     setFormAccCode("");
//     setFormPayCode("");
//     setFormAmount("");
//     setFormPpn("");
//     setFormPph("");
//     setFormDesc("");
//   };

//   const openEditModal = (exp: Expense) => {
//     setModalMode("edit");
//     setEditingId(exp.id);
//     setFormDate((exp.date || today).split("T")[0]);
//     setFormRef(exp.reference_no || "");
//     setFormAccCode(exp.account_code);
//     setFormPayCode(exp.payment_code);
//     setFormAmount(String(Math.floor(exp.amount || 0)));
//     setFormPpn(exp.ppn_amount > 0 ? String(Math.floor(exp.ppn_amount)) : "");
//     setFormPph(exp.pph_amount > 0 ? String(Math.floor(exp.pph_amount)) : "");
//     setFormDesc(exp.description);
//   };

//   const handleSubmitExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/expenses/${editingId}`
//         : `${API_BASE}/expenses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: formDate,
//           reference_no: formRef.trim(),
//           account_code: formAccCode,
//           payment_code: formPayCode,
//           amount: Number(formAmount || 0),
//           ppn_amount: Number(formPpn || 0),
//           pph_amount: Number(formPph || 0),
//           description: formDesc.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || "Gagal menyimpan biaya");
//       alert(json.message);
//       setModalMode(null);
//       await fetchExpenses();
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Terjadi kesalahan");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if (
//       !window.confirm(
//         "Yakin ingin menghapus catatan biaya ini secara permanen?"
//       )
//     )
//       return;

//     const res = await fetch(`${API_BASE}/expenses/${id}`, {
//       method: "DELETE",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal menghapus biaya");
//     alert(json.message);
//     await fetchExpenses();
//   };

//   // --- MODAL TAMBAH AKUN COA CEPAT ---
//   const handleQuickAccountSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: qaCode.trim(),
//           name: qaName.trim(),
//           isHeader: qaIsHeader,
//           pos: qaPos,
//           level: Number(qaLevel),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || "Gagal menambah akun");

//       await fetchAccounts();
//       const firstChar = qaCode.trim().charAt(0);
//       if (["6", "7", "8", "9"].includes(firstChar)) {
//         setFormAccCode(qaCode.trim());
//       } else {
//         setFormPayCode(qaCode.trim());
//       }
//       setShowQuickAcc(false);
//       setQaCode("");
//       setQaName("");
//       setQaIsHeader(false);
//       setQaPos("D");
//       setQaLevel(1);
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Gagal menyimpan akun");
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   // --- EKSPOR KBD (CSV / PRINT PDF) ---
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       alert("Silakan centang minimal 1 catatan biaya terlebih dahulu.");
//       return;
//     }

//     const res = await fetch(`${API_BASE}/expenses/kbd`, {
//       method: "POST",
//       headers: authHeaders(),
//       body: JSON.stringify({ ids: selectedIds }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal membuat KBD");

//     const kbdNo: string = json.kbd_no;
//     const total: number = Number(json.total || 0);
//     const items: Expense[] = json.expenses || [];
//     const creatorName = user?.full_name || "Admin";
//     const dateStr = new Date().toLocaleDateString("id-ID", {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//     });
//     const reportTitle =
//       type === "pajak" ? "ANGGARAN DANA (PAJAK)" : "ANGGARAN DANA (INTERNAL)";

//     // Refresh tabel agar kolom No. KBD ikut terupdate
//     await fetchExpenses();

//     if (format === "csv") {
//       const lines: string[] = [
//         `"PT. MEKATATA PERKASA MAKMUR"`,
//         `"${reportTitle}"`,
//         `"No. ${kbdNo}"`,
//         "",
//         `"Keperluan :"`,
//         ...items.map(
//           (exp, i) => `${i + 1},"${exp.description.replace(/"/g, '""')}",Rp,${exp.amount}`
//         ),
//         "",
//         `,TOTAL,Rp,${total}`,
//         "",
//         `"Surabaya, ${dateStr}"`,
//         `Dibuat Oleh,Mengetahui,Menyetujui`,
//         "",
//         "",
//         `"${creatorName}",Melisa,HARIJANTO`,
//       ];
//       const blob = new Blob([lines.join("\n")], {
//         type: "text/csv;charset=utf-8;",
//       });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `KBD_${type}_${kbdNo.replace(/\//g, "_")}.csv`;
//       a.click();
//       URL.revokeObjectURL(url);
//       return;
//     }

//     // Format Print HTML (Sama persis dengan kbd_print.blade.php)
//     const rowsHtml = items
//       .map((exp, idx) => {
//         const netPaid = exp.amount + (exp.ppn_amount || 0) - (exp.pph_amount || 0);
//         const taxNote =
//           (exp.ppn_amount || 0) > 0 || (exp.pph_amount || 0) > 0
//             ? `<div style="font-size:11px;color:#555;margin-top:3px;font-weight:normal;">
//                 (DPP: ${formatRp(exp.amount)}
//                 ${exp.ppn_amount > 0 ? ` | <span style="color:#059669;">+ PPN: ${formatRp(exp.ppn_amount)}</span>` : ""}
//                 ${exp.pph_amount > 0 ? ` | <span style="color:#e11d48;">- PPh: ${formatRp(exp.pph_amount)}</span>` : ""})
//               </div>`
//             : "";

//         return `<tr>
//           <td style="width:30px;text-align:center;padding:4px 0;vertical-align:top;">${idx + 1}</td>
//           <td style="width:60%;padding:4px 0;vertical-align:top;">${exp.description}${taxNote}</td>
//           <td style="width:30px;text-align:left;padding:4px 0;vertical-align:top;">Rp</td>
//           <td style="width:120px;text-align:right;padding:4px 0;vertical-align:top;">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//         </tr>`;
//       })
//       .join("");

//     const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${reportTitle}</title>
//   <style>
//     body { font-family: Arial, sans-serif; font-size: 14px; color: #000; background: #fff; margin: 0; padding: 20px 40px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
//     @media print { @page { margin: 15mm; size: A4 portrait; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <div style="font-size:16px;font-weight:bold;margin-bottom:30px;">PT. MEKATATA PERKASA MAKMUR</div>
//   <div style="text-align:center;font-weight:bold;margin-bottom:20px;">
//     <div style="font-size:15px;">${reportTitle}</div>
//     <div style="font-size:14px;margin-top:3px;">No. ${kbdNo}</div>
//   </div>
//   <div style="border-top:1.5px solid #000;margin-bottom:10px;"></div>
//   <div style="font-weight:bold;margin-bottom:5px;">Keperluan :</div>
//   <table>
//     <tbody>
//       ${rowsHtml}
//       <tr><td colspan="4" style="height:15px;"></td></tr>
//       <tr style="font-weight:bold;">
//         <td colspan="2"></td>
//         <td style="border-top:1.5px solid #000;border-bottom:1.5px solid #000;padding:4px 0;">Rp</td>
//         <td style="border-top:1.5px solid #000;border-bottom:1.5px solid #000;padding:4px 0;text-align:right;">${Math.round(total).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>
//   <div style="text-align:left;margin:30px 0 20px;">Surabaya, ${dateStr}</div>
//   <table style="width:100%;text-align:center;margin-top:20px;">
//     <tr>
//       <td style="text-align:left;">Dibuat Oleh</td>
//       <td style="text-align:center;">Mengetahui,</td>
//       <td style="text-align:right;">Menyetujui,</td>
//     </tr>
//     <tr>
//       <td style="text-align:left;padding-top:60px;font-weight:bold;">${creatorName}</td>
//       <td style="text-align:center;padding-top:60px;font-weight:bold;">Melisa</td>
//       <td style="text-align:right;padding-top:60px;font-weight:bold;">HARIJANTO</td>
//     </tr>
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
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-orange-600 w-7 h-7" /> Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           {/* Dropdown Ekspor KBD */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-500 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
//               >
//                 Cetak PDF / Layar
//               </button>
//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-600 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Biaya
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             fetchExpenses(startDate, endDate);
//           }}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4"
//         >
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 text-sm">Periode KBD:</label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 text-sm font-medium"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 text-sm font-medium"
//             />
//           </div>
//           <div className="flex items-center gap-2">
//             <button
//               type="submit"
//               className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setStartDate("");
//                   setEndDate("");
//                   fetchExpenses("", "");
//                 }}
//                 title="Hapus Filter"
//                 className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-bold text-sm"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     className="w-4 h-4 rounded border-slate-300 text-orange-600 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. KBD</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Deskripsi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nominal (Rp)</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-8 text-center text-slate-500 animate-pulse">
//                     Memuat data biaya...
//                   </td>
//                 </tr>
//               ) : expenses.length > 0 ? (
//                 expenses.map((exp) => (
//                   <tr key={exp.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-center">
//                       <input
//                         type="checkbox"
//                         checked={selectedIds.includes(exp.id)}
//                         onChange={() => toggleOne(exp.id)}
//                         className="w-4 h-4 rounded border-slate-300 text-orange-600 cursor-pointer"
//                       />
//                     </td>
//                     <td className="p-4 text-sm text-slate-700">
//                       {new Date(exp.date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-orange-700">
//                       {exp.kbd_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-800 font-medium">
//                       {exp.description}
//                       {exp.reference_no && (
//                         <span className="text-xs text-slate-400 block">{exp.reference_no}</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(exp.amount)}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(exp)}
//                           title="Edit Biaya"
//                           className="text-blue-500 hover:bg-blue-100 p-2 rounded"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(exp.id)}
//                           title="Hapus Biaya"
//                           className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-8 text-center text-slate-500">
//                     Belum ada catatan biaya pada rentang waktu ini.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL CATAT / EDIT BIAYA */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-orange-500"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {modalMode === "edit" ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-2.5 bg-white text-slate-800"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRef}
//                     onChange={(e) => setFormRef(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 bg-white text-slate-800"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700">Jurnal Akuntansi</label>
//                   <button
//                     type="button"
//                     onClick={() => setShowQuickAcc(true)}
//                     className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 bg-blue-50 px-2 py-1 rounded"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccCode}
//                       onChange={(e) => setFormAccCode(e.target.value)}
//                       className="w-full border border-orange-200 bg-white rounded-lg p-2.5 text-slate-800"
//                     >
//                       <option value="">-- Pilih Beban --</option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPayCode}
//                       onChange={(e) => setFormPayCode(e.target.value)}
//                       className="w-full border border-slate-300 bg-white rounded-lg p-2.5 text-slate-800"
//                     >
//                       <option value="">-- Pilih Kas/Bank --</option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="number"
//                     min={1}
//                     required
//                     value={formAmount}
//                     onChange={(e) => setFormAmount(e.target.value)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold text-slate-800"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     <Plus className="w-3 h-3 inline text-emerald-600" /> PPN (Masukan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn}
//                     onChange={(e) => setFormPpn(e.target.value)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold text-emerald-700"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     <Minus className="w-3 h-3 inline text-rose-600" /> PPh (Potongan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph}
//                     onChange={(e) => setFormPph(e.target.value)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold text-rose-700"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDesc}
//                   onChange={(e) => setFormDesc(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 rounded-lg p-2.5 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md"
//                 >
//                   {saving ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAMBAH AKUN COA CEPAT */}
//       {showQuickAcc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickAcc(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="font-bold text-slate-800">Tambah Akun CoA Baru</h3>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickAcc(false)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleQuickAccountSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Kode Akun</label>
//                 <input
//                   type="text"
//                   required
//                   value={qaCode}
//                   onChange={(e) => setQaCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 bg-slate-50 rounded-lg p-2.5 text-sm font-mono"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Akun</label>
//                 <input
//                   type="text"
//                   required
//                   value={qaName}
//                   onChange={(e) => setQaName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
//                 />
//               </div>
//               <div className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   id="qaIsHeader"
//                   checked={qaIsHeader}
//                   onChange={(e) => setQaIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 rounded"
//                 />
//                 <label htmlFor="qaIsHeader" className="text-sm font-medium text-slate-700">
//                   Jadikan Akun Induk (Header)
//                 </label>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Pos Saldo</label>
//                   <select
//                     value={qaPos}
//                     onChange={(e) => setQaPos(e.target.value as "-" | "D" | "K")}
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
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
//                     value={qaLevel}
//                     onChange={(e) => setQaLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-sm text-center"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickAcc(false)}
//                   className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   Minus,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
// };

// type Expense = {
//   id: number;
//   date: string;
//   reference_no: string;
//   kbd_no: string | null;
//   contact_id: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount: number;
//   pph_amount: number;
//   description: string;
// };

// type AuthWithPermissions = {
//   user?: {
//     full_name?: string;
//     name?: string;
//   } | null;
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// // Format tanggal YYYY-MM-DD ke dd/mm/yyyy tanpa risiko pergeseran timezone UTC
// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ExpensePage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const user = auth?.user;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function" ? auth.canAction(action, moduleName) : true;

//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Filter tanggal
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // Checkbox KBD
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Modal Tambah/Edit Biaya
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [saving, setSaving] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [formDate, setFormDate] = useState(today);
//   const [formRef, setFormRef] = useState("");
//   const [formAccCode, setFormAccCode] = useState("");
//   const [formPayCode, setFormPayCode] = useState("");
//   const [formAmount, setFormAmount] = useState("");
//   const [formPpn, setFormPpn] = useState("");
//   const [formPph, setFormPph] = useState("");
//   const [formDesc, setFormDesc] = useState("");

//   // Modal Tambah Akun CoA Cepat
//   const [showQuickAcc, setShowQuickAcc] = useState(false);
//   const [qaCode, setQaCode] = useState("");
//   const [qaName, setQaName] = useState("");
//   const [qaIsHeader, setQaIsHeader] = useState(false);
//   const [qaPos, setQaPos] = useState<"-" | "D" | "K">("D");
//   const [qaLevel, setQaLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchExpenses = useCallback(
//     async (sd = "", ed = "") => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         if (sd) params.set("start_date", sd);
//         if (ed) params.set("end_date", ed);
//         const qs = params.toString() ? `?${params.toString()}` : "";

//         const res = await fetch(`${API_BASE}/expenses${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data pengeluaran biaya.");
//         }
//         setExpenses(json.data || []);
//         setSelectedIds([]);
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text: err instanceof Error ? err.message : "Gagal memuat data biaya.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders]
//   );

//   const fetchAccounts = useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, { headers: authHeaders() });
//       const json = await res.json();
//       const all: AccountOption[] = (json.data || []).filter(
//         (a: AccountOption) => !a.isHeader
//       );
//       setExpenseAccounts(all.filter((a) => a.code.startsWith("7")));
//       setPaymentAccounts(
//         all.filter((a) => a.code.startsWith("10") || a.code.startsWith("11"))
//       );
//     } catch (err) {
//       console.error("Failed loading accounts:", err);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchExpenses("", "");
//     fetchAccounts();
//   }, [fetchExpenses, fetchAccounts]);

//   // --- CHECKBOX ---
//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   // --- MODAL BIAYA ---
//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setFormDate(today);
//     setFormRef("");
//     setFormAccCode("");
//     setFormPayCode("");
//     setFormAmount("");
//     setFormPpn("");
//     setFormPph("");
//     setFormDesc("");
//   };

//   const openEditModal = (exp: Expense) => {
//     setModalMode("edit");
//     setEditingId(exp.id);
//     setFormDate((exp.date || today).split("T")[0]);
//     setFormRef(exp.reference_no || "");
//     setFormAccCode(exp.account_code);
//     setFormPayCode(exp.payment_code);

//     const rawAmount = Math.floor(Number(exp.amount) || 0);
//     setFormAmount(formatRibuanValue(rawAmount));

//     const rawPpn = Math.floor(Number(exp.ppn_amount) || 0);
//     setFormPpn(rawPpn > 0 ? formatRibuanValue(rawPpn) : "");

//     const rawPph = Math.floor(Number(exp.pph_amount) || 0);
//     setFormPph(rawPph > 0 ? formatRibuanValue(rawPph) : "");

//     setFormDesc(exp.description);
//   };

//   const handleSubmitExpense = async (e: FormEvent) => {
//     e.preventDefault();

//     const amountVal = parseRibuanValue(formAmount);
//     const ppnVal = parseRibuanValue(formPpn);
//     const pphVal = parseRibuanValue(formPph);

//     if (amountVal < 1) {
//       Swal.fire({
//         icon: "error",
//         title: "Nominal Tidak Valid",
//         text: "Total Nominal (DPP) minimal Rp 1.",
//         confirmButtonColor: "#ef4444",
//       });
//       return;
//     }

//     setSaving(true);
//     Swal.fire({
//       title: "Memproses Pembayaran...",
//       text: "Mencatat pengeluaran ke Jurnal dan Buku Besar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/expenses/${editingId}`
//         : `${API_BASE}/expenses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: formDate,
//           reference_no: formRef.trim(),
//           account_code: formAccCode,
//           payment_code: formPayCode,
//           amount: amountVal,
//           ppn_amount: ppnVal,
//           pph_amount: pphVal,
//           description: formDesc.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan pengeluaran biaya.");
//       }

//       setModalMode(null);
//       await fetchExpenses(startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Biaya berhasil dicatat beserta Jurnalnya!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Terjadi kesalahan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     const result = await Swal.fire({
//       title: "Hapus Catatan Biaya?",
//       html: `Yakin ingin menghapus catatan biaya ini secara permanen?<br><br><span class="text-sm text-red-500 font-medium">Perhatian: Jurnal akuntansi yang terkait di Buku Besar harus Anda hapus secara manual melalui menu Kas &amp; Bank jika diperlukan!</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Hapus!",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: "Menghapus Data...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/expenses/${id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus catatan biaya.");
//       }

//       await fetchExpenses(startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Catatan biaya berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal menghapus catatan biaya.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- MODAL TAMBAH AKUN COA CEPAT ---
//   const closeQuickAccountModal = () => {
//     setShowQuickAcc(false);
//     setQaCode("");
//     setQaName("");
//     setQaIsHeader(false);
//     setQaPos("D");
//     setQaLevel(1);
//   };

//   const handleQuickAccountSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);

//     const trimmedCode = qaCode.trim();
//     const trimmedName = qaName.trim();

//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: trimmedCode,
//           name: trimmedName,
//           isHeader: qaIsHeader,
//           pos: qaPos,
//           level: Number(qaLevel),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(
//           json.error || json.message || "Kode Akun mungkin sudah digunakan."
//         );
//       }

//       const createdAccount: AccountOption = {
//         code: json.account?.code || json.data?.code || trimmedCode,
//         name: json.account?.name || json.data?.name || trimmedName,
//         isHeader: qaIsHeader,
//       };

//       await fetchAccounts();

//       // Sama seperti perilaku Blade: langsung masukkan & pilih di dropdown terkait
//       if (!qaIsHeader) {
//         const firstChar = createdAccount.code.charAt(0);
//         if (["6", "7", "8", "9"].includes(firstChar)) {
//           setExpenseAccounts((prev) =>
//             prev.some((a) => a.code === createdAccount.code)
//               ? prev
//               : [...prev, createdAccount]
//           );
//           setFormAccCode(createdAccount.code);
//         } else {
//           setPaymentAccounts((prev) =>
//             prev.some((a) => a.code === createdAccount.code)
//               ? prev
//               : [...prev, createdAccount]
//           );
//           setFormPayCode(createdAccount.code);
//         }
//       }

//       closeQuickAccountModal();

//       Swal.fire({
//         icon: "success",
//         title: "Tersimpan!",
//         text: "Akun CoA berhasil ditambahkan.",
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Menyimpan!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
//         confirmButtonColor: "#3b82f6",
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   // --- EKSPOR KBD (CSV / PRINT PDF) ---
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       Swal.fire({
//         icon: "info",
//         title: "Pilih Dokumen",
//         text: "Silakan centang minimal 1 catatan biaya (checkbox di tabel) terlebih dahulu sebelum mengekspor dokumen KBD.",
//         confirmButtonColor: "#10b981",
//       });
//       return;
//     }

//     try {
//       const res = await fetch(`${API_BASE}/expenses/kbd`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({ ids: selectedIds, type }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal membuat dokumen KBD.");
//       }

//       const kbdNo: string = json.kbd_no;
//       const total: number = Number(json.total || 0);
//       const items: Expense[] = json.expenses || [];
//       const creatorName = user?.full_name || user?.name || "Nita";
//       const dateStr: string =
//         json.date_str ||
//         new Date().toLocaleDateString("id-ID", {
//           day: "2-digit",
//           month: "long",
//           year: "numeric",
//         });
//       const reportTitle: string =
//         json.report_title ||
//         (type === "pajak"
//           ? "ANGGARAN DANA (PAJAK)"
//           : "ANGGARAN DANA (INTERNAL)");

//       // Refresh tabel agar kolom No. KBD ikut terupdate
//       await fetchExpenses(startDate, endDate);

//       if (format === "csv") {
//         const lines: string[] = [
//           `"PT. MEKATATA PERKASA MAKMUR"`,
//           `"${reportTitle}"`,
//           `"No. ${kbdNo}"`,
//           "",
//           `"Keperluan :"`,
//           ...items.map((exp, i) => {
//             const netPaid =
//               Number(exp.amount || 0) +
//               Number(exp.ppn_amount || 0) -
//               Number(exp.pph_amount || 0);
//             const taxSuffix =
//               Number(exp.ppn_amount || 0) > 0 || Number(exp.pph_amount || 0) > 0
//                 ? ` (DPP: ${exp.amount}${
//                     Number(exp.ppn_amount || 0) > 0
//                       ? ` | +PPN: ${exp.ppn_amount}`
//                       : ""
//                   }${
//                     Number(exp.pph_amount || 0) > 0
//                       ? ` | -PPh: ${exp.pph_amount}`
//                       : ""
//                   })`
//                 : "";
//             const desc = `${exp.description}${taxSuffix}`.replace(/"/g, '""');
//             return `${i + 1},"${desc}",Rp,${netPaid}`;
//           }),
//           "",
//           `,TOTAL,Rp,${total}`,
//           "",
//           `"Surabaya, ${dateStr}"`,
//           `Dibuat Oleh,Mengetahui,Menyetujui`,
//           "",
//           "",
//           `"${creatorName.replace(/"/g, '""')}",Melisa,HARIJANTO`,
//         ];

//         const blob = new Blob(["\uFEFF" + lines.join("\n")], {
//           type: "text/csv;charset=utf-8;",
//         });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${kbdNo.replace(/\//g, "_")}.csv`;
//         a.click();
//         URL.revokeObjectURL(url);
//         return;
//       }

//       // Format Print HTML (Sama persis dengan kbd_print.blade.php)
//       const rowsHtml = items
//         .map((exp, idx) => {
//           const amount = Number(exp.amount || 0);
//           const ppn = Number(exp.ppn_amount || 0);
//           const pph = Number(exp.pph_amount || 0);
//           const netPaid = amount + ppn - pph;

//           const taxNote =
//             ppn > 0 || pph > 0
//               ? `<div style="font-size:11px;color:#555;margin-top:3px;font-weight:normal;">
//                   (DPP: ${formatRp(amount)}
//                   ${ppn > 0 ? ` | <span style="color:#059669;">+ PPN: ${formatRp(ppn)}</span>` : ""}
//                   ${pph > 0 ? ` | <span style="color:#e11d48;">- PPh: ${formatRp(pph)}</span>` : ""}
//                   )
//                 </div>`
//               : "";

//           return `<tr>
//             <td class="col-no">${idx + 1}</td>
//             <td class="col-desc">${escapeHtml(exp.description)}${taxNote}</td>
//             <td class="col-curr">Rp</td>
//             <td class="col-amount">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//           </tr>`;
//         })
//         .join("");

//       const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(reportTitle)}</title>
//   <style>
//     body { font-family: Arial, sans-serif; font-size: 14px; color: #000; background-color: #fff; margin: 0; padding: 20px 40px; }
//     .header-company { font-size: 16px; font-weight: bold; margin-bottom: 30px; }
//     .doc-title-container { text-align: center; font-weight: bold; margin-bottom: 20px; }
//     .doc-title { font-size: 15px; }
//     .doc-number { font-size: 14px; margin-top: 3px; }
//     .border-line { border-top: 1.5px solid #000; margin-bottom: 10px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
//     td { padding: 4px 0; vertical-align: top; }
//     .col-no { width: 30px; text-align: center; }
//     .col-desc { width: 60%; }
//     .col-curr { width: 30px; text-align: left; }
//     .col-amount { text-align: right; width: 120px; }
//     .total-row td { font-weight: bold; padding-top: 10px; }
//     .total-amount-box { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 4px 0; text-align: right; }
//     .total-curr-box { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 4px 0; }
//     .signatures { margin-top: 40px; width: 100%; text-align: center; }
//     .signatures table { width: 100%; }
//     .signatures td { padding-top: 60px; font-weight: bold; }
//     .city-date { text-align: left; margin-bottom: 20px; }
//     @media print { @page { margin: 15mm; size: A4 portrait; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <div class="header-company">PT. MEKATATA PERKASA MAKMUR</div>
//   <div class="doc-title-container">
//     <div class="doc-title">${escapeHtml(reportTitle)}</div>
//     <div class="doc-number">No. ${escapeHtml(kbdNo)}</div>
//   </div>
//   <div class="border-line"></div>
//   <div style="font-weight:bold;margin-bottom:5px;">Keperluan :</div>
//   <table>
//     <tbody>
//       ${rowsHtml}
//       <tr><td colspan="4" style="height:15px;"></td></tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="total-curr-box">Rp</td>
//         <td class="total-amount-box">${Math.round(total).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>
//   <div class="city-date">Surabaya, ${escapeHtml(dateStr)}</div>
//   <div class="signatures">
//     <table>
//       <tr>
//         <td style="text-align:left;font-weight:normal;padding-top:0;">Dibuat Oleh</td>
//         <td style="text-align:center;font-weight:normal;padding-top:0;">Mengetahui,</td>
//         <td style="text-align:right;font-weight:normal;padding-top:0;">Menyetujui,</td>
//       </tr>
//       <tr>
//         <td style="text-align:left;">${escapeHtml(creatorName)}</td>
//         <td style="text-align:center;">Melisa</td>
//         <td style="text-align:right;">HARIJANTO</td>
//       </tr>
//     </table>
//   </div>
// </body>
// </html>`;

//       const win = window.open("", "_blank");
//       if (win) {
//         win.document.open();
//         win.document.write(printHtml);
//         win.document.close();
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal mengekspor KBD.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800 dark:text-slate-200">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" /> Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           {/* DROPDOWN EKSPOR GANDA (INTERNAL & PAJAK) */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b dark:border-slate-700 transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Biaya") && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> Catat Biaya
//             </button>
//           )}
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             fetchExpenses(startDate, endDate);
//           }}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setStartDate("");
//                   setEndDate("");
//                   fetchExpenses("", "");
//                 }}
//                 title="Hapus Filter"
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   Tanggal
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   No. KBD
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
//                   Deskripsi
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">
//                   Nominal (Rp)
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400 animate-pulse"
//                   >
//                     Memuat data biaya...
//                   </td>
//                 </tr>
//               ) : expenses.length > 0 ? (
//                 expenses.map((exp) => (
//                   <tr
//                     key={exp.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-center">
//                       <input
//                         type="checkbox"
//                         checked={selectedIds.includes(exp.id)}
//                         onChange={() => toggleOne(exp.id)}
//                         className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                       />
//                     </td>
//                     <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                       {formatDateDMY(exp.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400">
//                       {exp.kbd_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                       {exp.description}
//                       {exp.reference_no && (
//                         <span className="text-xs text-slate-400 dark:text-slate-500 block">
//                           {exp.reference_no}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                       {formatRp(Number(exp.amount || 0))}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {canAction("U", "Biaya") && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             title="Edit Biaya"
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {canAction("D", "Biaya") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(exp.id)}
//                             title="Hapus Biaya"
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada catatan biaya pada rentang waktu ini.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL CATAT / EDIT BIAYA */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {modalMode === "edit"
//                   ? "Edit Data Pengeluaran"
//                   : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRef}
//                     onChange={(e) => setFormRef(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4 border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowQuickAcc(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccCode}
//                       onChange={(e) => setFormAccCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPayCode}
//                       onChange={(e) => setFormPayCode(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               {/* INPUT NOMINAL DENGAN FORMAT RIBUAN (SEPERTI BLADE) */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={formAmount}
//                     onChange={(e) => setFormAmount(formatRibuanValue(e.target.value))}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1"
//                     title="Pajak Pertambahan Nilai"
//                   >
//                     <Plus className="w-3 h-3 inline text-emerald-600 dark:text-emerald-400" /> PPN (Masukan)
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     value={formPpn}
//                     onChange={(e) => setFormPpn(formatRibuanValue(e.target.value))}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1"
//                     title="Pajak Penghasilan (Potongan)"
//                   >
//                     <Minus className="w-3 h-3 inline text-rose-600 dark:text-rose-400" /> PPh (Potongan)
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     value={formPph}
//                     onChange={(e) => setFormPph(formatRibuanValue(e.target.value))}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDesc}
//                   onChange={(e) => setFormDesc(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   {saving ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showQuickAcc && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm transition-all"
//           onClick={closeQuickAccountModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 Tambah Akun CoA Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickAccountModal}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickAccountSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={qaCode}
//                   onChange={(e) => setQaCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono transition-colors"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={qaName}
//                   onChange={(e) => setQaName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium transition-colors"
//                 />
//               </div>

//               <div className="flex items-center gap-2 mt-2">
//                 <input
//                   type="checkbox"
//                   id="qaIsHeader"
//                   checked={qaIsHeader}
//                   onChange={(e) => setQaIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 rounded cursor-pointer"
//                 />
//                 <label
//                   htmlFor="qaIsHeader"
//                   className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
//                 >
//                   Jadikan Akun Induk (Header)
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={qaPos}
//                     onChange={(e) => setQaPos(e.target.value as "-" | "D" | "K")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-colors"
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
//                     value={qaLevel}
//                     onChange={(e) => setQaLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm text-center transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 dark:border-slate-700 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickAccountModal}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   Minus,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
// };

// type Expense = {
//   id: number;
//   date: string;
//   reference_no: string;
//   kbd_no: string | null;
//   contact_id: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount: number;
//   pph_amount: number;
//   description: string;
// };

// type AuthWithPermissions = {
//   user?: {
//     full_name?: string;
//     name?: string;
//   } | null;
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// // Format tanggal YYYY-MM-DD ke dd/mm/yyyy tanpa risiko pergeseran timezone UTC
// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ExpensePage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const user = auth?.user;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Filter tanggal
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // Checkbox KBD
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Modal Tambah/Edit Biaya
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [saving, setSaving] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [formDate, setFormDate] = useState(today);
//   const [formRef, setFormRef] = useState("");
//   const [formAccCode, setFormAccCode] = useState("");
//   const [formPayCode, setFormPayCode] = useState("");
//   const [formAmount, setFormAmount] = useState("");
//   const [formPpn, setFormPpn] = useState("");
//   const [formPph, setFormPph] = useState("");
//   const [formDesc, setFormDesc] = useState("");

//   // Modal Tambah Akun CoA Cepat
//   const [showQuickAcc, setShowQuickAcc] = useState(false);
//   const [qaCode, setQaCode] = useState("");
//   const [qaName, setQaName] = useState("");
//   const [qaIsHeader, setQaIsHeader] = useState(false);
//   const [qaPos, setQaPos] = useState<"-" | "D" | "K">("D");
//   const [qaLevel, setQaLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchExpenses = useCallback(
//     async (sd = "", ed = "") => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         if (sd) params.set("start_date", sd);
//         if (ed) params.set("end_date", ed);
//         const qs = params.toString() ? `?${params.toString()}` : "";

//         const res = await fetch(`${API_BASE}/expenses${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(
//             json.error || "Gagal mengambil data pengeluaran biaya."
//           );
//         }
//         setExpenses(json.data || []);
//         setSelectedIds([]);
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text: err instanceof Error ? err.message : "Gagal memuat data biaya.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders]
//   );

//   const fetchAccounts = useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       const all: AccountOption[] = (json.data || []).filter(
//         (a: AccountOption) => !a.isHeader
//       );
//       setExpenseAccounts(all.filter((a) => a.code.startsWith("7")));
//       setPaymentAccounts(
//         all.filter((a) => a.code.startsWith("10") || a.code.startsWith("11"))
//       );
//     } catch (err) {
//       console.error("Failed loading accounts:", err);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchExpenses("", "");
//     fetchAccounts();
//   }, [fetchExpenses, fetchAccounts]);

//   // --- CHECKBOX ---
//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   // --- MODAL BIAYA ---
//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setFormDate(today);
//     setFormRef("");
//     setFormAccCode("");
//     setFormPayCode("");
//     setFormAmount("");
//     setFormPpn("");
//     setFormPph("");
//     setFormDesc("");
//   };

//   const openEditModal = (exp: Expense) => {
//     setModalMode("edit");
//     setEditingId(exp.id);
//     setFormDate((exp.date || today).split("T")[0]);
//     setFormRef(exp.reference_no || "");
//     setFormAccCode(exp.account_code);
//     setFormPayCode(exp.payment_code);

//     const rawAmount = Math.floor(Number(exp.amount) || 0);
//     setFormAmount(formatRibuanValue(rawAmount));

//     const rawPpn = Math.floor(Number(exp.ppn_amount) || 0);
//     setFormPpn(rawPpn > 0 ? formatRibuanValue(rawPpn) : "");

//     const rawPph = Math.floor(Number(exp.pph_amount) || 0);
//     setFormPph(rawPph > 0 ? formatRibuanValue(rawPph) : "");

//     setFormDesc(exp.description);
//   };

//   const handleSubmitExpense = async (e: FormEvent) => {
//     e.preventDefault();

//     const amountVal = parseRibuanValue(formAmount);
//     const ppnVal = parseRibuanValue(formPpn);
//     const pphVal = parseRibuanValue(formPph);

//     if (amountVal < 1) {
//       Swal.fire({
//         icon: "error",
//         title: "Nominal Tidak Valid",
//         text: "Total Nominal (DPP) minimal Rp 1.",
//         confirmButtonColor: "#ef4444",
//       });
//       return;
//     }

//     setSaving(true);
//     Swal.fire({
//       title: "Memproses Pembayaran...",
//       text: "Mencatat pengeluaran ke Jurnal dan Buku Besar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/expenses/${editingId}`
//         : `${API_BASE}/expenses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: formDate,
//           reference_no: formRef.trim(),
//           account_code: formAccCode,
//           payment_code: formPayCode,
//           amount: amountVal,
//           ppn_amount: ppnVal,
//           pph_amount: pphVal,
//           description: formDesc.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan pengeluaran biaya.");
//       }

//       setModalMode(null);
//       await fetchExpenses(startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Biaya berhasil dicatat beserta Jurnalnya!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Terjadi kesalahan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     const result = await Swal.fire({
//       title: "Hapus Catatan Biaya?",
//       html: `Yakin ingin menghapus catatan biaya ini secara permanen?<br><br><span class="text-sm text-red-500 font-medium">Perhatian: Jurnal akuntansi yang terkait di Buku Besar harus Anda hapus secara manual melalui menu Kas &amp; Bank jika diperlukan!</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Hapus!",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: "Menghapus Data...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/expenses/${id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus catatan biaya.");
//       }

//       await fetchExpenses(startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Catatan biaya berhasil dihapus.",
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
//             : "Gagal menghapus catatan biaya.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- MODAL TAMBAH AKUN COA CEPAT ---
//   const closeQuickAccountModal = () => {
//     setShowQuickAcc(false);
//     setQaCode("");
//     setQaName("");
//     setQaIsHeader(false);
//     setQaPos("D");
//     setQaLevel(1);
//   };

//   const handleQuickAccountSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);

//     const trimmedCode = qaCode.trim();
//     const trimmedName = qaName.trim();

//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: trimmedCode,
//           name: trimmedName,
//           isHeader: qaIsHeader,
//           pos: qaPos,
//           level: Number(qaLevel),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(
//           json.error || json.message || "Kode Akun mungkin sudah digunakan."
//         );
//       }

//       const createdAccount: AccountOption = {
//         code: json.account?.code || json.data?.code || trimmedCode,
//         name: json.account?.name || json.data?.name || trimmedName,
//         isHeader: qaIsHeader,
//       };

//       await fetchAccounts();

//       // Sama seperti perilaku Blade: langsung masukkan & pilih di dropdown terkait
//       if (!qaIsHeader) {
//         const firstChar = createdAccount.code.charAt(0);
//         if (["6", "7", "8", "9"].includes(firstChar)) {
//           setExpenseAccounts((prev) =>
//             prev.some((a) => a.code === createdAccount.code)
//               ? prev
//               : [...prev, createdAccount]
//           );
//           setFormAccCode(createdAccount.code);
//         } else {
//           setPaymentAccounts((prev) =>
//             prev.some((a) => a.code === createdAccount.code)
//               ? prev
//               : [...prev, createdAccount]
//           );
//           setFormPayCode(createdAccount.code);
//         }
//       }

//       closeQuickAccountModal();

//       Swal.fire({
//         icon: "success",
//         title: "Tersimpan!",
//         text: "Akun CoA berhasil ditambahkan.",
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Menyimpan!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
//         confirmButtonColor: "#3b82f6",
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   // --- EKSPOR KBD (CSV / PRINT PDF) ---
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       Swal.fire({
//         icon: "info",
//         title: "Pilih Dokumen",
//         text: "Silakan centang minimal 1 catatan biaya (checkbox di tabel) terlebih dahulu sebelum mengekspor dokumen KBD.",
//         confirmButtonColor: "#10b981",
//       });
//       return;
//     }

//     try {
//       const res = await fetch(`${API_BASE}/expenses/kbd`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({ ids: selectedIds, type }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal membuat dokumen KBD.");
//       }

//       const kbdNo: string = json.kbd_no;
//       const total: number = Number(json.total || 0);
//       const items: Expense[] = json.expenses || [];
//       const creatorName = user?.full_name || user?.name || "Nita";
//       const dateStr: string =
//         json.date_str ||
//         new Date().toLocaleDateString("id-ID", {
//           day: "2-digit",
//           month: "long",
//           year: "numeric",
//         });
//       const reportTitle: string =
//         json.report_title ||
//         (type === "pajak"
//           ? "ANGGARAN DANA (PAJAK)"
//           : "ANGGARAN DANA (INTERNAL)");

//       // Refresh tabel agar kolom No. KBD ikut terupdate
//       await fetchExpenses(startDate, endDate);

//       if (format === "csv") {
//         const lines: string[] = [
//           `"PT. MEKATATA PERKASA MAKMUR"`,
//           `"${reportTitle}"`,
//           `"No. ${kbdNo}"`,
//           "",
//           `"Keperluan :"`,
//           ...items.map((exp, i) => {
//             const netPaid =
//               Number(exp.amount || 0) +
//               Number(exp.ppn_amount || 0) -
//               Number(exp.pph_amount || 0);
//             const taxSuffix =
//               Number(exp.ppn_amount || 0) > 0 || Number(exp.pph_amount || 0) > 0
//                 ? ` (DPP: ${exp.amount}${
//                     Number(exp.ppn_amount || 0) > 0
//                       ? ` | +PPN: ${exp.ppn_amount}`
//                       : ""
//                   }${
//                     Number(exp.pph_amount || 0) > 0
//                       ? ` | -PPh: ${exp.pph_amount}`
//                       : ""
//                   })`
//                 : "";
//             const desc = `${exp.description}${taxSuffix}`.replace(/"/g, '""');
//             return `${i + 1},"${desc}",Rp,${netPaid}`;
//           }),
//           "",
//           `,TOTAL,Rp,${total}`,
//           "",
//           `"Surabaya, ${dateStr}"`,
//           `Dibuat Oleh,Mengetahui,Menyetujui`,
//           "",
//           "",
//           `"${creatorName.replace(/"/g, '""')}",Melisa,HARIJANTO`,
//         ];

//         const blob = new Blob(["\uFEFF" + lines.join("\n")], {
//           type: "text/csv;charset=utf-8;",
//         });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${kbdNo.replace(/\//g, "_")}.csv`;
//         a.click();
//         URL.revokeObjectURL(url);
//         return;
//       }

//       // Format Print HTML (Sama persis dengan kbd_print.blade.php)
//       const rowsHtml = items
//         .map((exp, idx) => {
//           const amount = Number(exp.amount || 0);
//           const ppn = Number(exp.ppn_amount || 0);
//           const pph = Number(exp.pph_amount || 0);
//           const netPaid = amount + ppn - pph;

//           const taxNote =
//             ppn > 0 || pph > 0
//               ? `<div style="font-size:11px;color:#555;margin-top:3px;font-weight:normal;">
//                   (DPP: ${formatRp(amount)}
//                   ${ppn > 0 ? ` | <span style="color:#059669;">+ PPN: ${formatRp(ppn)}</span>` : ""}
//                   ${pph > 0 ? ` | <span style="color:#e11d48;">- PPh: ${formatRp(pph)}</span>` : ""}
//                   )
//                 </div>`
//               : "";

//           return `<tr>
//             <td class="col-no">${idx + 1}</td>
//             <td class="col-desc">${escapeHtml(exp.description)}${taxNote}</td>
//             <td class="col-curr">Rp</td>
//             <td class="col-amount">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//           </tr>`;
//         })
//         .join("");

//       const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(reportTitle)}</title>
//   <style>
//     body { font-family: Arial, sans-serif; font-size: 14px; color: #000; background-color: #fff; margin: 0; padding: 20px 40px; }
//     .header-company { font-size: 16px; font-weight: bold; margin-bottom: 30px; }
//     .doc-title-container { text-align: center; font-weight: bold; margin-bottom: 20px; }
//     .doc-title { font-size: 15px; }
//     .doc-number { font-size: 14px; margin-top: 3px; }
//     .border-line { border-top: 1.5px solid #000; margin-bottom: 10px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
//     td { padding: 4px 0; vertical-align: top; }
//     .col-no { width: 30px; text-align: center; }
//     .col-desc { width: 60%; }
//     .col-curr { width: 30px; text-align: left; }
//     .col-amount { text-align: right; width: 120px; }
//     .total-row td { font-weight: bold; padding-top: 10px; }
//     .total-amount-box { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 4px 0; text-align: right; }
//     .total-curr-box { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 4px 0; }
//     .signatures { margin-top: 40px; width: 100%; text-align: center; }
//     .signatures table { width: 100%; }
//     .signatures td { padding-top: 60px; font-weight: bold; }
//     .city-date { text-align: left; margin-bottom: 20px; }
//     @media print { @page { margin: 15mm; size: A4 portrait; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <div class="header-company">PT. MEKATATA PERKASA MAKMUR</div>
//   <div class="doc-title-container">
//     <div class="doc-title">${escapeHtml(reportTitle)}</div>
//     <div class="doc-number">No. ${escapeHtml(kbdNo)}</div>
//   </div>
//   <div class="border-line"></div>
//   <div style="font-weight:bold;margin-bottom:5px;">Keperluan :</div>
//   <table>
//     <tbody>
//       ${rowsHtml}
//       <tr><td colspan="4" style="height:15px;"></td></tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="total-curr-box">Rp</td>
//         <td class="total-amount-box">${Math.round(total).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>
//   <div class="city-date">Surabaya, ${escapeHtml(dateStr)}</div>
//   <div class="signatures">
//     <table>
//       <tr>
//         <td style="text-align:left;font-weight:normal;padding-top:0;">Dibuat Oleh</td>
//         <td style="text-align:center;font-weight:normal;padding-top:0;">Mengetahui,</td>
//         <td style="text-align:right;font-weight:normal;padding-top:0;">Menyetujui,</td>
//       </tr>
//       <tr>
//         <td style="text-align:left;">${escapeHtml(creatorName)}</td>
//         <td style="text-align:center;">Melisa</td>
//         <td style="text-align:right;">HARIJANTO</td>
//       </tr>
//     </table>
//   </div>
// </body>
// </html>`;

//       const win = window.open("", "_blank");
//       if (win) {
//         win.document.open();
//         win.document.write(printHtml);
//         win.document.close();
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal mengekspor KBD.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 w-7 h-7" /> Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 mt-1 transition-colors">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           {/* DROPDOWN EKSPOR GANDA (INTERNAL & PAJAK) */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Biaya") && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> Catat Biaya
//             </button>
//           )}
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 transition-colors">
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             fetchExpenses(startDate, endDate);
//           }}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setStartDate("");
//                   setEndDate("");
//                   fetchExpenses("", "");
//                 }}
//                 title="Hapus Filter"
//                 className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     className="w-4 h-4 rounded border-slate-300 bg-white text-orange-600 focus:ring-orange-500 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Tanggal
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   No. KBD
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Deskripsi
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Nominal (Rp)
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data biaya...
//                   </td>
//                 </tr>
//               ) : expenses.length > 0 ? (
//                 expenses.map((exp) => (
//                   <tr
//                     key={exp.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-center">
//                       <input
//                         type="checkbox"
//                         checked={selectedIds.includes(exp.id)}
//                         onChange={() => toggleOne(exp.id)}
//                         className="w-4 h-4 rounded border-slate-300 bg-white text-orange-600 focus:ring-orange-500 cursor-pointer"
//                       />
//                     </td>
//                     <td className="p-4 text-sm text-slate-700">
//                       {formatDateDMY(exp.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-orange-700">
//                       {exp.kbd_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-800 font-medium">
//                       {exp.description}
//                       {exp.reference_no && (
//                         <span className="text-xs text-slate-400 block">
//                           {exp.reference_no}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(Number(exp.amount || 0))}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {canAction("U", "Biaya") && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             title="Edit Biaya"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {canAction("D", "Biaya") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(exp.id)}
//                             title="Hapus Biaya"
//                             className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-8 text-center text-slate-500">
//                     Belum ada catatan biaya pada rentang waktu ini.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL CATAT / EDIT BIAYA */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? "Edit Data Pengeluaran"
//                   : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRef}
//                     onChange={(e) => setFormRef(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4 border-t border-slate-200 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowQuickAcc(true)}
//                     className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1 bg-blue-50 px-2 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccCode}
//                       onChange={(e) => setFormAccCode(e.target.value)}
//                       className="w-full border border-orange-200 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPayCode}
//                       onChange={(e) => setFormPayCode(e.target.value)}
//                       className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               {/* INPUT NOMINAL DENGAN FORMAT RIBUAN */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={formAmount}
//                     onChange={(e) =>
//                       setFormAmount(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="block text-sm font-semibold text-slate-700 mb-1"
//                     title="Pajak Pertambahan Nilai"
//                   >
//                     <Plus className="w-3 h-3 inline text-emerald-600" /> PPN
//                     (Masukan)
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     value={formPpn}
//                     onChange={(e) =>
//                       setFormPpn(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full border border-slate-300 bg-white text-emerald-700 rounded-lg p-2.5 text-center font-bold outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="block text-sm font-semibold text-slate-700 mb-1"
//                     title="Pajak Penghasilan (Potongan)"
//                   >
//                     <Minus className="w-3 h-3 inline text-rose-600" /> PPh
//                     (Potongan)
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     value={formPph}
//                     onChange={(e) =>
//                       setFormPph(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full border border-slate-300 bg-white text-rose-700 rounded-lg p-2.5 text-center font-bold outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDesc}
//                   onChange={(e) => setFormDesc(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   {saving ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showQuickAcc && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm transition-all"
//           onClick={closeQuickAccountModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="font-bold text-slate-800">Tambah Akun CoA Baru</h3>
//               <button
//                 type="button"
//                 onClick={closeQuickAccountModal}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickAccountSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={qaCode}
//                   onChange={(e) => setQaCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono transition-colors"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={qaName}
//                   onChange={(e) => setQaName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium transition-colors"
//                 />
//               </div>

//               <div className="flex items-center gap-2 mt-2">
//                 <input
//                   type="checkbox"
//                   id="qaIsHeader"
//                   checked={qaIsHeader}
//                   onChange={(e) => setQaIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded cursor-pointer"
//                 />
//                 <label
//                   htmlFor="qaIsHeader"
//                   className="text-sm font-medium text-slate-700 cursor-pointer"
//                 >
//                   Jadikan Akun Induk (Header)
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={qaPos}
//                     onChange={(e) => setQaPos(e.target.value as "-" | "D" | "K")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-colors"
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
//                     value={qaLevel}
//                     onChange={(e) => setQaLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm text-center transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickAccountModal}
//                   className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   Minus,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AccountOption = {
//   code: string;
//   name: string;
//   isHeader?: boolean;
// };

// type Expense = {
//   id: number;
//   date: string;
//   reference_no: string;
//   kbd_no: string | null;
//   contact_id: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount: number;
//   pph_amount: number;
//   description: string;
// };

// type AuthWithPermissions = {
//   user?: {
//     full_name?: string;
//     name?: string;
//   } | null;
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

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
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ExpensePage() {
//   const { t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const user = auth?.user;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [saving, setSaving] = useState(false);

//   const today = new Date().toISOString().split("T")[0];
//   const [formDate, setFormDate] = useState(today);
//   const [formRef, setFormRef] = useState("");
//   const [formAccCode, setFormAccCode] = useState("");
//   const [formPayCode, setFormPayCode] = useState("");
//   const [formAmount, setFormAmount] = useState("");
//   const [formPpn, setFormPpn] = useState("");
//   const [formPph, setFormPph] = useState("");
//   const [formDesc, setFormDesc] = useState("");

//   const [showQuickAcc, setShowQuickAcc] = useState(false);
//   const [qaCode, setQaCode] = useState("");
//   const [qaName, setQaName] = useState("");
//   const [qaIsHeader, setQaIsHeader] = useState(false);
//   const [qaPos, setQaPos] = useState<"-" | "D" | "K">("D");
//   const [qaLevel, setQaLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchExpenses = useCallback(
//     async (sd = "", ed = "") => {
//       setLoading(true);
//       try {
//         const params = new URLSearchParams();
//         if (sd) params.set("start_date", sd);
//         if (ed) params.set("end_date", ed);
//         const qs = params.toString() ? `?${params.toString()}` : "";

//         const res = await fetch(`${API_BASE}/expenses${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data pengeluaran biaya.");
//         }
//         setExpenses(json.data || []);
//         setSelectedIds([]);
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: t("expense.swalErrorTitle"),
//           text: err instanceof Error ? err.message : "Gagal memuat data biaya.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [authHeaders, t]
//   );

//   const fetchAccounts = useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       const all: AccountOption[] = (json.data || []).filter(
//         (a: AccountOption) => !a.isHeader
//       );
//       setExpenseAccounts(all.filter((a) => a.code.startsWith("7")));
//       setPaymentAccounts(
//         all.filter((a) => a.code.startsWith("10") || a.code.startsWith("11"))
//       );
//     } catch (err) {
//       console.error("Failed loading accounts:", err);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchExpenses("", "");
//     fetchAccounts();
//   }, [fetchExpenses, fetchAccounts]);

//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );
//   };

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setFormDate(today);
//     setFormRef("");
//     setFormAccCode("");
//     setFormPayCode("");
//     setFormAmount("");
//     setFormPpn("");
//     setFormPph("");
//     setFormDesc("");
//   };

//   const openEditModal = (exp: Expense) => {
//     setModalMode("edit");
//     setEditingId(exp.id);
//     setFormDate((exp.date || today).split("T")[0]);
//     setFormRef(exp.reference_no || "");
//     setFormAccCode(exp.account_code);
//     setFormPayCode(exp.payment_code);

//     const rawAmount = Math.floor(Number(exp.amount) || 0);
//     setFormAmount(formatRibuanValue(rawAmount));

//     const rawPpn = Math.floor(Number(exp.ppn_amount) || 0);
//     setFormPpn(rawPpn > 0 ? formatRibuanValue(rawPpn) : "");

//     const rawPph = Math.floor(Number(exp.pph_amount) || 0);
//     setFormPph(rawPph > 0 ? formatRibuanValue(rawPph) : "");

//     setFormDesc(exp.description);
//   };

//   const handleSubmitExpense = async (e: FormEvent) => {
//     e.preventDefault();

//     const amountVal = parseRibuanValue(formAmount);
//     const ppnVal = parseRibuanValue(formPpn);
//     const pphVal = parseRibuanValue(formPph);

//     if (amountVal < 1) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalInvalidAmountTitle"),
//         text: t("expense.swalInvalidAmountText"),
//         confirmButtonColor: "#ef4444",
//       });
//       return;
//     }

//     setSaving(true);
//     Swal.fire({
//       title: t("expense.swalProcessingTitle"),
//       text: t("expense.swalProcessingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/expenses/${editingId}`
//         : `${API_BASE}/expenses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: formDate,
//           reference_no: formRef.trim(),
//           account_code: formAccCode,
//           payment_code: formPayCode,
//           amount: amountVal,
//           ppn_amount: ppnVal,
//           pph_amount: pphVal,
//           description: formDesc.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan pengeluaran biaya.");
//       }

//       setModalMode(null);
//       await fetchExpenses(startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Biaya berhasil dicatat beserta Jurnalnya!",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Terjadi kesalahan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     const result = await Swal.fire({
//       title: t("expense.swalDeleteTitle"),
//       html: `${escapeHtml(
//         t("expense.swalDeleteBody")
//       )}<br><br><span class="text-sm text-red-500 font-medium">${escapeHtml(
//         t("expense.swalDeleteWarn")
//       )}</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t("expense.swalDeleteConfirm"),
//       cancelButtonText: t("expense.cancel"),
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: t("expense.swalDeletingTitle"),
//       text: t("expense.swalDeletingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/expenses/${id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus catatan biaya.");
//       }

//       await fetchExpenses(startDate, endDate);

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Catatan biaya berhasil dihapus.",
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
//           err instanceof Error ? err.message : "Gagal menghapus catatan biaya.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const closeQuickAccountModal = () => {
//     setShowQuickAcc(false);
//     setQaCode("");
//     setQaName("");
//     setQaIsHeader(false);
//     setQaPos("D");
//     setQaLevel(1);
//   };

//   const handleQuickAccountSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);

//     const trimmedCode = qaCode.trim();
//     const trimmedName = qaName.trim();

//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: trimmedCode,
//           name: trimmedName,
//           isHeader: qaIsHeader,
//           pos: qaPos,
//           level: Number(qaLevel),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(
//           json.error || json.message || "Kode Akun mungkin sudah digunakan."
//         );
//       }

//       const createdAccount: AccountOption = {
//         code: json.account?.code || json.data?.code || trimmedCode,
//         name: json.account?.name || json.data?.name || trimmedName,
//         isHeader: qaIsHeader,
//       };

//       await fetchAccounts();

//       if (!qaIsHeader) {
//         const firstChar = createdAccount.code.charAt(0);
//         if (["6", "7", "8", "9"].includes(firstChar)) {
//           setExpenseAccounts((prev) =>
//             prev.some((a) => a.code === createdAccount.code)
//               ? prev
//               : [...prev, createdAccount]
//           );
//           setFormAccCode(createdAccount.code);
//         } else {
//           setPaymentAccounts((prev) =>
//             prev.some((a) => a.code === createdAccount.code)
//               ? prev
//               : [...prev, createdAccount]
//           );
//           setFormPayCode(createdAccount.code);
//         }
//       }

//       closeQuickAccountModal();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSavedToastTitle"),
//         text: t("expense.swalSavedToastText"),
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalSaveAccFailTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
//         confirmButtonColor: "#3b82f6",
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       Swal.fire({
//         icon: "info",
//         title: t("expense.swalSelectKbdTitle"),
//         text: t("expense.swalSelectKbdText"),
//         confirmButtonColor: "#10b981",
//       });
//       return;
//     }

//     try {
//       const res = await fetch(`${API_BASE}/expenses/kbd`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({ ids: selectedIds, type }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal membuat dokumen KBD.");
//       }

//       const kbdNo: string = json.kbd_no;
//       const total: number = Number(json.total || 0);
//       const items: Expense[] = json.expenses || [];
//       const creatorName = user?.full_name || user?.name || "Nita";
//       const dateStr: string =
//         json.date_str ||
//         new Date().toLocaleDateString("id-ID", {
//           day: "2-digit",
//           month: "long",
//           year: "numeric",
//         });
//       const reportTitle: string =
//         json.report_title ||
//         (type === "pajak"
//           ? "ANGGARAN DANA (PAJAK)"
//           : "ANGGARAN DANA (INTERNAL)");

//       await fetchExpenses(startDate, endDate);

//       if (format === "csv") {
//         const lines: string[] = [
//           `"PT. MEKATATA PERKASA MAKMUR"`,
//           `"${reportTitle}"`,
//           `"No. ${kbdNo}"`,
//           "",
//           `"Keperluan :"`,
//           ...items.map((exp, i) => {
//             const netPaid =
//               Number(exp.amount || 0) +
//               Number(exp.ppn_amount || 0) -
//               Number(exp.pph_amount || 0);
//             const taxSuffix =
//               Number(exp.ppn_amount || 0) > 0 || Number(exp.pph_amount || 0) > 0
//                 ? ` (DPP: ${exp.amount}${
//                     Number(exp.ppn_amount || 0) > 0
//                       ? ` | +PPN: ${exp.ppn_amount}`
//                       : ""
//                   }${
//                     Number(exp.pph_amount || 0) > 0
//                       ? ` | -PPh: ${exp.pph_amount}`
//                       : ""
//                   })`
//                 : "";
//             const desc = `${exp.description}${taxSuffix}`.replace(/"/g, '""');
//             return `${i + 1},"${desc}",Rp,${netPaid}`;
//           }),
//           "",
//           `,TOTAL,Rp,${total}`,
//           "",
//           `"Surabaya, ${dateStr}"`,
//           `Dibuat Oleh,Mengetahui,Menyetujui`,
//           "",
//           "",
//           `"${creatorName.replace(/"/g, '""')}",Melisa,HARIJANTO`,
//         ];

//         const blob = new Blob(["\uFEFF" + lines.join("\n")], {
//           type: "text/csv;charset=utf-8;",
//         });
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${kbdNo.replace(/\//g, "_")}.csv`;
//         a.click();
//         URL.revokeObjectURL(url);
//         return;
//       }

//       const rowsHtml = items
//         .map((exp, idx) => {
//           const amount = Number(exp.amount || 0);
//           const ppn = Number(exp.ppn_amount || 0);
//           const pph = Number(exp.pph_amount || 0);
//           const netPaid = amount + ppn - pph;

//           const taxNote =
//             ppn > 0 || pph > 0
//               ? `<div style="font-size:11px;color:#555;margin-top:3px;font-weight:normal;">
//                   (DPP: ${formatRp(amount)}
//                   ${ppn > 0 ? ` | <span style="color:#059669;">+ PPN: ${formatRp(ppn)}</span>` : ""}
//                   ${pph > 0 ? ` | <span style="color:#e11d48;">- PPh: ${formatRp(pph)}</span>` : ""}
//                   )
//                 </div>`
//               : "";

//           return `<tr>
//             <td class="col-no">${idx + 1}</td>
//             <td class="col-desc">${escapeHtml(exp.description)}${taxNote}</td>
//             <td class="col-curr">Rp</td>
//             <td class="col-amount">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//           </tr>`;
//         })
//         .join("");

//       const printHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(reportTitle)}</title>
//   <style>
//     body { font-family: Arial, sans-serif; font-size: 14px; color: #000; background-color: #fff; margin: 0; padding: 20px 40px; }
//     .header-company { font-size: 16px; font-weight: bold; margin-bottom: 30px; }
//     .doc-title-container { text-align: center; font-weight: bold; margin-bottom: 20px; }
//     .doc-title { font-size: 15px; }
//     .doc-number { font-size: 14px; margin-top: 3px; }
//     .border-line { border-top: 1.5px solid #000; margin-bottom: 10px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
//     td { padding: 4px 0; vertical-align: top; }
//     .col-no { width: 30px; text-align: center; }
//     .col-desc { width: 60%; }
//     .col-curr { width: 30px; text-align: left; }
//     .col-amount { text-align: right; width: 120px; }
//     .total-row td { font-weight: bold; padding-top: 10px; }
//     .total-amount-box { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 4px 0; text-align: right; }
//     .total-curr-box { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 4px 0; }
//     .signatures { margin-top: 40px; width: 100%; text-align: center; }
//     .signatures table { width: 100%; }
//     .signatures td { padding-top: 60px; font-weight: bold; }
//     .city-date { text-align: left; margin-bottom: 20px; }
//     @media print { @page { margin: 15mm; size: A4 portrait; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <div class="header-company">PT. MEKATATA PERKASA MAKMUR</div>
//   <div class="doc-title-container">
//     <div class="doc-title">${escapeHtml(reportTitle)}</div>
//     <div class="doc-number">No. ${escapeHtml(kbdNo)}</div>
//   </div>
//   <div class="border-line"></div>
//   <div style="font-weight:bold;margin-bottom:5px;">Keperluan :</div>
//   <table>
//     <tbody>
//       ${rowsHtml}
//       <tr><td colspan="4" style="height:15px;"></td></tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="total-curr-box">Rp</td>
//         <td class="total-amount-box">${Math.round(total).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>
//   <div class="city-date">Surabaya, ${escapeHtml(dateStr)}</div>
//   <div class="signatures">
//     <table>
//       <tr>
//         <td style="text-align:left;font-weight:normal;padding-top:0;">Dibuat Oleh</td>
//         <td style="text-align:center;font-weight:normal;padding-top:0;">Mengetahui,</td>
//         <td style="text-align:right;font-weight:normal;padding-top:0;">Menyetujui,</td>
//       </tr>
//       <tr>
//         <td style="text-align:left;">${escapeHtml(creatorName)}</td>
//         <td style="text-align:center;">Melisa</td>
//         <td style="text-align:right;">HARIJANTO</td>
//       </tr>
//     </table>
//   </div>
// </body>
// </html>`;

//       const win = window.open("", "_blank");
//       if (win) {
//         win.document.open();
//         win.document.write(printHtml);
//         win.document.close();
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text: err instanceof Error ? err.message : "Gagal mengekspor KBD.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 w-7 h-7" /> {t("expense.title")}
//           </h1>
//           <p className="text-slate-500 mt-1 transition-colors">
//             {t("expense.subtitle")}
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> {t("expense.exportKbdBtn")}
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 {t("expense.internalReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("expense.downloadCsv")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 {t("expense.printPdf")}
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 {t("expense.taxReport")}
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("expense.downloadCsv")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 {t("expense.printPdf")}
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Biaya") && (
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> {t("expense.recordBtn")}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 transition-colors">
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             fetchExpenses(startDate, endDate);
//           }}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 text-sm">
//               {t("expense.periodLabel")}
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
//             >
//               <Filter className="w-4 h-4" /> {t("expense.filterBtn")}
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setStartDate("");
//                   setEndDate("");
//                   fetchExpenses("", "");
//                 }}
//                 title={t("expense.clearFilter")}
//                 className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     className="w-4 h-4 rounded border-slate-300 bg-white text-orange-600 focus:ring-orange-500 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("expense.colDate")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("expense.colKbdNo")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   {t("expense.colDesc")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   {t("expense.colAmount")}
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   {t("expense.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("expense.loading")}
//                   </td>
//                 </tr>
//               ) : expenses.length > 0 ? (
//                 expenses.map((exp) => (
//                   <tr
//                     key={exp.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-center">
//                       <input
//                         type="checkbox"
//                         checked={selectedIds.includes(exp.id)}
//                         onChange={() => toggleOne(exp.id)}
//                         className="w-4 h-4 rounded border-slate-300 bg-white text-orange-600 focus:ring-orange-500 cursor-pointer"
//                       />
//                     </td>
//                     <td className="p-4 text-sm text-slate-700">
//                       {formatDateDMY(exp.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-orange-700">
//                       {exp.kbd_no || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-800 font-medium">
//                       {exp.description}
//                       {exp.reference_no && (
//                         <span className="text-xs text-slate-400 block">
//                           {exp.reference_no}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">
//                       {formatRp(Number(exp.amount || 0))}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {canAction("U", "Biaya") && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             title={t("expense.editTitle")}
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {canAction("D", "Biaya") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(exp.id)}
//                             title={t("expense.deleteTitle")}
//                             className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-8 text-center text-slate-500">
//                     {t("expense.empty")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL CATAT / EDIT BIAYA */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? t("expense.modalEditTitle")
//                   : t("expense.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("expense.colDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("expense.refBonLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     value={formRef}
//                     onChange={(e) => setFormRef(e.target.value)}
//                     placeholder={t("expense.refBonPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4 border-t border-slate-200 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700">
//                     {t("expense.journalSection")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowQuickAcc(true)}
//                     className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1 bg-blue-50 px-2 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expense.addCoaBtn")}
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 mb-1">
//                       {t("expense.expenseAccLabel")}
//                     </label>
//                     <select
//                       required
//                       value={formAccCode}
//                       onChange={(e) => setFormAccCode(e.target.value)}
//                       className="w-full border border-orange-200 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                     >
//                       <option value="" disabled>
//                         {t("expense.selectExpenseAcc")}
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 mb-1">
//                       {t("expense.paymentAccLabel")}
//                     </label>
//                     <select
//                       required
//                       value={formPayCode}
//                       onChange={(e) => setFormPayCode(e.target.value)}
//                       className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                     >
//                       <option value="" disabled>
//                         {t("expense.selectPaymentAcc")}
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("expense.dppLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={formAmount}
//                     onChange={(e) =>
//                       setFormAmount(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="block text-sm font-semibold text-slate-700 mb-1"
//                     title={t("expense.ppnTooltip")}
//                   >
//                     <Plus className="w-3 h-3 inline text-emerald-600" />{" "}
//                     {t("expense.ppnLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     value={formPpn}
//                     onChange={(e) =>
//                       setFormPpn(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full border border-slate-300 bg-white text-emerald-700 rounded-lg p-2.5 text-center font-bold outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="block text-sm font-semibold text-slate-700 mb-1"
//                     title={t("expense.pphTooltip")}
//                   >
//                     <Minus className="w-3 h-3 inline text-rose-600" />{" "}
//                     {t("expense.pphLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     value={formPph}
//                     onChange={(e) =>
//                       setFormPph(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="0"
//                     className="w-full border border-slate-300 bg-white text-rose-700 rounded-lg p-2.5 text-center font-bold outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("expense.descLabel")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDesc}
//                   onChange={(e) => setFormDesc(e.target.value)}
//                   placeholder={t("expense.descPlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   {saving ? t("expense.saving") : t("expense.saveAndJournal")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showQuickAcc && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm transition-all"
//           onClick={closeQuickAccountModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 transition-colors"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="font-bold text-slate-800">
//                 {t("expense.quickAccTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickAccountModal}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleQuickAccountSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("expense.accCodeLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={qaCode}
//                   onChange={(e) => setQaCode(e.target.value)}
//                   placeholder={t("expense.accCodePlaceholder")}
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono transition-colors"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t("expense.accNameLabel")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={qaName}
//                   onChange={(e) => setQaName(e.target.value)}
//                   placeholder={t("expense.accNamePlaceholder")}
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium transition-colors"
//                 />
//               </div>

//               <div className="flex items-center gap-2 mt-2">
//                 <input
//                   type="checkbox"
//                   id="qaIsHeader"
//                   checked={qaIsHeader}
//                   onChange={(e) => setQaIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded cursor-pointer"
//                 />
//                 <label
//                   htmlFor="qaIsHeader"
//                   className="text-sm font-medium text-slate-700 cursor-pointer"
//                 >
//                   {t("expense.isHeaderLabel")}
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("expense.posLabel")}
//                   </label>
//                   <select
//                     value={qaPos}
//                     onChange={(e) => setQaPos(e.target.value as "-" | "D" | "K")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-colors"
//                   >
//                     <option value="-">{t("expense.posNeutral")}</option>
//                     <option value="D">{t("expense.posDebit")}</option>
//                     <option value="K">{t("expense.posCredit")}</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("expense.levelLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={qaLevel}
//                     onChange={(e) => setQaLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm text-center transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickAccountModal}
//                   className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? t("expense.saving") : t("expense.saveAccBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/expenses/ExpensesPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function ExpensesPage() {
//   const [expenses, setExpenses] = useState<ExpenseRow[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter state
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // UI state
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Expense
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   // Modal Print Preview KBD (A4)
//   const [kbdPrintData, setKbdPrintData] = useState<KbdPrintData | null>(null);

//   const fetchExpenses = useCallback(
//     async (sDate = startDate, eDate = endDate) => {
//       setLoading(true);
//       try {
//         const params: Record<string, string> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         setExpenses(d?.expenses ?? []);
//         setExpenseAccounts(d?.expenseAccounts ?? []);
//         setPaymentAccounts(d?.paymentAccounts ?? []);
//         setSelectedIds([]);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data pengeluaran biaya."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [startDate, endDate]
//   );

//   useEffect(() => {
//     fetchExpenses("", "");
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchExpenses(startDate, endDate);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchExpenses("", "");
//   };

//   // Checkbox selection
//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV or Print Preview)
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: "Silakan centang minimal 1 catatan biaya terlebih dahulu sebelum mengekspor KBD.",
//       });
//       return;
//     }

//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv", type },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${todayStr()}.csv`;
//         a.click();
//         await fetchExpenses();
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json", type },
//         });
//         const d = res.data?.data;
//         if (d) {
//           setKbdPrintData(d);
//           await fetchExpenses();
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor dokumen KBD."),
//       });
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     setEditingId(exp.id);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       payment_code: formPaymentCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil disimpan.",
//       });
//       setShowExpModal(false);
//       await fetchExpenses();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan catatan biaya."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteExpense = async (id: number) => {
//     if (
//       !window.confirm(
//         "Yakin ingin menghapus catatan biaya ini secara permanen?"
//       )
//     )
//       return;

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil dihapus.",
//       });
//       await fetchExpenses();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus catatan biaya."),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           setFormPaymentCode(created.code);
//         }
//       }

//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: "Akun CoA baru berhasil ditambahkan.",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menambahkan akun CoA."),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 relative">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold flex items-center gap-3">
//             <FileText className="text-orange-600 w-7 h-7" /> Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           {/* DROPDOWN EKSPOR KBD */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("csv", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (CSV)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportKbd("print", "pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-bold transition-colors shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Biaya
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 print:hidden">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//             />
//             <span className="text-slate-400 font-bold">-</span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-3.5 py-2 rounded-lg font-bold text-sm"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden print:hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200 text-sm text-slate-600">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={expenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. KBD</th>
//                 <th className="p-4 font-semibold">Deskripsi</th>
//                 <th className="p-4 font-semibold text-right">Nominal (Rp)</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr key={i} className="border-b border-slate-100 animate-pulse">
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : expenses.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="p-8 text-center text-slate-500">
//                     Belum ada catatan biaya pada rentang waktu ini.
//                   </td>
//                 </tr>
//               ) : (
//                 expenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;

//                   return (
//                     <tr
//                       key={exp.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={selectedIds.includes(exp.id)}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 font-medium">
//                         <div>{exp.description}</div>
//                         {exp.reference_no && (
//                           <span className="text-xs text-slate-400 block">
//                             {exp.reference_no}
//                           </span>
//                         )}
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-right">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 block">
//                             Netto: {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded transition-colors"
//                             title="Edit Biaya"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
//                             title="Hapus Biaya"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL FORM CATAT / EDIT BIAYA */}
//       {showExpModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold">
//                 {editingId ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 bg-blue-50 px-2 py-1 rounded"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 bg-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPaymentCode}
//                       onChange={(e) => setFormPaymentCode(e.target.value)}
//                       className="w-full border border-slate-300 bg-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1 text-emerald-700">
//                     + PPN (Masukan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 text-emerald-700 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1 text-rose-700">
//                     - PPh (Potongan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 text-rose-700 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm">
//                 <span className="font-semibold text-slate-600">
//                   Total Netto Keluar Kas/Bank:
//                 </span>
//                 <span className="font-black text-orange-700 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600">
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="font-bold">Tambah Akun CoA Baru</h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border rounded-lg p-2.5 text-sm font-mono bg-slate-50"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border rounded-lg p-2.5 text-sm font-medium"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 rounded"
//                 />
//                 Jadikan Akun Induk (Header)
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border rounded-lg p-2.5 text-sm"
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
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border rounded-lg p-2.5 text-sm text-center"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> Simpan Akun
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL / OVERLAY CETAK KBD A4 (PENGGANTI kbd_print.blade.php) */}
//       {kbdPrintData && (
//         <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0">
//           <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak KBD — {kbdPrintData.kbdNo}
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak / Simpan PDF
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setKbdPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Kertas Dokumen KBD */}
//             <div className="p-8 sm:p-12 text-black font-sans text-sm">
//               <div className="text-base font-bold mb-7">
//                 PT. BERLIAN MANDIRI PERKASA
//               </div>

//               <div className="text-center font-bold mb-5">
//                 <div className="text-[15px]">{kbdPrintData.reportTitle}</div>
//                 <div className="text-sm mt-1">No. {kbdPrintData.kbdNo}</div>
//               </div>

//               <div className="border-t-[1.5px] border-black mb-3" />

//               <div className="font-bold mb-2">Keperluan :</div>

//               <table className="w-full border-collapse mb-4">
//                 <tbody>
//                   {kbdPrintData.expenses.map((exp, idx) => {
//                     const ppn = Number(exp.ppn_amount ?? 0);
//                     const pph = Number(exp.pph_amount ?? 0);
//                     const netPaid = Number(exp.amount) + ppn - pph;

//                     return (
//                       <tr key={exp.id} className="align-top">
//                         <td className="w-8 text-center py-1">{idx + 1}</td>
//                         <td className="w-[62%] py-1">
//                           <div>{exp.description}</div>
//                           {(ppn > 0 || pph > 0) && (
//                             <div className="text-[11px] text-slate-600 mt-0.5">
//                               (DPP: {formatRp(Number(exp.amount))}
//                               {ppn > 0 && (
//                                 <span className="text-emerald-700">
//                                   {" "}
//                                   | + PPN: {formatRp(ppn)}
//                                 </span>
//                               )}
//                               {pph > 0 && (
//                                 <span className="text-rose-700">
//                                   {" "}
//                                   | - PPh: {formatRp(pph)}
//                                 </span>
//                               )}
//                               )
//                             </div>
//                           )}
//                         </td>
//                         <td className="w-8 text-left py-1">Rp</td>
//                         <td className="w-32 text-right py-1">
//                           {Math.round(netPaid).toLocaleString("id-ID")}
//                         </td>
//                       </tr>
//                     );
//                   })}

//                   <tr>
//                     <td colSpan={4} className="h-4" />
//                   </tr>

//                   <tr className="font-bold">
//                     <td colSpan={2} />
//                     <td className="border-y-[1.5px] border-black py-1 text-left">
//                       Rp
//                     </td>
//                     <td className="border-y-[1.5px] border-black py-1 text-right">
//                       {Math.round(kbdPrintData.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 mb-5">
//                 Surabaya, {kbdPrintData.dateStr}
//               </div>

//               <table className="w-full text-center mt-6">
//                 <tbody>
//                   <tr>
//                     <td className="text-left font-normal w-1/3">Dibuat Oleh</td>
//                     <td className="text-center font-normal w-1/3">
//                       Mengetahui,
//                     </td>
//                     <td className="text-right font-normal w-1/3">
//                       Menyetujui,
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="text-left font-bold pt-16">
//                       {kbdPrintData.creatorName}
//                     </td>
//                     <td className="text-center font-bold pt-16">Melisa</td>
//                     <td className="text-right font-bold pt-16">HARIJANTO</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/expenses/ExpensesPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function ExpensesPage() {
//   const [expenses, setExpenses] = useState<ExpenseRow[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter state
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // UI state
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Expense
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   // Modal Print Preview KBD (A4)
//   const [kbdPrintData, setKbdPrintData] = useState<KbdPrintData | null>(null);

//   const fetchExpenses = useCallback(
//     async (sDate = startDate, eDate = endDate) => {
//       setLoading(true);
//       try {
//         const params: Record<string, string> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         setExpenses(d?.expenses ?? []);
//         setExpenseAccounts(d?.expenseAccounts ?? []);
//         setPaymentAccounts(d?.paymentAccounts ?? []);
//         setSelectedIds([]);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data pengeluaran biaya."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [startDate, endDate]
//   );

//   useEffect(() => {
//     fetchExpenses("", "");
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchExpenses(startDate, endDate);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     fetchExpenses("", "");
//   };

//   // Checkbox selection
//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV or Print Preview)
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: "Silakan centang minimal 1 catatan biaya terlebih dahulu sebelum mengekspor KBD.",
//       });
//       return;
//     }

//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv", type },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${todayStr()}.csv`;
//         a.click();
//         await fetchExpenses();
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json", type },
//         });
//         const d = res.data?.data;
//         if (d) {
//           setKbdPrintData(d);
//           await fetchExpenses();
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor dokumen KBD."),
//       });
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     setEditingId(exp.id);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       payment_code: formPaymentCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil disimpan.",
//       });
//       setShowExpModal(false);
//       await fetchExpenses();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan catatan biaya."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteExpense = async (id: number) => {
//     if (
//       !window.confirm(
//         "Yakin ingin menghapus catatan biaya ini secara permanen?"
//       )
//     )
//       return;

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil dihapus.",
//       });
//       await fetchExpenses();
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus catatan biaya."),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           setFormPaymentCode(created.code);
//         }
//       }

//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: "Akun CoA baru berhasil ditambahkan.",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menambahkan akun CoA."),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("csv", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("print", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("csv", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("print", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Biaya
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || expenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. KBD</th>
//                 <th className="p-4 font-semibold">Deskripsi</th>
//                 <th className="p-4 font-semibold text-right">Nominal (Rp)</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : expenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada catatan biaya pada rentang waktu ini.
//                   </td>
//                 </tr>
//               ) : (
//                 expenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const isSelected = selectedIds.includes(exp.id);

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         {exp.reference_no && (
//                           <span className="text-xs text-slate-400 dark:text-slate-500 block">
//                             {exp.reference_no}
//                           </span>
//                         )}
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             Netto: {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title="Edit Biaya"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title="Hapus Biaya"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL FORM CATAT / EDIT BIAYA */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPaymentCode}
//                       onChange={(e) => setFormPaymentCode(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     + PPN (Masukan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     - PPh (Potongan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   Total Netto Keluar Kas/Bank:
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 Tambah Akun CoA Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 Jadikan Akun Induk (Header)
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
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
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL / OVERLAY CETAK KBD A4 (Tetap putih untuk kertas cetak) */}
//       {kbdPrintData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setKbdPrintData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 dark:bg-slate-900 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak KBD — {kbdPrintData.kbdNo}
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak / Simpan PDF
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setKbdPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Kertas Dokumen KBD */}
//             <div className="p-8 sm:p-12 text-black font-sans text-sm">
//               <div className="text-base font-bold mb-7">
//                 PT. BERLIAN MANDIRI PERKASA
//               </div>

//               <div className="text-center font-bold mb-5">
//                 <div className="text-[15px]">{kbdPrintData.reportTitle}</div>
//                 <div className="text-sm mt-1">No. {kbdPrintData.kbdNo}</div>
//               </div>

//               <div className="border-t-[1.5px] border-black mb-3" />

//               <div className="font-bold mb-2">Keperluan :</div>

//               <table className="w-full border-collapse mb-4">
//                 <tbody>
//                   {kbdPrintData.expenses.map((exp, idx) => {
//                     const ppn = Number(exp.ppn_amount ?? 0);
//                     const pph = Number(exp.pph_amount ?? 0);
//                     const netPaid = Number(exp.amount) + ppn - pph;

//                     return (
//                       <tr key={exp.id} className="align-top">
//                         <td className="w-8 text-center py-1">{idx + 1}</td>
//                         <td className="w-[62%] py-1">
//                           <div>{exp.description}</div>
//                           {(ppn > 0 || pph > 0) && (
//                             <div className="text-[11px] text-slate-600 mt-0.5">
//                               (DPP: {formatRp(Number(exp.amount))}
//                               {ppn > 0 && (
//                                 <span className="text-emerald-700">
//                                   {" "}
//                                   | + PPN: {formatRp(ppn)}
//                                 </span>
//                               )}
//                               {pph > 0 && (
//                                 <span className="text-rose-700">
//                                   {" "}
//                                   | - PPh: {formatRp(pph)}
//                                 </span>
//                               )}
//                               )
//                             </div>
//                           )}
//                         </td>
//                         <td className="w-8 text-left py-1">Rp</td>
//                         <td className="w-32 text-right py-1">
//                           {Math.round(netPaid).toLocaleString("id-ID")}
//                         </td>
//                       </tr>
//                     );
//                   })}

//                   <tr>
//                     <td colSpan={4} className="h-4" />
//                   </tr>

//                   <tr className="font-bold">
//                     <td colSpan={2} />
//                     <td className="border-y-[1.5px] border-black py-1 text-left">
//                       Rp
//                     </td>
//                     <td className="border-y-[1.5px] border-black py-1 text-right">
//                       {Math.round(kbdPrintData.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 mb-5">
//                 Surabaya, {kbdPrintData.dateStr}
//               </div>

//               <table className="w-full text-center mt-6">
//                 <tbody>
//                   <tr>
//                     <td className="text-left font-normal w-1/3">Dibuat Oleh</td>
//                     <td className="text-center font-normal w-1/3">
//                       Mengetahui,
//                     </td>
//                     <td className="text-right font-normal w-1/3">
//                       Menyetujui,
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="text-left font-bold pt-16">
//                       {kbdPrintData.creatorName}
//                     </td>
//                     <td className="text-center font-bold pt-16">Melisa</td>
//                     <td className="text-right font-bold pt-16">HARIJANTO</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// type ExpenseCache = {
//   expenses: ExpenseRow[];
//   expenseAccounts: AccountOption[];
//   paymentAccounts: AccountOption[];
// };

// const CACHE_PREFIX = "bmp_expenses_v1_";
// const buildCacheKey = (sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function ExpensesPage() {
//   const initialCacheRef = useRef<ExpenseCache | null>(
//     readSwrCache<ExpenseCache>(buildCacheKey("", ""))
//   );

//   const [expenses, setExpenses] = useState<ExpenseRow[]>(
//     () => initialCacheRef.current?.expenses ?? []
//   );
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.expenseAccounts ?? []
//   );
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.paymentAccounts ?? []
//   );
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter state
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // UI state
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Expense
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   // Modal Print Preview KBD (A4)
//   const [kbdPrintData, setKbdPrintData] = useState<KbdPrintData | null>(null);

//   const fetchExpenses = useCallback(
//     async (sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

//       if (cached) {
//         setExpenses(cached.expenses);
//         setExpenseAccounts(cached.expenseAccounts);
//         setPaymentAccounts(cached.paymentAccounts);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         const fresh: ExpenseCache = {
//           expenses: d?.expenses ?? [],
//           expenseAccounts: d?.expenseAccounts ?? [],
//           paymentAccounts: d?.paymentAccounts ?? [],
//         };

//         setExpenses(fresh.expenses);
//         setExpenseAccounts(fresh.expenseAccounts);
//         setPaymentAccounts(fresh.paymentAccounts);
//         setSelectedIds((prev) =>
//           prev.filter((id) => fresh.expenses.some((e) => e.id === id))
//         );
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data pengeluaran biaya."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchExpenses("", "", false);
//   }, [fetchExpenses]);

//   useEffect(() => {
//     const handleUpdated = () => fetchExpenses(startDate, endDate, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchExpenses, startDate, endDate]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSelectedIds([]);
//     fetchExpenses(startDate, endDate, false);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     setSelectedIds([]);
//     fetchExpenses("", "", false);
//   };

//   // Checkbox selection
//   const isAllChecked =
//     expenses.length > 0 && selectedIds.length === expenses.length;

//   const toggleAll = (checked: boolean) => {
//     setSelectedIds(checked ? expenses.map((e) => e.id) : []);
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV or Print Preview)
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: "Silakan centang minimal 1 catatan biaya terlebih dahulu sebelum mengekspor KBD.",
//       });
//       return;
//     }

//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv", type },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${todayStr()}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchExpenses(startDate, endDate, true);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json", type },
//         });
//         const d = res.data?.data;
//         if (d) {
//           setKbdPrintData(d);
//           clearSwrCacheByPrefix(CACHE_PREFIX);
//           await fetchExpenses(startDate, endDate, true);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor dokumen KBD."),
//       });
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     setEditingId(exp.id);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       payment_code: formPaymentCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil disimpan.",
//       });
//       setShowExpModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan catatan biaya."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDeleteExpense = async (id: number) => {
//     if (
//       !window.confirm(
//         "Yakin ingin menghapus catatan biaya ini secara permanen?"
//       )
//     )
//       return;

//     const prevExpenses = expenses;
//     const nextExpenses = expenses.filter((e) => e.id !== id);
//     const currentKey = buildCacheKey(startDate, endDate);

//     setExpenses(nextExpenses);
//     setSelectedIds((prev) => prev.filter((item) => item !== id));
//     writeSwrCache(currentKey, {
//       expenses: nextExpenses,
//       expenseAccounts,
//       paymentAccounts,
//     });

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       writeSwrCache(currentKey, {
//         expenses: nextExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       // Rollback jika gagal
//       setExpenses(prevExpenses);
//       writeSwrCache(currentKey, {
//         expenses: prevExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus catatan biaya."),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           setFormPaymentCode(created.code);
//         }
//       }

//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: "Akun CoA baru berhasil ditambahkan.",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menambahkan akun CoA."),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("csv", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("print", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("csv", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("print", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Biaya
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title="Hapus Filter"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || expenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. KBD</th>
//                 <th className="p-4 font-semibold">Deskripsi</th>
//                 <th className="p-4 font-semibold text-right">Nominal (Rp)</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : expenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada catatan biaya pada rentang waktu ini.
//                   </td>
//                 </tr>
//               ) : (
//                 expenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const isSelected = selectedIds.includes(exp.id);

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         {exp.reference_no && (
//                           <span className="text-xs text-slate-400 dark:text-slate-500 block">
//                             {exp.reference_no}
//                           </span>
//                         )}
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             Netto: {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title="Edit Biaya"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title="Hapus Biaya"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL FORM CATAT / EDIT BIAYA */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPaymentCode}
//                       onChange={(e) => setFormPaymentCode(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     + PPN (Masukan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     - PPh (Potongan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   Total Netto Keluar Kas/Bank:
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 Tambah Akun CoA Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 Jadikan Akun Induk (Header)
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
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
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL / OVERLAY CETAK KBD A4 (Tetap putih untuk kertas cetak) */}
//       {kbdPrintData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setKbdPrintData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 dark:bg-slate-900 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak KBD — {kbdPrintData.kbdNo}
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak / Simpan PDF
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setKbdPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Kertas Dokumen KBD */}
//             <div className="p-8 sm:p-12 text-black font-sans text-sm">
//               <div className="text-base font-bold mb-7">
//                 PT. BERLIAN MANDIRI PERKASA
//               </div>

//               <div className="text-center font-bold mb-5">
//                 <div className="text-[15px]">{kbdPrintData.reportTitle}</div>
//                 <div className="text-sm mt-1">No. {kbdPrintData.kbdNo}</div>
//               </div>

//               <div className="border-t-[1.5px] border-black mb-3" />

//               <div className="font-bold mb-2">Keperluan :</div>

//               <table className="w-full border-collapse mb-4">
//                 <tbody>
//                   {kbdPrintData.expenses.map((exp, idx) => {
//                     const ppn = Number(exp.ppn_amount ?? 0);
//                     const pph = Number(exp.pph_amount ?? 0);
//                     const netPaid = Number(exp.amount) + ppn - pph;

//                     return (
//                       <tr key={exp.id} className="align-top">
//                         <td className="w-8 text-center py-1">{idx + 1}</td>
//                         <td className="w-[62%] py-1">
//                           <div>{exp.description}</div>
//                           {(ppn > 0 || pph > 0) && (
//                             <div className="text-[11px] text-slate-600 mt-0.5">
//                               (DPP: {formatRp(Number(exp.amount))}
//                               {ppn > 0 && (
//                                 <span className="text-emerald-700">
//                                   {" "}
//                                   | + PPN: {formatRp(ppn)}
//                                 </span>
//                               )}
//                               {pph > 0 && (
//                                 <span className="text-rose-700">
//                                   {" "}
//                                   | - PPh: {formatRp(pph)}
//                                 </span>
//                               )}
//                               )
//                             </div>
//                           )}
//                         </td>
//                         <td className="w-8 text-left py-1">Rp</td>
//                         <td className="w-32 text-right py-1">
//                           {Math.round(netPaid).toLocaleString("id-ID")}
//                         </td>
//                       </tr>
//                     );
//                   })}

//                   <tr>
//                     <td colSpan={4} className="h-4" />
//                   </tr>

//                   <tr className="font-bold">
//                     <td colSpan={2} />
//                     <td className="border-y-[1.5px] border-black py-1 text-left">
//                       Rp
//                     </td>
//                     <td className="border-y-[1.5px] border-black py-1 text-right">
//                       {Math.round(kbdPrintData.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 mb-5">
//                 Surabaya, {kbdPrintData.dateStr}
//               </div>

//               <table className="w-full text-center mt-6">
//                 <tbody>
//                   <tr>
//                     <td className="text-left font-normal w-1/3">Dibuat Oleh</td>
//                     <td className="text-center font-normal w-1/3">
//                       Mengetahui,
//                     </td>
//                     <td className="text-right font-normal w-1/3">
//                       Menyetujui,
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="text-left font-bold pt-16">
//                       {kbdPrintData.creatorName}
//                     </td>
//                     <td className="text-center font-bold pt-16">Melisa</td>
//                     <td className="text-right font-bold pt-16">HARIJANTO</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ExpensePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// type ExpenseCache = {
//   expenses: ExpenseRow[];
//   expenseAccounts: AccountOption[];
//   paymentAccounts: AccountOption[];
// };

// type ExpTextCol = "kbd_no" | "description";
// type ExpSortCol = ExpTextCol | "date" | "amount";

// const EXP_TEXT_COLS: readonly ExpTextCol[] = ["kbd_no", "description"];

// const EXP_COL_LABELS: Record<ExpSortCol, string> = {
//   date: "Tanggal",
//   kbd_no: "No. KBD",
//   description: "Deskripsi",
//   amount: "Nominal (Rp)",
// };

// const CACHE_PREFIX = "bmp_expenses_v1_";
// const buildCacheKey = (sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function ExpensesPage() {
//   const initialCacheRef = useRef<ExpenseCache | null>(
//     readSwrCache<ExpenseCache>(buildCacheKey("", ""))
//   );

//   const [expenses, setExpenses] = useState<ExpenseRow[]>(
//     () => initialCacheRef.current?.expenses ?? []
//   );
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.expenseAccounts ?? []
//   );
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.paymentAccounts ?? []
//   );
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter Periode Backend
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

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
//   } = useTableColumnControls<ExpTextCol, ExpSortCol>(EXP_TEXT_COLS);

//   // UI state
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Expense
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   // Modal Print Preview KBD (A4)
//   const [kbdPrintData, setKbdPrintData] = useState<KbdPrintData | null>(null);

//   const fetchExpenses = useCallback(
//     async (sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

//       if (cached) {
//         setExpenses(cached.expenses);
//         setExpenseAccounts(cached.expenseAccounts);
//         setPaymentAccounts(cached.paymentAccounts);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         const fresh: ExpenseCache = {
//           expenses: d?.expenses ?? [],
//           expenseAccounts: d?.expenseAccounts ?? [],
//           paymentAccounts: d?.paymentAccounts ?? [],
//         };

//         setExpenses(fresh.expenses);
//         setExpenseAccounts(fresh.expenseAccounts);
//         setPaymentAccounts(fresh.paymentAccounts);
//         setSelectedIds((prev) =>
//           prev.filter((id) => fresh.expenses.some((e) => e.id === id))
//         );
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data pengeluaran biaya."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchExpenses("", "", false);
//   }, [fetchExpenses]);

//   useEffect(() => {
//     const handleUpdated = () => fetchExpenses(startDate, endDate, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchExpenses, startDate, endDate]);

//   const extractTextCol = useCallback(
//     (exp: ExpenseRow, col: ExpTextCol): string => {
//       switch (col) {
//         case "kbd_no":
//           return exp.kbd_no || "";
//         case "description":
//           return exp.description || "";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(expenses, EXP_TEXT_COLS, extractTextCol),
//     [expenses, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedExpenses = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = expenses.filter((exp) => {
//       if (q !== "") {
//         const haystack = [
//           exp.kbd_no || "",
//           exp.description || "",
//           exp.reference_no || "",
//           exp.account_code || "",
//           exp.account?.name || "",
//           exp.payment_code || "",
//           exp.payment_account?.name || "",
//           formatDate(exp.date),
//           String(exp.amount ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(exp.kbd_no, columnFilters.kbd_no)) {
//         return false;
//       }

//       // Kolom Deskripsi: teks mencocokkan deskripsi + no. referensi bon; huruf pertama berdasarkan deskripsi
//       const descFilter = columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         const combinedDesc = `${exp.description || ""} ${
//           exp.reference_no || ""
//         }`.toLowerCase();
//         if (
//           descFilter.text.trim() &&
//           !combinedDesc.includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(exp.description, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "amount") {
//         cmp = Number(a.amount ?? 0) - Number(b.amount ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [expenses, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetTableFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSelectedIds([]);
//     fetchExpenses(startDate, endDate, false);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     setSelectedIds([]);
//     fetchExpenses("", "", false);
//   };

//   // Checkbox selection (mengikuti baris yang sedang tampil)
//   const isAllChecked =
//     displayedExpenses.length > 0 &&
//     displayedExpenses.every((e) => selectedIds.includes(e.id));

//   const toggleAll = (checked: boolean) => {
//     if (checked) {
//       const visibleIds = displayedExpenses.map((e) => e.id);
//       setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
//     } else {
//       const visibleSet = new Set(displayedExpenses.map((e) => e.id));
//       setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
//     }
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV or Print Preview)
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: "Silakan centang minimal 1 catatan biaya terlebih dahulu sebelum mengekspor KBD.",
//       });
//       return;
//     }

//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv", type },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${todayStr()}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchExpenses(startDate, endDate, true);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json", type },
//         });
//         const d = res.data?.data;
//         if (d) {
//           setKbdPrintData(d);
//           clearSwrCacheByPrefix(CACHE_PREFIX);
//           await fetchExpenses(startDate, endDate, true);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor dokumen KBD."),
//       });
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     setEditingId(exp.id);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       payment_code: formPaymentCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil disimpan.",
//       });
//       setShowExpModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan catatan biaya."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDeleteExpense = async (id: number) => {
//     if (
//       !window.confirm(
//         "Yakin ingin menghapus catatan biaya ini secara permanen?"
//       )
//     )
//       return;

//     const prevExpenses = expenses;
//     const nextExpenses = expenses.filter((e) => e.id !== id);
//     const currentKey = buildCacheKey(startDate, endDate);

//     setExpenses(nextExpenses);
//     setSelectedIds((prev) => prev.filter((item) => item !== id));
//     writeSwrCache(currentKey, {
//       expenses: nextExpenses,
//       expenseAccounts,
//       paymentAccounts,
//     });

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       writeSwrCache(currentKey, {
//         expenses: nextExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setExpenses(prevExpenses);
//       writeSwrCache(currentKey, {
//         expenses: prevExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus catatan biaya."),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           setFormPaymentCode(created.code);
//         }
//       }

//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: "Akun CoA baru berhasil ditambahkan.",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menambahkan akun CoA."),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("csv", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("print", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("csv", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleExportKbd("print", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Biaya
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL + LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden space-y-3 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title="Hapus Filter Periode"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>

//         {/* Search Bar Real-Time 0ms */}
//         <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
//           <div className="flex flex-col sm:flex-row items-center gap-3">
//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Cari no. KBD, deskripsi biaya, no. referensi bon, atau akun (real-time)..."
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//               />
//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>

//             {hasAnyTableFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={resetTableFilters}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//               </button>
//             )}
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {displayedExpenses.length}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {expenses.length}
//                 </b>{" "}
//                 catatan biaya
//               </span>

//               {hasAnyTableFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {EXP_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                       >
//                         {EXP_COL_LABELS[col]}:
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
//                       Urut: {EXP_COL_LABELS[sortConfig.key]} (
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
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || displayedExpenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label="No. KBD"
//                     colKey="kbd_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.kbd_no}
//                     isOpen={openFilterCol?.key === "kbd_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Deskripsi"
//                     colKey="description"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.description}
//                     isOpen={openFilterCol?.key === "description"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-right w-44">
//                   <NumericColumnHeader
//                     label="Nominal (Rp)"
//                     colKey="amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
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
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedExpenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? "Tidak ada catatan biaya yang cocok dengan pencarian atau filter."
//                       : "Belum ada catatan biaya pada rentang waktu ini."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedExpenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const isSelected = selectedIds.includes(exp.id);

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         {exp.reference_no && (
//                           <span className="text-xs text-slate-400 dark:text-slate-500 block">
//                             {exp.reference_no}
//                           </span>
//                         )}
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             Netto: {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title="Edit Biaya"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title="Hapus Biaya"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={EXP_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL FORM CATAT / EDIT BIAYA */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPaymentCode}
//                       onChange={(e) => setFormPaymentCode(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     + PPN (Masukan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     - PPh (Potongan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   Total Netto Keluar Kas/Bank:
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 Tambah Akun CoA Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 Jadikan Akun Induk (Header)
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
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
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL / OVERLAY CETAK KBD A4 */}
//       {kbdPrintData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setKbdPrintData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 dark:bg-slate-900 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak KBD — {kbdPrintData.kbdNo}
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak / Simpan PDF
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setKbdPrintData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Kertas Dokumen KBD */}
//             <div className="p-8 sm:p-12 text-black font-sans text-sm">
//               <div className="text-base font-bold mb-7">
//                 PT. BERLIAN MANDIRI PERKASA
//               </div>

//               <div className="text-center font-bold mb-5">
//                 <div className="text-[15px]">{kbdPrintData.reportTitle}</div>
//                 <div className="text-sm mt-1">No. {kbdPrintData.kbdNo}</div>
//               </div>

//               <div className="border-t-[1.5px] border-black mb-3" />

//               <div className="font-bold mb-2">Keperluan :</div>

//               <table className="w-full border-collapse mb-4">
//                 <tbody>
//                   {kbdPrintData.expenses.map((exp, idx) => {
//                     const ppn = Number(exp.ppn_amount ?? 0);
//                     const pph = Number(exp.pph_amount ?? 0);
//                     const netPaid = Number(exp.amount) + ppn - pph;

//                     return (
//                       <tr key={exp.id} className="align-top">
//                         <td className="w-8 text-center py-1">{idx + 1}</td>
//                         <td className="w-[62%] py-1">
//                           <div>{exp.description}</div>
//                           {(ppn > 0 || pph > 0) && (
//                             <div className="text-[11px] text-slate-600 mt-0.5">
//                               (DPP: {formatRp(Number(exp.amount))}
//                               {ppn > 0 && (
//                                 <span className="text-emerald-700">
//                                   {" "}
//                                   | + PPN: {formatRp(ppn)}
//                                 </span>
//                               )}
//                               {pph > 0 && (
//                                 <span className="text-rose-700">
//                                   {" "}
//                                   | - PPh: {formatRp(pph)}
//                                 </span>
//                               )}
//                               )
//                             </div>
//                           )}
//                         </td>
//                         <td className="w-8 text-left py-1">Rp</td>
//                         <td className="w-32 text-right py-1">
//                           {Math.round(netPaid).toLocaleString("id-ID")}
//                         </td>
//                       </tr>
//                     );
//                   })}

//                   <tr>
//                     <td colSpan={4} className="h-4" />
//                   </tr>

//                   <tr className="font-bold">
//                     <td colSpan={2} />
//                     <td className="border-y-[1.5px] border-black py-1 text-left">
//                       Rp
//                     </td>
//                     <td className="border-y-[1.5px] border-black py-1 text-right">
//                       {Math.round(kbdPrintData.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 mb-5">
//                 Surabaya, {kbdPrintData.dateStr}
//               </div>

//               <table className="w-full text-center mt-6">
//                 <tbody>
//                   <tr>
//                     <td className="text-left font-normal w-1/3">Dibuat Oleh</td>
//                     <td className="text-center font-normal w-1/3">
//                       Mengetahui,
//                     </td>
//                     <td className="text-right font-normal w-1/3">
//                       Menyetujui,
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="text-left font-bold pt-16">
//                       {kbdPrintData.creatorName}
//                     </td>
//                     <td className="text-center font-bold pt-16">Melisa</td>
//                     <td className="text-right font-bold pt-16">HARIJANTO</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ExpensePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// type ExpenseCache = {
//   expenses: ExpenseRow[];
//   expenseAccounts: AccountOption[];
//   paymentAccounts: AccountOption[];
// };

// type ExpTextCol = "kbd_no" | "description";
// type ExpSortCol = ExpTextCol | "date" | "amount";

// const EXP_TEXT_COLS: readonly ExpTextCol[] = ["kbd_no", "description"];

// const EXP_COL_LABELS: Record<ExpSortCol, string> = {
//   date: "Tanggal",
//   kbd_no: "No. KBD",
//   description: "Deskripsi",
//   amount: "Nominal (Rp)",
// };

// const CACHE_PREFIX = "bmp_expenses_v1_";
// const buildCacheKey = (sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildKbdHtml = (data: KbdPrintData): string => {
//   const rowsHtml = data.expenses
//     .map((exp, idx) => {
//       const amount = Number(exp.amount ?? 0);
//       const ppn = Number(exp.ppn_amount ?? 0);
//       const pph = Number(exp.pph_amount ?? 0);
//       const netPaid = amount + ppn - pph;

//       let taxDetailHtml = "";
//       if (ppn > 0 || pph > 0) {
//         const parts: string[] = [`DPP: ${formatRp(amount)}`];
//         if (ppn > 0) {
//           parts.push(
//             `<span style="color:#047857;">+ PPN: ${formatRp(ppn)}</span>`
//           );
//         }
//         if (pph > 0) {
//           parts.push(
//             `<span style="color:#be123c;">- PPh: ${formatRp(pph)}</span>`
//           );
//         }
//         taxDetailHtml = `<div class="tax-sub">(${parts.join(" | ")})</div>`;
//       }

//       return `
//         <tr>
//           <td class="col-no">${idx + 1}</td>
//           <td class="col-desc">
//             <div>${escapeHtml(exp.description)}</div>
//             ${taxDetailHtml}
//           </td>
//           <td class="col-rp">Rp</td>
//           <td class="col-amt">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//         </tr>`;
//     })
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>KBD - ${escapeHtml(data.kbdNo)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 16mm 18mm; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #000; margin: 0; padding: 0; line-height: 1.45; }
//     .company-name { font-size: 15px; font-weight: bold; margin-bottom: 24px; }
//     .title-block { text-align: center; font-weight: bold; margin-bottom: 18px; }
//     .report-title { font-size: 15px; }
//     .kbd-no { font-size: 13px; margin-top: 4px; }
//     .divider { border-top: 1.5px solid #000; margin-bottom: 12px; }
//     .section-label { font-weight: bold; margin-bottom: 8px; }
//     table.items { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
//     table.items td { vertical-align: top; padding: 4px 2px; }
//     .col-no { width: 32px; text-align: center; }
//     .col-desc { width: 64%; }
//     .col-rp { width: 32px; text-align: left; }
//     .col-amt { width: 130px; text-align: right; }
//     .tax-sub { font-size: 11px; color: #475569; margin-top: 2px; }
//     .spacer-row td { height: 14px; }
//     .total-row td { font-weight: bold; }
//     .total-cell { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 2px !important; }
//     .date-line { margin-top: 22px; margin-bottom: 18px; }
//     table.signatures { width: 100%; border-collapse: collapse; margin-top: 20px; }
//     table.signatures td { width: 33.33%; }
//     .sig-left { text-align: left; }
//     .sig-center { text-align: center; }
//     .sig-right { text-align: right; }
//     .sig-name { font-weight: bold; padding-top: 64px; }
//   </style>
// </head>
// <body>
//   <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>

//   <div class="title-block">
//     <div class="report-title">${escapeHtml(data.reportTitle)}</div>
//     <div class="kbd-no">No. ${escapeHtml(data.kbdNo)}</div>
//   </div>

//   <div class="divider"></div>

//   <div class="section-label">Keperluan :</div>

//   <table class="items">
//     <tbody>
//       ${rowsHtml}
//       <tr class="spacer-row">
//         <td colspan="4"></td>
//       </tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="col-rp total-cell">Rp</td>
//         <td class="col-amt total-cell">${Math.round(
//           Number(data.total ?? 0)
//         ).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>

//   <div class="date-line">Surabaya, ${escapeHtml(data.dateStr)}</div>

//   <table class="signatures">
//     <tbody>
//       <tr>
//         <td class="sig-left">Dibuat Oleh</td>
//         <td class="sig-center">Mengetahui,</td>
//         <td class="sig-right">Menyetujui,</td>
//       </tr>
//       <tr>
//         <td class="sig-left sig-name">${escapeHtml(data.creatorName)}</td>
//         <td class="sig-center sig-name">Melisa</td>
//         <td class="sig-right sig-name">HARIJANTO</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printKbdDirect = (data: KbdPrintData) => {
//   const html = buildKbdHtml(data);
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
//   document.title = `KBD - ${data.kbdNo}`;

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

// export default function ExpensesPage() {
//   const initialCacheRef = useRef<ExpenseCache | null>(
//     readSwrCache<ExpenseCache>(buildCacheKey("", ""))
//   );

//   const [expenses, setExpenses] = useState<ExpenseRow[]>(
//     () => initialCacheRef.current?.expenses ?? []
//   );
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.expenseAccounts ?? []
//   );
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.paymentAccounts ?? []
//   );
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter Periode Backend
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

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
//   } = useTableColumnControls<ExpTextCol, ExpSortCol>(EXP_TEXT_COLS);

//   // UI state
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Expense
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const fetchExpenses = useCallback(
//     async (sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

//       if (cached) {
//         setExpenses(cached.expenses);
//         setExpenseAccounts(cached.expenseAccounts);
//         setPaymentAccounts(cached.paymentAccounts);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         const fresh: ExpenseCache = {
//           expenses: d?.expenses ?? [],
//           expenseAccounts: d?.expenseAccounts ?? [],
//           paymentAccounts: d?.paymentAccounts ?? [],
//         };

//         setExpenses(fresh.expenses);
//         setExpenseAccounts(fresh.expenseAccounts);
//         setPaymentAccounts(fresh.paymentAccounts);
//         setSelectedIds((prev) =>
//           prev.filter((id) => fresh.expenses.some((e) => e.id === id))
//         );
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, "Gagal memuat data pengeluaran biaya."),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchExpenses("", "", false);
//   }, [fetchExpenses]);

//   useEffect(() => {
//     const handleUpdated = () => fetchExpenses(startDate, endDate, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchExpenses, startDate, endDate]);

//   const extractTextCol = useCallback(
//     (exp: ExpenseRow, col: ExpTextCol): string => {
//       switch (col) {
//         case "kbd_no":
//           return exp.kbd_no || "";
//         case "description":
//           return exp.description || "";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(expenses, EXP_TEXT_COLS, extractTextCol),
//     [expenses, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedExpenses = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = expenses.filter((exp) => {
//       if (q !== "") {
//         const haystack = [
//           exp.kbd_no || "",
//           exp.description || "",
//           exp.reference_no || "",
//           exp.account_code || "",
//           exp.account?.name || "",
//           exp.payment_code || "",
//           exp.payment_account?.name || "",
//           formatDate(exp.date),
//           String(exp.amount ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(exp.kbd_no, columnFilters.kbd_no)) {
//         return false;
//       }

//       // Kolom Deskripsi: teks mencocokkan deskripsi + no. referensi bon; huruf pertama berdasarkan deskripsi
//       const descFilter = columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         const combinedDesc = `${exp.description || ""} ${
//           exp.reference_no || ""
//         }`.toLowerCase();
//         if (
//           descFilter.text.trim() &&
//           !combinedDesc.includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(exp.description, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "amount") {
//         cmp = Number(a.amount ?? 0) - Number(b.amount ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [expenses, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetTableFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSelectedIds([]);
//     fetchExpenses(startDate, endDate, false);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     setSelectedIds([]);
//     fetchExpenses("", "", false);
//   };

//   // Checkbox selection (mengikuti baris yang sedang tampil)
//   const isAllChecked =
//     displayedExpenses.length > 0 &&
//     displayedExpenses.every((e) => selectedIds.includes(e.id));

//   const toggleAll = (checked: boolean) => {
//     if (checked) {
//       const visibleIds = displayedExpenses.map((e) => e.id);
//       setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
//     } else {
//       const visibleSet = new Set(displayedExpenses.map((e) => e.id));
//       setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
//     }
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV atau Print PDF langsung via hidden iframe)
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (exporting) return;
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: "Silakan centang minimal 1 catatan biaya terlebih dahulu sebelum mengekspor KBD.",
//       });
//       return;
//     }

//     setExporting(true);
//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv", type },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${todayStr()}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchExpenses(startDate, endDate, true);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json", type },
//         });
//         const d: KbdPrintData | undefined = res.data?.data;
//         if (d) {
//           printKbdDirect(d);
//           clearSwrCacheByPrefix(CACHE_PREFIX);
//           void fetchExpenses(startDate, endDate, true);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mengekspor dokumen KBD."),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     setEditingId(exp.id);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       payment_code: formPaymentCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil disimpan.",
//       });
//       setShowExpModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan catatan biaya."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDeleteExpense = async (id: number) => {
//     if (
//       !window.confirm(
//         "Yakin ingin menghapus catatan biaya ini secara permanen?"
//       )
//     )
//       return;

//     const prevExpenses = expenses;
//     const nextExpenses = expenses.filter((e) => e.id !== id);
//     const currentKey = buildCacheKey(startDate, endDate);

//     setExpenses(nextExpenses);
//     setSelectedIds((prev) => prev.filter((item) => item !== id));
//     writeSwrCache(currentKey, {
//       expenses: nextExpenses,
//       expenseAccounts,
//       paymentAccounts,
//     });

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Catatan biaya berhasil dihapus.",
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       writeSwrCache(currentKey, {
//         expenses: nextExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setExpenses(prevExpenses);
//       writeSwrCache(currentKey, {
//         expenses: prevExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus catatan biaya."),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           setFormPaymentCode(created.code);
//         }
//       }

//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: "Akun CoA baru berhasil ditambahkan.",
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menambahkan akun CoA."),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Catat biaya operasional dan cetak Anggaran Dana (KBD)
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting ? "Menyiapkan..." : "Ekspor KBD Terpilih"}
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   Lap. Internal (Asli)
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("csv", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("print", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   Lap. Pajak (Tax)
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("csv", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Unduh Excel (CSV)
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("print", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   Cetak PDF / Layar
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Catat Biaya
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL + LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               Periode KBD:
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> Filter
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title="Hapus Filter Periode"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>

//         {/* Search Bar Real-Time 0ms */}
//         <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
//           <div className="flex flex-col sm:flex-row items-center gap-3">
//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Cari no. KBD, deskripsi biaya, no. referensi bon, atau akun (real-time)..."
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//               />
//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>

//             {hasAnyTableFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={resetTableFilters}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//               </button>
//             )}
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {displayedExpenses.length}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {expenses.length}
//                 </b>{" "}
//                 catatan biaya
//               </span>

//               {hasAnyTableFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {EXP_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                       >
//                         {EXP_COL_LABELS[col]}:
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
//                       Urut: {EXP_COL_LABELS[sortConfig.key]} (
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
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || displayedExpenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label="No. KBD"
//                     colKey="kbd_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.kbd_no}
//                     isOpen={openFilterCol?.key === "kbd_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Deskripsi"
//                     colKey="description"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.description}
//                     isOpen={openFilterCol?.key === "description"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-right w-44">
//                   <NumericColumnHeader
//                     label="Nominal (Rp)"
//                     colKey="amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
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
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedExpenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? "Tidak ada catatan biaya yang cocok dengan pencarian atau filter."
//                       : "Belum ada catatan biaya pada rentang waktu ini."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedExpenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const isSelected = selectedIds.includes(exp.id);

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         {exp.reference_no && (
//                           <span className="text-xs text-slate-400 dark:text-slate-500 block">
//                             {exp.reference_no}
//                           </span>
//                         )}
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             Netto: {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title="Edit Biaya"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title="Hapus Biaya"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={EXP_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL FORM CATAT / EDIT BIAYA */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Referensi Bon (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder="Cth: INV-PLN-12"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     Jurnal Akuntansi
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       Akun Biaya (Debit)
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Beban --
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                       Bayar Dari Akun (Kredit)
//                     </label>
//                     <select
//                       required
//                       value={formPaymentCode}
//                       onChange={(e) => setFormPaymentCode(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         -- Pilih Kas/Bank --
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Total Nominal (DPP)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     + PPN (Masukan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     - PPh (Potongan)
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   Total Netto Keluar Kas/Bank:
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Deskripsi / Keterangan KBD
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 Tambah Akun CoA Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Kode Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder="Misal: 706 atau 115"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder="Misal: Biaya Langganan Server"
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 Jadikan Akun Induk (Header)
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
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
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code: string;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// type KbdPrintLabels = {
//   lang: string;
//   purpose: string;
//   preparedBy: string;
//   acknowledgedBy: string;
//   approvedBy: string;
// };

// type ExpenseCache = {
//   expenses: ExpenseRow[];
//   expenseAccounts: AccountOption[];
//   paymentAccounts: AccountOption[];
// };

// type ExpTextCol = "kbd_no" | "description";
// type ExpSortCol = ExpTextCol | "date" | "amount";

// const EXP_TEXT_COLS: readonly ExpTextCol[] = ["kbd_no", "description"];

// const CACHE_PREFIX = "bmp_expenses_v1_";
// const buildCacheKey = (sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const todayStr = () => new Date().toISOString().split("T")[0];

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildKbdHtml = (data: KbdPrintData, labels: KbdPrintLabels): string => {
//   const rowsHtml = data.expenses
//     .map((exp, idx) => {
//       const amount = Number(exp.amount ?? 0);
//       const ppn = Number(exp.ppn_amount ?? 0);
//       const pph = Number(exp.pph_amount ?? 0);
//       const netPaid = amount + ppn - pph;

//       let taxDetailHtml = "";
//       if (ppn > 0 || pph > 0) {
//         const parts: string[] = [`DPP: ${formatRp(amount)}`];
//         if (ppn > 0) {
//           parts.push(
//             `<span style="color:#047857;">+ PPN: ${formatRp(ppn)}</span>`
//           );
//         }
//         if (pph > 0) {
//           parts.push(
//             `<span style="color:#be123c;">- PPh: ${formatRp(pph)}</span>`
//           );
//         }
//         taxDetailHtml = `<div class="tax-sub">(${parts.join(" | ")})</div>`;
//       }

//       return `
//         <tr>
//           <td class="col-no">${idx + 1}</td>
//           <td class="col-desc">
//             <div>${escapeHtml(exp.description)}</div>
//             ${taxDetailHtml}
//           </td>
//           <td class="col-rp">Rp</td>
//           <td class="col-amt">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//         </tr>`;
//     })
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>KBD - ${escapeHtml(data.kbdNo)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 16mm 18mm; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #000; margin: 0; padding: 0; line-height: 1.45; }
//     .company-name { font-size: 15px; font-weight: bold; margin-bottom: 24px; }
//     .title-block { text-align: center; font-weight: bold; margin-bottom: 18px; }
//     .report-title { font-size: 15px; }
//     .kbd-no { font-size: 13px; margin-top: 4px; }
//     .divider { border-top: 1.5px solid #000; margin-bottom: 12px; }
//     .section-label { font-weight: bold; margin-bottom: 8px; }
//     table.items { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
//     table.items td { vertical-align: top; padding: 4px 2px; }
//     .col-no { width: 32px; text-align: center; }
//     .col-desc { width: 64%; }
//     .col-rp { width: 32px; text-align: left; }
//     .col-amt { width: 130px; text-align: right; }
//     .tax-sub { font-size: 11px; color: #475569; margin-top: 2px; }
//     .spacer-row td { height: 14px; }
//     .total-row td { font-weight: bold; }
//     .total-cell { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 2px !important; }
//     .date-line { margin-top: 22px; margin-bottom: 18px; }
//     table.signatures { width: 100%; border-collapse: collapse; margin-top: 20px; }
//     table.signatures td { width: 33.33%; }
//     .sig-left { text-align: left; }
//     .sig-center { text-align: center; }
//     .sig-right { text-align: right; }
//     .sig-name { font-weight: bold; padding-top: 64px; }
//   </style>
// </head>
// <body>
//   <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>

//   <div class="title-block">
//     <div class="report-title">${escapeHtml(data.reportTitle)}</div>
//     <div class="kbd-no">No. ${escapeHtml(data.kbdNo)}</div>
//   </div>

//   <div class="divider"></div>

//   <div class="section-label">${escapeHtml(labels.purpose)}</div>

//   <table class="items">
//     <tbody>
//       ${rowsHtml}
//       <tr class="spacer-row">
//         <td colspan="4"></td>
//       </tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="col-rp total-cell">Rp</td>
//         <td class="col-amt total-cell">${Math.round(
//           Number(data.total ?? 0)
//         ).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>

//   <div class="date-line">Surabaya, ${escapeHtml(data.dateStr)}</div>

//   <table class="signatures">
//     <tbody>
//       <tr>
//         <td class="sig-left">${escapeHtml(labels.preparedBy)}</td>
//         <td class="sig-center">${escapeHtml(labels.acknowledgedBy)}</td>
//         <td class="sig-right">${escapeHtml(labels.approvedBy)}</td>
//       </tr>
//       <tr>
//         <td class="sig-left sig-name">${escapeHtml(data.creatorName)}</td>
//         <td class="sig-center sig-name">Melisa</td>
//         <td class="sig-right sig-name">HARIJANTO</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printKbdDirect = (data: KbdPrintData, labels: KbdPrintLabels) => {
//   const html = buildKbdHtml(data, labels);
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
//   document.title = `KBD - ${data.kbdNo}`;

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

// export default function ExpensesPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<ExpSortCol, string>>(
//     () => ({
//       date: t("expenses.colDate"),
//       kbd_no: t("expenses.colKbdNo"),
//       description: t("expenses.colDescription"),
//       amount: t("expenses.colAmount"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ExpenseCache | null>(
//     readSwrCache<ExpenseCache>(buildCacheKey("", ""))
//   );

//   const [expenses, setExpenses] = useState<ExpenseRow[]>(
//     () => initialCacheRef.current?.expenses ?? []
//   );
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.expenseAccounts ?? []
//   );
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.paymentAccounts ?? []
//   );
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter Periode Backend
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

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
//   } = useTableColumnControls<ExpTextCol, ExpSortCol>(EXP_TEXT_COLS);

//   // UI state
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Expense
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const fetchExpenses = useCallback(
//     async (sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

//       if (cached) {
//         setExpenses(cached.expenses);
//         setExpenseAccounts(cached.expenseAccounts);
//         setPaymentAccounts(cached.paymentAccounts);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         const fresh: ExpenseCache = {
//           expenses: d?.expenses ?? [],
//           expenseAccounts: d?.expenseAccounts ?? [],
//           paymentAccounts: d?.paymentAccounts ?? [],
//         };

//         setExpenses(fresh.expenses);
//         setExpenseAccounts(fresh.expenseAccounts);
//         setPaymentAccounts(fresh.paymentAccounts);
//         setSelectedIds((prev) =>
//           prev.filter((id) => fresh.expenses.some((e) => e.id === id))
//         );
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("expenses.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchExpenses("", "", false);
//   }, [fetchExpenses]);

//   useEffect(() => {
//     const handleUpdated = () => fetchExpenses(startDate, endDate, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchExpenses, startDate, endDate]);

//   const extractTextCol = useCallback(
//     (exp: ExpenseRow, col: ExpTextCol): string => {
//       switch (col) {
//         case "kbd_no":
//           return exp.kbd_no || "";
//         case "description":
//           return exp.description || "";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(expenses, EXP_TEXT_COLS, extractTextCol),
//     [expenses, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedExpenses = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = expenses.filter((exp) => {
//       if (q !== "") {
//         const haystack = [
//           exp.kbd_no || "",
//           exp.description || "",
//           exp.reference_no || "",
//           exp.account_code || "",
//           exp.account?.name || "",
//           exp.payment_code || "",
//           exp.payment_account?.name || "",
//           formatDate(exp.date),
//           String(exp.amount ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(exp.kbd_no, columnFilters.kbd_no)) {
//         return false;
//       }

//       // Kolom Deskripsi: teks mencocokkan deskripsi + no. referensi bon; huruf pertama berdasarkan deskripsi
//       const descFilter = columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         const combinedDesc = `${exp.description || ""} ${
//           exp.reference_no || ""
//         }`.toLowerCase();
//         if (
//           descFilter.text.trim() &&
//           !combinedDesc.includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(exp.description, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "amount") {
//         cmp = Number(a.amount ?? 0) - Number(b.amount ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [expenses, search, columnFilters, sortConfig, extractTextCol, formatDate]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const resetTableFilters = () => {
//     setSearch("");
//     resetAllColumnControls();
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSelectedIds([]);
//     fetchExpenses(startDate, endDate, false);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     setSelectedIds([]);
//     fetchExpenses("", "", false);
//   };

//   // Checkbox selection (mengikuti baris yang sedang tampil)
//   const isAllChecked =
//     displayedExpenses.length > 0 &&
//     displayedExpenses.every((e) => selectedIds.includes(e.id));

//   const toggleAll = (checked: boolean) => {
//     if (checked) {
//       const visibleIds = displayedExpenses.map((e) => e.id);
//       setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
//     } else {
//       const visibleSet = new Set(displayedExpenses.map((e) => e.id));
//       setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
//     }
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV atau Print PDF langsung via hidden iframe)
//   const handleExportKbd = async (
//     format: "csv" | "print",
//     type: "internal" | "pajak"
//   ) => {
//     if (exporting) return;
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: t("expenses.errSelectMinOne"),
//       });
//       return;
//     }

//     setExporting(true);
//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv", type },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${type}_${todayStr()}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchExpenses(startDate, endDate, true);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json", type },
//         });
//         const d: KbdPrintData | undefined = res.data?.data;
//         if (d) {
//           printKbdDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             purpose: t("expenses.printPurpose"),
//             preparedBy: t("expenses.printPreparedBy"),
//             acknowledgedBy: t("expenses.printAcknowledgedBy"),
//             approvedBy: t("expenses.printApprovedBy"),
//           });
//           clearSwrCacheByPrefix(CACHE_PREFIX);
//           void fetchExpenses(startDate, endDate, true);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     setEditingId(exp.id);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       payment_code: formPaymentCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.saveSuccess"),
//       });
//       setShowExpModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDeleteExpense = async (id: number) => {
//     if (!window.confirm(t("expenses.confirmDelete"))) return;

//     const prevExpenses = expenses;
//     const nextExpenses = expenses.filter((e) => e.id !== id);
//     const currentKey = buildCacheKey(startDate, endDate);

//     setExpenses(nextExpenses);
//     setSelectedIds((prev) => prev.filter((item) => item !== id));
//     writeSwrCache(currentKey, {
//       expenses: nextExpenses,
//       expenseAccounts,
//       paymentAccounts,
//     });

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       writeSwrCache(currentKey, {
//         expenses: nextExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setExpenses(prevExpenses);
//       writeSwrCache(currentKey, {
//         expenses: prevExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errDelete")),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           setFormPaymentCode(created.code);
//         }
//       }

//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: t("expenses.accSaveSuccess"),
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errAccSave")),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("expenses.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("expenses.subtitle")}
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting
//                 ? t("expenses.preparing")
//                 : t("expenses.exportSelected")}
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                   {t("expenses.internalReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("csv", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   {t("expenses.downloadCsv")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("print", "internal")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 transition-colors"
//                 >
//                   {t("expenses.printPdf")}
//                 </button>

//                 <div className="px-3 py-2 bg-purple-50 dark:bg-purple-900/20 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-purple-500 dark:text-purple-400 uppercase">
//                   {t("expenses.taxReport")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("csv", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   {t("expenses.downloadCsv")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("print", "pajak")}
//                   className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   {t("expenses.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> {t("expenses.addBtn")}
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL + LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               {t("expenses.periodLabel")}
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> {t("expenses.filterBtn")}
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title={t("expenses.clearPeriodTitle")}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>

//         {/* Search Bar Real-Time 0ms */}
//         <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
//           <div className="flex flex-col sm:flex-row items-center gap-3">
//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder={t("expenses.searchPlaceholder")}
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//               />
//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>

//             {hasAnyTableFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={resetTableFilters}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> {t("expenses.resetFilter")}
//               </button>
//             )}
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("expenses.showingCount", {
//                   shown: displayedExpenses.length,
//                   total: expenses.length,
//                 })}
//               </span>

//               {hasAnyTableFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {EXP_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("expenses.startsWith")} "${f.firstLetter}"`}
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
//                       {t("expenses.sortPrefix")} {colLabels[sortConfig.key]} (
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
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || displayedExpenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-48">
//                   <TextColumnHeader
//                     label={colLabels.kbd_no}
//                     colKey="kbd_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.kbd_no}
//                     isOpen={openFilterCol?.key === "kbd_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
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
//                 <th className="p-4 text-right w-44">
//                   <NumericColumnHeader
//                     label={colLabels.amount}
//                     colKey="amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center w-28">
//                   {t("expenses.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedExpenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? t("expenses.emptyFiltered")
//                       : t("expenses.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedExpenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const isSelected = selectedIds.includes(exp.id);

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         {exp.reference_no && (
//                           <span className="text-xs text-slate-400 dark:text-slate-500 block">
//                             {exp.reference_no}
//                           </span>
//                         )}
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             {t("expenses.netLabel")} {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1">
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title={t("expenses.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title={t("expenses.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL FORM CATAT / EDIT BIAYA */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("expenses.modalEditTitle")
//                   : t("expenses.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveExpense} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelRefNo")}
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder={t("expenses.refNoPlaceholder")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     {t("expenses.labelJournal")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
//                   </button>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       {t("expenses.labelExpenseAcc")}
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         {t("expenses.selectExpensePlaceholder")}
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                       {t("expenses.labelPaymentAcc")}
//                     </label>
//                     <select
//                       required
//                       value={formPaymentCode}
//                       onChange={(e) => setFormPaymentCode(e.target.value)}
//                       className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         {t("expenses.selectPaymentPlaceholder")}
//                       </option>
//                       {paymentAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelDpp")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     {t("expenses.labelPpn")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     {t("expenses.labelPph")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   {t("expenses.netOutLabel")}
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelDescription")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder={t("expenses.descPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting
//                     ? t("expenses.saving")
//                     : t("expenses.saveAndJournalBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 {t("expenses.quickAccTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelAccCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder={t("expenses.accCodePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelAccName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder={t("expenses.accNamePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 {t("expenses.labelIsHeader")}
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelNormalBalance")}
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">{t("expenses.posNeutral")}</option>
//                     <option value="D">{t("expenses.posDebit")}</option>
//                     <option value="K">{t("expenses.posCredit")}</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelIndentLevel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? t("expenses.saving") : t("expenses.saveAccBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Printer,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
//   Search,
//   RotateCcw,
//   Clock,
//   CheckCircle,
//   Wallet,
//   Info,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseStatus = "Belum Dibayar" | "Lunas";

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code?: string | null;
//   status?: ExpenseStatus | string;
//   paid_at?: string | null;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// type KbdPrintLabels = {
//   lang: string;
//   purpose: string;
//   preparedBy: string;
//   financeBy: string;
//   acknowledgedBy: string;
// };

// type ExpenseCache = {
//   expenses: ExpenseRow[];
//   expenseAccounts: AccountOption[];
//   paymentAccounts: AccountOption[];
// };

// type ExpTextCol = "kbd_no" | "description" | "status";
// type ExpSortCol = ExpTextCol | "date" | "amount";

// const EXP_TEXT_COLS: readonly ExpTextCol[] = [
//   "kbd_no",
//   "description",
//   "status",
// ];

// const CACHE_PREFIX = "bmp_expenses_v2_";
// const buildCacheKey = (sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const todayStr = () => new Date().toISOString().split("T")[0];

// const isExpensePaid = (exp: ExpenseRow): boolean =>
//   exp.status === "Lunas" || (!exp.status && Boolean(exp.payment_code));

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildKbdHtml = (data: KbdPrintData, labels: KbdPrintLabels): string => {
//   const rowsHtml = data.expenses
//     .map((exp, idx) => {
//       const amount = Number(exp.amount ?? 0);
//       const ppn = Number(exp.ppn_amount ?? 0);
//       const pph = Number(exp.pph_amount ?? 0);
//       const netPaid = amount + ppn - pph;

//       let taxDetailHtml = "";
//       if (ppn > 0 || pph > 0) {
//         const parts: string[] = [`DPP: ${formatRp(amount)}`];
//         if (ppn > 0) {
//           parts.push(
//             `<span style="color:#047857;">+ PPN: ${formatRp(ppn)}</span>`
//           );
//         }
//         if (pph > 0) {
//           parts.push(
//             `<span style="color:#be123c;">- PPh: ${formatRp(pph)}</span>`
//           );
//         }
//         taxDetailHtml = `<div class="tax-sub">(${parts.join(" | ")})</div>`;
//       }

//       return `
//         <tr>
//           <td class="col-no">${idx + 1}</td>
//           <td class="col-desc">
//             <div>${escapeHtml(exp.description)}</div>
//             ${taxDetailHtml}
//           </td>
//           <td class="col-rp">Rp</td>
//           <td class="col-amt">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//         </tr>`;
//     })
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>KBD - ${escapeHtml(data.kbdNo)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 16mm 18mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #000; margin: 0; padding: 0; line-height: 1.45; }
//     .company-name { font-size: 15px; font-weight: bold; margin-bottom: 24px; }
//     .title-block { text-align: center; font-weight: bold; margin-bottom: 18px; }
//     .report-title { font-size: 15px; }
//     .kbd-no { font-size: 13px; margin-top: 4px; }
//     .divider { border-top: 1.5px solid #000; margin-bottom: 12px; }
//     .section-label { font-weight: bold; margin-bottom: 8px; }
//     table.items { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
//     table.items td { vertical-align: top; padding: 4px 2px; }
//     .col-no { width: 32px; text-align: center; }
//     .col-desc { width: 64%; }
//     .col-rp { width: 32px; text-align: left; }
//     .col-amt { width: 130px; text-align: right; }
//     .tax-sub { font-size: 11px; color: #475569; margin-top: 2px; }
//     .spacer-row td { height: 14px; }
//     .total-row td { font-weight: bold; }
//     .total-cell { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 2px !important; }
//     .date-line { margin-top: 22px; margin-bottom: 18px; }
//     table.signatures { width: 100%; border-collapse: collapse; margin-top: 20px; }
//     table.signatures td { width: 33.33%; }
//     .sig-left { text-align: left; }
//     .sig-center { text-align: center; }
//     .sig-right { text-align: right; }
//     .sig-name { font-weight: bold; padding-top: 64px; }
//   </style>
// </head>
// <body>
//   <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>

//   <div class="title-block">
//     <div class="report-title">ANGGARAN DANA</div>
//     <div class="kbd-no">No. ${escapeHtml(data.kbdNo)}</div>
//   </div>

//   <div class="divider"></div>

//   <div class="section-label">${escapeHtml(labels.purpose)}</div>

//   <table class="items">
//     <tbody>
//       ${rowsHtml}
//       <tr class="spacer-row">
//         <td colspan="4"></td>
//       </tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="col-rp total-cell">Rp</td>
//         <td class="col-amt total-cell">${Math.round(
//           Number(data.total ?? 0)
//         ).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>

//   <div class="date-line">Surabaya, ${escapeHtml(data.dateStr)}</div>

//   <table class="signatures">
//     <tbody>
//       <tr>
//         <td class="sig-left">${escapeHtml(labels.preparedBy)}</td>
//         <td class="sig-center">${escapeHtml(labels.financeBy)}</td>
//         <td class="sig-right">${escapeHtml(labels.acknowledgedBy)}</td>
//       </tr>
//       <tr>
//         <td class="sig-left sig-name">${escapeHtml(data.creatorName)}</td>
//         <td class="sig-center sig-name">Melisa</td>
//         <td class="sig-right sig-name">Reynold Tomy Harijanto</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printKbdDirect = (data: KbdPrintData, labels: KbdPrintLabels) => {
//   const html = buildKbdHtml(data, labels);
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
//   document.title = `KBD - ${data.kbdNo}`;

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

// export default function ExpensesPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (exp: ExpenseRow) =>
//       isExpensePaid(exp)
//         ? t("expenses.statusPaid")
//         : t("expenses.statusUnpaid"),
//     [t]
//   );

//   const colLabels = useMemo<Record<ExpSortCol, string>>(
//     () => ({
//       date: t("expenses.colDate"),
//       kbd_no: t("expenses.colKbdNo"),
//       description: t("expenses.colDescription"),
//       status: t("expenses.colStatus"),
//       amount: t("expenses.colAmount"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ExpenseCache | null>(
//     readSwrCache<ExpenseCache>(buildCacheKey("", ""))
//   );

//   const [expenses, setExpenses] = useState<ExpenseRow[]>(
//     () => initialCacheRef.current?.expenses ?? []
//   );
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.expenseAccounts ?? []
//   );
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.paymentAccounts ?? []
//   );
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter Periode Backend + Filter Status Cepat
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [statusFilter, setStatusFilter] = useState<"" | "Belum Dibayar" | "Lunas">("");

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
//   } = useTableColumnControls<ExpTextCol, ExpSortCol>(EXP_TEXT_COLS);

//   // UI state
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Tahap 1: Create / Edit Expense (Debit Biaya)
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [editingIsPaid, setEditingIsPaid] = useState(false);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formPaidAt, setFormPaidAt] = useState(todayStr());
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Tahap 2: Pembayaran Biaya (Kredit Kas/Bank)
//   const [payTarget, setPayTarget] = useState<ExpenseRow | null>(null);
//   const [payAccountCode, setPayAccountCode] = useState("");
//   const [payDate, setPayDate] = useState(todayStr());
//   const [paying, setPaying] = useState(false);

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const fetchExpenses = useCallback(
//     async (sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

//       if (cached) {
//         setExpenses(cached.expenses);
//         setExpenseAccounts(cached.expenseAccounts);
//         setPaymentAccounts(cached.paymentAccounts);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         const fresh: ExpenseCache = {
//           expenses: d?.expenses ?? [],
//           expenseAccounts: d?.expenseAccounts ?? [],
//           paymentAccounts: d?.paymentAccounts ?? [],
//         };

//         setExpenses(fresh.expenses);
//         setExpenseAccounts(fresh.expenseAccounts);
//         setPaymentAccounts(fresh.paymentAccounts);
//         setSelectedIds((prev) =>
//           prev.filter((id) => fresh.expenses.some((e) => e.id === id))
//         );
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("expenses.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchExpenses("", "", false);
//   }, [fetchExpenses]);

//   useEffect(() => {
//     const handleUpdated = () => fetchExpenses(startDate, endDate, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchExpenses, startDate, endDate]);

//   const extractTextCol = useCallback(
//     (exp: ExpenseRow, col: ExpTextCol): string => {
//       switch (col) {
//         case "kbd_no":
//           return exp.kbd_no || "";
//         case "description":
//           return exp.description || "";
//         case "status":
//           return getStatusLabel(exp);
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(expenses, EXP_TEXT_COLS, extractTextCol),
//     [expenses, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedExpenses = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = expenses.filter((exp) => {
//       const paid = isExpensePaid(exp);
//       const statusText = getStatusLabel(exp);

//       if (statusFilter === "Lunas" && !paid) return false;
//       if (statusFilter === "Belum Dibayar" && paid) return false;

//       if (q !== "") {
//         const haystack = [
//           exp.kbd_no || "",
//           exp.description || "",
//           exp.reference_no || "",
//           exp.account_code || "",
//           exp.account?.name || "",
//           exp.payment_code || "",
//           exp.payment_account?.name || "",
//           statusText,
//           formatDate(exp.date),
//           formatDate(exp.paid_at),
//           String(exp.amount ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(exp.kbd_no, columnFilters.kbd_no)) {
//         return false;
//       }

//       if (!matchesTextColumnFilter(statusText, columnFilters.status)) {
//         return false;
//       }

//       const descFilter = columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         const combinedDesc = `${exp.description || ""} ${
//           exp.reference_no || ""
//         }`.toLowerCase();
//         if (
//           descFilter.text.trim() &&
//           !combinedDesc.includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(exp.description, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "amount") {
//         cmp = Number(a.amount ?? 0) - Number(b.amount ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     expenses,
//     search,
//     statusFilter,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" ||
//     statusFilter !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const resetTableFilters = () => {
//     setSearch("");
//     setStatusFilter("");
//     resetAllColumnControls();
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSelectedIds([]);
//     fetchExpenses(startDate, endDate, false);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     setSelectedIds([]);
//     fetchExpenses("", "", false);
//   };

//   // Checkbox selection (mengikuti baris yang sedang tampil)
//   const isAllChecked =
//     displayedExpenses.length > 0 &&
//     displayedExpenses.every((e) => selectedIds.includes(e.id));

//   const toggleAll = (checked: boolean) => {
//     if (checked) {
//       const visibleIds = displayedExpenses.map((e) => e.id);
//       setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
//     } else {
//       const visibleSet = new Set(displayedExpenses.map((e) => e.id));
//       setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
//     }
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV atau Print PDF langsung — Judul tunggal "ANGGARAN DANA")
//   const handleExportKbd = async (format: "csv" | "print") => {
//     if (exporting) return;
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: t("expenses.errSelectMinOne"),
//       });
//       return;
//     }

//     setExporting(true);
//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${todayStr()}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchExpenses(startDate, endDate, true);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json" },
//         });
//         const d: KbdPrintData | undefined = res.data?.data;
//         if (d) {
//           printKbdDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             purpose: t("expenses.printPurpose"),
//             preparedBy: t("expenses.printPreparedBy"),
//             financeBy: t("expenses.printFinanceBy"),
//             acknowledgedBy: t("expenses.printAcknowledgedBy"),
//           });
//           clearSwrCacheByPrefix(CACHE_PREFIX);
//           void fetchExpenses(startDate, endDate, true);
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setEditingIsPaid(false);
//     setFormDate(todayStr());
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormPaidAt(todayStr());
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     const paid = isExpensePaid(exp);
//     setEditingId(exp.id);
//     setEditingIsPaid(paid);
//     setFormDate(exp.date.split("T")[0]);
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code || "");
//     setFormPaidAt((exp.paid_at || exp.date).split("T")[0]);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const openPayModal = (exp: ExpenseRow) => {
//     setPayTarget(exp);
//     setPayDate(todayStr());
//     setPayAccountCode(paymentAccounts[0]?.code || "");
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload: Record<string, unknown> = {
//       date: formDate,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     if (editingId && editingIsPaid) {
//       payload.payment_code = formPaymentCode || null;
//       payload.paid_at = formPaidAt || formDate;
//     }

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.saveSuccess"),
//       });
//       setShowExpModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Tahap 2: Proses Pembayaran (Kredit Kas/Bank)
//   const handleConfirmPayment = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!payTarget || !payAccountCode) return;

//     setPaying(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/expenses/${payTarget.id}/pay`, {
//         payment_code: payAccountCode,
//         paid_at: payDate,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.paySuccess"),
//       });
//       setPayTarget(null);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errPay")),
//       });
//     } finally {
//       setPaying(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDeleteExpense = async (id: number) => {
//     if (!window.confirm(t("expenses.confirmDelete"))) return;

//     const prevExpenses = expenses;
//     const nextExpenses = expenses.filter((e) => e.id !== id);
//     const currentKey = buildCacheKey(startDate, endDate);

//     setExpenses(nextExpenses);
//     setSelectedIds((prev) => prev.filter((item) => item !== id));
//     writeSwrCache(currentKey, {
//       expenses: nextExpenses,
//       expenseAccounts,
//       paymentAccounts,
//     });

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       writeSwrCache(currentKey, {
//         expenses: nextExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setExpenses(prevExpenses);
//       writeSwrCache(currentKey, {
//         expenses: prevExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errDelete")),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           if (payTarget) {
//             setPayAccountCode(created.code);
//           } else {
//             setFormPaymentCode(created.code);
//           }
//         }
//       }

//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: t("expenses.accSaveSuccess"),
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errAccSave")),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);
//   const payTargetNet = payTarget
//     ? Math.max(
//         0,
//         Number(payTarget.amount) +
//           Number(payTarget.ppn_amount ?? 0) -
//           Number(payTarget.pph_amount ?? 0)
//       )
//     : 0;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("expenses.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("expenses.subtitle")}
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD (TUNGGAL: ANGGARAN DANA) */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting
//                 ? t("expenses.preparing")
//                 : t("expenses.exportSelected")}
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-500 dark:text-slate-300 uppercase">
//                   {t("expenses.kbdTitle")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("csv")}
//                   className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 transition-colors"
//                 >
//                   {t("expenses.downloadCsv")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("print")}
//                   className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   {t("expenses.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> {t("expenses.addBtn")}
//           </button>
//         </div>
//       </div>

//       {/* FILTER TANGGAL + STATUS + LIVE SEARCH 0ms */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               {t("expenses.periodLabel")}
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> {t("expenses.filterBtn")}
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title={t("expenses.clearPeriodTitle")}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>

//         {/* Search Bar Real-Time 0ms + Status Filter */}
//         <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
//           <div className="flex flex-col sm:flex-row items-center gap-3">
//             <select
//               value={statusFilter}
//               onChange={(e) =>
//                 setStatusFilter(
//                   e.target.value as "" | "Belum Dibayar" | "Lunas"
//                 )
//               }
//               className="w-full sm:w-52 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-orange-500"
//             >
//               <option value="">{t("expenses.filterAllStatus")}</option>
//               <option value="Belum Dibayar">
//                 {t("expenses.statusUnpaid")}
//               </option>
//               <option value="Lunas">{t("expenses.statusPaid")}</option>
//             </select>

//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder={t("expenses.searchPlaceholder")}
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//               />
//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>

//             {hasAnyTableFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={resetTableFilters}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> {t("expenses.resetFilter")}
//               </button>
//             )}
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("expenses.showingCount", {
//                   shown: displayedExpenses.length,
//                   total: expenses.length,
//                 })}
//               </span>

//               {hasAnyTableFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {EXP_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("expenses.startsWith")} "${f.firstLetter}"`}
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
//                       {t("expenses.sortPrefix")} {colLabels[sortConfig.key]} (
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
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1040px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || displayedExpenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 w-32">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-44">
//                   <TextColumnHeader
//                     label={colLabels.kbd_no}
//                     colKey="kbd_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.kbd_no}
//                     isOpen={openFilterCol?.key === "kbd_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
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
//                 <th className="p-4 text-center w-48">
//                   <TextColumnHeader
//                     label={colLabels.status}
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-44">
//                   <NumericColumnHeader
//                     label={colLabels.amount}
//                     colKey="amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center w-44">
//                   {t("expenses.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-60" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-32 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedExpenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? t("expenses.emptyFiltered")
//                       : t("expenses.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedExpenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const paid = isExpensePaid(exp);
//                   const isSelected = selectedIds.includes(exp.id);

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                         {formatDate(exp.date)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-700 dark:text-orange-400 whitespace-nowrap">
//                         {exp.kbd_no || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-slate-400 dark:text-slate-500">
//                           {exp.account && (
//                             <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
//                               [{exp.account.code}] {exp.account.name}
//                             </span>
//                           )}
//                           {exp.reference_no && (
//                             <span>• {exp.reference_no}</span>
//                           )}
//                         </div>
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         {paid ? (
//                           <div className="flex flex-col items-center gap-1">
//                             <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                               <CheckCircle className="w-3.5 h-3.5" />{" "}
//                               {t("expenses.statusPaid")}
//                             </span>
//                             {(exp.payment_account?.name || exp.paid_at) && (
//                               <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
//                                 {exp.payment_account?.name || exp.payment_code}
//                                 {exp.paid_at ? ` (${formatDate(exp.paid_at)})` : ""}
//                               </span>
//                             )}
//                           </div>
//                         ) : (
//                           <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                             <Clock className="w-3.5 h-3.5" />{" "}
//                             {t("expenses.statusUnpaid")}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right whitespace-nowrap">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             {t("expenses.netLabel")} {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           {!paid && (
//                             <button
//                               type="button"
//                               onClick={() => openPayModal(exp)}
//                               className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-colors"
//                               title={t("expenses.payTitle")}
//                             >
//                               <Wallet className="w-3.5 h-3.5" />{" "}
//                               {t("expenses.payBtn")}
//                             </button>
//                           )}
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title={t("expenses.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title={t("expenses.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL TAHAP 1: FORM CATAT / EDIT BIAYA (DEBIT BEBAN) */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("expenses.modalEditTitle")
//                   : t("expenses.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSaveExpense}
//               className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
//             >
//               {!editingIsPaid && (
//                 <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-800 dark:text-amber-300 font-semibold flex items-start gap-2">
//                   <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
//                   <span>{t("expenses.accrualNote")}</span>
//                 </div>
//               )}

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelRefNo")}
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder={t("expenses.refNoPlaceholder")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     {t("expenses.labelJournal")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
//                   </button>
//                 </div>

//                 <div className="space-y-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       {t("expenses.labelExpenseAcc")}
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         {t("expenses.selectExpensePlaceholder")}
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Hanya tampil saat mengedit biaya yang sudah Lunas */}
//                   {editingId && editingIsPaid && (
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-orange-200/70 dark:border-orange-800/40">
//                       <div>
//                         <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                           {t("expenses.labelPaymentAcc")}
//                         </label>
//                         <select
//                           required
//                           value={formPaymentCode}
//                           onChange={(e) => setFormPaymentCode(e.target.value)}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                         >
//                           <option value="" disabled>
//                             {t("expenses.selectPaymentPlaceholder")}
//                           </option>
//                           {paymentAccounts.map((a) => (
//                             <option key={a.code} value={a.code}>
//                               [{a.code}] {a.name}
//                             </option>
//                           ))}
//                         </select>
//                       </div>
//                       <div>
//                         <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                           {t("expenses.payDateLabel")}
//                         </label>
//                         <input
//                           type="date"
//                           required
//                           value={formPaidAt}
//                           onChange={(e) => setFormPaidAt(e.target.value)}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm dark:[color-scheme:dark]"
//                         />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelDpp")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     {t("expenses.labelPpn")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     {t("expenses.labelPph")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   {t("expenses.netOutLabel")}
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelDescription")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder={t("expenses.descPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting
//                     ? t("expenses.saving")
//                     : t("expenses.saveAndJournalBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAHAP 2: PEMBAYARAN BIAYA (KREDIT KAS / BANK) */}
//       {payTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setPayTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
//                 <Wallet className="w-5 h-5" /> {t("expenses.payModalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setPayTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleConfirmPayment} className="p-6 space-y-4">
//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-1.5 text-sm">
//                 <div className="font-bold text-slate-800 dark:text-white">
//                   {payTarget.description}
//                 </div>
//                 <div className="text-xs text-slate-500 dark:text-slate-400">
//                   {payTarget.kbd_no ? `KBD: ${payTarget.kbd_no} • ` : ""}
//                   {formatDate(payTarget.date)}
//                   {payTarget.account
//                     ? ` • [${payTarget.account.code}] ${payTarget.account.name}`
//                     : ""}
//                 </div>
//                 <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
//                   <span className="text-xs font-bold uppercase text-slate-500">
//                     {t("expenses.netOutLabel")}
//                   </span>
//                   <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
//                     {formatRp(payTargetNet)}
//                   </span>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.payDateLabel")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={payDate}
//                   onChange={(e) => setPayDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-1">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     {t("expenses.labelPaymentAcc")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
//                   </button>
//                 </div>
//                 <select
//                   required
//                   value={payAccountCode}
//                   onChange={(e) => setPayAccountCode(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("expenses.selectPaymentPlaceholder")}
//                   </option>
//                   {paymentAccounts.map((a) => (
//                     <option key={a.code} value={a.code}>
//                       [{a.code}] {a.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setPayTarget(null)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={paying || !payAccountCode}
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />
//                   {paying
//                     ? t("expenses.payProcessing")
//                     : t("expenses.payConfirmBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 {t("expenses.quickAccTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelAccCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder={t("expenses.accCodePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelAccName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder={t("expenses.accNamePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 {t("expenses.labelIsHeader")}
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelNormalBalance")}
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">{t("expenses.posNeutral")}</option>
//                     <option value="D">{t("expenses.posDebit")}</option>
//                     <option value="K">{t("expenses.posCredit")}</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelIndentLevel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? t("expenses.saving") : t("expenses.saveAccBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ExpensePage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Printer,
//   Download,
//   Plus,
//   Filter,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
//   Search,
//   RotateCcw,
//   Clock,
//   CheckCircle,
//   Wallet,
//   Info,
//   Layers,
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

// type AccountOption = {
//   code: string;
//   name: string;
// };

// type ExpenseStatus = "Belum Dibayar" | "Lunas";

// type ExpenseRow = {
//   id: number;
//   date: string;
//   kbd_no?: string | null;
//   reference_no?: string | null;
//   contact_id?: number | null;
//   account_code: string;
//   payment_code?: string | null;
//   status?: ExpenseStatus | string;
//   paid_at?: string | null;
//   amount: number;
//   ppn_amount?: number;
//   pph_amount?: number;
//   description: string;
//   account?: AccountOption;
//   payment_account?: AccountOption;
// };

// type KbdGroupSummary = {
//   kbdNo: string;
//   unpaidItems: ExpenseRow[];
//   unpaidTotal: number;
//   totalItems: number;
// };

// type KbdPrintData = {
//   expenses: ExpenseRow[];
//   kbdNo: string;
//   total: number;
//   dateStr: string;
//   creatorName: string;
//   reportTitle: string;
// };

// type KbdPrintLabels = {
//   lang: string;
//   purpose: string;
//   preparedBy: string;
//   financeBy: string;
//   acknowledgedBy: string;
// };

// type ExpenseCache = {
//   expenses: ExpenseRow[];
//   expenseAccounts: AccountOption[];
//   paymentAccounts: AccountOption[];
// };

// type ExpTextCol = "kbd_no" | "description" | "status";
// type ExpSortCol = ExpTextCol | "date" | "amount";

// const EXP_TEXT_COLS: readonly ExpTextCol[] = [
//   "kbd_no",
//   "description",
//   "status",
// ];

// const CACHE_PREFIX = "bmp_expenses_v2_";
// const buildCacheKey = (sDate: string, eDate: string) =>
//   `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const todayStr = () => new Date().toISOString().split("T")[0];

// const isExpensePaid = (exp: ExpenseRow): boolean =>
//   exp.status === "Lunas" || (!exp.status && Boolean(exp.payment_code));

// const calcExpenseNet = (exp: ExpenseRow): number =>
//   Math.max(
//     0,
//     Number(exp.amount ?? 0) +
//       Number(exp.ppn_amount ?? 0) -
//       Number(exp.pph_amount ?? 0)
//   );

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildKbdHtml = (data: KbdPrintData, labels: KbdPrintLabels): string => {
//   const rowsHtml = data.expenses
//     .map((exp, idx) => {
//       const amount = Number(exp.amount ?? 0);
//       const ppn = Number(exp.ppn_amount ?? 0);
//       const pph = Number(exp.pph_amount ?? 0);
//       const netPaid = amount + ppn - pph;

//       let taxDetailHtml = "";
//       if (ppn > 0 || pph > 0) {
//         const parts: string[] = [`DPP: ${formatRp(amount)}`];
//         if (ppn > 0) {
//           parts.push(
//             `<span style="color:#047857;">+ PPN: ${formatRp(ppn)}</span>`
//           );
//         }
//         if (pph > 0) {
//           parts.push(
//             `<span style="color:#be123c;">- PPh: ${formatRp(pph)}</span>`
//           );
//         }
//         taxDetailHtml = `<div class="tax-sub">(${parts.join(" | ")})</div>`;
//       }

//       return `
//         <tr>
//           <td class="col-no">${idx + 1}</td>
//           <td class="col-desc">
//             <div>${escapeHtml(exp.description)}</div>
//             ${taxDetailHtml}
//           </td>
//           <td class="col-rp">Rp</td>
//           <td class="col-amt">${Math.round(netPaid).toLocaleString("id-ID")}</td>
//         </tr>`;
//     })
//     .join("");

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>KBD - ${escapeHtml(data.kbdNo)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 16mm 18mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #000; margin: 0; padding: 0; line-height: 1.45; }
//     .company-name { font-size: 15px; font-weight: bold; margin-bottom: 24px; }
//     .title-block { text-align: center; font-weight: bold; margin-bottom: 18px; }
//     .report-title { font-size: 15px; }
//     .kbd-no { font-size: 13px; margin-top: 4px; }
//     .divider { border-top: 1.5px solid #000; margin-bottom: 12px; }
//     .section-label { font-weight: bold; margin-bottom: 8px; }
//     table.items { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
//     table.items td { vertical-align: top; padding: 4px 2px; }
//     .col-no { width: 32px; text-align: center; }
//     .col-desc { width: 64%; }
//     .col-rp { width: 32px; text-align: left; }
//     .col-amt { width: 130px; text-align: right; }
//     .tax-sub { font-size: 11px; color: #475569; margin-top: 2px; }
//     .spacer-row td { height: 14px; }
//     .total-row td { font-weight: bold; }
//     .total-cell { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 2px !important; }
//     .date-line { margin-top: 22px; margin-bottom: 18px; }
//     table.signatures { width: 100%; border-collapse: collapse; margin-top: 20px; }
//     table.signatures td { width: 33.33%; }
//     .sig-left { text-align: left; }
//     .sig-center { text-align: center; }
//     .sig-right { text-align: right; }
//     .sig-name { font-weight: bold; padding-top: 64px; }
//   </style>
// </head>
// <body>
//   <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>

//   <div class="title-block">
//     <div class="report-title">ANGGARAN DANA</div>
//     <div class="kbd-no">No. ${escapeHtml(data.kbdNo)}</div>
//   </div>

//   <div class="divider"></div>

//   <div class="section-label">${escapeHtml(labels.purpose)}</div>

//   <table class="items">
//     <tbody>
//       ${rowsHtml}
//       <tr class="spacer-row">
//         <td colspan="4"></td>
//       </tr>
//       <tr class="total-row">
//         <td colspan="2"></td>
//         <td class="col-rp total-cell">Rp</td>
//         <td class="col-amt total-cell">${Math.round(
//           Number(data.total ?? 0)
//         ).toLocaleString("id-ID")}</td>
//       </tr>
//     </tbody>
//   </table>

//   <div class="date-line">Surabaya, ${escapeHtml(data.dateStr)}</div>

//   <table class="signatures">
//     <tbody>
//       <tr>
//         <td class="sig-left">${escapeHtml(labels.preparedBy)}</td>
//         <td class="sig-center">${escapeHtml(labels.financeBy)}</td>
//         <td class="sig-right">${escapeHtml(labels.acknowledgedBy)}</td>
//       </tr>
//       <tr>
//         <td class="sig-left sig-name">${escapeHtml(data.creatorName)}</td>
//         <td class="sig-center sig-name">Melisa</td>
//         <td class="sig-right sig-name">Reynold Tomy Harijanto</td>
//       </tr>
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printKbdDirect = (data: KbdPrintData, labels: KbdPrintLabels) => {
//   const html = buildKbdHtml(data, labels);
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
//   document.title = `KBD - ${data.kbdNo}`;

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

// export default function ExpensesPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string | null) =>
//       s ? new Date(s).toLocaleDateString(dateLocale) : "-",
//     [dateLocale]
//   );

//   const getStatusLabel = useCallback(
//     (exp: ExpenseRow) =>
//       isExpensePaid(exp)
//         ? t("expenses.statusPaid")
//         : t("expenses.statusUnpaid"),
//     [t]
//   );

//   const colLabels = useMemo<Record<ExpSortCol, string>>(
//     () => ({
//       date: t("expenses.colDate"),
//       kbd_no: t("expenses.colKbdNo"),
//       description: t("expenses.colDescription"),
//       status: t("expenses.colStatus"),
//       amount: t("expenses.colAmount"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<ExpenseCache | null>(
//     readSwrCache<ExpenseCache>(buildCacheKey("", ""))
//   );

//   const [expenses, setExpenses] = useState<ExpenseRow[]>(
//     () => initialCacheRef.current?.expenses ?? []
//   );
//   const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.expenseAccounts ?? []
//   );
//   const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
//     () => initialCacheRef.current?.paymentAccounts ?? []
//   );
//   const [selectedIds, setSelectedIds] = useState<number[]>([]);

//   // Filter Periode Backend + Filter Status Cepat
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [statusFilter, setStatusFilter] = useState<
//     "" | "Belum Dibayar" | "Lunas"
//   >("");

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
//   } = useTableColumnControls<ExpTextCol, ExpSortCol>(EXP_TEXT_COLS);

//   // UI state
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [exporting, setExporting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Tahap 1: Create / Edit Expense (Debit Biaya)
//   const [showExpModal, setShowExpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [editingIsPaid, setEditingIsPaid] = useState(false);
//   const [formDate, setFormDate] = useState(todayStr());
//   const [formKbdNo, setFormKbdNo] = useState("");
//   const [formRefNo, setFormRefNo] = useState("");
//   const [formAccountCode, setFormAccountCode] = useState("");
//   const [formPaymentCode, setFormPaymentCode] = useState("");
//   const [formPaidAt, setFormPaidAt] = useState(todayStr());
//   const [formAmount, setFormAmount] = useState<number>(0);
//   const [formPpn, setFormPpn] = useState<number>(0);
//   const [formPph, setFormPph] = useState<number>(0);
//   const [formDescription, setFormDescription] = useState("");

//   // Modal Tahap 2 (Satuan): Pembayaran 1 Biaya
//   const [payTarget, setPayTarget] = useState<ExpenseRow | null>(null);
//   const [payAccountCode, setPayAccountCode] = useState("");
//   const [payDate, setPayDate] = useState(todayStr());
//   const [paying, setPaying] = useState(false);

//   // Modal Tahap 2 (Massal per KBD): Pembayaran 1 Nomor KBD Sekaligus
//   const [payKbdTarget, setPayKbdTarget] = useState<KbdGroupSummary | null>(
//     null
//   );
//   const [payKbdAccountCode, setPayKbdAccountCode] = useState("");
//   const [payKbdDate, setPayKbdDate] = useState(todayStr());
//   const [payingKbd, setPayingKbd] = useState(false);

//   // Modal Quick Account CoA
//   const [showAccModal, setShowAccModal] = useState(false);
//   const [accCode, setAccCode] = useState("");
//   const [accName, setAccName] = useState("");
//   const [accIsHeader, setAccIsHeader] = useState(false);
//   const [accNormalBalance, setAccNormalBalance] = useState("D");
//   const [accLevel, setAccLevel] = useState(1);
//   const [savingAcc, setSavingAcc] = useState(false);

//   const fetchExpenses = useCallback(
//     async (sDate = "", eDate = "", forceRefresh = false) => {
//       const key = buildCacheKey(sDate, eDate);
//       const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

//       if (cached) {
//         setExpenses(cached.expenses);
//         setExpenseAccounts(cached.expenseAccounts);
//         setPaymentAccounts(cached.paymentAccounts);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       try {
//         const params: Record<string, string | number> = {};
//         if (sDate) params.start_date = sDate;
//         if (eDate) params.end_date = eDate;
//         if (forceRefresh) params.refresh = 1;

//         const res = await api.get("/expenses", { params });
//         const d = res.data?.data;
//         const fresh: ExpenseCache = {
//           expenses: d?.expenses ?? [],
//           expenseAccounts: d?.expenseAccounts ?? [],
//           paymentAccounts: d?.paymentAccounts ?? [],
//         };

//         setExpenses(fresh.expenses);
//         setExpenseAccounts(fresh.expenseAccounts);
//         setPaymentAccounts(fresh.paymentAccounts);
//         setSelectedIds((prev) =>
//           prev.filter((id) => fresh.expenses.some((e) => e.id === id))
//         );
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("expenses.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchExpenses("", "", false);
//   }, [fetchExpenses]);

//   useEffect(() => {
//     const handleUpdated = () => fetchExpenses(startDate, endDate, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchExpenses, startDate, endDate]);

//   // Pengelompokan biaya berdasarkan No. KBD untuk tombol "Bayar per KBD" & autocomplete
//   const { kbdMap, unpaidKbdGroups, existingKbdList } = useMemo(() => {
//     const map = new Map<string, KbdGroupSummary>();

//     for (const exp of expenses) {
//       const kbd = (exp.kbd_no || "").trim();
//       if (!kbd) continue;

//       let group = map.get(kbd);
//       if (!group) {
//         group = { kbdNo: kbd, unpaidItems: [], unpaidTotal: 0, totalItems: 0 };
//         map.set(kbd, group);
//       }

//       group.totalItems += 1;
//       if (!isExpensePaid(exp)) {
//         group.unpaidItems.push(exp);
//         group.unpaidTotal += calcExpenseNet(exp);
//       }
//     }

//     const unpaidGroups = Array.from(map.values()).filter(
//       (g) => g.unpaidItems.length > 0
//     );
//     const allKbdNumbers = Array.from(map.keys());

//     return {
//       kbdMap: map,
//       unpaidKbdGroups: unpaidGroups,
//       existingKbdList: allKbdNumbers,
//     };
//   }, [expenses]);

//   const extractTextCol = useCallback(
//     (exp: ExpenseRow, col: ExpTextCol): string => {
//       switch (col) {
//         case "kbd_no":
//           return exp.kbd_no || "";
//         case "description":
//           return exp.description || "";
//         case "status":
//           return getStatusLabel(exp);
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(expenses, EXP_TEXT_COLS, extractTextCol),
//     [expenses, extractTextCol]
//   );

//   // Real-time 0ms Client-Side Filtering & Sorting
//   const displayedExpenses = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = expenses.filter((exp) => {
//       const paid = isExpensePaid(exp);
//       const statusText = getStatusLabel(exp);

//       if (statusFilter === "Lunas" && !paid) return false;
//       if (statusFilter === "Belum Dibayar" && paid) return false;

//       if (q !== "") {
//         const haystack = [
//           exp.kbd_no || "",
//           exp.description || "",
//           exp.reference_no || "",
//           exp.account_code || "",
//           exp.account?.name || "",
//           exp.payment_code || "",
//           exp.payment_account?.name || "",
//           statusText,
//           formatDate(exp.date),
//           formatDate(exp.paid_at),
//           String(exp.amount ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(exp.kbd_no, columnFilters.kbd_no)) {
//         return false;
//       }

//       if (!matchesTextColumnFilter(statusText, columnFilters.status)) {
//         return false;
//       }

//       const descFilter = columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         const combinedDesc = `${exp.description || ""} ${
//           exp.reference_no || ""
//         }`.toLowerCase();
//         if (
//           descFilter.text.trim() &&
//           !combinedDesc.includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(exp.description, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.date, b.date);
//       } else if (key === "amount") {
//         cmp = Number(a.amount ?? 0) - Number(b.amount ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     expenses,
//     search,
//     statusFilter,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//   ]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" ||
//     statusFilter !== "" ||
//     hasActiveColumnFilters ||
//     sortConfig !== null;

//   const resetTableFilters = () => {
//     setSearch("");
//     setStatusFilter("");
//     resetAllColumnControls();
//   };

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     setSelectedIds([]);
//     fetchExpenses(startDate, endDate, false);
//   };

//   const handleResetFilter = () => {
//     setStartDate("");
//     setEndDate("");
//     setSelectedIds([]);
//     fetchExpenses("", "", false);
//   };

//   // Checkbox selection (mengikuti baris yang sedang tampil)
//   const isAllChecked =
//     displayedExpenses.length > 0 &&
//     displayedExpenses.every((e) => selectedIds.includes(e.id));

//   const toggleAll = (checked: boolean) => {
//     if (checked) {
//       const visibleIds = displayedExpenses.map((e) => e.id);
//       setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
//     } else {
//       const visibleSet = new Set(displayedExpenses.map((e) => e.id));
//       setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
//     }
//   };

//   const toggleOne = (id: number) => {
//     setSelectedIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   // Export KBD (CSV atau Print PDF langsung — Sinkron No. KBD ke seluruh item terpilih)
//   const handleExportKbd = async (format: "csv" | "print") => {
//     if (exporting) return;
//     if (selectedIds.length === 0) {
//       setFeedback({
//         type: "error",
//         msg: t("expenses.errSelectMinOne"),
//       });
//       return;
//     }

//     setExporting(true);
//     setFeedback(null);
//     const idsParam = selectedIds.join(",");

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${todayStr()}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//         clearSwrCacheByPrefix(CACHE_PREFIX);
//         await fetchExpenses(startDate, endDate, true);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { ids: idsParam, format: "json" },
//         });
//         const d: KbdPrintData | undefined = res.data?.data;
//         if (d) {
//           // Segera perbarui No. KBD pada semua baris terpilih di layar sebelum dialog print muncul
//           const selectedSet = new Set(selectedIds);
//           setExpenses((prev) =>
//             prev.map((row) =>
//               selectedSet.has(row.id) ? { ...row, kbd_no: d.kbdNo } : row
//             )
//           );
//           clearSwrCacheByPrefix(CACHE_PREFIX);
//           await fetchExpenses(startDate, endDate, true);

//           printKbdDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             purpose: t("expenses.printPurpose"),
//             preparedBy: t("expenses.printPreparedBy"),
//             financeBy: t("expenses.printFinanceBy"),
//             acknowledgedBy: t("expenses.printAcknowledgedBy"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // Cetak ulang PDF atau Unduh CSV 1 No. KBD secara langsung (1 klik tanpa centang)
//   const handleExportSingleKbd = async (
//     kbdNo: string,
//     format: "csv" | "print"
//   ) => {
//     const trimmed = kbdNo.trim();
//     if (!trimmed || exporting) return;

//     setExporting(true);
//     setFeedback(null);

//     try {
//       if (format === "csv") {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { kbd_no: trimmed, format: "csv" },
//           responseType: "blob",
//         });
//         const safeName = trimmed.replace(/\//g, "-");
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `KBD_${safeName}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get("/expenses/export-kbd", {
//           params: { kbd_no: trimmed, format: "json" },
//         });
//         const d: KbdPrintData | undefined = res.data?.data;
//         if (d) {
//           printKbdDirect(d, {
//             lang: locale === "en" ? "en" : "id",
//             purpose: t("expenses.printPurpose"),
//             preparedBy: t("expenses.printPreparedBy"),
//             financeBy: t("expenses.printFinanceBy"),
//             acknowledgedBy: t("expenses.printAcknowledgedBy"),
//           });
//         }
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errExport")),
//       });
//     } finally {
//       setExporting(false);
//     }
//   };

//   // Open Create / Edit Modal
//   const openCreateModal = () => {
//     setEditingId(null);
//     setEditingIsPaid(false);
//     setFormDate(todayStr());
//     setFormKbdNo("");
//     setFormRefNo("");
//     setFormAccountCode("");
//     setFormPaymentCode("");
//     setFormPaidAt(todayStr());
//     setFormAmount(0);
//     setFormPpn(0);
//     setFormPph(0);
//     setFormDescription("");
//     setShowExpModal(true);
//   };

//   const openEditModal = (exp: ExpenseRow) => {
//     const paid = isExpensePaid(exp);
//     setEditingId(exp.id);
//     setEditingIsPaid(paid);
//     setFormDate(exp.date.split("T")[0]);
//     setFormKbdNo(exp.kbd_no || "");
//     setFormRefNo(exp.reference_no || "");
//     setFormAccountCode(exp.account_code);
//     setFormPaymentCode(exp.payment_code || "");
//     setFormPaidAt((exp.paid_at || exp.date).split("T")[0]);
//     setFormAmount(Math.floor(Number(exp.amount) || 0));
//     setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
//     setFormPph(Math.floor(Number(exp.pph_amount) || 0));
//     setFormDescription(exp.description);
//     setShowExpModal(true);
//   };

//   const openPayModal = (exp: ExpenseRow) => {
//     setPayTarget(exp);
//     setPayDate(todayStr());
//     setPayAccountCode(paymentAccounts[0]?.code || "");
//   };

//   const openPayKbdModal = (group: KbdGroupSummary) => {
//     setPayKbdTarget(group);
//     setPayKbdDate(todayStr());
//     setPayKbdAccountCode(paymentAccounts[0]?.code || "");
//   };

//   const handleSaveExpense = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload: Record<string, unknown> = {
//       date: formDate,
//       kbd_no: formKbdNo.trim() || null,
//       reference_no: formRefNo.trim() || null,
//       account_code: formAccountCode,
//       amount: formAmount,
//       ppn_amount: formPpn || 0,
//       pph_amount: formPph || 0,
//       description: formDescription.trim(),
//     };

//     if (editingId && editingIsPaid) {
//       payload.payment_code = formPaymentCode || null;
//       payload.paid_at = formPaidAt || formDate;
//     }

//     try {
//       const res = editingId
//         ? await api.put(`/expenses/${editingId}`, payload)
//         : await api.post("/expenses", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.saveSuccess"),
//       });
//       setShowExpModal(false);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Tahap 2 (Satuan): Proses Pembayaran 1 Biaya
//   const handleConfirmPayment = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!payTarget || !payAccountCode) return;

//     setPaying(true);
//     setFeedback(null);
//     try {
//       const res = await api.post(`/expenses/${payTarget.id}/pay`, {
//         payment_code: payAccountCode,
//         paid_at: payDate,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.paySuccess"),
//       });
//       setPayTarget(null);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errPay")),
//       });
//     } finally {
//       setPaying(false);
//     }
//   };

//   // Tahap 2 (Massal per KBD): Proses Pembayaran Semua Item dalam 1 No. KBD
//   const handleConfirmPayKbd = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!payKbdTarget || !payKbdAccountCode) return;

//     setPayingKbd(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/expenses/pay-kbd", {
//         kbd_no: payKbdTarget.kbdNo,
//         payment_code: payKbdAccountCode,
//         paid_at: payKbdDate,
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.payKbdSuccess"),
//       });
//       setPayKbdTarget(null);
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       await fetchExpenses(startDate, endDate, true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errPay")),
//       });
//     } finally {
//       setPayingKbd(false);
//     }
//   };

//   // Optimistic Delete
//   const handleDeleteExpense = async (id: number) => {
//     if (!window.confirm(t("expenses.confirmDelete"))) return;

//     const prevExpenses = expenses;
//     const nextExpenses = expenses.filter((e) => e.id !== id);
//     const currentKey = buildCacheKey(startDate, endDate);

//     setExpenses(nextExpenses);
//     setSelectedIds((prev) => prev.filter((item) => item !== id));
//     writeSwrCache(currentKey, {
//       expenses: nextExpenses,
//       expenseAccounts,
//       paymentAccounts,
//     });

//     try {
//       const res = await api.delete(`/expenses/${id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("expenses.deleteSuccess"),
//       });
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       clearSwrCacheByPrefix("bmp_journals_");
//       writeSwrCache(currentKey, {
//         expenses: nextExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setExpenses(prevExpenses);
//       writeSwrCache(currentKey, {
//         expenses: prevExpenses,
//         expenseAccounts,
//         paymentAccounts,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errDelete")),
//       });
//     }
//   };

//   // Quick Add Account CoA
//   const handleSaveQuickAccount = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingAcc(true);
//     try {
//       const res = await api.post("/accounts", {
//         code: accCode.trim(),
//         name: accName.trim(),
//         is_header: accIsHeader ? 1 : 0,
//         normal_balance: accNormalBalance,
//         level: accLevel,
//       });

//       const created: AccountOption | undefined =
//         res.data?.account ?? res.data?.data;

//       if (created?.code) {
//         if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
//           setExpenseAccounts((prev) => [...prev, created]);
//           setFormAccountCode(created.code);
//         } else {
//           setPaymentAccounts((prev) => [...prev, created]);
//           if (payKbdTarget) {
//             setPayKbdAccountCode(created.code);
//           } else if (payTarget) {
//             setPayAccountCode(created.code);
//           } else {
//             setFormPaymentCode(created.code);
//           }
//         }
//       }

//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       setShowAccModal(false);
//       setAccCode("");
//       setAccName("");
//       setAccIsHeader(false);
//       setFeedback({
//         type: "success",
//         msg: t("expenses.accSaveSuccess"),
//       });
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("expenses.errAccSave")),
//       });
//     } finally {
//       setSavingAcc(false);
//     }
//   };

//   const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);
//   const payTargetNet = payTarget ? calcExpenseNet(payTarget) : 0;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
//       {/* FEEDBACK BANNER */}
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
//             {t("expenses.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("expenses.subtitle")}
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
//           {/* DROPDOWN EKSPOR KBD (TUNGGAL: ANGGARAN DANA) */}
//           <div className="relative group z-20 flex-1 sm:flex-none">
//             <button
//               type="button"
//               disabled={exporting}
//               className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" />{" "}
//               {exporting
//                 ? t("expenses.preparing")
//                 : t("expenses.exportSelected")}
//               {selectedIds.length > 0 && (
//                 <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
//                   {selectedIds.length}
//                 </span>
//               )}
//               <ChevronDown className="w-4 h-4" />
//             </button>
//             <div className="absolute right-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//               <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//                 <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-500 dark:text-slate-300 uppercase">
//                   {t("expenses.kbdTitle")}
//                 </div>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("csv")}
//                   className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 transition-colors"
//                 >
//                   {t("expenses.downloadCsv")}
//                 </button>
//                 <button
//                   type="button"
//                   disabled={exporting}
//                   onClick={() => handleExportKbd("print")}
//                   className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
//                 >
//                   {t("expenses.printPdf")}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> {t("expenses.addBtn")}
//           </button>
//         </div>
//       </div>

//       {/* PANEL CEPAT: BAYAR SEMUA ITEM PER NO. KBD SEKALIGUS */}
//       {/* {!loading && unpaidKbdGroups.length > 0 && (
//         <div className="bg-emerald-50/70 dark:bg-emerald-900/15 border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-4 space-y-2.5 transition-colors">
//           <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
//             <Layers className="w-4 h-4" />
//             <span>{t("expenses.payKbdBannerTitle")}</span>
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {unpaidKbdGroups.map((group) => (
//               <button
//                 key={group.kbdNo}
//                 type="button"
//                 onClick={() => openPayKbdModal(group)}
//                 className="bg-white dark:bg-slate-800 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-slate-800 dark:text-slate-100 hover:text-white border border-emerald-300 dark:border-emerald-700 rounded-lg px-3 py-2 text-xs font-semibold shadow-sm transition-all flex items-center gap-2.5 group"
//               >
//                 <span className="font-mono font-bold text-orange-700 dark:text-orange-400 group-hover:text-white">
//                   {group.kbdNo}
//                 </span>
//                 <span className="text-slate-500 dark:text-slate-400 group-hover:text-emerald-100">
//                   ({group.unpaidItems.length} item •{" "}
//                   {formatRp(group.unpaidTotal)})
//                 </span>
//                 <span className="inline-flex items-center gap-1 bg-emerald-600 group-hover:bg-white text-white group-hover:text-emerald-700 px-2 py-0.5 rounded font-bold">
//                   <Wallet className="w-3 h-3" /> {t("expenses.payKbdBtn")}
//                 </span>
//               </button>
//             ))}
//           </div>
//         </div>
//       )} */}

//       {/* PANEL CEPAT: CETAK & BAYAR PER NO. KBD SEKALIGUS */}
//       {!loading && unpaidKbdGroups.length > 0 && (
//         <div className="bg-emerald-50/70 dark:bg-emerald-900/15 border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-4 space-y-2.5 transition-colors">
//           <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
//             <Layers className="w-4 h-4" />
//             <span>{t("expenses.payKbdBannerTitle")}</span>
//           </div>
//           <div className="flex flex-wrap gap-2">
//             {unpaidKbdGroups.map((group) => (
//               <div
//                 key={group.kbdNo}
//                 className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-emerald-300 dark:border-emerald-700 rounded-lg px-3 py-2 text-xs font-semibold shadow-sm flex flex-wrap items-center gap-2"
//               >
//                 <span className="font-mono font-bold text-orange-700 dark:text-orange-400">
//                   {group.kbdNo}
//                 </span>
//                 <span className="text-slate-500 dark:text-slate-400">
//                   ({group.unpaidItems.length} item •{" "}
//                   {formatRp(group.unpaidTotal)})
//                 </span>
//                 <div className="flex items-center gap-1 ml-1">
//                   <button
//                     type="button"
//                     disabled={exporting}
//                     onClick={() => handleExportSingleKbd(group.kbdNo, "print")}
//                     title={t("expenses.reprintPdfTitle", { kbd: group.kbdNo })}
//                     className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-700 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-slate-700 dark:text-slate-200 hover:text-white disabled:opacity-50 px-2 py-1 rounded font-bold transition-colors"
//                   >
//                     <Printer className="w-3 h-3" /> PDF
//                   </button>
//                   <button
//                     type="button"
//                     disabled={exporting}
//                     onClick={() => handleExportSingleKbd(group.kbdNo, "csv")}
//                     title={t("expenses.downloadCsvKbdTitle", {
//                       kbd: group.kbdNo,
//                     })}
//                     className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-700 hover:bg-blue-600 dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 hover:text-white disabled:opacity-50 px-2 py-1 rounded font-bold transition-colors"
//                   >
//                     <Download className="w-3 h-3" /> CSV
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => openPayKbdModal(group)}
//                     className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded font-bold transition-colors"
//                   >
//                     <Wallet className="w-3 h-3" /> {t("expenses.payKbdBtn")}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* FILTER TANGGAL + STATUS + LIVE SEARCH 0ms */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
//         >
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
//               {t("expenses.periodLabel")}
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//             <span className="text-slate-400 dark:text-slate-500 font-bold">
//               -
//             </span>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
//             />
//           </div>
//           <div className="flex items-center gap-2 w-full sm:w-auto">
//             <button
//               type="submit"
//               className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
//             >
//               <Filter className="w-4 h-4" /> {t("expenses.filterBtn")}
//             </button>
//             {(startDate || endDate) && (
//               <button
//                 type="button"
//                 onClick={handleResetFilter}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
//                 title={t("expenses.clearPeriodTitle")}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </form>

//         {/* Search Bar Real-Time 0ms + Status Filter */}
//         <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
//           <div className="flex flex-col sm:flex-row items-center gap-3">
//             <select
//               value={statusFilter}
//               onChange={(e) =>
//                 setStatusFilter(
//                   e.target.value as "" | "Belum Dibayar" | "Lunas"
//                 )
//               }
//               className="w-full sm:w-52 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-orange-500"
//             >
//               <option value="">{t("expenses.filterAllStatus")}</option>
//               <option value="Belum Dibayar">
//                 {t("expenses.statusUnpaid")}
//               </option>
//               <option value="Lunas">{t("expenses.statusPaid")}</option>
//             </select>

//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder={t("expenses.searchPlaceholder")}
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
//               />
//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>

//             {hasAnyTableFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={resetTableFilters}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> {t("expenses.resetFilter")}
//               </button>
//             )}
//           </div>

//           {!loading && (
//             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//               <span>
//                 {t("expenses.showingCount", {
//                   shown: displayedExpenses.length,
//                   total: expenses.length,
//                 })}
//               </span>

//               {hasAnyTableFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5">
//                   {EXP_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("expenses.startsWith")} "${f.firstLetter}"`}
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
//                       {t("expenses.sortPrefix")} {colLabels[sortConfig.key]} (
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
//       </div>

//       {/* TABEL DAFTAR BIAYA */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1060px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
//               <tr>
//                 <th className="p-4 w-12 text-center">
//                   <input
//                     type="checkbox"
//                     checked={isAllChecked}
//                     onChange={(e) => toggleAll(e.target.checked)}
//                     disabled={loading || displayedExpenses.length === 0}
//                     className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
//                   />
//                 </th>
//                 <th className="p-4 w-32">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-52">
//                   <TextColumnHeader
//                     label={colLabels.kbd_no}
//                     colKey="kbd_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.kbd_no}
//                     isOpen={openFilterCol?.key === "kbd_no"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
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
//                 <th className="p-4 text-center w-48">
//                   <TextColumnHeader
//                     label={colLabels.status}
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-44">
//                   <NumericColumnHeader
//                     label={colLabels.amount}
//                     colKey="amount"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center w-44">
//                   {t("expenses.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4 text-center">
//                       <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-60" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-32 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedExpenses.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? t("expenses.emptyFiltered")
//                       : t("expenses.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedExpenses.map((exp) => {
//                   const ppn = Number(exp.ppn_amount ?? 0);
//                   const pph = Number(exp.pph_amount ?? 0);
//                   const net = Number(exp.amount) + ppn - pph;
//                   const paid = isExpensePaid(exp);
//                   const isSelected = selectedIds.includes(exp.id);
//                   const trimmedKbd = (exp.kbd_no || "").trim();
//                   const kbdGroup = trimmedKbd ? kbdMap.get(trimmedKbd) : undefined;

//                   return (
//                     <tr
//                       key={exp.id}
//                       className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
//                         isSelected
//                           ? "bg-orange-50/40 dark:bg-orange-900/15"
//                           : ""
//                       }`}
//                     >
//                       <td className="p-4 text-center">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => toggleOne(exp.id)}
//                           className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
//                         />
//                       </td>
//                       <td className="p-4 text-sm text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                         {formatDate(exp.date)}
//                       </td>
//                       {/* <td className="p-4 text-sm whitespace-nowrap">
//                         <div className="font-bold text-orange-700 dark:text-orange-400">
//                           {trimmedKbd || "-"}
//                         </div>
//                         {!paid && kbdGroup && kbdGroup.unpaidItems.length > 1 && (
//                           <button
//                             type="button"
//                             onClick={() => openPayKbdModal(kbdGroup)}
//                             className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded transition-colors"
//                           >
//                             <Layers className="w-3 h-3" />
//                             {t("expenses.payKbdBtn")} ({kbdGroup.unpaidItems.length})
//                           </button>
//                         )}
//                       </td> */}
//                       <td className="p-4 text-sm whitespace-nowrap">
//                         <div className="font-bold text-orange-700 dark:text-orange-400">
//                           {trimmedKbd || "-"}
//                         </div>
//                         {trimmedKbd && (
//                           <div className="mt-1.5 flex flex-wrap items-center gap-1">
//                             <button
//                               type="button"
//                               disabled={exporting}
//                               onClick={() =>
//                                 handleExportSingleKbd(trimmedKbd, "print")
//                               }
//                               title={t("expenses.reprintPdfTitle", {
//                                 kbd: trimmedKbd,
//                               })}
//                               className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 disabled:opacity-50 px-1.5 py-0.5 rounded transition-colors"
//                             >
//                               <Printer className="w-3 h-3" /> PDF
//                             </button>
//                             <button
//                               type="button"
//                               disabled={exporting}
//                               onClick={() =>
//                                 handleExportSingleKbd(trimmedKbd, "csv")
//                               }
//                               title={t("expenses.downloadCsvKbdTitle", {
//                                 kbd: trimmedKbd,
//                               })}
//                               className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 disabled:opacity-50 px-1.5 py-0.5 rounded transition-colors"
//                             >
//                               <Download className="w-3 h-3" /> CSV
//                             </button>
//                             {!paid &&
//                               kbdGroup &&
//                               kbdGroup.unpaidItems.length > 1 && (
//                                 <button
//                                   type="button"
//                                   onClick={() => openPayKbdModal(kbdGroup)}
//                                   className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800 px-1.5 py-0.5 rounded transition-colors"
//                                 >
//                                   <Layers className="w-3 h-3" />
//                                   {t("expenses.payKbdBtn")} (
//                                   {kbdGroup.unpaidItems.length})
//                                 </button>
//                               )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
//                         <div>{exp.description}</div>
//                         <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-slate-400 dark:text-slate-500">
//                           {exp.account && (
//                             <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
//                               [{exp.account.code}] {exp.account.name}
//                             </span>
//                           )}
//                           {exp.reference_no && (
//                             <span>• {exp.reference_no}</span>
//                           )}
//                         </div>
//                         {(ppn > 0 || pph > 0) && (
//                           <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
//                             {ppn > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
//                                 +PPN: {formatRp(ppn)}
//                               </span>
//                             )}
//                             {pph > 0 && (
//                               <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
//                                 -PPh: {formatRp(pph)}
//                               </span>
//                             )}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         {paid ? (
//                           <div className="flex flex-col items-center gap-1">
//                             <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                               <CheckCircle className="w-3.5 h-3.5" />{" "}
//                               {t("expenses.statusPaid")}
//                             </span>
//                             {(exp.payment_account?.name || exp.paid_at) && (
//                               <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
//                                 {exp.payment_account?.name || exp.payment_code}
//                                 {exp.paid_at ? ` (${formatDate(exp.paid_at)})` : ""}
//                               </span>
//                             )}
//                           </div>
//                         ) : (
//                           <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
//                             <Clock className="w-3.5 h-3.5" />{" "}
//                             {t("expenses.statusUnpaid")}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right whitespace-nowrap">
//                         <div>{formatRp(exp.amount)}</div>
//                         {(ppn > 0 || pph > 0) && (
//                           <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
//                             {t("expenses.netLabel")} {formatRp(net)}
//                           </span>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           {!paid && (
//                             <button
//                               type="button"
//                               onClick={() => openPayModal(exp)}
//                               className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-colors"
//                               title={t("expenses.payTitle")}
//                             >
//                               <Wallet className="w-3.5 h-3.5" />{" "}
//                               {t("expenses.payBtn")}
//                             </button>
//                           )}
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(exp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title={t("expenses.editTitle")}
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteExpense(exp.id)}
//                             className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
//                             title={t("expenses.deleteTitle")}
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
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

//       {/* MODAL TAHAP 1: FORM CATAT / EDIT BIAYA (DEBIT BEBAN) */}
//       {showExpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowExpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? t("expenses.modalEditTitle")
//                   : t("expenses.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowExpModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSaveExpense}
//               className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
//             >
//               {!editingIsPaid && (
//                 <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-800 dark:text-amber-300 font-semibold flex items-start gap-2">
//                   <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
//                   <span>{t("expenses.accrualNote")}</span>
//                 </div>
//               )}

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={formDate}
//                     onChange={(e) => setFormDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelKbdNo")}
//                   </label>
//                   <input
//                     type="text"
//                     list="existing-kbd-options"
//                     value={formKbdNo}
//                     onChange={(e) => setFormKbdNo(e.target.value)}
//                     placeholder={t("expenses.kbdNoPlaceholder")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                   />
//                   <datalist id="existing-kbd-options">
//                     {existingKbdList.map((kbd) => (
//                       <option key={kbd} value={kbd} />
//                     ))}
//                   </datalist>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelRefNo")}
//                   </label>
//                   <input
//                     type="text"
//                     value={formRefNo}
//                     onChange={(e) => setFormRefNo(e.target.value)}
//                     placeholder={t("expenses.refNoPlaceholder")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     {t("expenses.labelJournal")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
//                   </button>
//                 </div>

//                 <div className="space-y-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
//                   <div>
//                     <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
//                       {t("expenses.labelExpenseAcc")}
//                     </label>
//                     <select
//                       required
//                       value={formAccountCode}
//                       onChange={(e) => setFormAccountCode(e.target.value)}
//                       className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                     >
//                       <option value="" disabled>
//                         {t("expenses.selectExpensePlaceholder")}
//                       </option>
//                       {expenseAccounts.map((a) => (
//                         <option key={a.code} value={a.code}>
//                           [{a.code}] {a.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Hanya tampil saat mengedit biaya yang sudah Lunas */}
//                   {editingId && editingIsPaid && (
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-orange-200/70 dark:border-orange-800/40">
//                       <div>
//                         <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                           {t("expenses.labelPaymentAcc")}
//                         </label>
//                         <select
//                           required
//                           value={formPaymentCode}
//                           onChange={(e) => setFormPaymentCode(e.target.value)}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
//                         >
//                           <option value="" disabled>
//                             {t("expenses.selectPaymentPlaceholder")}
//                           </option>
//                           {paymentAccounts.map((a) => (
//                             <option key={a.code} value={a.code}>
//                               [{a.code}] {a.name}
//                             </option>
//                           ))}
//                         </select>
//                       </div>
//                       <div>
//                         <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                           {t("expenses.payDateLabel")}
//                         </label>
//                         <input
//                           type="date"
//                           required
//                           value={formPaidAt}
//                           onChange={(e) => setFormPaidAt(e.target.value)}
//                           className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm dark:[color-scheme:dark]"
//                         />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelDpp")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={formAmount || ""}
//                     onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
//                     {t("expenses.labelPpn")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPpn || ""}
//                     onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
//                     {t("expenses.labelPph")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={formPph || ""}
//                     onChange={(e) => setFormPph(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
//                   />
//                 </div>
//               </div>

//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
//                 <span className="font-semibold text-slate-600 dark:text-slate-300">
//                   {t("expenses.netOutLabel")}
//                 </span>
//                 <span className="font-black text-orange-700 dark:text-orange-400 text-base">
//                   {formatRp(netKeluarBank)}
//                 </span>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelDescription")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={formDescription}
//                   onChange={(e) => setFormDescription(e.target.value)}
//                   placeholder={t("expenses.descPlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowExpModal(false)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting
//                     ? t("expenses.saving")
//                     : t("expenses.saveAndJournalBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAHAP 2 (SATUAN): PEMBAYARAN 1 BIAYA */}
//       {payTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setPayTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
//                 <Wallet className="w-5 h-5" /> {t("expenses.payModalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setPayTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleConfirmPayment} className="p-6 space-y-4">
//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-1.5 text-sm">
//                 <div className="font-bold text-slate-800 dark:text-white">
//                   {payTarget.description}
//                 </div>
//                 <div className="text-xs text-slate-500 dark:text-slate-400">
//                   {payTarget.kbd_no ? `KBD: ${payTarget.kbd_no} • ` : ""}
//                   {formatDate(payTarget.date)}
//                   {payTarget.account
//                     ? ` • [${payTarget.account.code}] ${payTarget.account.name}`
//                     : ""}
//                 </div>
//                 <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
//                   <span className="text-xs font-bold uppercase text-slate-500">
//                     {t("expenses.netOutLabel")}
//                   </span>
//                   <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
//                     {formatRp(payTargetNet)}
//                   </span>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.payDateLabel")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={payDate}
//                   onChange={(e) => setPayDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-1">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     {t("expenses.labelPaymentAcc")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
//                   </button>
//                 </div>
//                 <select
//                   required
//                   value={payAccountCode}
//                   onChange={(e) => setPayAccountCode(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("expenses.selectPaymentPlaceholder")}
//                   </option>
//                   {paymentAccounts.map((a) => (
//                     <option key={a.code} value={a.code}>
//                       [{a.code}] {a.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setPayTarget(null)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={paying || !payAccountCode}
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />
//                   {paying
//                     ? t("expenses.payProcessing")
//                     : t("expenses.payConfirmBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL TAHAP 2 (MASSAL): PELUNASAN 1 NO. KBD SEKALIGUS */}
//       {payKbdTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setPayKbdTarget(null)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden border-t-4 border-emerald-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <div>
//                 <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
//                   <Layers className="w-5 h-5" /> {t("expenses.payKbdModalTitle")}
//                 </h3>
//                 <p className="text-xs font-mono font-bold text-orange-700 dark:text-orange-400 mt-0.5">
//                   No. {payKbdTarget.kbdNo} •{" "}
//                   {t("expenses.payKbdItemsCount", {
//                     count: payKbdTarget.unpaidItems.length,
//                   })}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setPayKbdTarget(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleConfirmPayKbd}
//               className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
//             >
//               {/* Rincian seluruh item yang akan dilunasi */}
//               <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
//                 <div className="max-h-48 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-700">
//                   {payKbdTarget.unpaidItems.map((item, idx) => (
//                     <div
//                       key={item.id}
//                       className="px-3.5 py-2.5 flex justify-between items-start gap-3 text-xs"
//                     >
//                       <div className="min-w-0">
//                         <div className="font-bold text-slate-800 dark:text-slate-100">
//                           {idx + 1}. {item.description}
//                         </div>
//                         <div className="text-slate-500 dark:text-slate-400 mt-0.5">
//                           {formatDate(item.date)}
//                           {item.account
//                             ? ` • [${item.account.code}] ${item.account.name}`
//                             : ""}
//                         </div>
//                       </div>
//                       <span className="font-bold text-slate-800 dark:text-white shrink-0">
//                         {formatRp(calcExpenseNet(item))}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="px-3.5 py-3 bg-emerald-50/80 dark:bg-emerald-900/25 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
//                   <span className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
//                     {t("expenses.netOutLabel")}
//                   </span>
//                   <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
//                     {formatRp(payKbdTarget.unpaidTotal)}
//                   </span>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.payDateLabel")}
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   value={payKbdDate}
//                   onChange={(e) => setPayKbdDate(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
//                 />
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-1">
//                   <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
//                     {t("expenses.labelPaymentAcc")}
//                   </label>
//                   <button
//                     type="button"
//                     onClick={() => setShowAccModal(true)}
//                     className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
//                   >
//                     <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
//                   </button>
//                 </div>
//                 <select
//                   required
//                   value={payKbdAccountCode}
//                   onChange={(e) => setPayKbdAccountCode(e.target.value)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
//                 >
//                   <option value="" disabled>
//                     {t("expenses.selectPaymentPlaceholder")}
//                   </option>
//                   {paymentAccounts.map((a) => (
//                     <option key={a.code} value={a.code}>
//                       [{a.code}] {a.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setPayKbdTarget(null)}
//                   className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={payingKbd || !payKbdAccountCode}
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <CheckCircle className="w-4 h-4" />
//                   {payingKbd
//                     ? t("expenses.payProcessing")
//                     : t("expenses.payKbdConfirmBtn", {
//                         count: payKbdTarget.unpaidItems.length,
//                       })}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
//       {showAccModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowAccModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="font-bold text-slate-800 dark:text-white">
//                 {t("expenses.quickAccTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAccModal(false)}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelAccCode")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accCode}
//                   onChange={(e) => setAccCode(e.target.value)}
//                   placeholder={t("expenses.accCodePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                   {t("expenses.labelAccName")}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={accName}
//                   onChange={(e) => setAccName(e.target.value)}
//                   placeholder={t("expenses.accNamePlaceholder")}
//                   className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//               <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={accIsHeader}
//                   onChange={(e) => setAccIsHeader(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
//                 />
//                 {t("expenses.labelIsHeader")}
//               </label>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelNormalBalance")}
//                   </label>
//                   <select
//                     value={accNormalBalance}
//                     onChange={(e) => setAccNormalBalance(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   >
//                     <option value="-">{t("expenses.posNeutral")}</option>
//                     <option value="D">{t("expenses.posDebit")}</option>
//                     <option value="K">{t("expenses.posCredit")}</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     {t("expenses.labelIndentLevel")}
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={accLevel}
//                     onChange={(e) => setAccLevel(Number(e.target.value))}
//                     className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowAccModal(false)}
//                   className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
//                 >
//                   {t("expenses.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingAcc}
//                   className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingAcc ? t("expenses.saving") : t("expenses.saveAccBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ExpensePage.tsx
import {
    Fragment,
    useEffect,
    useState,
    useCallback,
    useMemo,
    useRef,
    type FormEvent,
    type ChangeEvent,
} from "react";
import {
    FileText,
    Printer,
    Download,
    Plus,
    Filter,
    X,
    Edit,
    Trash2,
    Save,
    ChevronDown,
    ChevronRight,
    Search,
    RotateCcw,
    Clock,
    CheckCircle,
    Wallet,
    Info,
    Layers,
    Upload,
    Paperclip,
    ExternalLink,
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
};

type ExpenseStatus = "Belum Dibayar" | "Lunas";

type ExpenseRow = {
    id: number;
    date: string;
    kbd_no?: string | null;
    reference_no?: string | null;
    contact_id?: number | null;
    account_code: string;
    payment_code?: string | null;
    status?: ExpenseStatus | string;
    paid_at?: string | null;
    payment_proof?: string | null;
    payment_proof_url?: string | null;
    amount: number;
    ppn_amount?: number;
    pph_amount?: number;
    description: string;
    account?: AccountOption;
    payment_account?: AccountOption;
};

type KbdGroupSummary = {
    kbdNo: string;
    unpaidItems: ExpenseRow[];
    unpaidTotal: number;
    totalItems: number;
};

type ProofUploadTarget =
    | { mode: "single"; expense: ExpenseRow; isReplace: boolean }
    | { mode: "kbd"; kbdNo: string; paidCount: number; isReplace: boolean };

type ViewingProofState = {
    url: string;
    title: string;
    uploadTarget: ProofUploadTarget;
};

type TableEntry =
    | { type: "single"; expense: ExpenseRow }
    | {
        type: "group";
        kbdNo: string;
        items: ExpenseRow[];
        totalAmount: number;
        totalNet: number;
        hasTax: boolean;
        paidCount: number;
        unpaidItems: ExpenseRow[];
        unpaidTotal: number;
        latestDate: string;
        proofUrl: string | null;
    };

type KbdPrintData = {
    expenses: ExpenseRow[];
    kbdNo: string;
    total: number;
    dateStr: string;
    creatorName: string;
    reportTitle: string;
};

type KbdPrintLabels = {
    lang: string;
    purpose: string;
    preparedBy: string;
    financeBy: string;
    acknowledgedBy: string;
};

type ExpenseCache = {
    expenses: ExpenseRow[];
    expenseAccounts: AccountOption[];
    paymentAccounts: AccountOption[];
};

type ExpTextCol = "kbd_no" | "description" | "status";
type ExpSortCol = ExpTextCol | "date" | "amount";

const EXP_TEXT_COLS: readonly ExpTextCol[] = [
    "kbd_no",
    "description",
    "status",
];

const CACHE_PREFIX = "bmp_expenses_v3_";
const buildCacheKey = (sDate: string, eDate: string) =>
    `${CACHE_PREFIX}${sDate || "all"}_${eDate || "all"}`;

const formatRp = (val: number) =>
    `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const todayStr = () => new Date().toISOString().split("T")[0];

const isExpensePaid = (exp: ExpenseRow): boolean =>
    exp.status === "Lunas" || (!exp.status && Boolean(exp.payment_code));

const calcExpenseNet = (exp: ExpenseRow): number =>
    Math.max(
        0,
        Number(exp.amount ?? 0) +
        Number(exp.ppn_amount ?? 0) -
        Number(exp.pph_amount ?? 0)
    );

const isImageUrl = (url?: string | null): boolean => {
    if (!url) return false;
    const clean = url.split("?")[0].toLowerCase();
    return (
        clean.endsWith(".jpg") ||
        clean.endsWith(".jpeg") ||
        clean.endsWith(".png") ||
        clean.endsWith(".webp")
    );
};

const escapeHtml = (str?: string | null): string =>
    String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

const buildKbdHtml = (data: KbdPrintData, labels: KbdPrintLabels): string => {
    const rowsHtml = data.expenses
        .map((exp, idx) => {
            const amount = Number(exp.amount ?? 0);
            const ppn = Number(exp.ppn_amount ?? 0);
            const pph = Number(exp.pph_amount ?? 0);
            const netPaid = amount + ppn - pph;

            let taxDetailHtml = "";
            if (ppn > 0 || pph > 0) {
                const parts: string[] = [`DPP: ${formatRp(amount)}`];
                if (ppn > 0) {
                    parts.push(
                        `<span style="color:#047857;">+ PPN: ${formatRp(ppn)}</span>`
                    );
                }
                if (pph > 0) {
                    parts.push(
                        `<span style="color:#be123c;">- PPh: ${formatRp(pph)}</span>`
                    );
                }
                taxDetailHtml = `<div class="tax-sub">(${parts.join(" | ")})</div>`;
            }

            return `
        <tr>
          <td class="col-no">${idx + 1}</td>
          <td class="col-desc">
            <div>${escapeHtml(exp.description)}</div>
            ${taxDetailHtml}
          </td>
          <td class="col-rp">Rp</td>
          <td class="col-amt">${Math.round(netPaid).toLocaleString("id-ID")}</td>
        </tr>`;
        })
        .join("");

    return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>KBD - ${escapeHtml(data.kbdNo)}</title>
  <style>
    @page { size: A4 portrait; margin: 16mm 18mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #000; margin: 0; padding: 0; line-height: 1.45; }
    .company-name { font-size: 15px; font-weight: bold; margin-bottom: 24px; }
    .title-block { text-align: center; font-weight: bold; margin-bottom: 18px; }
    .report-title { font-size: 15px; }
    .kbd-no { font-size: 13px; margin-top: 4px; }
    .divider { border-top: 1.5px solid #000; margin-bottom: 12px; }
    .section-label { font-weight: bold; margin-bottom: 8px; }
    table.items { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
    table.items td { vertical-align: top; padding: 4px 2px; }
    .col-no { width: 32px; text-align: center; }
    .col-desc { width: 64%; }
    .col-rp { width: 32px; text-align: left; }
    .col-amt { width: 130px; text-align: right; }
    .tax-sub { font-size: 11px; color: #475569; margin-top: 2px; }
    .spacer-row td { height: 14px; }
    .total-row td { font-weight: bold; }
    .total-cell { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 2px !important; }
    .date-line { margin-top: 22px; margin-bottom: 18px; }
    table.signatures { width: 100%; border-collapse: collapse; margin-top: 20px; }
    table.signatures td { width: 33.33%; }
    .sig-left { text-align: left; }
    .sig-center { text-align: center; }
    .sig-right { text-align: right; }
    .sig-name { font-weight: bold; padding-top: 64px; }
  </style>
</head>
<body>
  <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>

  <div class="title-block">
    <div class="report-title">ANGGARAN DANA</div>
    <div class="kbd-no">No. ${escapeHtml(data.kbdNo)}</div>
  </div>

  <div class="divider"></div>

  <div class="section-label">${escapeHtml(labels.purpose)}</div>

  <table class="items">
    <tbody>
      ${rowsHtml}
      <tr class="spacer-row">
        <td colspan="4"></td>
      </tr>
      <tr class="total-row">
        <td colspan="2"></td>
        <td class="col-rp total-cell">Rp</td>
        <td class="col-amt total-cell">${Math.round(
        Number(data.total ?? 0)
    ).toLocaleString("id-ID")}</td>
      </tr>
    </tbody>
  </table>

  <div class="date-line">Surabaya, ${escapeHtml(data.dateStr)}</div>

  <table class="signatures">
    <tbody>
      <tr>
        <td class="sig-left">${escapeHtml(labels.preparedBy)}</td>
        <td class="sig-center">${escapeHtml(labels.financeBy)}</td>
        <td class="sig-right">${escapeHtml(labels.acknowledgedBy)}</td>
      </tr>
      <tr>
        <td class="sig-left sig-name">${escapeHtml(data.creatorName)}</td>
        <td class="sig-center sig-name">Melisa</td>
        <td class="sig-right sig-name">Reynold Tomy Harijanto</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;
};

const printKbdDirect = (data: KbdPrintData, labels: KbdPrintLabels) => {
    const html = buildKbdHtml(data, labels);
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
    document.title = `KBD - ${data.kbdNo}`;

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

export default function ExpensesPage() {
    const { t, locale } = useLanguage();
    const dateLocale = locale === "en" ? "en-US" : "id-ID";

    const formatDate = useCallback(
        (s?: string | null) =>
            s ? new Date(s).toLocaleDateString(dateLocale) : "-",
        [dateLocale]
    );

    const getStatusLabel = useCallback(
        (exp: ExpenseRow) =>
            isExpensePaid(exp)
                ? t("expenses.statusPaid")
                : t("expenses.statusUnpaid"),
        [t]
    );

    const colLabels = useMemo<Record<ExpSortCol, string>>(
        () => ({
            date: t("expenses.colDate"),
            kbd_no: t("expenses.colKbdNo"),
            description: t("expenses.colDescription"),
            status: t("expenses.colStatus"),
            amount: t("expenses.colAmount"),
        }),
        [t]
    );

    const initialCacheRef = useRef<ExpenseCache | null>(
        readSwrCache<ExpenseCache>(buildCacheKey("", ""))
    );

    const [expenses, setExpenses] = useState<ExpenseRow[]>(
        () => initialCacheRef.current?.expenses ?? []
    );
    const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>(
        () => initialCacheRef.current?.expenseAccounts ?? []
    );
    const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>(
        () => initialCacheRef.current?.paymentAccounts ?? []
    );
    const [selectedIds, setSelectedIds] = useState<number[]>([]);

    // State buka/tutup (accordion) per No. KBD — default tertutup ({})
    const [expandedKbds, setExpandedKbds] = useState<Record<string, boolean>>({});

    // Filter Periode Backend + Filter Status Cepat
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [statusFilter, setStatusFilter] = useState<
        "" | "Belum Dibayar" | "Lunas"
    >("");

    // Real-time 0ms Search & Per-Column Filter/Sort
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
    } = useTableColumnControls<ExpTextCol, ExpSortCol>(EXP_TEXT_COLS);

    // UI state
    const [loading, setLoading] = useState<boolean>(
        () => initialCacheRef.current === null
    );
    const [submitting, setSubmitting] = useState(false);
    const [exporting, setExporting] = useState(false);
    const [feedback, setFeedback] = useState<{
        type: "success" | "error";
        msg: string;
    } | null>(null);

    // Modal Tahap 1: Create / Edit Expense (Debit Biaya)
    const [showExpModal, setShowExpModal] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingIsPaid, setEditingIsPaid] = useState(false);
    const [formDate, setFormDate] = useState(todayStr());
    const [formKbdNo, setFormKbdNo] = useState("");
    const [formRefNo, setFormRefNo] = useState("");
    const [formAccountCode, setFormAccountCode] = useState("");
    const [formPaymentCode, setFormPaymentCode] = useState("");
    const [formPaidAt, setFormPaidAt] = useState(todayStr());
    const [formAmount, setFormAmount] = useState<number>(0);
    const [formPpn, setFormPpn] = useState<number>(0);
    const [formPph, setFormPph] = useState<number>(0);
    const [formDescription, setFormDescription] = useState("");

    // Modal Tahap 2 (Satuan): Pembayaran 1 Biaya + Upload Bukti Bayar
    const [payTarget, setPayTarget] = useState<ExpenseRow | null>(null);
    const [payAccountCode, setPayAccountCode] = useState("");
    const [payDate, setPayDate] = useState(todayStr());
    const [payProofFile, setPayProofFile] = useState<File | null>(null);
    const [payProofPreview, setPayProofPreview] = useState<string | null>(null);
    const [paying, setPaying] = useState(false);

    // Modal Tahap 2 (Massal per KBD): Pembayaran 1 Nomor KBD Sekaligus + Upload Bukti Bayar
    const [payKbdTarget, setPayKbdTarget] = useState<KbdGroupSummary | null>(
        null
    );
    const [payKbdAccountCode, setPayKbdAccountCode] = useState("");
    const [payKbdDate, setPayKbdDate] = useState(todayStr());
    const [payKbdProofFile, setPayKbdProofFile] = useState<File | null>(null);
    const [payKbdProofPreview, setPayKbdProofPreview] = useState<string | null>(
        null
    );

    const [payingKbd, setPayingKbd] = useState(false);

    // Modal Pratinjau Bukti Pembayaran
    //   const [viewingProof, setViewingProof] = useState<{
    //     url: string;
    //     title: string;
    //   } | null>(null);

    // Modal Pratinjau Bukti Pembayaran
    const [viewingProof, setViewingProof] = useState<ViewingProofState | null>(
        null
    );

    // Modal Upload / Ganti Bukti Pembayaran Susulan (untuk biaya yang sudah Lunas)
    const [proofUploadTarget, setProofUploadTarget] =
        useState<ProofUploadTarget | null>(null);
    const [lateProofFile, setLateProofFile] = useState<File | null>(null);
    const [lateProofPreview, setLateProofPreview] = useState<string | null>(null);
    const [uploadingLateProof, setUploadingLateProof] = useState(false);

    // Modal Quick Account CoA
    const [showAccModal, setShowAccModal] = useState(false);
    const [accCode, setAccCode] = useState("");
    const [accName, setAccName] = useState("");
    const [accIsHeader, setAccIsHeader] = useState(false);
    const [accNormalBalance, setAccNormalBalance] = useState("D");
    const [accLevel, setAccLevel] = useState(1);
    const [savingAcc, setSavingAcc] = useState(false);

    const fetchExpenses = useCallback(
        async (sDate = "", eDate = "", forceRefresh = false) => {
            const key = buildCacheKey(sDate, eDate);
            const cached = !forceRefresh ? readSwrCache<ExpenseCache>(key) : null;

            if (cached) {
                setExpenses(cached.expenses);
                setExpenseAccounts(cached.expenseAccounts);
                setPaymentAccounts(cached.paymentAccounts);
                setLoading(false);
            } else if (!forceRefresh) {
                setLoading(true);
            }

            try {
                const params: Record<string, string | number> = {};
                if (sDate) params.start_date = sDate;
                if (eDate) params.end_date = eDate;
                if (forceRefresh) params.refresh = 1;

                const res = await api.get("/expenses", { params });
                const d = res.data?.data;
                const fresh: ExpenseCache = {
                    expenses: d?.expenses ?? [],
                    expenseAccounts: d?.expenseAccounts ?? [],
                    paymentAccounts: d?.paymentAccounts ?? [],
                };

                setExpenses(fresh.expenses);
                setExpenseAccounts(fresh.expenseAccounts);
                setPaymentAccounts(fresh.paymentAccounts);
                setSelectedIds((prev) =>
                    prev.filter((id) => fresh.expenses.some((e) => e.id === id))
                );
                writeSwrCache(key, fresh);
            } catch (err) {
                setFeedback({
                    type: "error",
                    msg: extractApiError(err, t("expenses.errLoad")),
                });
            } finally {
                setLoading(false);
            }
        },
        [t]
    );

    useEffect(() => {
        fetchExpenses("", "", false);
    }, [fetchExpenses]);

    useEffect(() => {
        const handleUpdated = () => fetchExpenses(startDate, endDate, true);
        window.addEventListener("finance-updated", handleUpdated);
        return () => window.removeEventListener("finance-updated", handleUpdated);
    }, [fetchExpenses, startDate, endDate]);

    // Cleanup object URL preview saat modal tutup / unmount
    useEffect(() => {
        return () => {
            if (payProofPreview) URL.revokeObjectURL(payProofPreview);
        };
    }, [payProofPreview]);

    useEffect(() => {
        return () => {
            if (payKbdProofPreview) URL.revokeObjectURL(payKbdProofPreview);
        };
    }, [payKbdProofPreview]);

    useEffect(() => {
        return () => {
            if (lateProofPreview) URL.revokeObjectURL(lateProofPreview);
        };
    }, [lateProofPreview]);

    // Pengelompokan biaya berdasarkan No. KBD (seluruh data untuk panel cepat & autocomplete)
    const { kbdMap, unpaidKbdGroups, existingKbdList } = useMemo(() => {
        const map = new Map<string, KbdGroupSummary>();

        for (const exp of expenses) {
            const kbd = (exp.kbd_no || "").trim();
            if (!kbd) continue;

            let group = map.get(kbd);
            if (!group) {
                group = { kbdNo: kbd, unpaidItems: [], unpaidTotal: 0, totalItems: 0 };
                map.set(kbd, group);
            }

            group.totalItems += 1;
            if (!isExpensePaid(exp)) {
                group.unpaidItems.push(exp);
                group.unpaidTotal += calcExpenseNet(exp);
            }
        }

        const unpaidGroups = Array.from(map.values()).filter(
            (g) => g.unpaidItems.length > 0
        );
        const allKbdNumbers = Array.from(map.keys());

        return {
            kbdMap: map,
            unpaidKbdGroups: unpaidGroups,
            existingKbdList: allKbdNumbers,
        };
    }, [expenses]);

    const extractTextCol = useCallback(
        (exp: ExpenseRow, col: ExpTextCol): string => {
            switch (col) {
                case "kbd_no":
                    return exp.kbd_no || "";
                case "description":
                    return exp.description || "";
                case "status":
                    return getStatusLabel(exp);
            }
        },
        [getStatusLabel]
    );

    const availableLetters = useMemo(
        () => collectFirstLetters(expenses, EXP_TEXT_COLS, extractTextCol),
        [expenses, extractTextCol]
    );

    // Real-time 0ms Client-Side Filtering & Sorting
    const displayedExpenses = useMemo(() => {
        const q = search.trim().toLowerCase();

        const filtered = expenses.filter((exp) => {
            const paid = isExpensePaid(exp);
            const statusText = getStatusLabel(exp);

            if (statusFilter === "Lunas" && !paid) return false;
            if (statusFilter === "Belum Dibayar" && paid) return false;

            if (q !== "") {
                const haystack = [
                    exp.kbd_no || "",
                    exp.description || "",
                    exp.reference_no || "",
                    exp.account_code || "",
                    exp.account?.name || "",
                    exp.payment_code || "",
                    exp.payment_account?.name || "",
                    statusText,
                    formatDate(exp.date),
                    formatDate(exp.paid_at),
                    String(exp.amount ?? ""),
                ]
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(q)) return false;
            }

            if (!matchesTextColumnFilter(exp.kbd_no, columnFilters.kbd_no)) {
                return false;
            }

            if (!matchesTextColumnFilter(statusText, columnFilters.status)) {
                return false;
            }

            const descFilter = columnFilters.description;
            if (descFilter.text.trim() || descFilter.firstLetter) {
                const combinedDesc = `${exp.description || ""} ${exp.reference_no || ""
                    }`.toLowerCase();
                if (
                    descFilter.text.trim() &&
                    !combinedDesc.includes(descFilter.text.trim().toLowerCase())
                ) {
                    return false;
                }
                if (
                    descFilter.firstLetter &&
                    !matchesTextColumnFilter(exp.description, {
                        text: "",
                        firstLetter: descFilter.firstLetter,
                    })
                ) {
                    return false;
                }
            }

            return true;
        });

        if (!sortConfig) return filtered;
        const { key, direction } = sortConfig;

        return [...filtered].sort((a, b) => {
            let cmp = 0;
            if (key === "date") {
                cmp = compareDateStrings(a.date, b.date);
            } else if (key === "amount") {
                cmp = Number(a.amount ?? 0) - Number(b.amount ?? 0);
            } else {
                cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
            }
            return direction === "asc" ? cmp : -cmp;
        });
    }, [
        expenses,
        search,
        statusFilter,
        columnFilters,
        sortConfig,
        extractTextCol,
        formatDate,
        getStatusLabel,
    ]);

    // Susun baris tabel: kelompokkan otomatis KBD dengan >1 item menjadi baris grup accordion
    const tableEntries = useMemo<TableEntry[]>(() => {
        const groupedByKbd = new Map<string, ExpenseRow[]>();

        for (const exp of displayedExpenses) {
            const kbd = (exp.kbd_no || "").trim();
            if (!kbd) continue;
            const list = groupedByKbd.get(kbd);
            if (list) {
                list.push(exp);
            } else {
                groupedByKbd.set(kbd, [exp]);
            }
        }

        const entries: TableEntry[] = [];
        const emittedKbds = new Set<string>();

        for (const exp of displayedExpenses) {
            const kbd = (exp.kbd_no || "").trim();
            const groupItems = kbd ? groupedByKbd.get(kbd) : undefined;

            if (kbd && groupItems && groupItems.length > 1) {
                if (emittedKbds.has(kbd)) continue;
                emittedKbds.add(kbd);

                const totalAmount = groupItems.reduce(
                    (sum, it) => sum + Number(it.amount ?? 0),
                    0
                );
                const totalNet = groupItems.reduce(
                    (sum, it) => sum + calcExpenseNet(it),
                    0
                );
                const hasTax = groupItems.some(
                    (it) => Number(it.ppn_amount ?? 0) > 0 || Number(it.pph_amount ?? 0) > 0
                );
                const unpaidItems = groupItems.filter((it) => !isExpensePaid(it));
                const unpaidTotal = unpaidItems.reduce(
                    (sum, it) => sum + calcExpenseNet(it),
                    0
                );
                const paidCount = groupItems.length - unpaidItems.length;
                const latestDate = groupItems.reduce(
                    (latest, it) => (it.date > latest ? it.date : latest),
                    groupItems[0].date
                );
                const proofUrl =
                    groupItems.find((it) => Boolean(it.payment_proof_url))
                        ?.payment_proof_url ?? null;

                entries.push({
                    type: "group",
                    kbdNo: kbd,
                    items: groupItems,
                    totalAmount,
                    totalNet,
                    hasTax,
                    paidCount,
                    unpaidItems,
                    unpaidTotal,
                    latestDate,
                    proofUrl,
                });
            } else {
                entries.push({ type: "single", expense: exp });
            }
        }

        return entries;
    }, [displayedExpenses]);

    const toggleGroupExpand = (kbdNo: string) => {
        setExpandedKbds((prev) => ({
            ...prev,
            [kbdNo]: !prev[kbdNo],
        }));
    };

    const hasAnyTableFilterOrSort =
        search.trim() !== "" ||
        statusFilter !== "" ||
        hasActiveColumnFilters ||
        sortConfig !== null;

    const resetTableFilters = () => {
        setSearch("");
        setStatusFilter("");
        resetAllColumnControls();
    };

    const handleFilterSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSelectedIds([]);
        fetchExpenses(startDate, endDate, false);
    };

    const handleResetFilter = () => {
        setStartDate("");
        setEndDate("");
        setSelectedIds([]);
        fetchExpenses("", "", false);
    };

    // Checkbox selection (mengikuti baris yang sedang tampil)
    const isAllChecked =
        displayedExpenses.length > 0 &&
        displayedExpenses.every((e) => selectedIds.includes(e.id));

    const toggleAll = (checked: boolean) => {
        if (checked) {
            const visibleIds = displayedExpenses.map((e) => e.id);
            setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
        } else {
            const visibleSet = new Set(displayedExpenses.map((e) => e.id));
            setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
        }
    };

    const toggleOne = (id: number) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const toggleGroupSelection = (items: ExpenseRow[]) => {
        const groupIds = items.map((i) => i.id);
        const allSelected = groupIds.every((id) => selectedIds.includes(id));
        if (allSelected) {
            const idSet = new Set(groupIds);
            setSelectedIds((prev) => prev.filter((id) => !idSet.has(id)));
        } else {
            setSelectedIds((prev) => Array.from(new Set([...prev, ...groupIds])));
        }
    };

    // Export KBD (CSV atau Print PDF langsung — Sinkron No. KBD ke seluruh item terpilih)
    const handleExportKbd = async (format: "csv" | "print") => {
        if (exporting) return;
        if (selectedIds.length === 0) {
            setFeedback({
                type: "error",
                msg: t("expenses.errSelectMinOne"),
            });
            return;
        }

        setExporting(true);
        setFeedback(null);
        const idsParam = selectedIds.join(",");

        try {
            if (format === "csv") {
                const res = await api.get("/expenses/export-kbd", {
                    params: { ids: idsParam, format: "csv" },
                    responseType: "blob",
                });
                const url = window.URL.createObjectURL(new Blob([res.data]));
                const a = document.createElement("a");
                a.href = url;
                a.download = `KBD_${todayStr()}.csv`;
                a.click();
                window.URL.revokeObjectURL(url);
                clearSwrCacheByPrefix(CACHE_PREFIX);
                await fetchExpenses(startDate, endDate, true);
            } else {
                const res = await api.get("/expenses/export-kbd", {
                    params: { ids: idsParam, format: "json" },
                });
                const d: KbdPrintData | undefined = res.data?.data;
                if (d) {
                    const selectedSet = new Set(selectedIds);
                    setExpenses((prev) =>
                        prev.map((row) =>
                            selectedSet.has(row.id) ? { ...row, kbd_no: d.kbdNo } : row
                        )
                    );
                    clearSwrCacheByPrefix(CACHE_PREFIX);
                    await fetchExpenses(startDate, endDate, true);

                    printKbdDirect(d, {
                        lang: locale === "en" ? "en" : "id",
                        purpose: t("expenses.printPurpose"),
                        preparedBy: t("expenses.printPreparedBy"),
                        financeBy: t("expenses.printFinanceBy"),
                        acknowledgedBy: t("expenses.printAcknowledgedBy"),
                    });
                }
            }
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errExport")),
            });
        } finally {
            setExporting(false);
        }
    };

    // Cetak ulang PDF atau Unduh CSV 1 No. KBD secara langsung (1 klik tanpa centang)
    const handleExportSingleKbd = async (
        kbdNo: string,
        format: "csv" | "print"
    ) => {
        const trimmed = kbdNo.trim();
        if (!trimmed || exporting) return;

        setExporting(true);
        setFeedback(null);

        try {
            if (format === "csv") {
                const res = await api.get("/expenses/export-kbd", {
                    params: { kbd_no: trimmed, format: "csv" },
                    responseType: "blob",
                });
                const safeName = trimmed.replace(/\//g, "-");
                const url = window.URL.createObjectURL(new Blob([res.data]));
                const a = document.createElement("a");
                a.href = url;
                a.download = `KBD_${safeName}.csv`;
                a.click();
                window.URL.revokeObjectURL(url);
            } else {
                const res = await api.get("/expenses/export-kbd", {
                    params: { kbd_no: trimmed, format: "json" },
                });
                const d: KbdPrintData | undefined = res.data?.data;
                if (d) {
                    printKbdDirect(d, {
                        lang: locale === "en" ? "en" : "id",
                        purpose: t("expenses.printPurpose"),
                        preparedBy: t("expenses.printPreparedBy"),
                        financeBy: t("expenses.printFinanceBy"),
                        acknowledgedBy: t("expenses.printAcknowledgedBy"),
                    });
                }
            }
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errExport")),
            });
        } finally {
            setExporting(false);
        }
    };

    // Open Create / Edit Modal
    const openCreateModal = () => {
        setEditingId(null);
        setEditingIsPaid(false);
        setFormDate(todayStr());
        setFormKbdNo("");
        setFormRefNo("");
        setFormAccountCode("");
        setFormPaymentCode("");
        setFormPaidAt(todayStr());
        setFormAmount(0);
        setFormPpn(0);
        setFormPph(0);
        setFormDescription("");
        setShowExpModal(true);
    };

    const openEditModal = (exp: ExpenseRow) => {
        const paid = isExpensePaid(exp);
        setEditingId(exp.id);
        setEditingIsPaid(paid);
        setFormDate(exp.date.split("T")[0]);
        setFormKbdNo(exp.kbd_no || "");
        setFormRefNo(exp.reference_no || "");
        setFormAccountCode(exp.account_code);
        setFormPaymentCode(exp.payment_code || "");
        setFormPaidAt((exp.paid_at || exp.date).split("T")[0]);
        setFormAmount(Math.floor(Number(exp.amount) || 0));
        setFormPpn(Math.floor(Number(exp.ppn_amount) || 0));
        setFormPph(Math.floor(Number(exp.pph_amount) || 0));
        setFormDescription(exp.description);
        setShowExpModal(true);
    };

    const openPayModal = (exp: ExpenseRow) => {
        setPayTarget(exp);
        setPayDate(todayStr());
        setPayAccountCode(paymentAccounts[0]?.code || "");
        setPayProofFile(null);
        setPayProofPreview(null);
    };

    const openPayKbdModal = (group: KbdGroupSummary) => {
        setPayKbdTarget(group);
        setPayKbdDate(todayStr());
        setPayKbdAccountCode(paymentAccounts[0]?.code || "");
        setPayKbdProofFile(null);
        setPayKbdProofPreview(null);
    };

    const handleProofFileSelect = (
        e: ChangeEvent<HTMLInputElement>,
        mode: "single" | "kbd"
    ) => {
        const file = e.target.files?.[0] ?? null;
        if (mode === "kbd") {
            if (payKbdProofPreview) URL.revokeObjectURL(payKbdProofPreview);
            setPayKbdProofFile(file);
            setPayKbdProofPreview(
                file && file.type.startsWith("image/")
                    ? URL.createObjectURL(file)
                    : null
            );
        } else {
            if (payProofPreview) URL.revokeObjectURL(payProofPreview);
            setPayProofFile(file);
            setPayProofPreview(
                file && file.type.startsWith("image/")
                    ? URL.createObjectURL(file)
                    : null
            );
        }
    };

    const handleSaveExpense = async (e: FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setFeedback(null);

        const payload: Record<string, unknown> = {
            date: formDate,
            kbd_no: formKbdNo.trim() || null,
            reference_no: formRefNo.trim() || null,
            account_code: formAccountCode,
            amount: formAmount,
            ppn_amount: formPpn || 0,
            pph_amount: formPph || 0,
            description: formDescription.trim(),
        };

        if (editingId && editingIsPaid) {
            payload.payment_code = formPaymentCode || null;
            payload.paid_at = formPaidAt || formDate;
        }

        try {
            const res = editingId
                ? await api.put(`/expenses/${editingId}`, payload)
                : await api.post("/expenses", payload);

            setFeedback({
                type: "success",
                msg: res.data?.message || t("expenses.saveSuccess"),
            });
            setShowExpModal(false);
            clearSwrCacheByPrefix(CACHE_PREFIX);
            clearSwrCacheByPrefix("bmp_journals_");
            await fetchExpenses(startDate, endDate, true);
            window.dispatchEvent(new CustomEvent("finance-updated"));
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errSave")),
            });
        } finally {
            setSubmitting(false);
        }
    };

    // Tahap 2 (Satuan): Proses Pembayaran 1 Biaya + Upload Bukti Bayar
    const handleConfirmPayment = async (e: FormEvent) => {
        e.preventDefault();
        if (!payTarget || !payAccountCode) return;

        setPaying(true);
        setFeedback(null);
        try {
            const fd = new FormData();
            fd.append("payment_code", payAccountCode);
            fd.append("paid_at", payDate);
            if (payProofFile) {
                fd.append("payment_proof", payProofFile);
            }

            const res = await api.post(`/expenses/${payTarget.id}/pay`, fd, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setFeedback({
                type: "success",
                msg: res.data?.message || t("expenses.paySuccess"),
            });
            setPayTarget(null);
            setPayProofFile(null);
            setPayProofPreview(null);
            clearSwrCacheByPrefix(CACHE_PREFIX);
            clearSwrCacheByPrefix("bmp_journals_");
            await fetchExpenses(startDate, endDate, true);
            window.dispatchEvent(new CustomEvent("finance-updated"));
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errPay")),
            });
        } finally {
            setPaying(false);
        }
    };

    // Tahap 2 (Massal per KBD): Proses Pembayaran Semua Item dalam 1 No. KBD + Upload Bukti Bayar
    const handleConfirmPayKbd = async (e: FormEvent) => {
        e.preventDefault();
        if (!payKbdTarget || !payKbdAccountCode) return;

        setPayingKbd(true);
        setFeedback(null);
        try {
            const fd = new FormData();
            fd.append("kbd_no", payKbdTarget.kbdNo);
            fd.append("payment_code", payKbdAccountCode);
            fd.append("paid_at", payKbdDate);
            if (payKbdProofFile) {
                fd.append("payment_proof", payKbdProofFile);
            }

            const res = await api.post("/expenses/pay-kbd", fd, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setFeedback({
                type: "success",
                msg: res.data?.message || t("expenses.payKbdSuccess"),
            });
            setPayKbdTarget(null);
            setPayKbdProofFile(null);
            setPayKbdProofPreview(null);
            clearSwrCacheByPrefix(CACHE_PREFIX);
            clearSwrCacheByPrefix("bmp_journals_");
            await fetchExpenses(startDate, endDate, true);
            window.dispatchEvent(new CustomEvent("finance-updated"));
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errPay")),
            });
        } finally {
            setPayingKbd(false);
        }
    };

    const openProofUploadModal = (target: ProofUploadTarget) => {
        if (lateProofPreview) URL.revokeObjectURL(lateProofPreview);
        setLateProofFile(null);
        setLateProofPreview(null);
        setProofUploadTarget(target);
    };

    const handleLateProofFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        if (lateProofPreview) URL.revokeObjectURL(lateProofPreview);
        setLateProofFile(file);
        setLateProofPreview(
            file && file.type.startsWith("image/") ? URL.createObjectURL(file) : null
        );
    };

    const handleSubmitLateProof = async (e: FormEvent) => {
        e.preventDefault();
        if (!proofUploadTarget || !lateProofFile) return;

        setUploadingLateProof(true);
        setFeedback(null);
        try {
            const fd = new FormData();
            fd.append("payment_proof", lateProofFile);

            let res;
            if (proofUploadTarget.mode === "kbd") {
                fd.append("kbd_no", proofUploadTarget.kbdNo);
                res = await api.post("/expenses/upload-proof-kbd", fd, {
                    headers: { "Content-Type": "multipart/form-data" },
                });
            } else {
                res = await api.post(
                    `/expenses/${proofUploadTarget.expense.id}/upload-proof`,
                    fd,
                    { headers: { "Content-Type": "multipart/form-data" } }
                );
            }

            setFeedback({
                type: "success",
                msg: res.data?.message || t("expenses.uploadProofSuccess"),
            });
            setProofUploadTarget(null);
            setLateProofFile(null);
            setLateProofPreview(null);
            clearSwrCacheByPrefix(CACHE_PREFIX);
            await fetchExpenses(startDate, endDate, true);
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errUploadProof")),
            });
        } finally {
            setUploadingLateProof(false);
        }
    };

    // Optimistic Delete
    const handleDeleteExpense = async (id: number) => {
        if (!window.confirm(t("expenses.confirmDelete"))) return;

        const prevExpenses = expenses;
        const nextExpenses = expenses.filter((e) => e.id !== id);
        const currentKey = buildCacheKey(startDate, endDate);

        setExpenses(nextExpenses);
        setSelectedIds((prev) => prev.filter((item) => item !== id));
        writeSwrCache(currentKey, {
            expenses: nextExpenses,
            expenseAccounts,
            paymentAccounts,
        });

        try {
            const res = await api.delete(`/expenses/${id}`);
            setFeedback({
                type: "success",
                msg: res.data?.message || t("expenses.deleteSuccess"),
            });
            clearSwrCacheByPrefix(CACHE_PREFIX);
            clearSwrCacheByPrefix("bmp_journals_");
            writeSwrCache(currentKey, {
                expenses: nextExpenses,
                expenseAccounts,
                paymentAccounts,
            });
            window.dispatchEvent(new CustomEvent("finance-updated"));
        } catch (err) {
            setExpenses(prevExpenses);
            writeSwrCache(currentKey, {
                expenses: prevExpenses,
                expenseAccounts,
                paymentAccounts,
            });
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errDelete")),
            });
        }
    };

    // Quick Add Account CoA
    const handleSaveQuickAccount = async (e: FormEvent) => {
        e.preventDefault();
        setSavingAcc(true);
        try {
            const res = await api.post("/accounts", {
                code: accCode.trim(),
                name: accName.trim(),
                is_header: accIsHeader ? 1 : 0,
                normal_balance: accNormalBalance,
                level: accLevel,
            });

            const created: AccountOption | undefined =
                res.data?.account ?? res.data?.data;

            if (created?.code) {
                if (["6", "7", "8", "9"].includes(created.code.charAt(0))) {
                    setExpenseAccounts((prev) => [...prev, created]);
                    setFormAccountCode(created.code);
                } else {
                    setPaymentAccounts((prev) => [...prev, created]);
                    if (payKbdTarget) {
                        setPayKbdAccountCode(created.code);
                    } else if (payTarget) {
                        setPayAccountCode(created.code);
                    } else {
                        setFormPaymentCode(created.code);
                    }
                }
            }

            clearSwrCacheByPrefix(CACHE_PREFIX);
            setShowAccModal(false);
            setAccCode("");
            setAccName("");
            setAccIsHeader(false);
            setFeedback({
                type: "success",
                msg: t("expenses.accSaveSuccess"),
            });
        } catch (err) {
            setFeedback({
                type: "error",
                msg: extractApiError(err, t("expenses.errAccSave")),
            });
        } finally {
            setSavingAcc(false);
        }
    };

    const netKeluarBank = Math.max(0, formAmount + formPpn - formPph);
    const payTargetNet = payTarget ? calcExpenseNet(payTarget) : 0;

    // Helper render 1 baris item biaya (bisa standalone atau child dari grup KBD)
    const renderExpenseRow = (exp: ExpenseRow, isChildOfGroup = false) => {
        const ppn = Number(exp.ppn_amount ?? 0);
        const pph = Number(exp.pph_amount ?? 0);
        const net = Number(exp.amount) + ppn - pph;
        const paid = isExpensePaid(exp);
        const isSelected = selectedIds.includes(exp.id);
        const trimmedKbd = (exp.kbd_no || "").trim();

        return (
            <tr
                key={exp.id}
                className={`border-b border-slate-100 dark:border-slate-700 transition-colors ${isChildOfGroup
                    ? isSelected
                        ? "bg-orange-50/70 dark:bg-orange-900/20"
                        : "bg-slate-50/70 dark:bg-slate-900/40 hover:bg-slate-100/80 dark:hover:bg-slate-800/70"
                    : isSelected
                        ? "bg-orange-50/40 dark:bg-orange-900/15"
                        : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                    }`}
            >
                <td
                    className={`p-4 text-center ${isChildOfGroup ? "border-l-4 border-l-orange-400 pl-5" : ""
                        }`}
                >
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleOne(exp.id)}
                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
                    />
                </td>
                <td className="p-4 text-sm text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {formatDate(exp.date)}
                </td>
                <td className="p-4 text-sm whitespace-nowrap">
                    {isChildOfGroup ? (
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                            ↳ {trimmedKbd}
                        </span>
                    ) : (
                        <>
                            <div className="font-bold text-orange-700 dark:text-orange-400">
                                {trimmedKbd || "-"}
                            </div>
                            {trimmedKbd && (
                                <div className="mt-1.5 flex flex-wrap items-center gap-1">
                                    <button
                                        type="button"
                                        disabled={exporting}
                                        onClick={() => handleExportSingleKbd(trimmedKbd, "print")}
                                        title={t("expenses.reprintPdfTitle", { kbd: trimmedKbd })}
                                        className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 disabled:opacity-50 px-1.5 py-0.5 rounded transition-colors"
                                    >
                                        <Printer className="w-3 h-3" /> PDF
                                    </button>
                                    <button
                                        type="button"
                                        disabled={exporting}
                                        onClick={() => handleExportSingleKbd(trimmedKbd, "csv")}
                                        title={t("expenses.downloadCsvKbdTitle", {
                                            kbd: trimmedKbd,
                                        })}
                                        className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 disabled:opacity-50 px-1.5 py-0.5 rounded transition-colors"
                                    >
                                        <Download className="w-3 h-3" /> CSV
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </td>
                <td className="p-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
                    <div>{exp.description}</div>
                    <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                        {exp.account && (
                            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                [{exp.account.code}] {exp.account.name}
                            </span>
                        )}
                        {exp.reference_no && <span>• {exp.reference_no}</span>}
                    </div>
                    {(ppn > 0 || pph > 0) && (
                        <div className="flex flex-wrap gap-2 mt-1 text-[11px]">
                            {ppn > 0 && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 font-semibold">
                                    +PPN: {formatRp(ppn)}
                                </span>
                            )}
                            {pph > 0 && (
                                <span className="px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/40 font-semibold">
                                    -PPh: {formatRp(pph)}
                                </span>
                            )}
                        </div>
                    )}
                </td>
                <td className="p-4 text-center">
                    {paid ? (
                        <div className="flex flex-col items-center gap-1">
                            <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                                <CheckCircle className="w-3.5 h-3.5" />{" "}
                                {t("expenses.statusPaid")}
                            </span>
                            {(exp.payment_account?.name || exp.paid_at) && (
                                <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                                    {exp.payment_account?.name || exp.payment_code}
                                    {exp.paid_at ? ` (${formatDate(exp.paid_at)})` : ""}
                                </span>
                            )}
                            {/* {exp.payment_proof_url && (
                <button
                  type="button"
                  onClick={() =>
                    setViewingProof({
                      url: exp.payment_proof_url!,
                      title: trimmedKbd || exp.description,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline mt-0.5"
                >
                  <Paperclip className="w-3 h-3" /> {t("expenses.viewProofBtn")}
                </button>
              )} */}
                            {exp.payment_proof_url ? (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setViewingProof({
                                            url: exp.payment_proof_url!,
                                            title: trimmedKbd || exp.description,
                                            uploadTarget: {
                                                mode: "single",
                                                expense: exp,
                                                isReplace: true,
                                            },
                                        })
                                    }
                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline mt-0.5"
                                >
                                    <Paperclip className="w-3 h-3" /> {t("expenses.viewProofBtn")}
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() =>
                                        openProofUploadModal({
                                            mode: "single",
                                            expense: exp,
                                            isReplace: false,
                                        })
                                    }
                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-dashed border-amber-400 dark:border-amber-700 px-2 py-0.5 rounded mt-1 transition-colors"
                                >
                                    <Upload className="w-3 h-3" /> {t("expenses.uploadProofBtn")}
                                </button>
                            )}
                        </div>
                    ) : (
                        <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                            <Clock className="w-3.5 h-3.5" /> {t("expenses.statusUnpaid")}
                        </span>
                    )}
                </td>
                <td className="p-4 text-sm font-bold text-slate-800 dark:text-white text-right whitespace-nowrap">
                    <div>{formatRp(exp.amount)}</div>
                    {(ppn > 0 || pph > 0) && (
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                            {t("expenses.netLabel")} {formatRp(net)}
                        </span>
                    )}
                </td>
                <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                        {!paid && (
                            <button
                                type="button"
                                onClick={() => openPayModal(exp)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-colors"
                                title={t("expenses.payTitle")}
                            >
                                <Wallet className="w-3.5 h-3.5" /> {t("expenses.payBtn")}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => openEditModal(exp)}
                            className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
                            title={t("expenses.editTitle")}
                        >
                            <Edit className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => handleDeleteExpense(exp.id)}
                            className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
                            title={t("expenses.deleteTitle")}
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </td>
            </tr>
        );
    };

    return (
        <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 relative transition-colors">
            {/* FEEDBACK BANNER */}
            {feedback && (
                <div
                    className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center transition-colors ${feedback.type === "success"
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

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
                        <FileText className="text-orange-600 dark:text-orange-400 w-7 h-7" />{" "}
                        {t("expenses.title")}
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
                        {t("expenses.subtitle")}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    {/* DROPDOWN EKSPOR KBD (TUNGGAL: ANGGARAN DANA) */}
                    <div className="relative group z-20 flex-1 sm:flex-none">
                        <button
                            type="button"
                            disabled={exporting}
                            className="w-full sm:w-auto bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 disabled:opacity-60 text-emerald-700 dark:text-emerald-400 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
                        >
                            <Printer className="w-4 h-4" />{" "}
                            {exporting
                                ? t("expenses.preparing")
                                : t("expenses.exportSelected")}
                            {selectedIds.length > 0 && (
                                <span className="px-1.5 py-0.5 text-xs rounded-full bg-emerald-600 dark:bg-emerald-500 text-white">
                                    {selectedIds.length}
                                </span>
                            )}
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        <div className="absolute right-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
                            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
                                <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-500 dark:text-slate-300 uppercase">
                                    {t("expenses.kbdTitle")}
                                </div>
                                <button
                                    type="button"
                                    disabled={exporting}
                                    onClick={() => handleExportKbd("csv")}
                                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700 transition-colors"
                                >
                                    {t("expenses.downloadCsv")}
                                </button>
                                <button
                                    type="button"
                                    disabled={exporting}
                                    onClick={() => handleExportKbd("print")}
                                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 disabled:opacity-50 font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                                >
                                    {t("expenses.printPdf")}
                                </button>
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="flex-1 sm:flex-none bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> {t("expenses.addBtn")}
                    </button>
                </div>
            </div>

            {/* PANEL CEPAT: CETAK & BAYAR PER NO. KBD SEKALIGUS */}
            {!loading && unpaidKbdGroups.length > 0 && (
                <div className="bg-emerald-50/70 dark:bg-emerald-900/15 border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-4 space-y-2.5 transition-colors">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                        <Layers className="w-4 h-4" />
                        <span>{t("expenses.payKbdBannerTitle")}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {unpaidKbdGroups.map((group) => (
                            <div
                                key={group.kbdNo}
                                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-emerald-300 dark:border-emerald-700 rounded-lg px-3 py-2 text-xs font-semibold shadow-sm flex flex-wrap items-center gap-2"
                            >
                                <span className="font-mono font-bold text-orange-700 dark:text-orange-400">
                                    {group.kbdNo}
                                </span>
                                <span className="text-slate-500 dark:text-slate-400">
                                    ({group.unpaidItems.length} item •{" "}
                                    {formatRp(group.unpaidTotal)})
                                </span>
                                <div className="flex items-center gap-1 ml-1">
                                    <button
                                        type="button"
                                        disabled={exporting}
                                        onClick={() => handleExportSingleKbd(group.kbdNo, "print")}
                                        title={t("expenses.reprintPdfTitle", { kbd: group.kbdNo })}
                                        className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-700 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-slate-700 dark:text-slate-200 hover:text-white disabled:opacity-50 px-2 py-1 rounded font-bold transition-colors"
                                    >
                                        <Printer className="w-3 h-3" /> PDF
                                    </button>
                                    <button
                                        type="button"
                                        disabled={exporting}
                                        onClick={() => handleExportSingleKbd(group.kbdNo, "csv")}
                                        title={t("expenses.downloadCsvKbdTitle", {
                                            kbd: group.kbdNo,
                                        })}
                                        className="inline-flex items-center gap-1 bg-slate-100 dark:bg-slate-700 hover:bg-blue-600 dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 hover:text-white disabled:opacity-50 px-2 py-1 rounded font-bold transition-colors"
                                    >
                                        <Download className="w-3 h-3" /> CSV
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => openPayKbdModal(group)}
                                        className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded font-bold transition-colors"
                                    >
                                        <Wallet className="w-3 h-3" /> {t("expenses.payKbdBtn")}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* FILTER TANGGAL + STATUS + LIVE SEARCH 0ms */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
                <form
                    onSubmit={handleFilterSubmit}
                    className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4 w-full"
                >
                    <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                        <label className="font-semibold text-slate-500 dark:text-slate-300 text-sm">
                            {t("expenses.periodLabel")}
                        </label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
                        />
                        <span className="text-slate-400 dark:text-slate-500 font-bold">
                            -
                        </span>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium transition-colors dark:[color-scheme:dark]"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button
                            type="submit"
                            className="bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-400 px-5 py-2 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 justify-center flex-1 sm:flex-none transition-colors"
                        >
                            <Filter className="w-4 h-4" /> {t("expenses.filterBtn")}
                        </button>
                        {(startDate || endDate) && (
                            <button
                                type="button"
                                onClick={handleResetFilter}
                                className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 px-3.5 py-2 rounded-lg font-bold text-sm transition-colors"
                                title={t("expenses.clearPeriodTitle")}
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </form>

                {/* Search Bar Real-Time 0ms + Status Filter */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <select
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(
                                    e.target.value as "" | "Belum Dibayar" | "Lunas"
                                )
                            }
                            className="w-full sm:w-52 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <option value="">{t("expenses.filterAllStatus")}</option>
                            <option value="Belum Dibayar">
                                {t("expenses.statusUnpaid")}
                            </option>
                            <option value="Lunas">{t("expenses.statusPaid")}</option>
                        </select>

                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={t("expenses.searchPlaceholder")}
                                className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {hasAnyTableFilterOrSort && (
                            <button
                                type="button"
                                onClick={resetTableFilters}
                                className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" /> {t("expenses.resetFilter")}
                            </button>
                        )}
                    </div>

                    {!loading && (
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span>
                                {t("expenses.showingCount", {
                                    shown: displayedExpenses.length,
                                    total: expenses.length,
                                })}
                            </span>

                            {hasAnyTableFilterOrSort && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {EXP_TEXT_COLS.map((col) => {
                                        const f = columnFilters[col];
                                        if (!f.text.trim() && !f.firstLetter) return null;
                                        return (
                                            <span
                                                key={col}
                                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
                                            >
                                                {colLabels[col]}:
                                                {f.firstLetter &&
                                                    ` ${t("expenses.startsWith")} "${f.firstLetter}"`}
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
                                            {t("expenses.sortPrefix")} {colLabels[sortConfig.key]} (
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

            {/* TABEL DAFTAR BIAYA (DENGAN PENGELOMPOKKAN ACCORDION PER NO. KBD) */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[1060px]">
                        <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 transition-colors">
                            <tr>
                                <th className="p-4 w-12 text-center">
                                    <input
                                        type="checkbox"
                                        checked={isAllChecked}
                                        onChange={(e) => toggleAll(e.target.checked)}
                                        disabled={loading || displayedExpenses.length === 0}
                                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer disabled:opacity-50"
                                    />
                                </th>
                                <th className="p-4 w-32">
                                    <NumericColumnHeader
                                        label={colLabels.date}
                                        colKey="date"
                                        sortConfig={sortConfig}
                                        onToggleSort={toggleSort}
                                        align="left"
                                    />
                                </th>
                                <th className="p-4 w-56">
                                    <TextColumnHeader
                                        label={colLabels.kbd_no}
                                        colKey="kbd_no"
                                        sortConfig={sortConfig}
                                        filter={columnFilters.kbd_no}
                                        isOpen={openFilterCol?.key === "kbd_no"}
                                        onToggleSort={toggleSort}
                                        onOpenPopover={openPopover}
                                    />
                                </th>
                                <th className="p-4">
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
                                <th className="p-4 text-center w-48">
                                    <TextColumnHeader
                                        label={colLabels.status}
                                        colKey="status"
                                        sortConfig={sortConfig}
                                        filter={columnFilters.status}
                                        isOpen={openFilterCol?.key === "status"}
                                        onToggleSort={toggleSort}
                                        onOpenPopover={openPopover}
                                        align="center"
                                    />
                                </th>
                                <th className="p-4 text-right w-44">
                                    <NumericColumnHeader
                                        label={colLabels.amount}
                                        colKey="amount"
                                        sortConfig={sortConfig}
                                        onToggleSort={toggleSort}
                                        align="right"
                                    />
                                </th>
                                <th className="p-4 font-semibold text-center w-44">
                                    {t("expenses.colAction")}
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
                                        <td className="p-4 text-center">
                                            <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
                                        </td>
                                        <td className="p-4">
                                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                                        </td>
                                        <td className="p-4">
                                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-36" />
                                        </td>
                                        <td className="p-4">
                                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-60" />
                                        </td>
                                        <td className="p-4">
                                            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-32 mx-auto" />
                                        </td>
                                        <td className="p-4">
                                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
                                        </td>
                                        <td className="p-4">
                                            <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28 mx-auto" />
                                        </td>
                                    </tr>
                                ))
                            ) : tableEntries.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="p-8 text-center text-slate-500 dark:text-slate-400"
                                    >
                                        {hasAnyTableFilterOrSort
                                            ? t("expenses.emptyFiltered")
                                            : t("expenses.empty")}
                                    </td>
                                </tr>
                            ) : (
                                tableEntries.map((entry) => {
                                    if (entry.type === "single") {
                                        return renderExpenseRow(entry.expense, false);
                                    }

                                    // Baris Grup Accordion untuk No. KBD dengan > 1 item
                                    const isExpanded = Boolean(expandedKbds[entry.kbdNo]);
                                    const allGroupSelected = entry.items.every((it) =>
                                        selectedIds.includes(it.id)
                                    );
                                    const someGroupSelected =
                                        !allGroupSelected &&
                                        entry.items.some((it) => selectedIds.includes(it.id));
                                    const fullGroupForPay = kbdMap.get(entry.kbdNo) ?? {
                                        kbdNo: entry.kbdNo,
                                        unpaidItems: entry.unpaidItems,
                                        unpaidTotal: entry.unpaidTotal,
                                        totalItems: entry.items.length,
                                    };
                                    const allPaid = entry.unpaidItems.length === 0;
                                    const somePaid =
                                        entry.paidCount > 0 && entry.unpaidItems.length > 0;

                                    return (
                                        <Fragment key={`kbd-group-${entry.kbdNo}`}>
                                            <tr
                                                onClick={() => toggleGroupExpand(entry.kbdNo)}
                                                className={`border-b border-slate-200 dark:border-slate-700 cursor-pointer transition-colors ${isExpanded
                                                    ? "bg-orange-50/70 dark:bg-orange-900/20"
                                                    : allGroupSelected
                                                        ? "bg-orange-50/40 dark:bg-orange-900/15"
                                                        : "bg-slate-50/40 dark:bg-slate-800/70 hover:bg-orange-50/40 dark:hover:bg-slate-700/60"
                                                    }`}
                                            >
                                                <td
                                                    className="p-4 text-center"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={allGroupSelected}
                                                        ref={(el) => {
                                                            if (el) el.indeterminate = someGroupSelected;
                                                        }}
                                                        onChange={() => toggleGroupSelection(entry.items)}
                                                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-orange-600 focus:ring-orange-500 cursor-pointer"
                                                    />
                                                </td>

                                                <td className="p-4 text-sm font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                                                    {formatDate(entry.latestDate)}
                                                </td>

                                                <td className="p-4 text-sm whitespace-nowrap">
                                                    <div className="flex items-center gap-1.5 font-bold text-orange-700 dark:text-orange-400">
                                                        {isExpanded ? (
                                                            <ChevronDown className="w-4 h-4 shrink-0 text-orange-600" />
                                                        ) : (
                                                            <ChevronRight className="w-4 h-4 shrink-0 text-orange-600" />
                                                        )}
                                                        <span>{entry.kbdNo}</span>
                                                    </div>
                                                    <div
                                                        className="mt-1.5 ml-5 flex flex-wrap items-center gap-1"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <button
                                                            type="button"
                                                            disabled={exporting}
                                                            onClick={() =>
                                                                handleExportSingleKbd(entry.kbdNo, "print")
                                                            }
                                                            title={t("expenses.reprintPdfTitle", {
                                                                kbd: entry.kbdNo,
                                                            })}
                                                            className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 disabled:opacity-50 px-1.5 py-0.5 rounded transition-colors"
                                                        >
                                                            <Printer className="w-3 h-3" /> PDF
                                                        </button>
                                                        <button
                                                            type="button"
                                                            disabled={exporting}
                                                            onClick={() =>
                                                                handleExportSingleKbd(entry.kbdNo, "csv")
                                                            }
                                                            title={t("expenses.downloadCsvKbdTitle", {
                                                                kbd: entry.kbdNo,
                                                            })}
                                                            className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-900/30 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 disabled:opacity-50 px-1.5 py-0.5 rounded transition-colors"
                                                        >
                                                            <Download className="w-3 h-3" /> CSV
                                                        </button>
                                                    </div>
                                                </td>

                                                <td className="p-4 text-sm">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800/50">
                                                            <Layers className="w-3.5 h-3.5" />
                                                            {t("expenses.groupItemBadge", {
                                                                count: entry.items.length,
                                                            })}
                                                        </span>
                                                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                            {isExpanded
                                                                ? t("expenses.groupHideHint")
                                                                : t("expenses.groupClickHint", {
                                                                    count: entry.items.length,
                                                                })}
                                                        </span>
                                                    </div>
                                                    {!isExpanded && (
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate max-w-md">
                                                            {entry.items
                                                                .map((it) => it.description)
                                                                .join(" • ")}
                                                        </p>
                                                    )}
                                                </td>

                                                <td className="p-4 text-center">
                                                    <div className="flex flex-col items-center gap-1">
                                                        {allPaid ? (
                                                            <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                                                                <CheckCircle className="w-3.5 h-3.5" />{" "}
                                                                {t("expenses.statusPaid")} ({entry.items.length}
                                                                /{entry.items.length})
                                                            </span>
                                                        ) : somePaid ? (
                                                            <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                                                                <Clock className="w-3.5 h-3.5" />{" "}
                                                                {t("expenses.statusPartialPaid", {
                                                                    paid: entry.paidCount,
                                                                    total: entry.items.length,
                                                                })}
                                                            </span>
                                                        ) : (
                                                            <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 rounded-full text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap">
                                                                <Clock className="w-3.5 h-3.5" />{" "}
                                                                {t("expenses.statusUnpaid")} (
                                                                {entry.unpaidItems.length})
                                                            </span>
                                                        )}

                                                        {/* {entry.proofUrl && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setViewingProof({
                                    url: entry.proofUrl!,
                                    title: `KBD ${entry.kbdNo}`,
                                  });
                                }}
                                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline mt-0.5"
                              >
                                <Paperclip className="w-3 h-3" />{" "}
                                {t("expenses.viewProofBtn")}
                              </button>
                            )} */}

                                                        {entry.proofUrl ? (
                                                            <button
                                                                type="button"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setViewingProof({
                                                                        url: entry.proofUrl!,
                                                                        title: `KBD ${entry.kbdNo}`,
                                                                        uploadTarget: {
                                                                            mode: "kbd",
                                                                            kbdNo: entry.kbdNo,
                                                                            paidCount: entry.paidCount,
                                                                            isReplace: true,
                                                                        },
                                                                    });
                                                                }}
                                                                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline mt-0.5"
                                                            >
                                                                <Paperclip className="w-3 h-3" />{" "}
                                                                {t("expenses.viewProofBtn")}
                                                            </button>
                                                        ) : (
                                                            entry.paidCount > 0 && (
                                                                <button
                                                                    type="button"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        openProofUploadModal({
                                                                            mode: "kbd",
                                                                            kbdNo: entry.kbdNo,
                                                                            paidCount: entry.paidCount,
                                                                            isReplace: false,
                                                                        });
                                                                    }}
                                                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-dashed border-amber-400 dark:border-amber-700 px-2 py-0.5 rounded mt-1 transition-colors"
                                                                >
                                                                    <Upload className="w-3 h-3" />{" "}
                                                                    {t("expenses.uploadProofKbdBtn")}
                                                                </button>
                                                            )
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="p-4 text-sm font-black text-slate-800 dark:text-white text-right whitespace-nowrap">
                                                    <div>{formatRp(entry.totalAmount)}</div>
                                                    {entry.hasTax && (
                                                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                                                            {t("expenses.netLabel")}{" "}
                                                            {formatRp(entry.totalNet)}
                                                        </span>
                                                    )}
                                                </td>

                                                <td
                                                    className="p-4 text-center"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <div className="flex items-center justify-center gap-1.5">
                                                        {entry.unpaidItems.length > 0 ? (
                                                            <button
                                                                type="button"
                                                                onClick={() => openPayKbdModal(fullGroupForPay)}
                                                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-colors"
                                                            >
                                                                <Wallet className="w-3.5 h-3.5" />{" "}
                                                                {t("expenses.payKbdBtn")} (
                                                                {fullGroupForPay.unpaidItems.length})
                                                            </button>
                                                        ) : (
                                                            <span className="text-xs font-semibold text-slate-400">
                                                                {isExpanded ? "▲" : "▼"}
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>

                                            {/* Rincian item anak saat grup KBD dibuka */}
                                            {isExpanded &&
                                                entry.items.map((childExp) =>
                                                    renderExpenseRow(childExp, true)
                                                )}
                                        </Fragment>
                                    );
                                })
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

            {/* MODAL TAHAP 1: FORM CATAT / EDIT BIAYA (DEBIT BEBAN) */}
            {showExpModal && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
                    onClick={() => setShowExpModal(false)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-orange-500 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                                {editingId
                                    ? t("expenses.modalEditTitle")
                                    : t("expenses.modalCreateTitle")}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowExpModal(false)}
                                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSaveExpense}
                            className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
                        >
                            {!editingIsPaid && (
                                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-800 dark:text-amber-300 font-semibold flex items-start gap-2">
                                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                                    <span>{t("expenses.accrualNote")}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                        {t("expenses.labelDate")}
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        value={formDate}
                                        onChange={(e) => setFormDate(e.target.value)}
                                        className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 dark:[color-scheme:dark] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                        {t("expenses.labelKbdNo")}
                                    </label>
                                    <input
                                        type="text"
                                        list="existing-kbd-options"
                                        value={formKbdNo}
                                        onChange={(e) => setFormKbdNo(e.target.value)}
                                        placeholder={t("expenses.kbdNoPlaceholder")}
                                        className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
                                    />
                                    <datalist id="existing-kbd-options">
                                        {existingKbdList.map((kbd) => (
                                            <option key={kbd} value={kbd} />
                                        ))}
                                    </datalist>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                        {t("expenses.labelRefNo")}
                                    </label>
                                    <input
                                        type="text"
                                        value={formRefNo}
                                        onChange={(e) => setFormRefNo(e.target.value)}
                                        placeholder={t("expenses.refNoPlaceholder")}
                                        className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                                        {t("expenses.labelJournal")}
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowAccModal(true)}
                                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded transition-colors"
                                    >
                                        <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
                                    </button>
                                </div>

                                <div className="space-y-4 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-100 dark:border-orange-900/30 transition-colors">
                                    <div>
                                        <label className="block text-sm font-bold text-orange-900 dark:text-orange-400 mb-1">
                                            {t("expenses.labelExpenseAcc")}
                                        </label>
                                        <select
                                            required
                                            value={formAccountCode}
                                            onChange={(e) => setFormAccountCode(e.target.value)}
                                            className="w-full border border-orange-200 dark:border-orange-800/50 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
                                        >
                                            <option value="" disabled>
                                                {t("expenses.selectExpensePlaceholder")}
                                            </option>
                                            {expenseAccounts.map((a) => (
                                                <option key={a.code} value={a.code}>
                                                    [{a.code}] {a.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Hanya tampil saat mengedit biaya yang sudah Lunas */}
                                    {editingId && editingIsPaid && (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-orange-200/70 dark:border-orange-800/40">
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                                    {t("expenses.labelPaymentAcc")}
                                                </label>
                                                <select
                                                    required
                                                    value={formPaymentCode}
                                                    onChange={(e) => setFormPaymentCode(e.target.value)}
                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-colors"
                                                >
                                                    <option value="" disabled>
                                                        {t("expenses.selectPaymentPlaceholder")}
                                                    </option>
                                                    {paymentAccounts.map((a) => (
                                                        <option key={a.code} value={a.code}>
                                                            [{a.code}] {a.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                                    {t("expenses.payDateLabel")}
                                                </label>
                                                <input
                                                    type="date"
                                                    required
                                                    value={formPaidAt}
                                                    onChange={(e) => setFormPaidAt(e.target.value)}
                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 text-sm dark:[color-scheme:dark]"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                        {t("expenses.labelDpp")}
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min={1}
                                        value={formAmount || ""}
                                        onChange={(e) => setFormAmount(Number(e.target.value) || 0)}
                                        placeholder="0"
                                        className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                                        {t("expenses.labelPpn")}
                                    </label>
                                    <input
                                        type="number"
                                        min={0}
                                        value={formPpn || ""}
                                        onChange={(e) => setFormPpn(Number(e.target.value) || 0)}
                                        placeholder="0"
                                        className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-rose-700 dark:text-rose-400 mb-1">
                                        {t("expenses.labelPph")}
                                    </label>
                                    <input
                                        type="number"
                                        min={0}
                                        value={formPph || ""}
                                        onChange={(e) => setFormPph(Number(e.target.value) || 0)}
                                        placeholder="0"
                                        className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-rose-500 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 flex justify-between items-center text-sm transition-colors">
                                <span className="font-semibold text-slate-600 dark:text-slate-300">
                                    {t("expenses.netOutLabel")}
                                </span>
                                <span className="font-black text-orange-700 dark:text-orange-400 text-base">
                                    {formatRp(netKeluarBank)}
                                </span>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.labelDescription")}
                                </label>
                                <textarea
                                    required
                                    rows={2}
                                    value={formDescription}
                                    onChange={(e) => setFormDescription(e.target.value)}
                                    placeholder={t("expenses.descPlaceholder")}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none transition-colors"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => setShowExpModal(false)}
                                    className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
                                >
                                    {t("expenses.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
                                >
                                    {submitting
                                        ? t("expenses.saving")
                                        : t("expenses.saveAndJournalBtn")}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL TAHAP 2 (SATUAN): PEMBAYARAN 1 BIAYA + UPLOAD BUKTI BAYAR */}
            {payTarget && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
                    onClick={() => setPayTarget(null)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
                            <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                                <Wallet className="w-5 h-5" /> {t("expenses.payModalTitle")}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setPayTarget(null)}
                                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form
                            onSubmit={handleConfirmPayment}
                            className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
                        >
                            <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-1.5 text-sm">
                                <div className="font-bold text-slate-800 dark:text-white">
                                    {payTarget.description}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                    {payTarget.kbd_no ? `KBD: ${payTarget.kbd_no} • ` : ""}
                                    {formatDate(payTarget.date)}
                                    {payTarget.account
                                        ? ` • [${payTarget.account.code}] ${payTarget.account.name}`
                                        : ""}
                                </div>
                                <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                                    <span className="text-xs font-bold uppercase text-slate-500">
                                        {t("expenses.netOutLabel")}
                                    </span>
                                    <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                                        {formatRp(payTargetNet)}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.payDateLabel")}
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={payDate}
                                    onChange={(e) => setPayDate(e.target.value)}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                                        {t("expenses.labelPaymentAcc")}
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowAccModal(true)}
                                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                                    >
                                        <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
                                    </button>
                                </div>
                                <select
                                    required
                                    value={payAccountCode}
                                    onChange={(e) => setPayAccountCode(e.target.value)}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                                >
                                    <option value="" disabled>
                                        {t("expenses.selectPaymentPlaceholder")}
                                    </option>
                                    {paymentAccounts.map((a) => (
                                        <option key={a.code} value={a.code}>
                                            [{a.code}] {a.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Upload Bukti Bayar */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.proofLabel")}
                                </label>
                                <label className="flex flex-col items-center justify-center gap-1.5 border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-emerald-500 rounded-lg p-3.5 cursor-pointer bg-slate-50/70 dark:bg-slate-900/40 transition-colors">
                                    <Upload className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 text-center">
                                        {payProofFile
                                            ? payProofFile.name
                                            : t("expenses.proofUploadHint")}
                                    </span>
                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.png,.webp,.pdf"
                                        onChange={(e) => handleProofFileSelect(e, "single")}
                                        className="hidden"
                                    />
                                </label>
                                {payProofFile && (
                                    <div className="mt-2 flex items-center justify-between gap-2 p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
                                        <div className="flex items-center gap-2 min-w-0">
                                            {payProofPreview ? (
                                                <img
                                                    src={payProofPreview}
                                                    alt="Preview"
                                                    className="w-10 h-10 rounded object-cover border border-emerald-200 shrink-0"
                                                />
                                            ) : (
                                                <FileText className="w-6 h-6 text-emerald-600 shrink-0" />
                                            )}
                                            <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 truncate">
                                                {payProofFile.name} (
                                                {(payProofFile.size / 1024).toFixed(0)} KB)
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPayProofFile(null);
                                                setPayProofPreview(null);
                                            }}
                                            className="p-1 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => setPayTarget(null)}
                                    className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
                                >
                                    {t("expenses.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    disabled={paying || !payAccountCode}
                                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
                                >
                                    <CheckCircle className="w-4 h-4" />
                                    {paying
                                        ? t("expenses.payProcessing")
                                        : t("expenses.payConfirmBtn")}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL TAHAP 2 (MASSAL): PELUNASAN 1 NO. KBD SEKALIGUS + UPLOAD BUKTI BAYAR */}
            {payKbdTarget && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
                    onClick={() => setPayKbdTarget(null)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden border-t-4 border-emerald-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
                            <div>
                                <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                                    <Layers className="w-5 h-5" /> {t("expenses.payKbdModalTitle")}
                                </h3>
                                <p className="text-xs font-mono font-bold text-orange-700 dark:text-orange-400 mt-0.5">
                                    No. {payKbdTarget.kbdNo} •{" "}
                                    {t("expenses.payKbdItemsCount", {
                                        count: payKbdTarget.unpaidItems.length,
                                    })}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setPayKbdTarget(null)}
                                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form
                            onSubmit={handleConfirmPayKbd}
                            className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
                        >
                            {/* Rincian seluruh item yang akan dilunasi */}
                            <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                                <div className="max-h-44 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-700">
                                    {payKbdTarget.unpaidItems.map((item, idx) => (
                                        <div
                                            key={item.id}
                                            className="px-3.5 py-2.5 flex justify-between items-start gap-3 text-xs"
                                        >
                                            <div className="min-w-0">
                                                <div className="font-bold text-slate-800 dark:text-slate-100">
                                                    {idx + 1}. {item.description}
                                                </div>
                                                <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                                                    {formatDate(item.date)}
                                                    {item.account
                                                        ? ` • [${item.account.code}] ${item.account.name}`
                                                        : ""}
                                                </div>
                                            </div>
                                            <span className="font-bold text-slate-800 dark:text-white shrink-0">
                                                {formatRp(calcExpenseNet(item))}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className="px-3.5 py-3 bg-emerald-50/80 dark:bg-emerald-900/25 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                                    <span className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                                        {t("expenses.netOutLabel")}
                                    </span>
                                    <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                                        {formatRp(payKbdTarget.unpaidTotal)}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.payDateLabel")}
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={payKbdDate}
                                    onChange={(e) => setPayKbdDate(e.target.value)}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500 dark:[color-scheme:dark]"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                                        {t("expenses.labelPaymentAcc")}
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowAccModal(true)}
                                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                                    >
                                        <Plus className="w-3 h-3" /> {t("expenses.addQuickAccBtn")}
                                    </button>
                                </div>
                                <select
                                    required
                                    value={payKbdAccountCode}
                                    onChange={(e) => setPayKbdAccountCode(e.target.value)}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                                >
                                    <option value="" disabled>
                                        {t("expenses.selectPaymentPlaceholder")}
                                    </option>
                                    {paymentAccounts.map((a) => (
                                        <option key={a.code} value={a.code}>
                                            [{a.code}] {a.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Upload File Bukti Bayar KBD */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.proofLabel")}
                                </label>
                                <label className="flex flex-col items-center justify-center gap-1.5 border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-emerald-500 rounded-lg p-4 cursor-pointer bg-slate-50/70 dark:bg-slate-900/40 transition-colors">
                                    <Upload className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 text-center">
                                        {payKbdProofFile
                                            ? payKbdProofFile.name
                                            : t("expenses.proofUploadHint")}
                                    </span>
                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.png,.webp,.pdf"
                                        onChange={(e) => handleProofFileSelect(e, "kbd")}
                                        className="hidden"
                                    />
                                </label>
                                {payKbdProofFile && (
                                    <div className="mt-2 flex items-center justify-between gap-2 p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            {payKbdProofPreview ? (
                                                <img
                                                    src={payKbdProofPreview}
                                                    alt="Preview Bukti Bayar"
                                                    className="w-12 h-12 rounded object-cover border border-emerald-200 shrink-0"
                                                />
                                            ) : (
                                                <FileText className="w-7 h-7 text-emerald-600 shrink-0" />
                                            )}
                                            <div className="min-w-0">
                                                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 truncate">
                                                    {payKbdProofFile.name}
                                                </div>
                                                <div className="text-[11px] text-emerald-600 dark:text-emerald-400">
                                                    {(payKbdProofFile.size / 1024).toFixed(0)} KB
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPayKbdProofFile(null);
                                                setPayKbdProofPreview(null);
                                            }}
                                            className="p-1 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => setPayKbdTarget(null)}
                                    className="px-5 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
                                >
                                    {t("expenses.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    disabled={payingKbd || !payKbdAccountCode}
                                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
                                >
                                    <CheckCircle className="w-4 h-4" />
                                    {payingKbd
                                        ? t("expenses.payProcessing")
                                        : t("expenses.payKbdConfirmBtn", {
                                            count: payKbdTarget.unpaidItems.length,
                                        })}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL PRATINJAU BUKTI PEMBAYARAN */}
            {/* {viewingProof && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
                    onClick={() => setViewingProof(null)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200 dark:border-slate-700"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70">
                            <h3 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2 truncate">
                                <Paperclip className="w-4 h-4 text-blue-600 shrink-0" />
                                <span className="truncate">
                                    {t("expenses.proofModalTitle")} — {viewingProof.title}
                                </span>
                            </h3>
                            <div className="flex items-center gap-2 shrink-0">
                                <a
                                    href={viewingProof.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />{" "}
                                    {t("expenses.openNewTab")}
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setViewingProof(null)}
                                    className="p-1 text-slate-400 hover:text-red-500 rounded-full"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="p-4 bg-slate-100 dark:bg-slate-900 flex items-center justify-center max-h-[75vh] overflow-auto">
                            {isImageUrl(viewingProof.url) ? (
                                <img
                                    src={viewingProof.url}
                                    alt={viewingProof.title}
                                    className="max-w-full max-h-[68vh] object-contain rounded-lg shadow"
                                />
                            ) : (
                                <iframe
                                    src={viewingProof.url}
                                    title={viewingProof.title}
                                    className="w-full h-[65vh] rounded-lg border border-slate-300 dark:border-slate-700 bg-white"
                                />
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                const target = viewingProof.uploadTarget;
                                setViewingProof(null);
                                openProofUploadModal(target);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors"
                        >
                            <Upload className="w-3.5 h-3.5" />{" "}
                            {t("expenses.replaceProofBtn")}
                        </button>
                    </div>
                </div>
            )} */}

            {/* MODAL PRATINJAU BUKTI PEMBAYARAN */}
            {viewingProof && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
                    onClick={() => setViewingProof(null)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200 dark:border-slate-700"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center px-5 py-3.5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 gap-3">
                            <h3 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2 truncate">
                                <Paperclip className="w-4 h-4 text-blue-600 shrink-0" />
                                <span className="truncate">
                                    {t("expenses.proofModalTitle")} — {viewingProof.title}
                                </span>
                            </h3>
                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const target = viewingProof.uploadTarget;
                                        setViewingProof(null);
                                        openProofUploadModal(target);
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors"
                                >
                                    <Upload className="w-3.5 h-3.5" />{" "}
                                    {t("expenses.replaceProofBtn")}
                                </button>
                                <a
                                    href={viewingProof.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />{" "}
                                    {t("expenses.openNewTab")}
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setViewingProof(null)}
                                    className="p-1 text-slate-400 hover:text-red-500 rounded-full"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="p-4 bg-slate-100 dark:bg-slate-900 flex items-center justify-center max-h-[75vh] overflow-auto">
                            {isImageUrl(viewingProof.url) ? (
                                <img
                                    src={viewingProof.url}
                                    alt={viewingProof.title}
                                    className="max-w-full max-h-[68vh] object-contain rounded-lg shadow"
                                />
                            ) : (
                                <iframe
                                    src={viewingProof.url}
                                    title={viewingProof.title}
                                    className="w-full h-[65vh] rounded-lg border border-slate-300 dark:border-slate-700 bg-white"
                                />
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL UPLOAD / GANTI BUKTI BAYAR SUSULAN (BIAYA SUDAH LUNAS) */}
            {proofUploadTarget && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-[75] p-4 backdrop-blur-sm"
                    onClick={() => setProofUploadTarget(null)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-blue-50/70 dark:bg-blue-900/20">
                            <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <Upload className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                {proofUploadTarget.isReplace
                                    ? t("expenses.replaceProofModalTitle")
                                    : t("expenses.uploadProofModalTitle")}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setProofUploadTarget(null)}
                                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmitLateProof} className="p-6 space-y-4">
                            {/* Info Target */}
                            <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg p-3.5 text-xs space-y-1">
                                {proofUploadTarget.mode === "kbd" ? (
                                    <>
                                        <div className="font-mono font-bold text-sm text-orange-700 dark:text-orange-400">
                                            No. {proofUploadTarget.kbdNo}
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-300">
                                            {t("expenses.proofKbdApplyNote", {
                                                count: proofUploadTarget.paidCount,
                                            })}
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <div className="font-bold text-sm text-slate-800 dark:text-white">
                                            {proofUploadTarget.expense.description}
                                        </div>
                                        <div className="text-slate-500 dark:text-slate-400">
                                            {proofUploadTarget.expense.kbd_no
                                                ? `KBD: ${proofUploadTarget.expense.kbd_no} • `
                                                : ""}
                                            {formatDate(proofUploadTarget.expense.date)} •{" "}
                                            <span className="font-bold text-emerald-700 dark:text-emerald-400">
                                                {formatRp(calcExpenseNet(proofUploadTarget.expense))}
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Dropzone File Bukti */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                    {t("expenses.proofLabel")} *
                                </label>
                                <label className="flex flex-col items-center justify-center gap-1.5 border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-blue-500 rounded-lg p-5 cursor-pointer bg-slate-50/70 dark:bg-slate-900/40 transition-colors">
                                    <Upload className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 text-center">
                                        {lateProofFile
                                            ? lateProofFile.name
                                            : t("expenses.uploadProofRequiredHint")}
                                    </span>
                                    <input
                                        type="file"
                                        required
                                        accept=".jpg,.jpeg,.png,.webp,.pdf"
                                        onChange={handleLateProofFileSelect}
                                        className="hidden"
                                    />
                                </label>

                                {lateProofFile && (
                                    <div className="mt-2.5 flex items-center justify-between gap-2 p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            {lateProofPreview ? (
                                                <img
                                                    src={lateProofPreview}
                                                    alt="Preview Bukti Bayar"
                                                    className="w-12 h-12 rounded object-cover border border-blue-200 shrink-0"
                                                />
                                            ) : (
                                                <FileText className="w-7 h-7 text-blue-600 shrink-0" />
                                            )}
                                            <div className="min-w-0">
                                                <div className="text-xs font-bold text-blue-800 dark:text-blue-300 truncate">
                                                    {lateProofFile.name}
                                                </div>
                                                <div className="text-[11px] text-blue-600 dark:text-blue-400">
                                                    {(lateProofFile.size / 1024).toFixed(0)} KB
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setLateProofFile(null);
                                                setLateProofPreview(null);
                                            }}
                                            className="p-1 text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/30 rounded"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => setProofUploadTarget(null)}
                                    className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors"
                                >
                                    {t("expenses.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    disabled={uploadingLateProof || !lateProofFile}
                                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-md transition-colors"
                                >
                                    <CheckCircle className="w-4 h-4" />
                                    {uploadingLateProof
                                        ? t("expenses.uploadProofProcessing")
                                        : t("expenses.uploadProofSaveBtn")}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL MINI: TAMBAH AKUN COA CEPAT */}
            {showAccModal && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
                    onClick={() => setShowAccModal(false)}
                >
                    <div
                        className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600 dark:border-blue-500 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                            <h3 className="font-bold text-slate-800 dark:text-white">
                                {t("expenses.quickAccTitle")}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowAccModal(false)}
                                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 bg-white dark:bg-slate-700 rounded-full p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSaveQuickAccount} className="p-5 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.labelAccCode")}
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={accCode}
                                    onChange={(e) => setAccCode(e.target.value)}
                                    placeholder={t("expenses.accCodePlaceholder")}
                                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-mono bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    {t("expenses.labelAccName")}
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={accName}
                                    onChange={(e) => setAccName(e.target.value)}
                                    placeholder={t("expenses.accNamePlaceholder")}
                                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={accIsHeader}
                                    onChange={(e) => setAccIsHeader(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded"
                                />
                                {t("expenses.labelIsHeader")}
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                        {t("expenses.labelNormalBalance")}
                                    </label>
                                    <select
                                        value={accNormalBalance}
                                        onChange={(e) => setAccNormalBalance(e.target.value)}
                                        className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="-">{t("expenses.posNeutral")}</option>
                                        <option value="D">{t("expenses.posDebit")}</option>
                                        <option value="K">{t("expenses.posCredit")}</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                        {t("expenses.labelIndentLevel")}
                                    </label>
                                    <input
                                        type="number"
                                        min={0}
                                        max={10}
                                        value={accLevel}
                                        onChange={(e) => setAccLevel(Number(e.target.value))}
                                        className="w-full border border-slate-300 dark:border-slate-600 rounded-lg p-2.5 text-sm text-center bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => setShowAccModal(false)}
                                    className="px-4 py-2 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                >
                                    {t("expenses.cancel")}
                                </button>
                                <button
                                    type="submit"
                                    disabled={savingAcc}
                                    className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
                                >
                                    <Save className="w-4 h-4" />{" "}
                                    {savingAcc ? t("expenses.saving") : t("expenses.saveAccBtn")}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}