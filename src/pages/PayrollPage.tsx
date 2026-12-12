// // src/pages/PayrollPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   CreditCard,
//   UserPlus,
//   PlayCircle,
//   Users,
//   Edit,
//   Trash2,
//   X,
//   Archive,
//   Printer,
//   Save,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type Employee = {
//   id: number;
//   nik: string;
//   name: string;
//   position: string;
//   basic_salary: number;
//   has_bpjs: boolean;
//   bank_account: string;
//   absent_days: number;
// };

// type PayrollDetail = {
//   id: number;
//   payroll_id: number;
//   employee_id: number;
//   basic_salary: number;
//   allowance: number;
//   bpjs_deduction: number;
//   absence_deduction: number;
//   tax_deduction: number;
//   net_salary: number;
//   employee: Employee;
// };

// type Payroll = {
//   id: number;
//   period_month: number;
//   period_year: number;
//   total_gross: number;
//   total_deduction: number;
//   total_net: number;
//   status: string;
//   journal_id?: number | null;
//   created_at: string;
//   details: PayrollDetail[];
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatNum = (v: number) =>
//   Math.round(Number(v || 0)).toLocaleString("id-ID");

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const formatDateLongID = (isoString: string): string => {
//   if (!isoString) return "-";
//   const d = new Date(isoString);
//   if (Number.isNaN(d.getTime())) return isoString;
//   return d.toLocaleDateString("id-ID", {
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

// export default function PayrollPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [payrolls, setPayrolls] = useState<Payroll[]>([]);
//   const [totalEmployees, setTotalEmployees] = useState(0);
//   const [estimasiGajiPokok, setEstimasiGajiPokok] = useState(0);
//   const [estimasiPotongan, setEstimasiPotongan] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [processing, setProcessing] = useState(false);

//   // Modal Tambah / Edit Karyawan
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [savingEmp, setSavingEmp] = useState(false);

//   const [nik, setNik] = useState("");
//   const [name, setName] = useState("");
//   const [position, setPosition] = useState("");
//   const [bankAccount, setBankAccount] = useState("");
//   const [absentDays, setAbsentDays] = useState("0");
//   const [basicSalary, setBasicSalary] = useState("");
//   const [hasBpjs, setHasBpjs] = useState<"1" | "0">("1");

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchOverview = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/payroll`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data penggajian.");
//       }
//       setEmployees(json.employees || []);
//       setPayrolls(json.payrolls || []);
//       setTotalEmployees(Number(json.total_employees || 0));
//       setEstimasiGajiPokok(Number(json.estimasi_gaji_pokok || 0));
//       setEstimasiPotongan(Number(json.estimasi_potongan || 0));
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal memuat data penggajian.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchOverview();
//   }, [fetchOverview]);

//   // --- MODAL KARYAWAN ---
//   const openEmployeeModal = (mode: "create" | "edit", emp?: Employee) => {
//     if (mode === "edit" && emp) {
//       setModalMode("edit");
//       setEditingId(emp.id);
//       setNik(emp.nik);
//       setName(emp.name);
//       setPosition(emp.position);
//       setBankAccount(emp.bank_account || "");
//       setAbsentDays(String(emp.absent_days ?? 0));
//       setBasicSalary(formatRibuanValue(Math.floor(Number(emp.basic_salary) || 0)));
//       setHasBpjs(emp.has_bpjs ? "1" : "0");
//     } else {
//       setModalMode("create");
//       setEditingId(null);
//       setNik("");
//       setName("");
//       setPosition("");
//       setBankAccount("");
//       setAbsentDays("0");
//       setBasicSalary("");
//       setHasBpjs("1");
//     }
//   };

//   const handleSaveEmployee = async (e: FormEvent) => {
//     e.preventDefault();
//     const salaryNum = parseRibuanValue(basicSalary);
//     const absentNum = Number(absentDays || 0);

//     if (absentNum < 0 || absentNum > 31) {
//       Swal.fire({
//         icon: "warning",
//         title: "Absensi Tidak Valid",
//         text: "Jumlah hari absen harus berada di antara 0 sampai 31 hari.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingEmp(true);
//     Swal.fire({
//       title: "Menyimpan Data Karyawan...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/payroll/employees/${editingId}`
//         : `${API_BASE}/payroll/employees`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           nik: nik.trim().toUpperCase(),
//           name: name.trim(),
//           position: position.trim(),
//           basic_salary: salaryNum,
//           has_bpjs: hasBpjs === "1",
//           bank_account: bankAccount.trim(),
//           absent_days: absentNum,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan data karyawan.");
//       }

//       setModalMode(null);
//       await fetchOverview();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Data karyawan berhasil disimpan.",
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
//             : "Gagal menyimpan data karyawan.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingEmp(false);
//     }
//   };

//   const handleDeleteEmployee = async (emp: Employee) => {
//     const result = await Swal.fire({
//       title: "Hapus Data Karyawan?",
//       html: `Apakah Anda sangat yakin ingin menghapus data karyawan <b>"${escapeHtml(
//         emp.name
//       )}"</b> dari sistem HRD?`,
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
//       const res = await fetch(`${API_BASE}/payroll/employees/${emp.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus data karyawan.");
//       }

//       await fetchOverview();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message || "Data Karyawan berhasil dihapus dari sistem HRD.",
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
//             : "Gagal menghapus data karyawan.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- PROSES PENGGAJIAN BULAN INI ---
//   const handleProcessPayroll = async () => {
//     const confirm = await Swal.fire({
//       title: "Proses Gaji Bulan Ini?",
//       text: "Proses penggajian akan memotong Saldo Kas/Bank secara langsung, mereset hari absen karyawan ke 0, dan mencetak rekap otomatis. Tindakan ini tidak bisa di-undo (dibatalkan). Lanjutkan?",
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonColor: "#0d9488",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Proses Sekarang!",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     setProcessing(true);
//     Swal.fire({
//       title: "Memproses Penggajian...",
//       text: "Menghitung slip gaji, potongan BPJS & absensi, serta membuat jurnal otomatis.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/payroll/process`, {
//         method: "POST",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses penggajian.");
//       }

//       await fetchOverview();

//       Swal.fire({
//         icon: "success",
//         title: "Penggajian Berhasil!",
//         text: json.message || "Gaji bulan ini berhasil diproses!",
//         timer: 4000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Proses Gagal!",
//         text:
//           err instanceof Error ? err.message : "Gagal memproses penggajian.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setProcessing(false);
//     }
//   };

//   // --- CETAK SLIP GAJI PDF (SAMA PERSIS DENGAN slip_print.blade.php) ---
//   const handlePrintSlip = (payroll: Payroll, detail: PayrollDetail) => {
//     const emp = detail.employee;
//     const printDate = formatDateLongID(payroll.created_at);

//     const slipHtml = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Slip Gaji - ${escapeHtml(emp?.name || "-")}</title>
//   <style>
//     body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; background: #fff; font-size: 14px; }
//     .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
//     .title { font-size: 22px; font-weight: bold; letter-spacing: 1px; }
//     .subtitle { font-size: 14px; color: #555; margin-top: 5px; }
//     .emp-info { margin-bottom: 30px; width: 100%; border-collapse: collapse; }
//     .emp-info td { padding: 6px; }
//     .salary-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; border: 1.5px solid #000; }
//     .salary-table th, .salary-table td { border: 1px solid #777; padding: 12px; text-align: left; }
//     .salary-table th { background-color: #f4f4f4; text-align: center; }
//     .right { text-align: right; }
//     .net-pay { font-size: 16px; font-weight: bold; background-color: #e2e8f0; }
//     .signatures { width: 100%; margin-top: 50px; text-align: center; }
//     .signatures td { padding-top: 80px; }
//     @media print { .no-print { display: none; } body { padding: 15mm; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px 15px;margin-bottom:20px;font-weight:bold;cursor:pointer;">🖨️ Cetak Dokumen</button>

//   <div class="header">
//     <div class="title">PT MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">SLIP GAJI KARYAWAN (CONFIDENTIAL)</div>
//     <div class="subtitle" style="font-weight:bold;margin-top:10px;">Periode: Bulan ${payroll.period_month} Tahun ${payroll.period_year}</div>
//   </div>

//   <table class="emp-info">
//     <tr>
//       <td width="150"><strong>NIK Karyawan</strong></td><td width="10">:</td><td>${escapeHtml(emp?.nik || "-")}</td>
//       <td width="150"><strong>Jabatan / Posisi</strong></td><td width="10">:</td><td>${escapeHtml(emp?.position || "-")}</td>
//     </tr>
//     <tr>
//       <td><strong>Nama Lengkap</strong></td><td>:</td><td>${escapeHtml(emp?.name || "-")}</td>
//       <td><strong>Rekening Bank</strong></td><td>:</td><td>${escapeHtml(emp?.bank_account || "-")}</td>
//     </tr>
//   </table>

//   <table class="salary-table">
//     <thead>
//       <tr>
//         <th>KETERANGAN (KOMPONEN GAJI)</th>
//         <th class="right">NOMINAL (Rp)</th>
//       </tr>
//     </thead>
//     <tbody>
//       <tr>
//         <td>Gaji Pokok (Basic Salary)</td>
//         <td class="right">${formatNum(detail.basic_salary)}</td>
//       </tr>
//       <tr>
//         <td colspan="2" style="background-color:#f8f9fa;font-weight:bold;font-style:italic;">KOMPONEN POTONGAN</td>
//       </tr>
//       <tr>
//         <td>Potongan BPJS (Kesehatan &amp; Jaminan Hari Tua)</td>
//         <td class="right" style="color:red;">(${formatNum(detail.bpjs_deduction)})</td>
//       </tr>
//       <tr>
//         <td>Potongan Absensi / Kehadiran</td>
//         <td class="right" style="color:red;">(${formatNum(detail.absence_deduction)})</td>
//       </tr>
//       <tr class="net-pay">
//         <td>TOTAL GAJI BERSIH (TAKE HOME PAY)</td>
//         <td class="right">${formatRp(detail.net_salary)}</td>
//       </tr>
//     </tbody>
//   </table>

//   <table class="signatures">
//     <tr>
//       <td width="50%">Penerima,<br><br><br><br><br><strong>${escapeHtml(emp?.name || "-")}</strong></td>
//       <td width="50%">Surabaya, ${escapeHtml(printDate)}<br>Dibuat Oleh,<br><br><br><br><br><strong>HRD &amp; Keuangan</strong></td>
//     </tr>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(slipHtml);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <CreditCard className="w-7 h-7 text-teal-600" /> Penggajian (Payroll)
//             &amp; HR
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola data karyawan, komponen gaji, hitung BPJS, dan proses slip
//             gaji.
//           </p>
//         </div>

//         {canAction("C", "Penggajian") && (
//           <div className="flex flex-wrap items-center gap-3">
//             <button
//               type="button"
//               onClick={() => openEmployeeModal("create")}
//               className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <UserPlus className="w-4 h-4 text-blue-600" /> Tambah Karyawan
//             </button>

//             <button
//               type="button"
//               onClick={handleProcessPayroll}
//               disabled={processing || employees.length === 0}
//               className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <PlayCircle className="w-4 h-4" />{" "}
//               {processing ? "Memproses..." : "Proses Gaji Bulan Ini"}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* RINGKASAN HRD */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-blue-500">
//           <p className="text-sm text-slate-500 font-bold uppercase mb-2">
//             Total Karyawan Aktif
//           </p>
//           <h3 className="text-3xl font-bold text-slate-800">
//             {totalEmployees}{" "}
//             <span className="text-sm font-normal text-slate-400">Orang</span>
//           </h3>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-teal-500">
//           <p className="text-sm text-slate-500 font-bold uppercase mb-2">
//             Estimasi Beban Gaji Pokok
//           </p>
//           <h3 className="text-3xl font-bold text-teal-600">
//             {formatRp(estimasiGajiPokok)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">Bulan berjalan</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-rose-500">
//           <p className="text-sm text-slate-500 font-bold uppercase mb-2">
//             Estimasi Potongan (BPJS 3% + Absen)
//           </p>
//           <h3 className="text-3xl font-bold text-rose-600">
//             {formatRp(estimasiPotongan)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">
//             Dipotong dari gaji kotor
//           </p>
//         </div>
//       </div>

//       {/* TABEL DATA KARYAWAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex justify-between items-center">
//           <span className="flex items-center gap-2">
//             <Users className="w-5 h-5 text-slate-500" /> Database Karyawan
//             (Master Data)
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-slate-600 w-28">NIK</th>
//                 <th className="p-4 text-slate-600">Nama Lengkap</th>
//                 <th className="p-4 text-slate-600">Jabatan</th>
//                 <th className="p-4 text-slate-600 text-center">Absen</th>
//                 <th className="p-4 text-slate-600 text-right">
//                   Gaji Pokok (Rp)
//                 </th>
//                 <th className="p-4 text-slate-600 text-center">Status BPJS</th>
//                 <th className="p-4 text-slate-600 text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data karyawan...
//                   </td>
//                 </tr>
//               ) : employees.length > 0 ? (
//                 employees.map((emp) => (
//                   <tr
//                     key={emp.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 font-mono font-bold text-slate-500">
//                       {emp.nik}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800">
//                       {emp.name}
//                       {emp.bank_account && (
//                         <span className="block text-xs font-normal text-slate-400">
//                           {emp.bank_account}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4">
//                       <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold border border-slate-200">
//                         {emp.position}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <span
//                         className={`px-2 py-0.5 rounded text-xs font-bold ${
//                           emp.absent_days > 0
//                             ? "bg-amber-100 text-amber-800 border border-amber-200"
//                             : "text-slate-400"
//                         }`}
//                       >
//                         {emp.absent_days} hari
//                       </span>
//                     </td>
//                     <td className="p-4 text-right font-bold text-teal-600">
//                       {formatNum(emp.basic_salary)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {emp.has_bpjs ? (
//                         <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold border border-emerald-200">
//                           Terdaftar
//                         </span>
//                       ) : (
//                         <span className="px-2 py-1 bg-rose-100 text-rose-700 rounded text-xs font-bold border border-rose-200">
//                           Tidak Terdaftar
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {canAction("U", "Penggajian") && (
//                           <button
//                             type="button"
//                             onClick={() => openEmployeeModal("edit", emp)}
//                             title="Edit Karyawan"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {canAction("D", "Penggajian") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteEmployee(emp)}
//                             title="Hapus Karyawan"
//                             className="text-red-500 hover:bg-red-100 p-2 rounded transition-colors"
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
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 font-medium"
//                   >
//                     <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
//                     Belum ada data Karyawan yang tersimpan di sistem. Silakan
//                     tekan tombol &apos;Tambah Karyawan&apos;.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* RIWAYAT PENGGAJIAN & TOMBOL CETAK SLIP */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-6">
//         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex items-center gap-2">
//           <Archive className="w-4 h-4 text-slate-500" /> Riwayat Penggajian
//           &amp; Cetak Slip Gaji
//         </div>

//         <div className="p-4">
//           {payrolls.length > 0 ? (
//             payrolls.map((pr) => (
//               <div
//                 key={pr.id}
//                 className="mb-4 last:mb-0 border border-slate-200 rounded-lg overflow-hidden"
//               >
//                 <div className="bg-slate-100 p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200">
//                   <h4 className="font-bold text-slate-800">
//                     Periode: Bulan {pr.period_month} Tahun {pr.period_year}
//                   </h4>
//                   <span className="px-3 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-full border border-teal-200">
//                     Total Pencairan: {formatRp(pr.total_net)}
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-sm">
//                     <thead className="bg-slate-50 text-slate-600">
//                       <tr>
//                         <th className="p-3 font-semibold">Nama Karyawan</th>
//                         <th className="p-3 text-right font-semibold">
//                           Gaji Pokok (Kotor)
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           Potongan (Absen+BPJS)
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           Gaji Bersih (THP)
//                         </th>
//                         <th className="p-3 text-center font-semibold">Aksi</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {(pr.details || []).map((det) => (
//                         <tr
//                           key={det.id}
//                           className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
//                         >
//                           <td className="p-3 font-bold text-slate-800">
//                             {det.employee?.name || "-"}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 whitespace-nowrap">
//                             {formatRp(det.basic_salary)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 font-medium whitespace-nowrap">
//                             {formatRp(
//                               Number(det.bpjs_deduction || 0) +
//                                 Number(det.absence_deduction || 0)
//                             )}
//                           </td>
//                           <td className="p-3 text-right font-bold text-teal-700 whitespace-nowrap">
//                             {formatRp(det.net_salary)}
//                           </td>
//                           <td className="p-3 text-center whitespace-nowrap">
//                             <button
//                               type="button"
//                               onClick={() => handlePrintSlip(pr, det)}
//                               className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-1.5 rounded-md text-xs font-bold transition-colors shadow-sm inline-flex items-center gap-1.5"
//                             >
//                               <Printer className="w-3.5 h-3.5" /> Cetak Slip PDF
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="text-center text-slate-400 py-4 italic">
//               Belum ada riwayat penggajian yang diproses.
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODAL FORM KARYAWAN */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? "Ubah Data Karyawan"
//                   : "Tambah Data Karyawan Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEmployee} className="p-6 space-y-5">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     NIK (Nomor Induk Karyawan)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={50}
//                     value={nik}
//                     onChange={(e) => setNik(e.target.value)}
//                     placeholder="Cth: EMP-2611-001"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-mono text-sm uppercase"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Nama Lengkap
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={150}
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Nama sesuai KTP"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Jabatan (Posisi)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={100}
//                     value={position}
//                     onChange={(e) => setPosition(e.target.value)}
//                     placeholder="Cth: Staf Keuangan"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Nomor Rekening Bank (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={100}
//                     value={bankAccount}
//                     onChange={(e) => setBankAccount(e.target.value)}
//                     placeholder="Cth: BCA - 123456789"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Absen (Hari)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     max={31}
//                     value={absentDays}
//                     onChange={(e) => setAbsentDays(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm text-center font-semibold"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4 border-t border-slate-200 pt-5">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       Gaji Pokok (Basic Salary)
//                     </label>
//                     <div className="relative">
//                       <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
//                         Rp
//                       </span>
//                       <input
//                         type="text"
//                         inputMode="numeric"
//                         required
//                         placeholder="0"
//                         value={basicSalary}
//                         onChange={(e) =>
//                           setBasicSalary(formatRibuanValue(e.target.value))
//                         }
//                         className="w-full pl-10 pr-3 py-2.5 border border-slate-300 bg-white text-slate-800 rounded-lg font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       Status BPJS (JHT &amp; Kesehatan)
//                     </label>
//                     <select
//                       required
//                       value={hasBpjs}
//                       onChange={(e) =>
//                         setHasBpjs(e.target.value as "1" | "0")
//                       }
//                       className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm font-medium"
//                     >
//                       <option value="1">Terdaftar (Dipotong 3%)</option>
//                       <option value="0">
//                         Tidak Terdaftar (Tanpa Potongan)
//                       </option>
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingEmp}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold transition-colors flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingEmp ? "Menyimpan..." : "Simpan Karyawan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PayrollPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   CreditCard,
//   UserPlus,
//   PlayCircle,
//   Users,
//   Edit,
//   Trash2,
//   X,
//   Archive,
//   Printer,
//   Save,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type Employee = {
//   id: number;
//   nik: string;
//   name: string;
//   position: string;
//   basic_salary: number;
//   has_bpjs: boolean;
//   bank_account: string;
//   absent_days: number;
// };

// type PayrollDetail = {
//   id: number;
//   payroll_id: number;
//   employee_id: number;
//   basic_salary: number;
//   allowance: number;
//   bpjs_deduction: number;
//   absence_deduction: number;
//   tax_deduction: number;
//   net_salary: number;
//   employee: Employee;
// };

// type Payroll = {
//   id: number;
//   period_month: number;
//   period_year: number;
//   total_gross: number;
//   total_deduction: number;
//   total_net: number;
//   status: string;
//   journal_id?: number | null;
//   created_at: string;
//   details: PayrollDetail[];
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatNum = (v: number) =>
//   Math.round(Number(v || 0)).toLocaleString("id-ID");

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function PayrollPage() {
//   const { locale, t } = useLanguage();
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [payrolls, setPayrolls] = useState<Payroll[]>([]);
//   const [totalEmployees, setTotalEmployees] = useState(0);
//   const [estimasiGajiPokok, setEstimasiGajiPokok] = useState(0);
//   const [estimasiPotongan, setEstimasiPotongan] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [processing, setProcessing] = useState(false);

//   // Modal Tambah / Edit Karyawan
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [savingEmp, setSavingEmp] = useState(false);

//   const [nik, setNik] = useState("");
//   const [name, setName] = useState("");
//   const [position, setPosition] = useState("");
//   const [bankAccount, setBankAccount] = useState("");
//   const [absentDays, setAbsentDays] = useState("0");
//   const [basicSalary, setBasicSalary] = useState("");
//   const [hasBpjs, setHasBpjs] = useState<"1" | "0">("1");

//   const formatDateLong = (isoString: string): string => {
//     if (!isoString) return "-";
//     const d = new Date(isoString);
//     if (Number.isNaN(d.getTime())) return isoString;
//     return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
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

//   const fetchOverview = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/payroll`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data penggajian.");
//       }
//       setEmployees(json.employees || []);
//       setPayrolls(json.payrolls || []);
//       setTotalEmployees(Number(json.total_employees || 0));
//       setEstimasiGajiPokok(Number(json.estimasi_gaji_pokok || 0));
//       setEstimasiPotongan(Number(json.estimasi_potongan || 0));
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("expense.swalErrorTitle"),
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal memuat data penggajian.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders, t]);

//   useEffect(() => {
//     fetchOverview();
//   }, [fetchOverview]);

//   // --- MODAL KARYAWAN ---
//   const openEmployeeModal = (mode: "create" | "edit", emp?: Employee) => {
//     if (mode === "edit" && emp) {
//       setModalMode("edit");
//       setEditingId(emp.id);
//       setNik(emp.nik);
//       setName(emp.name);
//       setPosition(emp.position);
//       setBankAccount(emp.bank_account || "");
//       setAbsentDays(String(emp.absent_days ?? 0));
//       setBasicSalary(
//         formatRibuanValue(Math.floor(Number(emp.basic_salary) || 0))
//       );
//       setHasBpjs(emp.has_bpjs ? "1" : "0");
//     } else {
//       setModalMode("create");
//       setEditingId(null);
//       setNik("");
//       setName("");
//       setPosition("");
//       setBankAccount("");
//       setAbsentDays("0");
//       setBasicSalary("");
//       setHasBpjs("1");
//     }
//   };

//   const handleSaveEmployee = async (e: FormEvent) => {
//     e.preventDefault();
//     const salaryNum = parseRibuanValue(basicSalary);
//     const absentNum = Number(absentDays || 0);

//     if (absentNum < 0 || absentNum > 31) {
//       Swal.fire({
//         icon: "warning",
//         title: t("payroll.swalInvalidAbsentTitle"),
//         text: t("payroll.swalInvalidAbsentText"),
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingEmp(true);
//     Swal.fire({
//       title: t("payroll.swalSavingEmpTitle"),
//       text: t("expense.swalDeletingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/payroll/employees/${editingId}`
//         : `${API_BASE}/payroll/employees`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           nik: nik.trim().toUpperCase(),
//           name: name.trim(),
//           position: position.trim(),
//           basic_salary: salaryNum,
//           has_bpjs: hasBpjs === "1",
//           bank_account: bankAccount.trim(),
//           absent_days: absentNum,
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan data karyawan.");
//       }

//       setModalMode(null);
//       await fetchOverview();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text: json.message || "Data karyawan berhasil disimpan.",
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
//             : "Gagal menyimpan data karyawan.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingEmp(false);
//     }
//   };

//   const handleDeleteEmployee = async (emp: Employee) => {
//     const result = await Swal.fire({
//       title: t("payroll.swalDeleteTitle"),
//       html: escapeHtml(t("payroll.swalDeleteBody", { name: emp.name })),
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
//       const res = await fetch(`${API_BASE}/payroll/employees/${emp.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus data karyawan.");
//       }

//       await fetchOverview();

//       Swal.fire({
//         icon: "success",
//         title: t("expense.swalSuccessTitle"),
//         text:
//           json.message || "Data Karyawan berhasil dihapus dari sistem HRD.",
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
//             : "Gagal menghapus data karyawan.",
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- PROSES PENGGAJIAN BULAN INI ---
//   const handleProcessPayroll = async () => {
//     const confirm = await Swal.fire({
//       title: t("payroll.swalProcessTitle"),
//       text: t("payroll.swalProcessText"),
//       icon: "question",
//       showCancelButton: true,
//       confirmButtonColor: "#0d9488",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t("payroll.swalProcessConfirm"),
//       cancelButtonText: t("expense.cancel"),
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     setProcessing(true);
//     Swal.fire({
//       title: t("payroll.swalProcessingTitle"),
//       text: t("payroll.swalProcessingText"),
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/payroll/process`, {
//         method: "POST",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses penggajian.");
//       }

//       await fetchOverview();

//       Swal.fire({
//         icon: "success",
//         title: t("payroll.swalProcessSuccessTitle"),
//         text: json.message || "Gaji bulan ini berhasil diproses!",
//         timer: 4000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: t("payroll.swalProcessFailTitle"),
//         text:
//           err instanceof Error ? err.message : "Gagal memproses penggajian.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setProcessing(false);
//     }
//   };

//   // --- CETAK SLIP GAJI PDF ---
//   const handlePrintSlip = (payroll: Payroll, detail: PayrollDetail) => {
//     const emp = detail.employee;
//     const printDate = formatDateLong(payroll.created_at);

//     const slipHtml = `<!DOCTYPE html>
// <html lang="${locale}">
// <head>
//   <meta charset="UTF-8" />
//   <title>Slip Gaji - ${escapeHtml(emp?.name || "-")}</title>
//   <style>
//     body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #333; background: #fff; font-size: 14px; }
//     .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
//     .title { font-size: 22px; font-weight: bold; letter-spacing: 1px; }
//     .subtitle { font-size: 14px; color: #555; margin-top: 5px; }
//     .emp-info { margin-bottom: 30px; width: 100%; border-collapse: collapse; }
//     .emp-info td { padding: 6px; }
//     .salary-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; border: 1.5px solid #000; }
//     .salary-table th, .salary-table td { border: 1px solid #777; padding: 12px; text-align: left; }
//     .salary-table th { background-color: #f4f4f4; text-align: center; }
//     .right { text-align: right; }
//     .net-pay { font-size: 16px; font-weight: bold; background-color: #e2e8f0; }
//     .signatures { width: 100%; margin-top: 50px; text-align: center; }
//     .signatures td { padding-top: 80px; }
//     @media print { .no-print { display: none; } body { padding: 15mm; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px 15px;margin-bottom:20px;font-weight:bold;cursor:pointer;">🖨️ ${escapeHtml(
//     t("payroll.printSlipBtn")
//   )}</button>

//   <div class="header">
//     <div class="title">PT MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">SLIP GAJI KARYAWAN (CONFIDENTIAL)</div>
//     <div class="subtitle" style="font-weight:bold;margin-top:10px;">${escapeHtml(
//       t("payroll.periodLabel", {
//         month: payroll.period_month,
//         year: payroll.period_year,
//       })
//     )}</div>
//   </div>

//   <table class="emp-info">
//     <tr>
//       <td width="150"><strong>NIK Karyawan</strong></td><td width="10">:</td><td>${escapeHtml(
//         emp?.nik || "-"
//       )}</td>
//       <td width="150"><strong>Jabatan / Posisi</strong></td><td width="10">:</td><td>${escapeHtml(
//         emp?.position || "-"
//       )}</td>
//     </tr>
//     <tr>
//       <td><strong>Nama Lengkap</strong></td><td>:</td><td>${escapeHtml(
//         emp?.name || "-"
//       )}</td>
//       <td><strong>Rekening Bank</strong></td><td>:</td><td>${escapeHtml(
//         emp?.bank_account || "-"
//       )}</td>
//     </tr>
//   </table>

//   <table class="salary-table">
//     <thead>
//       <tr>
//         <th>KETERANGAN (KOMPONEN GAJI)</th>
//         <th class="right">NOMINAL (Rp)</th>
//       </tr>
//     </thead>
//     <tbody>
//       <tr>
//         <td>Gaji Pokok (Basic Salary)</td>
//         <td class="right">${formatNum(detail.basic_salary)}</td>
//       </tr>
//       <tr>
//         <td colspan="2" style="background-color:#f8f9fa;font-weight:bold;font-style:italic;">KOMPONEN POTONGAN</td>
//       </tr>
//       <tr>
//         <td>Potongan BPJS (Kesehatan &amp; Jaminan Hari Tua)</td>
//         <td class="right" style="color:red;">(${formatNum(
//           detail.bpjs_deduction
//         )})</td>
//       </tr>
//       <tr>
//         <td>Potongan Absensi / Kehadiran</td>
//         <td class="right" style="color:red;">(${formatNum(
//           detail.absence_deduction
//         )})</td>
//       </tr>
//       <tr class="net-pay">
//         <td>TOTAL GAJI BERSIH (TAKE HOME PAY)</td>
//         <td class="right">${formatRp(detail.net_salary)}</td>
//       </tr>
//     </tbody>
//   </table>

//   <table class="signatures">
//     <tr>
//       <td width="50%">Penerima,<br><br><br><br><br><strong>${escapeHtml(
//         emp?.name || "-"
//       )}</strong></td>
//       <td width="50%">Surabaya, ${escapeHtml(
//         printDate
//       )}<br>Dibuat Oleh,<br><br><br><br><br><strong>HRD &amp; Keuangan</strong></td>
//     </tr>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(slipHtml);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <CreditCard className="w-7 h-7 text-teal-600" /> {t("payroll.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("payroll.subtitle")}</p>
//         </div>

//         {canAction("C", "Penggajian") && (
//           <div className="flex flex-wrap items-center gap-3">
//             <button
//               type="button"
//               onClick={() => openEmployeeModal("create")}
//               className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <UserPlus className="w-4 h-4 text-blue-600" />{" "}
//               {t("payroll.addEmployeeBtn")}
//             </button>

//             <button
//               type="button"
//               onClick={handleProcessPayroll}
//               disabled={processing || employees.length === 0}
//               className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm flex items-center gap-2"
//             >
//               <PlayCircle className="w-4 h-4" />{" "}
//               {processing
//                 ? t("payroll.processing")
//                 : t("payroll.processPayrollBtn")}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* RINGKASAN HRD */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-blue-500">
//           <p className="text-sm text-slate-500 font-bold uppercase mb-2">
//             {t("payroll.activeEmployees")}
//           </p>
//           <h3 className="text-3xl font-bold text-slate-800">
//             {totalEmployees}{" "}
//             <span className="text-sm font-normal text-slate-400">
//               {t("payroll.peopleUnit")}
//             </span>
//           </h3>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-teal-500">
//           <p className="text-sm text-slate-500 font-bold uppercase mb-2">
//             {t("payroll.estBasicSalary")}
//           </p>
//           <h3 className="text-3xl font-bold text-teal-600">
//             {formatRp(estimasiGajiPokok)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">
//             {t("payroll.currentMonth")}
//           </p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-rose-500">
//           <p className="text-sm text-slate-500 font-bold uppercase mb-2">
//             {t("payroll.estDeductions")}
//           </p>
//           <h3 className="text-3xl font-bold text-rose-600">
//             {formatRp(estimasiPotongan)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">
//             {t("payroll.deductedFromGross")}
//           </p>
//         </div>
//       </div>

//       {/* TABEL DATA KARYAWAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex justify-between items-center">
//           <span className="flex items-center gap-2">
//             <Users className="w-5 h-5 text-slate-500" />{" "}
//             {t("payroll.employeeDbTitle")}
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-slate-600 w-28">
//                   {t("payroll.colNik")}
//                 </th>
//                 <th className="p-4 text-slate-600">
//                   {t("payroll.colFullName")}
//                 </th>
//                 <th className="p-4 text-slate-600">
//                   {t("payroll.colPosition")}
//                 </th>
//                 <th className="p-4 text-slate-600 text-center">
//                   {t("payroll.colAbsent")}
//                 </th>
//                 <th className="p-4 text-slate-600 text-right">
//                   {t("payroll.colBasicSalary")}
//                 </th>
//                 <th className="p-4 text-slate-600 text-center">
//                   {t("payroll.colBpjsStatus")}
//                 </th>
//                 <th className="p-4 text-slate-600 text-center w-28">
//                   {t("payroll.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     {t("payroll.loadingEmployees")}
//                   </td>
//                 </tr>
//               ) : employees.length > 0 ? (
//                 employees.map((emp) => (
//                   <tr
//                     key={emp.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 font-mono font-bold text-slate-500">
//                       {emp.nik}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800">
//                       {emp.name}
//                       {emp.bank_account && (
//                         <span className="block text-xs font-normal text-slate-400">
//                           {emp.bank_account}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4">
//                       <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold border border-slate-200">
//                         {emp.position}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <span
//                         className={`px-2 py-0.5 rounded text-xs font-bold ${
//                           emp.absent_days > 0
//                             ? "bg-amber-100 text-amber-800 border border-amber-200"
//                             : "text-slate-400"
//                         }`}
//                       >
//                         {t("payroll.daysUnit", { days: emp.absent_days })}
//                       </span>
//                     </td>
//                     <td className="p-4 text-right font-bold text-teal-600">
//                       {formatNum(emp.basic_salary)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {emp.has_bpjs ? (
//                         <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold border border-emerald-200">
//                           {t("payroll.bpjsRegistered")}
//                         </span>
//                       ) : (
//                         <span className="px-2 py-1 bg-rose-100 text-rose-700 rounded text-xs font-bold border border-rose-200">
//                           {t("payroll.bpjsUnregistered")}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {canAction("U", "Penggajian") && (
//                           <button
//                             type="button"
//                             onClick={() => openEmployeeModal("edit", emp)}
//                             title={t("payroll.editEmployeeTitle")}
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded transition-colors"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {canAction("D", "Penggajian") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteEmployee(emp)}
//                             title={t("payroll.deleteEmployeeTitle")}
//                             className="text-red-500 hover:bg-red-100 p-2 rounded transition-colors"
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
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 font-medium"
//                   >
//                     <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
//                     {t("payroll.emptyEmployees")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* RIWAYAT PENGGAJIAN & TOMBOL CETAK SLIP */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-6">
//         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex items-center gap-2">
//           <Archive className="w-4 h-4 text-slate-500" />{" "}
//           {t("payroll.historyTitle")}
//         </div>

//         <div className="p-4">
//           {payrolls.length > 0 ? (
//             payrolls.map((pr) => (
//               <div
//                 key={pr.id}
//                 className="mb-4 last:mb-0 border border-slate-200 rounded-lg overflow-hidden"
//               >
//                 <div className="bg-slate-100 p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200">
//                   <h4 className="font-bold text-slate-800">
//                     {t("payroll.periodLabel", {
//                       month: pr.period_month,
//                       year: pr.period_year,
//                     })}
//                   </h4>
//                   <span className="px-3 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-full border border-teal-200">
//                     {t("payroll.totalDisbursement")} {formatRp(pr.total_net)}
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-sm">
//                     <thead className="bg-slate-50 text-slate-600">
//                       <tr>
//                         <th className="p-3 font-semibold">
//                           {t("payroll.colEmployeeName")}
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           {t("payroll.colGrossSalary")}
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           {t("payroll.colDeductions")}
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           {t("payroll.colNetSalary")}
//                         </th>
//                         <th className="p-3 text-center font-semibold">
//                           {t("payroll.colAction")}
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {(pr.details || []).map((det) => (
//                         <tr
//                           key={det.id}
//                           className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
//                         >
//                           <td className="p-3 font-bold text-slate-800">
//                             {det.employee?.name || "-"}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 whitespace-nowrap">
//                             {formatRp(det.basic_salary)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 font-medium whitespace-nowrap">
//                             {formatRp(
//                               Number(det.bpjs_deduction || 0) +
//                                 Number(det.absence_deduction || 0)
//                             )}
//                           </td>
//                           <td className="p-3 text-right font-bold text-teal-700 whitespace-nowrap">
//                             {formatRp(det.net_salary)}
//                           </td>
//                           <td className="p-3 text-center whitespace-nowrap">
//                             <button
//                               type="button"
//                               onClick={() => handlePrintSlip(pr, det)}
//                               className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-1.5 rounded-md text-xs font-bold transition-colors shadow-sm inline-flex items-center gap-1.5"
//                             >
//                               <Printer className="w-3.5 h-3.5" />{" "}
//                               {t("payroll.printSlipBtn")}
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="text-center text-slate-400 py-4 italic">
//               {t("payroll.emptyHistory")}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODAL FORM KARYAWAN */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[70] p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? t("payroll.modalEditTitle")
//                   : t("payroll.modalCreateTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEmployee} className="p-6 space-y-5">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("payroll.nikLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={50}
//                     value={nik}
//                     onChange={(e) => setNik(e.target.value)}
//                     placeholder={t("payroll.nikPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-mono text-sm uppercase"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("payroll.colFullName")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={150}
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder={t("payroll.fullNamePlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("payroll.positionLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={100}
//                     value={position}
//                     onChange={(e) => setPosition(e.target.value)}
//                     placeholder={t("payroll.positionPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("payroll.bankAccountLabel")}
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={100}
//                     value={bankAccount}
//                     onChange={(e) => setBankAccount(e.target.value)}
//                     placeholder={t("payroll.bankAccountPlaceholder")}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     {t("payroll.absentDaysLabel")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     max={31}
//                     value={absentDays}
//                     onChange={(e) => setAbsentDays(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm text-center font-semibold"
//                   />
//                 </div>
//               </div>

//               <div className="mt-4 border-t border-slate-200 pt-5">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("payroll.basicSalaryLabel")}
//                     </label>
//                     <div className="relative">
//                       <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
//                         Rp
//                       </span>
//                       <input
//                         type="text"
//                         inputMode="numeric"
//                         required
//                         placeholder="0"
//                         value={basicSalary}
//                         onChange={(e) =>
//                           setBasicSalary(formatRibuanValue(e.target.value))
//                         }
//                         className="w-full pl-10 pr-3 py-2.5 border border-slate-300 bg-white text-slate-800 rounded-lg font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">
//                       {t("payroll.bpjsLabel")}
//                     </label>
//                     <select
//                       required
//                       value={hasBpjs}
//                       onChange={(e) =>
//                         setHasBpjs(e.target.value as "1" | "0")
//                       }
//                       className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 text-sm font-medium"
//                     >
//                       <option value="1">{t("payroll.bpjsOptionYes")}</option>
//                       <option value="0">{t("payroll.bpjsOptionNo")}</option>
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   {t("expense.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingEmp}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold transition-colors flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingEmp
//                     ? t("expense.saving")
//                     : t("payroll.saveEmployeeBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PayrollPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   CreditCard,
//   UserPlus,
//   PlayCircle,
//   Users,
//   Edit,
//   Trash2,
//   Archive,
//   Printer,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type EmployeeRow = {
//   id: number;
//   nik: string;
//   name: string;
//   position: string;
//   basic_salary: number;
//   has_bpjs: boolean;
//   bank_account?: string | null;
//   absent_days: number;
// };

// type PayrollDetailRow = {
//   id: number;
//   payroll_id: number;
//   employee_id: number;
//   basic_salary: number;
//   allowance: number;
//   bpjs_deduction: number;
//   absence_deduction: number;
//   tax_deduction: number;
//   net_salary: number;
//   employee?: {
//     id: number;
//     nik: string;
//     name: string;
//     position: string;
//     bank_account?: string | null;
//   } | null;
// };

// type PayrollRecord = {
//   id: number;
//   period_month: number;
//   period_year: number;
//   status: string;
//   total_gross: number;
//   total_deduction: number;
//   total_net: number;
//   created_at: string;
//   details: PayrollDetailRow[];
// };

// type SlipPrintData = {
//   payroll: {
//     id: number;
//     period_month: number;
//     period_year: number;
//     created_at: string;
//   };
//   detail: PayrollDetailRow;
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatNum = (val: number) => Math.round(val).toLocaleString("id-ID");

// const formatFullDate = (dateStr?: string) => {
//   if (!dateStr) return "-";
//   const d = new Date(dateStr);
//   if (Number.isNaN(d.getTime())) return dateStr;
//   return d.toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });
// };

// export default function PayrollPage() {
//   const [employees, setEmployees] = useState<EmployeeRow[]>([]);
//   const [payrolls, setPayrolls] = useState<PayrollRecord[]>([]);
//   const [totalEmployees, setTotalEmployees] = useState(0);
//   const [estimasiGajiPokok, setEstimasiGajiPokok] = useState(0);
//   const [estimasiPotongan, setEstimasiPotongan] = useState(0);
//   const [permissions, setPermissions] = useState({
//     can_create: true,
//     can_update: true,
//     can_delete: true,
//   });

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [processingPayroll, setProcessingPayroll] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Employee
//   const [showEmpModal, setShowEmpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [nik, setNik] = useState("");
//   const [name, setName] = useState("");
//   const [position, setPosition] = useState("");
//   const [bankAccount, setBankAccount] = useState("");
//   const [absentDays, setAbsentDays] = useState<number>(0);
//   const [basicSalary, setBasicSalary] = useState<number>(0);
//   const [hasBpjs, setHasBpjs] = useState<boolean>(true);

//   // Modal Print Slip Gaji (pengganti slip_print.blade.php)
//   const [slipData, setSlipData] = useState<SlipPrintData | null>(null);

//   const fetchPayroll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/payroll");
//       const d = res.data?.data;
//       setEmployees(d?.employees ?? []);
//       setPayrolls(d?.payrolls ?? []);
//       setTotalEmployees(Number(d?.totalEmployees ?? 0));
//       setEstimasiGajiPokok(Number(d?.estimasiGajiPokok ?? 0));
//       setEstimasiPotongan(Number(d?.estimasiPotongan ?? 0));
//       if (d?.permissions) setPermissions(d.permissions);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penggajian."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchPayroll();
//   }, [fetchPayroll]);

//   const openCreateModal = () => {
//     setEditingId(null);
//     setNik("");
//     setName("");
//     setPosition("");
//     setBankAccount("");
//     setAbsentDays(0);
//     setBasicSalary(0);
//     setHasBpjs(true);
//     setShowEmpModal(true);
//   };

//   const openEditModal = (emp: EmployeeRow) => {
//     setEditingId(emp.id);
//     setNik(emp.nik);
//     setName(emp.name);
//     setPosition(emp.position);
//     setBankAccount(emp.bank_account || "");
//     setAbsentDays(emp.absent_days ?? 0);
//     setBasicSalary(Math.floor(emp.basic_salary) || 0);
//     setHasBpjs(Boolean(emp.has_bpjs));
//     setShowEmpModal(true);
//   };

//   const handleSaveEmployee = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       nik: nik.trim().toUpperCase(),
//       name: name.trim(),
//       position: position.trim(),
//       bank_account: bankAccount.trim() || null,
//       absent_days: absentDays,
//       basic_salary: basicSalary,
//       has_bpjs: hasBpjs,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/payroll/employees/${editingId}`, payload)
//         : await api.post("/payroll/employees", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data karyawan berhasil disimpan.",
//       });
//       setShowEmpModal(false);
//       await fetchPayroll();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data karyawan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteEmployee = async (emp: EmployeeRow) => {
//     if (
//       !window.confirm(
//         `Apakah Anda sangat yakin ingin menghapus data karyawan "${emp.name}" dari sistem HRD?`
//       )
//     )
//       return;

//     setFeedback(null);
//     try {
//       const res = await api.delete(`/payroll/employees/${emp.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data karyawan berhasil dihapus.",
//       });
//       await fetchPayroll();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus data karyawan."),
//       });
//     }
//   };

//   const handleProcessPayroll = async () => {
//     const confirmed = window.confirm(
//       "Proses penggajian akan memotong Saldo Kas/Bank secara langsung dan mencetak rekap otomatis. Tindakan ini tidak bisa dibatalkan. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     setProcessingPayroll(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/payroll/process");
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penggajian bulan ini berhasil diproses!",
//       });
//       await fetchPayroll();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penggajian bulan ini."),
//       });
//     } finally {
//       setProcessingPayroll(false);
//     }
//   };

//   const handleOpenSlip = async (payrollId: number, employeeId: number) => {
//     setFeedback(null);
//     try {
//       const res = await api.get(`/payroll/${payrollId}/slip/${employeeId}`);
//       if (res.data?.data) {
//         setSlipData(res.data.data);
//       }
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data slip gaji."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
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
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <CreditCard className="w-7 h-7 text-teal-600 dark:text-teal-400" />{" "}
//             Penggajian (Payroll) &amp; HR
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data karyawan, komponen gaji, hitung BPJS, dan proses slip
//             gaji.
//           </p>
//         </div>

//         {permissions.can_create && (
//           <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//             >
//               <UserPlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
//               Tambah Karyawan
//             </button>

//             <button
//               type="button"
//               disabled={processingPayroll || loading}
//               onClick={handleProcessPayroll}
//               className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//             >
//               <PlayCircle className="w-4 h-4" />{" "}
//               {processingPayroll
//                 ? "Memproses Gaji..."
//                 : "Proses Gaji Bulan Ini"}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* 3 KARTU RINGKASAN HRD */}
//       {loading ? (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse print:hidden">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Total Karyawan Aktif
//             </p>
//             <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
//               {totalEmployees}{" "}
//               <span className="text-sm font-normal text-slate-400">Orang</span>
//             </h3>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-teal-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Estimasi Beban Gaji Pokok
//             </p>
//             <h3 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
//               {formatRp(estimasiGajiPokok)}
//             </h3>
//             <p className="text-xs text-slate-400 mt-2">Bulan berjalan</p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Estimasi Potongan (BPJS 3% + Absen)
//             </p>
//             <h3 className="text-3xl font-bold text-rose-600 dark:text-rose-400">
//               {formatRp(estimasiPotongan)}
//             </h3>
//             <p className="text-xs text-slate-400 mt-2">
//               Dipotong dari gaji kotor
//             </p>
//           </div>
//         </div>
//       )}

//       {/* TABEL DATABASE KARYAWAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//           <Users className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
//           Database Karyawan (Master Data)
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28">NIK</th>
//                 <th className="p-4">Nama Lengkap</th>
//                 <th className="p-4">Jabatan</th>
//                 <th className="p-4 text-center w-24">Absen</th>
//                 <th className="p-4 text-right">Gaji Pokok (Rp)</th>
//                 <th className="p-4 text-center">Status BPJS</th>
//                 <th className="p-4 text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : employees.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-medium"
//                   >
//                     <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     Belum ada data Karyawan yang tersimpan di sistem. Silakan
//                     tekan tombol &apos;Tambah Karyawan&apos;.
//                   </td>
//                 </tr>
//               ) : (
//                 employees.map((emp) => (
//                   <tr
//                     key={emp.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 font-mono font-bold text-slate-500 dark:text-slate-400">
//                       {emp.nik}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800 dark:text-white">
//                       {emp.name}
//                     </td>
//                     <td className="p-4">
//                       <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-bold border border-slate-200 dark:border-slate-600">
//                         {emp.position}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center font-bold">
//                       {emp.absent_days > 0 ? (
//                         <span className="text-rose-600 dark:text-rose-400">
//                           {emp.absent_days} hr
//                         </span>
//                       ) : (
//                         <span className="text-slate-400">0</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-right font-bold text-teal-600 dark:text-teal-400">
//                       {formatNum(emp.basic_salary)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {emp.has_bpjs ? (
//                         <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-bold border border-emerald-200 dark:border-emerald-800/30">
//                           Terdaftar
//                         </span>
//                       ) : (
//                         <span className="px-2 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded text-xs font-bold border border-rose-200 dark:border-rose-800/30">
//                           Tidak Terdaftar
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(emp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded"
//                             title="Edit Karyawan"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteEmployee(emp)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded"
//                             title="Hapus Karyawan"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* RIWAYAT PENGGAJIAN & SLIP GAJI */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//           <Archive className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
//           Riwayat Penggajian &amp; Cetak Slip Gaji
//         </div>

//         <div className="p-4 space-y-4">
//           {loading ? (
//             <div className="space-y-4 animate-pulse">
//               <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             </div>
//           ) : payrolls.length === 0 ? (
//             <div className="text-center text-slate-400 py-4 italic">
//               Belum ada riwayat penggajian yang diproses.
//             </div>
//           ) : (
//             payrolls.map((pr) => (
//               <div
//                 key={pr.id}
//                 className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
//               >
//                 <div className="bg-slate-100 dark:bg-slate-700/50 p-3 flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-700">
//                   <h4 className="font-bold text-slate-800 dark:text-white">
//                     Periode: Bulan {pr.period_month} Tahun {pr.period_year}
//                   </h4>
//                   <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-400 text-xs font-bold rounded-full border border-teal-200 dark:border-teal-800/30">
//                     Total Pencairan: {formatRp(pr.total_net)}
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-sm">
//                     <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-600 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3 font-semibold">Nama Karyawan</th>
//                         <th className="p-3 text-right font-semibold">
//                           Gaji Pokok (Kotor)
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           Potongan (Absen + BPJS)
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           Gaji Bersih (THP)
//                         </th>
//                         <th className="p-3 text-center font-semibold">Aksi</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {pr.details.map((det) => (
//                         <tr
//                           key={det.id}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <td className="p-3 font-bold text-slate-800 dark:text-white">
//                             {det.employee?.name || `Karyawan #${det.employee_id}`}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(det.basic_salary)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-medium">
//                             {formatRp(
//                               det.bpjs_deduction + det.absence_deduction
//                             )}
//                           </td>
//                           <td className="p-3 text-right font-bold text-teal-700 dark:text-teal-400">
//                             {formatRp(det.net_salary)}
//                           </td>
//                           <td className="p-3 text-center">
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 handleOpenSlip(pr.id, det.employee_id)
//                               }
//                               className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-sm inline-flex items-center gap-1.5"
//                             >
//                               <Printer className="w-3.5 h-3.5" /> Cetak Slip PDF
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>

//       {/* MODAL FORM TAMBAH / EDIT KARYAWAN */}
//       {showEmpModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-teal-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? "Ubah Data Karyawan"
//                   : "Tambah Data Karyawan Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowEmpModal(false)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEmployee} className="p-6 space-y-5">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     NIK (Nomor Induk Karyawan)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={50}
//                     value={nik}
//                     onChange={(e) => setNik(e.target.value)}
//                     placeholder="Cth: EMP-2611-001"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-mono text-sm uppercase"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Nama Lengkap
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={150}
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Nama sesuai KTP"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Jabatan (Posisi)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={100}
//                     value={position}
//                     onChange={(e) => setPosition(e.target.value)}
//                     placeholder="Cth: Staf Keuangan"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Nomor Rekening Bank (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={100}
//                     value={bankAccount}
//                     onChange={(e) => setBankAccount(e.target.value)}
//                     placeholder="Cth: BCA - 123456789"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Absen (Hari)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     max={31}
//                     value={absentDays}
//                     onChange={(e) =>
//                       setAbsentDays(Math.max(0, Number(e.target.value) || 0))
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-bold text-center"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gaji Pokok (Basic Salary)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       required
//                       min={0}
//                       value={basicSalary || ""}
//                       onChange={(e) =>
//                         setBasicSalary(Number(e.target.value) || 0)
//                       }
//                       placeholder="0"
//                       className="w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg font-bold"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Status BPJS (JHT &amp; Kesehatan)
//                   </label>
//                   <select
//                     value={hasBpjs ? "1" : "0"}
//                     onChange={(e) => setHasBpjs(e.target.value === "1")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 text-sm font-medium"
//                   >
//                     <option value="1">Terdaftar (Dipotong 3%)</option>
//                     <option value="0">Tidak Terdaftar (Tanpa Potongan)</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowEmpModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan Karyawan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW SLIP GAJI (Pengganti payroll/slip_print.blade.php) */}
//       {slipData && (
//         <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0">
//           <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Slip Gaji — {slipData.detail.employee?.name || "-"}
//               </span>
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
//                   onClick={() => setSlipData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-8 sm:p-10 text-slate-800 text-sm font-sans">
//               <div className="text-center border-b-2 border-black pb-5 mb-7">
//                 <div className="text-2xl font-bold tracking-wider">
//                   PT BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-sm text-slate-500 mt-1">
//                   SLIP GAJI KARYAWAN (CONFIDENTIAL)
//                 </div>
//                 <div className="text-sm font-bold text-slate-700 mt-2.5">
//                   Periode: Bulan {slipData.payroll.period_month} Tahun{" "}
//                   {slipData.payroll.period_year}
//                 </div>
//               </div>

//               <table className="w-full mb-7 border-collapse">
//                 <tbody>
//                   <tr>
//                     <td className="py-1.5 w-36 font-bold">NIK Karyawan</td>
//                     <td className="py-1.5 w-4">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.nik || "-"}
//                     </td>
//                     <td className="py-1.5 w-36 font-bold">Jabatan / Posisi</td>
//                     <td className="py-1.5 w-4">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.position || "-"}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="py-1.5 font-bold">Nama Lengkap</td>
//                     <td className="py-1.5">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.name || "-"}
//                     </td>
//                     <td className="py-1.5 font-bold">Rekening Bank</td>
//                     <td className="py-1.5">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.bank_account || "-"}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <table className="w-full border-collapse border-[1.5px] border-black mb-8">
//                 <thead>
//                   <tr className="bg-slate-100">
//                     <th className="border border-slate-500 p-3 text-center">
//                       KETERANGAN (KOMPONEN GAJI)
//                     </th>
//                     <th className="border border-slate-500 p-3 text-right w-48">
//                       NOMINAL (Rp)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Gaji Pokok (Basic Salary)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right">
//                       {formatNum(slipData.detail.basic_salary)}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td
//                       colSpan={2}
//                       className="border border-slate-500 p-3 bg-slate-50 font-bold italic"
//                     >
//                       KOMPONEN POTONGAN
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Potongan BPJS (Kesehatan &amp; Jaminan Hari Tua)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right text-red-600">
//                       ({formatNum(slipData.detail.bpjs_deduction)})
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Potongan Absensi / Kehadiran
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right text-red-600">
//                       ({formatNum(slipData.detail.absence_deduction)})
//                     </td>
//                   </tr>
//                   <tr className="bg-slate-200 text-base font-bold">
//                     <td className="border border-slate-500 p-3">
//                       TOTAL GAJI BERSIH (TAKE HOME PAY)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right">
//                       {formatRp(slipData.detail.net_salary)}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <table className="w-full text-center mt-10">
//                 <tbody>
//                   <tr>
//                     <td className="w-1/2 align-top">
//                       <div>Penerima,</div>
//                       <div className="h-20" />
//                       <strong>{slipData.detail.employee?.name || "-"}</strong>
//                     </td>
//                     <td className="w-1/2 align-top">
//                       <div>
//                         Surabaya, {formatFullDate(slipData.payroll.created_at)}
//                       </div>
//                       <div>Dibuat Oleh,</div>
//                       <div className="h-16" />
//                       <strong>HRD &amp; Keuangan</strong>
//                     </td>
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

// // src/pages/PayrollPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   CreditCard,
//   UserPlus,
//   PlayCircle,
//   Users,
//   Edit,
//   Trash2,
//   Archive,
//   Printer,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type EmployeeRow = {
//   id: number;
//   nik: string;
//   name: string;
//   position: string;
//   basic_salary: number;
//   has_bpjs: boolean;
//   bank_account?: string | null;
//   absent_days: number;
// };

// type PayrollDetailRow = {
//   id: number;
//   payroll_id: number;
//   employee_id: number;
//   basic_salary: number;
//   allowance: number;
//   bpjs_deduction: number;
//   absence_deduction: number;
//   tax_deduction: number;
//   net_salary: number;
//   employee?: {
//     id: number;
//     nik: string;
//     name: string;
//     position: string;
//     bank_account?: string | null;
//   } | null;
// };

// type PayrollRecord = {
//   id: number;
//   period_month: number;
//   period_year: number;
//   status: string;
//   total_gross: number;
//   total_deduction: number;
//   total_net: number;
//   created_at: string;
//   details: PayrollDetailRow[];
// };

// type SlipPrintData = {
//   payroll: {
//     id: number;
//     period_month: number;
//     period_year: number;
//     created_at: string;
//   };
//   detail: PayrollDetailRow;
// };

// type PayrollCache = {
//   employees: EmployeeRow[];
//   payrolls: PayrollRecord[];
//   totalEmployees: number;
//   estimasiGajiPokok: number;
//   estimasiPotongan: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// const CACHE_KEY = "bmp_payroll_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatNum = (val: number) => Math.round(val).toLocaleString("id-ID");

// const formatFullDate = (dateStr?: string) => {
//   if (!dateStr) return "-";
//   const d = new Date(dateStr);
//   if (Number.isNaN(d.getTime())) return dateStr;
//   return d.toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });
// };

// const computeSummary = (list: EmployeeRow[]) => {
//   let estimasiGajiPokok = 0;
//   let estimasiPotongan = 0;
//   for (const emp of list) {
//     estimasiGajiPokok += emp.basic_salary;
//     const bpjs = emp.has_bpjs ? emp.basic_salary * 0.03 : 0;
//     const absen = emp.absent_days * (emp.basic_salary / 22);
//     estimasiPotongan += bpjs + absen;
//   }
//   return {
//     totalEmployees: list.length,
//     estimasiGajiPokok,
//     estimasiPotongan,
//   };
// };

// export default function PayrollPage() {
//   const initialCacheRef = useRef<PayrollCache | null>(
//     readSwrCache<PayrollCache>(CACHE_KEY)
//   );

//   const [employees, setEmployees] = useState<EmployeeRow[]>(
//     () => initialCacheRef.current?.employees ?? []
//   );
//   const [payrolls, setPayrolls] = useState<PayrollRecord[]>(
//     () => initialCacheRef.current?.payrolls ?? []
//   );
//   const [totalEmployees, setTotalEmployees] = useState<number>(
//     () => initialCacheRef.current?.totalEmployees ?? 0
//   );
//   const [estimasiGajiPokok, setEstimasiGajiPokok] = useState<number>(
//     () => initialCacheRef.current?.estimasiGajiPokok ?? 0
//   );
//   const [estimasiPotongan, setEstimasiPotongan] = useState<number>(
//     () => initialCacheRef.current?.estimasiPotongan ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [processingPayroll, setProcessingPayroll] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Employee
//   const [showEmpModal, setShowEmpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [nik, setNik] = useState("");
//   const [name, setName] = useState("");
//   const [position, setPosition] = useState("");
//   const [bankAccount, setBankAccount] = useState("");
//   const [absentDays, setAbsentDays] = useState<number>(0);
//   const [basicSalary, setBasicSalary] = useState<number>(0);
//   const [hasBpjs, setHasBpjs] = useState<boolean>(true);

//   // Modal Print Slip Gaji
//   const [slipData, setSlipData] = useState<SlipPrintData | null>(null);

//   const fetchPayroll = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/payroll", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: PayrollCache = {
//         employees: d?.employees ?? [],
//         payrolls: d?.payrolls ?? [],
//         totalEmployees: Number(d?.totalEmployees ?? 0),
//         estimasiGajiPokok: Number(d?.estimasiGajiPokok ?? 0),
//         estimasiPotongan: Number(d?.estimasiPotongan ?? 0),
//         permissions: d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         },
//       };

//       setEmployees(fresh.employees);
//       setPayrolls(fresh.payrolls);
//       setTotalEmployees(fresh.totalEmployees);
//       setEstimasiGajiPokok(fresh.estimasiGajiPokok);
//       setEstimasiPotongan(fresh.estimasiPotongan);
//       setPermissions(fresh.permissions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penggajian."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchPayroll(false);
//     const handleUpdated = () => fetchPayroll(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchPayroll]);

//   const openCreateModal = () => {
//     setEditingId(null);
//     setNik("");
//     setName("");
//     setPosition("");
//     setBankAccount("");
//     setAbsentDays(0);
//     setBasicSalary(0);
//     setHasBpjs(true);
//     setShowEmpModal(true);
//   };

//   const openEditModal = (emp: EmployeeRow) => {
//     setEditingId(emp.id);
//     setNik(emp.nik);
//     setName(emp.name);
//     setPosition(emp.position);
//     setBankAccount(emp.bank_account || "");
//     setAbsentDays(emp.absent_days ?? 0);
//     setBasicSalary(Math.floor(emp.basic_salary) || 0);
//     setHasBpjs(Boolean(emp.has_bpjs));
//     setShowEmpModal(true);
//   };

//   const handleSaveEmployee = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       nik: nik.trim().toUpperCase(),
//       name: name.trim(),
//       position: position.trim(),
//       bank_account: bankAccount.trim() || null,
//       absent_days: absentDays,
//       basic_salary: basicSalary,
//       has_bpjs: hasBpjs,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/payroll/employees/${editingId}`, payload)
//         : await api.post("/payroll/employees", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data karyawan berhasil disimpan.",
//       });
//       setShowEmpModal(false);
//       await fetchPayroll(true);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data karyawan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika karyawan terikat riwayat payroll)
//   const handleDeleteEmployee = async (emp: EmployeeRow) => {
//     if (
//       !window.confirm(
//         `Apakah Anda sangat yakin ingin menghapus data karyawan "${emp.name}" dari sistem HRD?`
//       )
//     )
//       return;

//     const prevEmployees = employees;
//     const prevSummary = {
//       totalEmployees,
//       estimasiGajiPokok,
//       estimasiPotongan,
//     };

//     const nextEmployees = employees.filter((item) => item.id !== emp.id);
//     const nextSummary = computeSummary(nextEmployees);

//     setFeedback(null);
//     setEmployees(nextEmployees);
//     setTotalEmployees(nextSummary.totalEmployees);
//     setEstimasiGajiPokok(nextSummary.estimasiGajiPokok);
//     setEstimasiPotongan(nextSummary.estimasiPotongan);
//     writeSwrCache(CACHE_KEY, {
//       employees: nextEmployees,
//       payrolls,
//       ...nextSummary,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/payroll/employees/${emp.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data karyawan berhasil dihapus.",
//       });
//     } catch (err) {
//       setEmployees(prevEmployees);
//       setTotalEmployees(prevSummary.totalEmployees);
//       setEstimasiGajiPokok(prevSummary.estimasiGajiPokok);
//       setEstimasiPotongan(prevSummary.estimasiPotongan);
//       writeSwrCache(CACHE_KEY, {
//         employees: prevEmployees,
//         payrolls,
//         ...prevSummary,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus data karyawan."),
//       });
//     }
//   };

//   const handleProcessPayroll = async () => {
//     const confirmed = window.confirm(
//       "Proses penggajian akan memotong Saldo Kas/Bank secara langsung dan mencetak rekap otomatis. Tindakan ini tidak bisa dibatalkan. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     setProcessingPayroll(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/payroll/process");
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penggajian bulan ini berhasil diproses!",
//       });
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchPayroll(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penggajian bulan ini."),
//       });
//     } finally {
//       setProcessingPayroll(false);
//     }
//   };

//   // Buka slip gaji instan (0ms) dari data payroll yang sudah ter-load di memori
//   const handleOpenSlipInstant = (pr: PayrollRecord, det: PayrollDetailRow) => {
//     setSlipData({
//       payroll: {
//         id: pr.id,
//         period_month: pr.period_month,
//         period_year: pr.period_year,
//         created_at: pr.created_at,
//       },
//       detail: det,
//     });
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <CreditCard className="w-7 h-7 text-teal-600 dark:text-teal-400" />{" "}
//             Penggajian (Payroll) &amp; HR
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data karyawan, komponen gaji, hitung BPJS, dan proses slip
//             gaji.
//           </p>
//         </div>

//         {permissions.can_create && (
//           <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <UserPlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
//               Tambah Karyawan
//             </button>

//             <button
//               type="button"
//               disabled={processingPayroll || loading}
//               onClick={handleProcessPayroll}
//               className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <PlayCircle className="w-4 h-4" />{" "}
//               {processingPayroll
//                 ? "Memproses Gaji..."
//                 : "Proses Gaji Bulan Ini"}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* 3 KARTU RINGKASAN HRD */}
//       {loading ? (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse print:hidden">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Total Karyawan Aktif
//             </p>
//             <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
//               {totalEmployees}{" "}
//               <span className="text-sm font-normal text-slate-400">Orang</span>
//             </h3>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-teal-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Estimasi Beban Gaji Pokok
//             </p>
//             <h3 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
//               {formatRp(estimasiGajiPokok)}
//             </h3>
//             <p className="text-xs text-slate-400 mt-2">Bulan berjalan</p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Estimasi Potongan (BPJS 3% + Absen)
//             </p>
//             <h3 className="text-3xl font-bold text-rose-600 dark:text-rose-400">
//               {formatRp(estimasiPotongan)}
//             </h3>
//             <p className="text-xs text-slate-400 mt-2">
//               Dipotong dari gaji kotor
//             </p>
//           </div>
//         </div>
//       )}

//       {/* TABEL DATABASE KARYAWAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//           <Users className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
//           Database Karyawan (Master Data)
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28">NIK</th>
//                 <th className="p-4">Nama Lengkap</th>
//                 <th className="p-4">Jabatan</th>
//                 <th className="p-4 text-center w-24">Absen</th>
//                 <th className="p-4 text-right">Gaji Pokok (Rp)</th>
//                 <th className="p-4 text-center">Status BPJS</th>
//                 <th className="p-4 text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : employees.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-medium"
//                   >
//                     <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     Belum ada data Karyawan yang tersimpan di sistem. Silakan
//                     tekan tombol &apos;Tambah Karyawan&apos;.
//                   </td>
//                 </tr>
//               ) : (
//                 employees.map((emp) => (
//                   <tr
//                     key={emp.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 font-mono font-bold text-slate-500 dark:text-slate-400">
//                       {emp.nik}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800 dark:text-white">
//                       {emp.name}
//                     </td>
//                     <td className="p-4">
//                       <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-bold border border-slate-200 dark:border-slate-600">
//                         {emp.position}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center font-bold">
//                       {emp.absent_days > 0 ? (
//                         <span className="text-rose-600 dark:text-rose-400">
//                           {emp.absent_days} hr
//                         </span>
//                       ) : (
//                         <span className="text-slate-400">0</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-right font-bold text-teal-600 dark:text-teal-400">
//                       {formatNum(emp.basic_salary)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {emp.has_bpjs ? (
//                         <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-bold border border-emerald-200 dark:border-emerald-800/30">
//                           Terdaftar
//                         </span>
//                       ) : (
//                         <span className="px-2 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded text-xs font-bold border border-rose-200 dark:border-rose-800/30">
//                           Tidak Terdaftar
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(emp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title="Edit Karyawan"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteEmployee(emp)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded transition-colors"
//                             title="Hapus Karyawan"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* RIWAYAT PENGGAJIAN & SLIP GAJI */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//           <Archive className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
//           Riwayat Penggajian &amp; Cetak Slip Gaji
//         </div>

//         <div className="p-4 space-y-4">
//           {loading ? (
//             <div className="space-y-4 animate-pulse">
//               <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             </div>
//           ) : payrolls.length === 0 ? (
//             <div className="text-center text-slate-400 py-4 italic">
//               Belum ada riwayat penggajian yang diproses.
//             </div>
//           ) : (
//             payrolls.map((pr) => (
//               <div
//                 key={pr.id}
//                 className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
//               >
//                 <div className="bg-slate-100 dark:bg-slate-700/50 p-3 flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-700">
//                   <h4 className="font-bold text-slate-800 dark:text-white">
//                     Periode: Bulan {pr.period_month} Tahun {pr.period_year}
//                   </h4>
//                   <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-400 text-xs font-bold rounded-full border border-teal-200 dark:border-teal-800/30">
//                     Total Pencairan: {formatRp(pr.total_net)}
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-sm">
//                     <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-600 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3 font-semibold">Nama Karyawan</th>
//                         <th className="p-3 text-right font-semibold">
//                           Gaji Pokok (Kotor)
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           Potongan (Absen + BPJS)
//                         </th>
//                         <th className="p-3 text-right font-semibold">
//                           Gaji Bersih (THP)
//                         </th>
//                         <th className="p-3 text-center font-semibold">Aksi</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {pr.details.map((det) => (
//                         <tr
//                           key={det.id}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                         >
//                           <td className="p-3 font-bold text-slate-800 dark:text-white">
//                             {det.employee?.name ||
//                               `Karyawan #${det.employee_id}`}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(det.basic_salary)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-medium">
//                             {formatRp(
//                               det.bpjs_deduction + det.absence_deduction
//                             )}
//                           </td>
//                           <td className="p-3 text-right font-bold text-teal-700 dark:text-teal-400">
//                             {formatRp(det.net_salary)}
//                           </td>
//                           <td className="p-3 text-center">
//                             <button
//                               type="button"
//                               onClick={() => handleOpenSlipInstant(pr, det)}
//                               className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-sm inline-flex items-center gap-1.5 transition-colors"
//                             >
//                               <Printer className="w-3.5 h-3.5" /> Cetak Slip PDF
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>

//       {/* MODAL FORM TAMBAH / EDIT KARYAWAN */}
//       {showEmpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowEmpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-teal-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? "Ubah Data Karyawan"
//                   : "Tambah Data Karyawan Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowEmpModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEmployee} className="p-6 space-y-5">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     NIK (Nomor Induk Karyawan)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={50}
//                     value={nik}
//                     onChange={(e) => setNik(e.target.value)}
//                     placeholder="Cth: EMP-2611-001"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-mono text-sm uppercase outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nama Lengkap
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={150}
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Nama sesuai KTP"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Jabatan (Posisi)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={100}
//                     value={position}
//                     onChange={(e) => setPosition(e.target.value)}
//                     placeholder="Cth: Staf Keuangan"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Rekening Bank (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={100}
//                     value={bankAccount}
//                     onChange={(e) => setBankAccount(e.target.value)}
//                     placeholder="Cth: BCA - 123456789"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Absen (Hari)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     max={31}
//                     value={absentDays}
//                     onChange={(e) =>
//                       setAbsentDays(Math.max(0, Number(e.target.value) || 0))
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold text-center outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Gaji Pokok (Basic Salary)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       required
//                       min={0}
//                       value={basicSalary || ""}
//                       onChange={(e) =>
//                         setBasicSalary(Number(e.target.value) || 0)
//                       }
//                       placeholder="0"
//                       className="w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Status BPJS (JHT &amp; Kesehatan)
//                   </label>
//                   <select
//                     value={hasBpjs ? "1" : "0"}
//                     onChange={(e) => setHasBpjs(e.target.value === "1")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-teal-500"
//                   >
//                     <option value="1">Terdaftar (Dipotong 3%)</option>
//                     <option value="0">Tidak Terdaftar (Tanpa Potongan)</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowEmpModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan Karyawan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW SLIP GAJI */}
//       {slipData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setSlipData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Slip Gaji — {slipData.detail.employee?.name || "-"}
//               </span>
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
//                   onClick={() => setSlipData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-8 sm:p-10 text-slate-800 text-sm font-sans">
//               <div className="text-center border-b-2 border-black pb-5 mb-7">
//                 <div className="text-2xl font-bold tracking-wider">
//                   PT BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-sm text-slate-500 mt-1">
//                   SLIP GAJI KARYAWAN (CONFIDENTIAL)
//                 </div>
//                 <div className="text-sm font-bold text-slate-700 mt-2.5">
//                   Periode: Bulan {slipData.payroll.period_month} Tahun{" "}
//                   {slipData.payroll.period_year}
//                 </div>
//               </div>

//               <table className="w-full mb-7 border-collapse">
//                 <tbody>
//                   <tr>
//                     <td className="py-1.5 w-36 font-bold">NIK Karyawan</td>
//                     <td className="py-1.5 w-4">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.nik || "-"}
//                     </td>
//                     <td className="py-1.5 w-36 font-bold">Jabatan / Posisi</td>
//                     <td className="py-1.5 w-4">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.position || "-"}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="py-1.5 font-bold">Nama Lengkap</td>
//                     <td className="py-1.5">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.name || "-"}
//                     </td>
//                     <td className="py-1.5 font-bold">Rekening Bank</td>
//                     <td className="py-1.5">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.bank_account || "-"}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <table className="w-full border-collapse border-[1.5px] border-black mb-8">
//                 <thead>
//                   <tr className="bg-slate-100">
//                     <th className="border border-slate-500 p-3 text-center">
//                       KETERANGAN (KOMPONEN GAJI)
//                     </th>
//                     <th className="border border-slate-500 p-3 text-right w-48">
//                       NOMINAL (Rp)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Gaji Pokok (Basic Salary)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right">
//                       {formatNum(slipData.detail.basic_salary)}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td
//                       colSpan={2}
//                       className="border border-slate-500 p-3 bg-slate-50 font-bold italic"
//                     >
//                       KOMPONEN POTONGAN
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Potongan BPJS (Kesehatan &amp; Jaminan Hari Tua)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right text-red-600">
//                       ({formatNum(slipData.detail.bpjs_deduction)})
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Potongan Absensi / Kehadiran
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right text-red-600">
//                       ({formatNum(slipData.detail.absence_deduction)})
//                     </td>
//                   </tr>
//                   <tr className="bg-slate-200 text-base font-bold">
//                     <td className="border border-slate-500 p-3">
//                       TOTAL GAJI BERSIH (TAKE HOME PAY)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right">
//                       {formatRp(slipData.detail.net_salary)}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <table className="w-full text-center mt-10">
//                 <tbody>
//                   <tr>
//                     <td className="w-1/2 align-top">
//                       <div>Penerima,</div>
//                       <div className="h-20" />
//                       <strong>{slipData.detail.employee?.name || "-"}</strong>
//                     </td>
//                     <td className="w-1/2 align-top">
//                       <div>
//                         Surabaya, {formatFullDate(slipData.payroll.created_at)}
//                       </div>
//                       <div>Dibuat Oleh,</div>
//                       <div className="h-16" />
//                       <strong>HRD &amp; Keuangan</strong>
//                     </td>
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

// // src/pages/PayrollPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   CreditCard,
//   UserPlus,
//   PlayCircle,
//   Users,
//   Edit,
//   Trash2,
//   Archive,
//   Printer,
//   X,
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
// } from "../components/TableColumnTools";

// type EmployeeRow = {
//   id: number;
//   nik: string;
//   name: string;
//   position: string;
//   basic_salary: number;
//   has_bpjs: boolean;
//   bank_account?: string | null;
//   absent_days: number;
// };

// type PayrollDetailRow = {
//   id: number;
//   payroll_id: number;
//   employee_id: number;
//   basic_salary: number;
//   allowance: number;
//   bpjs_deduction: number;
//   absence_deduction: number;
//   tax_deduction: number;
//   net_salary: number;
//   employee?: {
//     id: number;
//     nik: string;
//     name: string;
//     position: string;
//     bank_account?: string | null;
//   } | null;
// };

// type PayrollRecord = {
//   id: number;
//   period_month: number;
//   period_year: number;
//   status: string;
//   total_gross: number;
//   total_deduction: number;
//   total_net: number;
//   created_at: string;
//   details: PayrollDetailRow[];
// };

// type SlipPrintData = {
//   payroll: {
//     id: number;
//     period_month: number;
//     period_year: number;
//     created_at: string;
//   };
//   detail: PayrollDetailRow;
// };

// type PayrollCache = {
//   employees: EmployeeRow[];
//   payrolls: PayrollRecord[];
//   totalEmployees: number;
//   estimasiGajiPokok: number;
//   estimasiPotongan: number;
//   permissions: {
//     can_create: boolean;
//     can_update: boolean;
//     can_delete: boolean;
//   };
// };

// type EmpTextCol = "nik" | "name" | "position" | "bpjs";
// type EmpSortCol = EmpTextCol | "absent_days" | "basic_salary";

// const EMP_TEXT_COLS: readonly EmpTextCol[] = [
//   "nik",
//   "name",
//   "position",
//   "bpjs",
// ];

// const EMP_COL_LABELS: Record<EmpSortCol, string> = {
//   nik: "NIK",
//   name: "Nama Lengkap",
//   position: "Jabatan",
//   absent_days: "Absen",
//   basic_salary: "Gaji Pokok (Rp)",
//   bpjs: "Status BPJS",
// };

// type HistTextCol = "employee_name";
// type HistSortCol = HistTextCol | "basic_salary" | "deduction" | "net_salary";

// const HIST_TEXT_COLS: readonly HistTextCol[] = ["employee_name"];

// const HIST_COL_LABELS: Record<HistSortCol, string> = {
//   employee_name: "Nama Karyawan",
//   basic_salary: "Gaji Pokok (Kotor)",
//   deduction: "Potongan (Absen + BPJS)",
//   net_salary: "Gaji Bersih (THP)",
// };

// const CACHE_KEY = "bmp_payroll_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatNum = (val: number) => Math.round(val).toLocaleString("id-ID");

// const formatFullDate = (dateStr?: string) => {
//   if (!dateStr) return "-";
//   const d = new Date(dateStr);
//   if (Number.isNaN(d.getTime())) return dateStr;
//   return d.toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });
// };

// const getBpjsLabel = (hasBpjs: boolean) =>
//   hasBpjs ? "Terdaftar" : "Tidak Terdaftar";

// const getDetailEmployeeName = (det: PayrollDetailRow) =>
//   det.employee?.name || `Karyawan #${det.employee_id}`;

// const computeSummary = (list: EmployeeRow[]) => {
//   let estimasiGajiPokok = 0;
//   let estimasiPotongan = 0;
//   for (const emp of list) {
//     estimasiGajiPokok += emp.basic_salary;
//     const bpjs = emp.has_bpjs ? emp.basic_salary * 0.03 : 0;
//     const absen = emp.absent_days * (emp.basic_salary / 22);
//     estimasiPotongan += bpjs + absen;
//   }
//   return {
//     totalEmployees: list.length,
//     estimasiGajiPokok,
//     estimasiPotongan,
//   };
// };

// export default function PayrollPage() {
//   const initialCacheRef = useRef<PayrollCache | null>(
//     readSwrCache<PayrollCache>(CACHE_KEY)
//   );

//   const [employees, setEmployees] = useState<EmployeeRow[]>(
//     () => initialCacheRef.current?.employees ?? []
//   );
//   const [payrolls, setPayrolls] = useState<PayrollRecord[]>(
//     () => initialCacheRef.current?.payrolls ?? []
//   );
//   const [totalEmployees, setTotalEmployees] = useState<number>(
//     () => initialCacheRef.current?.totalEmployees ?? 0
//   );
//   const [estimasiGajiPokok, setEstimasiGajiPokok] = useState<number>(
//     () => initialCacheRef.current?.estimasiGajiPokok ?? 0
//   );
//   const [estimasiPotongan, setEstimasiPotongan] = useState<number>(
//     () => initialCacheRef.current?.estimasiPotongan ?? 0
//   );
//   const [permissions, setPermissions] = useState(
//     () =>
//       initialCacheRef.current?.permissions ?? {
//         can_create: true,
//         can_update: true,
//         can_delete: true,
//       }
//   );

//   // Real-time 0ms Search & Per-Column Filter/Sort — Tabel Karyawan
//   const [empSearch, setEmpSearch] = useState("");
//   const empControls = useTableColumnControls<EmpTextCol, EmpSortCol>(
//     EMP_TEXT_COLS
//   );

//   // Real-time 0ms Search & Per-Column Filter/Sort — Tabel Riwayat Penggajian
//   const [histSearch, setHistSearch] = useState("");
//   const histControls = useTableColumnControls<HistTextCol, HistSortCol>(
//     HIST_TEXT_COLS
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [processingPayroll, setProcessingPayroll] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Create / Edit Employee
//   const [showEmpModal, setShowEmpModal] = useState(false);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [nik, setNik] = useState("");
//   const [name, setName] = useState("");
//   const [position, setPosition] = useState("");
//   const [bankAccount, setBankAccount] = useState("");
//   const [absentDays, setAbsentDays] = useState<number>(0);
//   const [basicSalary, setBasicSalary] = useState<number>(0);
//   const [hasBpjs, setHasBpjs] = useState<boolean>(true);

//   // Modal Print Slip Gaji
//   const [slipData, setSlipData] = useState<SlipPrintData | null>(null);

//   const fetchPayroll = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/payroll", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: PayrollCache = {
//         employees: d?.employees ?? [],
//         payrolls: d?.payrolls ?? [],
//         totalEmployees: Number(d?.totalEmployees ?? 0),
//         estimasiGajiPokok: Number(d?.estimasiGajiPokok ?? 0),
//         estimasiPotongan: Number(d?.estimasiPotongan ?? 0),
//         permissions: d?.permissions ?? {
//           can_create: true,
//           can_update: true,
//           can_delete: true,
//         },
//       };

//       setEmployees(fresh.employees);
//       setPayrolls(fresh.payrolls);
//       setTotalEmployees(fresh.totalEmployees);
//       setEstimasiGajiPokok(fresh.estimasiGajiPokok);
//       setEstimasiPotongan(fresh.estimasiPotongan);
//       setPermissions(fresh.permissions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data penggajian."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchPayroll(false);
//     const handleUpdated = () => fetchPayroll(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchPayroll]);

//   // --- MEMO TABEL DATABASE KARYAWAN ---
//   const extractEmpTextCol = useCallback(
//     (emp: EmployeeRow, col: EmpTextCol): string => {
//       switch (col) {
//         case "nik":
//           return emp.nik || "";
//         case "name":
//           return emp.name || "";
//         case "position":
//           return emp.position || "";
//         case "bpjs":
//           return getBpjsLabel(emp.has_bpjs);
//       }
//     },
//     []
//   );

//   const empAvailableLetters = useMemo(
//     () => collectFirstLetters(employees, EMP_TEXT_COLS, extractEmpTextCol),
//     [employees, extractEmpTextCol]
//   );

//   const displayedEmployees = useMemo(() => {
//     const q = empSearch.trim().toLowerCase();

//     const filtered = employees.filter((emp) => {
//       const bpjsLabel = getBpjsLabel(emp.has_bpjs);

//       if (q !== "") {
//         const haystack = [
//           emp.nik,
//           emp.name,
//           emp.position,
//           emp.bank_account || "",
//           bpjsLabel,
//           String(emp.basic_salary ?? ""),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(emp.nik, empControls.columnFilters.nik))
//         return false;
//       if (!matchesTextColumnFilter(emp.name, empControls.columnFilters.name))
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           emp.position,
//           empControls.columnFilters.position
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(bpjsLabel, empControls.columnFilters.bpjs))
//         return false;

//       return true;
//     });

//     if (!empControls.sortConfig) return filtered;
//     const { key, direction } = empControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "absent_days" || key === "basic_salary") {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(
//           extractEmpTextCol(a, key),
//           extractEmpTextCol(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     employees,
//     empSearch,
//     empControls.columnFilters,
//     empControls.sortConfig,
//     extractEmpTextCol,
//   ]);

//   const hasAnyEmpFilterOrSort =
//     empSearch.trim() !== "" ||
//     empControls.hasActiveColumnFilters ||
//     empControls.sortConfig !== null;

//   // --- MEMO TABEL RIWAYAT PENGGAJIAN ---
//   const allPayrollDetails = useMemo(
//     () => payrolls.flatMap((pr) => pr.details),
//     [payrolls]
//   );

//   const histAvailableLetters = useMemo(
//     () =>
//       collectFirstLetters(allPayrollDetails, HIST_TEXT_COLS, (det) =>
//         getDetailEmployeeName(det)
//       ),
//     [allPayrollDetails]
//   );

//   const displayedPayrolls = useMemo(() => {
//     const q = histSearch.trim().toLowerCase();
//     const empColFilter = histControls.columnFilters.employee_name;

//     return payrolls
//       .map((pr) => {
//         const periodText = `periode bulan ${pr.period_month} tahun ${pr.period_year} ${pr.period_month}/${pr.period_year}`;
//         const periodMatches = q !== "" && periodText.includes(q);

//         const filteredDetails = pr.details.filter((det) => {
//           const empName = getDetailEmployeeName(det);

//           if (q !== "" && !periodMatches) {
//             const haystack = [
//               empName,
//               det.employee?.nik || "",
//               det.employee?.position || "",
//               String(det.net_salary ?? ""),
//             ]
//               .join(" ")
//               .toLowerCase();
//             if (!haystack.includes(q)) return false;
//           }

//           if (!matchesTextColumnFilter(empName, empColFilter)) return false;
//           return true;
//         });

//         const sortedDetails = histControls.sortConfig
//           ? [...filteredDetails].sort((a, b) => {
//               const { key, direction } = histControls.sortConfig!;
//               let cmp = 0;
//               if (key === "basic_salary") {
//                 cmp = Number(a.basic_salary ?? 0) - Number(b.basic_salary ?? 0);
//               } else if (key === "deduction") {
//                 const dedA =
//                   Number(a.bpjs_deduction ?? 0) +
//                   Number(a.absence_deduction ?? 0);
//                 const dedB =
//                   Number(b.bpjs_deduction ?? 0) +
//                   Number(b.absence_deduction ?? 0);
//                 cmp = dedA - dedB;
//               } else if (key === "net_salary") {
//                 cmp = Number(a.net_salary ?? 0) - Number(b.net_salary ?? 0);
//               } else {
//                 cmp = compareStringsId(
//                   getDetailEmployeeName(a),
//                   getDetailEmployeeName(b)
//                 );
//               }
//               return direction === "asc" ? cmp : -cmp;
//             })
//           : filteredDetails;

//         return { ...pr, details: sortedDetails };
//       })
//       .filter((pr) => pr.details.length > 0);
//   }, [payrolls, histSearch, histControls.columnFilters, histControls.sortConfig]);

//   const hasAnyHistFilterOrSort =
//     histSearch.trim() !== "" ||
//     histControls.hasActiveColumnFilters ||
//     histControls.sortConfig !== null;

//   // --- CRUD & ACTION HANDLERS ---
//   const openCreateModal = () => {
//     setEditingId(null);
//     setNik("");
//     setName("");
//     setPosition("");
//     setBankAccount("");
//     setAbsentDays(0);
//     setBasicSalary(0);
//     setHasBpjs(true);
//     setShowEmpModal(true);
//   };

//   const openEditModal = (emp: EmployeeRow) => {
//     setEditingId(emp.id);
//     setNik(emp.nik);
//     setName(emp.name);
//     setPosition(emp.position);
//     setBankAccount(emp.bank_account || "");
//     setAbsentDays(emp.absent_days ?? 0);
//     setBasicSalary(Math.floor(emp.basic_salary) || 0);
//     setHasBpjs(Boolean(emp.has_bpjs));
//     setShowEmpModal(true);
//   };

//   const handleSaveEmployee = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     const payload = {
//       nik: nik.trim().toUpperCase(),
//       name: name.trim(),
//       position: position.trim(),
//       bank_account: bankAccount.trim() || null,
//       absent_days: absentDays,
//       basic_salary: basicSalary,
//       has_bpjs: hasBpjs,
//     };

//     try {
//       const res = editingId
//         ? await api.put(`/payroll/employees/${editingId}`, payload)
//         : await api.post("/payroll/employees", payload);

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data karyawan berhasil disimpan.",
//       });
//       setShowEmpModal(false);
//       await fetchPayroll(true);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan data karyawan."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Optimistic Delete (otomatis rollback jika karyawan terikat riwayat payroll)
//   const handleDeleteEmployee = async (emp: EmployeeRow) => {
//     if (
//       !window.confirm(
//         `Apakah Anda sangat yakin ingin menghapus data karyawan "${emp.name}" dari sistem HRD?`
//       )
//     )
//       return;

//     const prevEmployees = employees;
//     const prevSummary = {
//       totalEmployees,
//       estimasiGajiPokok,
//       estimasiPotongan,
//     };

//     const nextEmployees = employees.filter((item) => item.id !== emp.id);
//     const nextSummary = computeSummary(nextEmployees);

//     setFeedback(null);
//     setEmployees(nextEmployees);
//     setTotalEmployees(nextSummary.totalEmployees);
//     setEstimasiGajiPokok(nextSummary.estimasiGajiPokok);
//     setEstimasiPotongan(nextSummary.estimasiPotongan);
//     writeSwrCache(CACHE_KEY, {
//       employees: nextEmployees,
//       payrolls,
//       ...nextSummary,
//       permissions,
//     });

//     try {
//       const res = await api.delete(`/payroll/employees/${emp.id}`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Data karyawan berhasil dihapus.",
//       });
//     } catch (err) {
//       setEmployees(prevEmployees);
//       setTotalEmployees(prevSummary.totalEmployees);
//       setEstimasiGajiPokok(prevSummary.estimasiGajiPokok);
//       setEstimasiPotongan(prevSummary.estimasiPotongan);
//       writeSwrCache(CACHE_KEY, {
//         employees: prevEmployees,
//         payrolls,
//         ...prevSummary,
//         permissions,
//       });
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menghapus data karyawan."),
//       });
//     }
//   };

//   const handleProcessPayroll = async () => {
//     const confirmed = window.confirm(
//       "Proses penggajian akan memotong Saldo Kas/Bank secara langsung dan mencetak rekap otomatis. Tindakan ini tidak bisa dibatalkan. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     setProcessingPayroll(true);
//     setFeedback(null);
//     try {
//       const res = await api.post("/payroll/process");
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Penggajian bulan ini berhasil diproses!",
//       });
//       clearSwrCacheByPrefix("bmp_journals_");
//       clearSwrCacheByPrefix("bmp_accounts_");
//       await fetchPayroll(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memproses penggajian bulan ini."),
//       });
//     } finally {
//       setProcessingPayroll(false);
//     }
//   };

//   // Buka slip gaji instan (0ms) dari data payroll yang sudah ter-load di memori
//   const handleOpenSlipInstant = (pr: PayrollRecord, det: PayrollDetailRow) => {
//     setSlipData({
//       payroll: {
//         id: pr.id,
//         period_month: pr.period_month,
//         period_year: pr.period_year,
//         created_at: pr.created_at,
//       },
//       detail: det,
//     });
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <CreditCard className="w-7 h-7 text-teal-600 dark:text-teal-400" />{" "}
//             Penggajian (Payroll) &amp; HR
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Kelola data karyawan, komponen gaji, hitung BPJS, dan proses slip
//             gaji.
//           </p>
//         </div>

//         {permissions.can_create && (
//           <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
//             <button
//               type="button"
//               onClick={openCreateModal}
//               className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <UserPlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
//               Tambah Karyawan
//             </button>

//             <button
//               type="button"
//               disabled={processingPayroll || loading}
//               onClick={handleProcessPayroll}
//               className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//             >
//               <PlayCircle className="w-4 h-4" />{" "}
//               {processingPayroll
//                 ? "Memproses Gaji..."
//                 : "Proses Gaji Bulan Ini"}
//             </button>
//           </div>
//         )}
//       </div>

//       {/* 3 KARTU RINGKASAN HRD */}
//       {loading ? (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse print:hidden">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Total Karyawan Aktif
//             </p>
//             <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
//               {totalEmployees}{" "}
//               <span className="text-sm font-normal text-slate-400">Orang</span>
//             </h3>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-teal-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Estimasi Beban Gaji Pokok
//             </p>
//             <h3 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
//               {formatRp(estimasiGajiPokok)}
//             </h3>
//             <p className="text-xs text-slate-400 mt-2">Bulan berjalan</p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
//               Estimasi Potongan (BPJS 3% + Absen)
//             </p>
//             <h3 className="text-3xl font-bold text-rose-600 dark:text-rose-400">
//               {formatRp(estimasiPotongan)}
//             </h3>
//             <p className="text-xs text-slate-400 mt-2">
//               Dipotong dari gaji kotor
//             </p>
//           </div>
//         </div>
//       )}

//       {/* TABEL DATABASE KARYAWAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
//             <div className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//               <Users className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
//               Database Karyawan (Master Data)
//             </div>
//             {!loading && (
//               <span className="text-xs text-slate-500 dark:text-slate-400">
//                 Menampilkan{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {displayedEmployees.length}
//                 </b>{" "}
//                 dari{" "}
//                 <b className="text-slate-800 dark:text-white">
//                   {employees.length}
//                 </b>{" "}
//                 karyawan
//               </span>
//             )}
//           </div>

//           {/* LIVE SEARCH 0ms + CHIP FILTER KARYAWAN */}
//           <div className="flex flex-col sm:flex-row items-center gap-2">
//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={empSearch}
//                 onChange={(e) => setEmpSearch(e.target.value)}
//                 placeholder="Cari NIK, nama karyawan, jabatan, rekening, atau status BPJS (real-time)..."
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-xs font-medium"
//               />
//               {empSearch && (
//                 <button
//                   type="button"
//                   onClick={() => setEmpSearch("")}
//                   className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-3.5 h-3.5" />
//                 </button>
//               )}
//             </div>

//             {hasAnyEmpFilterOrSort && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setEmpSearch("");
//                   empControls.resetAllColumnControls();
//                 }}
//                 className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//               </button>
//             )}
//           </div>

//           {hasAnyEmpFilterOrSort && (
//             <div className="flex flex-wrap items-center gap-1.5 text-xs">
//               {EMP_TEXT_COLS.map((col) => {
//                 const f = empControls.columnFilters[col];
//                 if (!f.text.trim() && !f.firstLetter) return null;
//                 return (
//                   <span
//                     key={col}
//                     className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
//                   >
//                     {EMP_COL_LABELS[col]}:
//                     {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                     {f.firstLetter && f.text.trim() && " +"}
//                     {f.text.trim() && ` "${f.text.trim()}"`}
//                     <button
//                       type="button"
//                       onClick={() => empControls.resetColumnFilter(col)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 );
//               })}
//               {empControls.sortConfig && (
//                 <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                   Urut: {EMP_COL_LABELS[empControls.sortConfig.key]} (
//                   {empControls.sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                   <button
//                     type="button"
//                     onClick={() => empControls.setSortConfig(null)}
//                     className="hover:text-red-500"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <TextColumnHeader
//                     label="NIK"
//                     colKey="nik"
//                     sortConfig={empControls.sortConfig}
//                     filter={empControls.columnFilters.nik}
//                     isOpen={empControls.openFilterCol?.key === "nik"}
//                     onToggleSort={empControls.toggleSort}
//                     onOpenPopover={empControls.openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Lengkap"
//                     colKey="name"
//                     sortConfig={empControls.sortConfig}
//                     filter={empControls.columnFilters.name}
//                     isOpen={empControls.openFilterCol?.key === "name"}
//                     onToggleSort={empControls.toggleSort}
//                     onOpenPopover={empControls.openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Jabatan"
//                     colKey="position"
//                     sortConfig={empControls.sortConfig}
//                     filter={empControls.columnFilters.position}
//                     isOpen={empControls.openFilterCol?.key === "position"}
//                     onToggleSort={empControls.toggleSort}
//                     onOpenPopover={empControls.openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-28">
//                   <NumericColumnHeader
//                     label="Absen"
//                     colKey="absent_days"
//                     sortConfig={empControls.sortConfig}
//                     onToggleSort={empControls.toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-44">
//                   <NumericColumnHeader
//                     label="Gaji Pokok (Rp)"
//                     colKey="basic_salary"
//                     sortConfig={empControls.sortConfig}
//                     onToggleSort={empControls.toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center w-40">
//                   <TextColumnHeader
//                     label="Status BPJS"
//                     colKey="bpjs"
//                     sortConfig={empControls.sortConfig}
//                     filter={empControls.columnFilters.bpjs}
//                     isOpen={empControls.openFilterCol?.key === "bpjs"}
//                     onToggleSort={empControls.toggleSort}
//                     onOpenPopover={empControls.openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center w-28 font-semibold">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b border-slate-100 dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedEmployees.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-medium"
//                   >
//                     <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
//                     {hasAnyEmpFilterOrSort
//                       ? "Tidak ada data karyawan yang cocok dengan pencarian atau filter."
//                       : "Belum ada data Karyawan yang tersimpan di sistem. Silakan tekan tombol 'Tambah Karyawan'."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedEmployees.map((emp) => (
//                   <tr
//                     key={emp.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 font-mono font-bold text-slate-500 dark:text-slate-400">
//                       {emp.nik}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800 dark:text-white">
//                       {emp.name}
//                     </td>
//                     <td className="p-4">
//                       <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-bold border border-slate-200 dark:border-slate-600">
//                         {emp.position}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center font-bold">
//                       {emp.absent_days > 0 ? (
//                         <span className="text-rose-600 dark:text-rose-400">
//                           {emp.absent_days} hr
//                         </span>
//                       ) : (
//                         <span className="text-slate-400">0</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-right font-bold text-teal-600 dark:text-teal-400">
//                       {formatNum(emp.basic_salary)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {emp.has_bpjs ? (
//                         <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-bold border border-emerald-200 dark:border-emerald-800/30">
//                           Terdaftar
//                         </span>
//                       ) : (
//                         <span className="px-2 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded text-xs font-bold border border-rose-200 dark:border-rose-800/30">
//                           Tidak Terdaftar
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-1">
//                         {permissions.can_update && (
//                           <button
//                             type="button"
//                             onClick={() => openEditModal(emp)}
//                             className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
//                             title="Edit Karyawan"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}
//                         {permissions.can_delete && (
//                           <button
//                             type="button"
//                             onClick={() => handleDeleteEmployee(emp)}
//                             className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded transition-colors"
//                             title="Hapus Karyawan"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* RIWAYAT PENGGAJIAN & SLIP GAJI */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//             <Archive className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
//             Riwayat Penggajian &amp; Cetak Slip Gaji
//           </div>

//           {/* LIVE SEARCH 0ms RIWAYAT PENGGAJIAN */}
//           {payrolls.length > 0 && (
//             <div className="space-y-2">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={histSearch}
//                     onChange={(e) => setHistSearch(e.target.value)}
//                     placeholder="Cari nama karyawan, periode (misal: 12 2026), atau nominal gaji bersih (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-xs font-medium"
//                   />
//                   {histSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setHistSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyHistFilterOrSort && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setHistSearch("");
//                       histControls.resetAllColumnControls();
//                     }}
//                     className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//                   </button>
//                 )}
//               </div>

//               {hasAnyHistFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5 text-xs">
//                   {(() => {
//                     const f = histControls.columnFilters.employee_name;
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold">
//                         Nama Karyawan:
//                         {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                         {f.firstLetter && f.text.trim() && " +"}
//                         {f.text.trim() && ` "${f.text.trim()}"`}
//                         <button
//                           type="button"
//                           onClick={() =>
//                             histControls.resetColumnFilter("employee_name")
//                           }
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     );
//                   })()}
//                   {histControls.sortConfig && (
//                     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                       Urut: {HIST_COL_LABELS[histControls.sortConfig.key]} (
//                       {histControls.sortConfig.direction === "asc"
//                         ? "Asc"
//                         : "Desc"}
//                       )
//                       <button
//                         type="button"
//                         onClick={() => histControls.setSortConfig(null)}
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

//         <div className="p-4 space-y-4">
//           {loading ? (
//             <div className="space-y-4 animate-pulse">
//               <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             </div>
//           ) : payrolls.length === 0 ? (
//             <div className="text-center text-slate-400 py-4 italic">
//               Belum ada riwayat penggajian yang diproses.
//             </div>
//           ) : displayedPayrolls.length === 0 ? (
//             <div className="text-center text-slate-400 py-4 italic">
//               Tidak ada riwayat penggajian yang cocok dengan pencarian atau
//               filter.
//             </div>
//           ) : (
//             displayedPayrolls.map((pr) => (
//               <div
//                 key={pr.id}
//                 className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
//               >
//                 <div className="bg-slate-100 dark:bg-slate-700/50 p-3 flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-700">
//                   <h4 className="font-bold text-slate-800 dark:text-white">
//                     Periode: Bulan {pr.period_month} Tahun {pr.period_year}
//                   </h4>
//                   <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-400 text-xs font-bold rounded-full border border-teal-200 dark:border-teal-800/30">
//                     Total Pencairan: {formatRp(pr.total_net)}
//                   </span>
//                 </div>

//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-sm">
//                     <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-600 dark:text-slate-300">
//                       <tr>
//                         <th className="p-3">
//                           <TextColumnHeader
//                             label="Nama Karyawan"
//                             colKey="employee_name"
//                             sortConfig={histControls.sortConfig}
//                             filter={histControls.columnFilters.employee_name}
//                             isOpen={
//                               histControls.openFilterCol?.key ===
//                               "employee_name"
//                             }
//                             onToggleSort={histControls.toggleSort}
//                             onOpenPopover={histControls.openPopover}
//                           />
//                         </th>
//                         <th className="p-3 text-right">
//                           <NumericColumnHeader
//                             label="Gaji Pokok (Kotor)"
//                             colKey="basic_salary"
//                             sortConfig={histControls.sortConfig}
//                             onToggleSort={histControls.toggleSort}
//                             align="right"
//                           />
//                         </th>
//                         <th className="p-3 text-right">
//                           <NumericColumnHeader
//                             label="Potongan (Absen + BPJS)"
//                             colKey="deduction"
//                             sortConfig={histControls.sortConfig}
//                             onToggleSort={histControls.toggleSort}
//                             align="right"
//                           />
//                         </th>
//                         <th className="p-3 text-right">
//                           <NumericColumnHeader
//                             label="Gaji Bersih (THP)"
//                             colKey="net_salary"
//                             sortConfig={histControls.sortConfig}
//                             onToggleSort={histControls.toggleSort}
//                             align="right"
//                           />
//                         </th>
//                         <th className="p-3 text-center font-semibold">Aksi</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {pr.details.map((det) => (
//                         <tr
//                           key={det.id}
//                           className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                         >
//                           <td className="p-3 font-bold text-slate-800 dark:text-white">
//                             {getDetailEmployeeName(det)}
//                           </td>
//                           <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                             {formatRp(det.basic_salary)}
//                           </td>
//                           <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-medium">
//                             {formatRp(
//                               det.bpjs_deduction + det.absence_deduction
//                             )}
//                           </td>
//                           <td className="p-3 text-right font-bold text-teal-700 dark:text-teal-400">
//                             {formatRp(det.net_salary)}
//                           </td>
//                           <td className="p-3 text-center">
//                             <button
//                               type="button"
//                               onClick={() => handleOpenSlipInstant(pr, det)}
//                               className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-sm inline-flex items-center gap-1.5 transition-colors"
//                             >
//                               <Printer className="w-3.5 h-3.5" /> Cetak Slip PDF
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM KARYAWAN */}
//       <ColumnFilterPopover
//         openFilterCol={empControls.openFilterCol}
//         columnLabels={EMP_COL_LABELS}
//         columnFilters={empControls.columnFilters}
//         availableLetters={empAvailableLetters}
//         sortConfig={empControls.sortConfig}
//         onClose={() => empControls.setOpenFilterCol(null)}
//         onExplicitSort={empControls.setExplicitSort}
//         onUpdateFilter={empControls.updateColumnFilter}
//         onResetColumn={empControls.resetColumnFilter}
//       />

//       {/* POPOVER FILTER KOLOM RIWAYAT PENGGAJIAN */}
//       <ColumnFilterPopover
//         openFilterCol={histControls.openFilterCol}
//         columnLabels={HIST_COL_LABELS}
//         columnFilters={histControls.columnFilters}
//         availableLetters={histAvailableLetters}
//         sortConfig={histControls.sortConfig}
//         onClose={() => histControls.setOpenFilterCol(null)}
//         onExplicitSort={histControls.setExplicitSort}
//         onUpdateFilter={histControls.updateColumnFilter}
//         onResetColumn={histControls.resetColumnFilter}
//       />

//       {/* MODAL FORM TAMBAH / EDIT KARYAWAN */}
//       {showEmpModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowEmpModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-teal-600 transition-colors"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//                 {editingId
//                   ? "Ubah Data Karyawan"
//                   : "Tambah Data Karyawan Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowEmpModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSaveEmployee} className="p-6 space-y-5">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     NIK (Nomor Induk Karyawan)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={50}
//                     value={nik}
//                     onChange={(e) => setNik(e.target.value)}
//                     placeholder="Cth: EMP-2611-001"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-mono text-sm uppercase outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nama Lengkap
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={150}
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Nama sesuai KTP"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Jabatan (Posisi)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={100}
//                     value={position}
//                     onChange={(e) => setPosition(e.target.value)}
//                     placeholder="Cth: Staf Keuangan"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Nomor Rekening Bank (Opsional)
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={100}
//                     value={bankAccount}
//                     onChange={(e) => setBankAccount(e.target.value)}
//                     placeholder="Cth: BCA - 123456789"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Absen (Hari)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     max={31}
//                     value={absentDays}
//                     onChange={(e) =>
//                       setAbsentDays(Math.max(0, Number(e.target.value) || 0))
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold text-center outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div className="border-t border-slate-200 dark:border-slate-700 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Gaji Pokok (Basic Salary)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
//                       Rp
//                     </span>
//                     <input
//                       type="number"
//                       required
//                       min={0}
//                       value={basicSalary || ""}
//                       onChange={(e) =>
//                         setBasicSalary(Number(e.target.value) || 0)
//                       }
//                       placeholder="0"
//                       className="w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
//                     Status BPJS (JHT &amp; Kesehatan)
//                   </label>
//                   <select
//                     value={hasBpjs ? "1" : "0"}
//                     onChange={(e) => setHasBpjs(e.target.value === "1")}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-teal-500"
//                   >
//                     <option value="1">Terdaftar (Dipotong 3%)</option>
//                     <option value="0">Tidak Terdaftar (Tanpa Potongan)</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowEmpModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
//                 >
//                   {submitting ? "Menyimpan..." : "Simpan Karyawan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW SLIP GAJI */}
//       {slipData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setSlipData(null)}
//         >
//           <div
//             className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center px-6 py-4 bg-slate-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Slip Gaji — {slipData.detail.employee?.name || "-"}
//               </span>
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
//                   onClick={() => setSlipData(null)}
//                   className="bg-slate-700 hover:bg-slate-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-8 sm:p-10 text-slate-800 text-sm font-sans">
//               <div className="text-center border-b-2 border-black pb-5 mb-7">
//                 <div className="text-2xl font-bold tracking-wider">
//                   PT BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-sm text-slate-500 mt-1">
//                   SLIP GAJI KARYAWAN (CONFIDENTIAL)
//                 </div>
//                 <div className="text-sm font-bold text-slate-700 mt-2.5">
//                   Periode: Bulan {slipData.payroll.period_month} Tahun{" "}
//                   {slipData.payroll.period_year}
//                 </div>
//               </div>

//               <table className="w-full mb-7 border-collapse">
//                 <tbody>
//                   <tr>
//                     <td className="py-1.5 w-36 font-bold">NIK Karyawan</td>
//                     <td className="py-1.5 w-4">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.nik || "-"}
//                     </td>
//                     <td className="py-1.5 w-36 font-bold">Jabatan / Posisi</td>
//                     <td className="py-1.5 w-4">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.position || "-"}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="py-1.5 font-bold">Nama Lengkap</td>
//                     <td className="py-1.5">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.name || "-"}
//                     </td>
//                     <td className="py-1.5 font-bold">Rekening Bank</td>
//                     <td className="py-1.5">:</td>
//                     <td className="py-1.5">
//                       {slipData.detail.employee?.bank_account || "-"}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <table className="w-full border-collapse border-[1.5px] border-black mb-8">
//                 <thead>
//                   <tr className="bg-slate-100">
//                     <th className="border border-slate-500 p-3 text-center">
//                       KETERANGAN (KOMPONEN GAJI)
//                     </th>
//                     <th className="border border-slate-500 p-3 text-right w-48">
//                       NOMINAL (Rp)
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Gaji Pokok (Basic Salary)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right">
//                       {formatNum(slipData.detail.basic_salary)}
//                     </td>
//                   </tr>
//                   <tr>
//                     <td
//                       colSpan={2}
//                       className="border border-slate-500 p-3 bg-slate-50 font-bold italic"
//                     >
//                       KOMPONEN POTONGAN
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Potongan BPJS (Kesehatan &amp; Jaminan Hari Tua)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right text-red-600">
//                       ({formatNum(slipData.detail.bpjs_deduction)})
//                     </td>
//                   </tr>
//                   <tr>
//                     <td className="border border-slate-500 p-3">
//                       Potongan Absensi / Kehadiran
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right text-red-600">
//                       ({formatNum(slipData.detail.absence_deduction)})
//                     </td>
//                   </tr>
//                   <tr className="bg-slate-200 text-base font-bold">
//                     <td className="border border-slate-500 p-3">
//                       TOTAL GAJI BERSIH (TAKE HOME PAY)
//                     </td>
//                     <td className="border border-slate-500 p-3 text-right">
//                       {formatRp(slipData.detail.net_salary)}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <table className="w-full text-center mt-10">
//                 <tbody>
//                   <tr>
//                     <td className="w-1/2 align-top">
//                       <div>Penerima,</div>
//                       <div className="h-20" />
//                       <strong>{slipData.detail.employee?.name || "-"}</strong>
//                     </td>
//                     <td className="w-1/2 align-top">
//                       <div>
//                         Surabaya, {formatFullDate(slipData.payroll.created_at)}
//                       </div>
//                       <div>Dibuat Oleh,</div>
//                       <div className="h-16" />
//                       <strong>HRD &amp; Keuangan</strong>
//                     </td>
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

// src/pages/PayrollPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  CreditCard,
  UserPlus,
  PlayCircle,
  Users,
  Edit,
  Trash2,
  Archive,
  Printer,
  X,
  Search,
  RotateCcw,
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

type EmployeeRow = {
  id: number;
  nik: string;
  name: string;
  position: string;
  basic_salary: number;
  has_bpjs: boolean;
  bank_account?: string | null;
  absent_days: number;
};

type PayrollDetailRow = {
  id: number;
  payroll_id: number;
  employee_id: number;
  basic_salary: number;
  allowance: number;
  bpjs_deduction: number;
  absence_deduction: number;
  tax_deduction: number;
  net_salary: number;
  employee?: {
    id: number;
    nik: string;
    name: string;
    position: string;
    bank_account?: string | null;
  } | null;
};

type PayrollRecord = {
  id: number;
  period_month: number;
  period_year: number;
  status: string;
  total_gross: number;
  total_deduction: number;
  total_net: number;
  created_at: string;
  details: PayrollDetailRow[];
};

type SlipPrintData = {
  payroll: {
    id: number;
    period_month: number;
    period_year: number;
    created_at: string;
  };
  detail: PayrollDetailRow;
};

type SlipPrintLabels = {
  lang: string;
  dateLocale: string;
  slipTitle: string;
  periodText: string;
  slipNik: string;
  slipPosition: string;
  slipFullName: string;
  slipBankAcc: string;
  slipColDesc: string;
  slipColAmount: string;
  slipBasic: string;
  slipDeductionHeader: string;
  slipBpjs: string;
  slipAbsence: string;
  slipNetTotal: string;
  slipRecipient: string;
  slipPreparedBy: string;
  slipDept: string;
};

type PayrollCache = {
  employees: EmployeeRow[];
  payrolls: PayrollRecord[];
  totalEmployees: number;
  estimasiGajiPokok: number;
  estimasiPotongan: number;
  permissions: {
    can_create: boolean;
    can_update: boolean;
    can_delete: boolean;
  };
};

type EmpTextCol = "nik" | "name" | "position" | "bpjs";
type EmpSortCol = EmpTextCol | "absent_days" | "basic_salary";

const EMP_TEXT_COLS: readonly EmpTextCol[] = [
  "nik",
  "name",
  "position",
  "bpjs",
];

type HistTextCol = "employee_name";
type HistSortCol = HistTextCol | "basic_salary" | "deduction" | "net_salary";

const HIST_TEXT_COLS: readonly HistTextCol[] = ["employee_name"];

const CACHE_KEY = "bmp_payroll_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const formatNum = (val: number) => Math.round(val).toLocaleString("id-ID");

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildSalarySlipHtml = (
  data: SlipPrintData,
  labels: SlipPrintLabels
): string => {
  const emp = data.detail.employee;
  const createdDate = (() => {
    if (!data.payroll.created_at) return "-";
    const d = new Date(data.payroll.created_at);
    if (Number.isNaN(d.getTime())) return data.payroll.created_at;
    return d.toLocaleDateString(labels.dateLocale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  })();

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>Slip Gaji - ${escapeHtml(emp?.name || "-")}</title>
  <style>
    @page { size: A4 portrait; margin: 16mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 12px; color: #1e293b; margin: 0; padding: 0; }
    .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 14px; margin-bottom: 22px; }
    .company-name { font-size: 20px; font-weight: bold; letter-spacing: 1px; }
    .slip-sub { font-size: 12px; color: #64748b; margin-top: 4px; }
    .period { font-size: 12.5px; font-weight: bold; color: #334155; margin-top: 8px; }
    table.info { width: 100%; border-collapse: collapse; margin-bottom: 22px; }
    table.info td { padding: 5px 4px; vertical-align: top; }
    .info-label { width: 125px; font-weight: bold; }
    .info-colon { width: 14px; }
    table.salary { width: 100%; border-collapse: collapse; border: 1.5px solid #000; margin-bottom: 28px; }
    table.salary th, table.salary td { border: 1px solid #64748b; padding: 9px 10px; }
    table.salary thead th { background-color: #f1f5f9; font-weight: bold; }
    .section-row td { background-color: #f8fafc; font-weight: bold; font-style: italic; }
    .total-row td { background-color: #e2e8f0; font-size: 13.5px; font-weight: bold; }
    .center { text-align: center; }
    .right { text-align: right; }
    .text-red { color: #dc2626; }
    table.signs { width: 100%; text-align: center; margin-top: 36px; page-break-inside: avoid; }
    table.signs td { width: 50%; vertical-align: top; }
    .sign-space-lg { height: 74px; }
    .sign-space-md { height: 58px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="company-name">PT BERLIAN MANDIRI PERKASA</div>
    <div class="slip-sub">${escapeHtml(labels.slipTitle)}</div>
    <div class="period">${escapeHtml(labels.periodText)}</div>
  </div>

  <table class="info">
    <tbody>
      <tr>
        <td class="info-label">${escapeHtml(labels.slipNik)}</td>
        <td class="info-colon">:</td>
        <td>${escapeHtml(emp?.nik || "-")}</td>
        <td class="info-label">${escapeHtml(labels.slipPosition)}</td>
        <td class="info-colon">:</td>
        <td>${escapeHtml(emp?.position || "-")}</td>
      </tr>
      <tr>
        <td class="info-label">${escapeHtml(labels.slipFullName)}</td>
        <td class="info-colon">:</td>
        <td>${escapeHtml(emp?.name || "-")}</td>
        <td class="info-label">${escapeHtml(labels.slipBankAcc)}</td>
        <td class="info-colon">:</td>
        <td>${escapeHtml(emp?.bank_account || "-")}</td>
      </tr>
    </tbody>
  </table>

  <table class="salary">
    <thead>
      <tr>
        <th class="center">${escapeHtml(labels.slipColDesc)}</th>
        <th class="right" style="width: 170px;">${escapeHtml(
          labels.slipColAmount
        )}</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>${escapeHtml(labels.slipBasic)}</td>
        <td class="right">${escapeHtml(formatNum(data.detail.basic_salary))}</td>
      </tr>
      <tr class="section-row">
        <td colspan="2">${escapeHtml(labels.slipDeductionHeader)}</td>
      </tr>
      <tr>
        <td>${escapeHtml(labels.slipBpjs)}</td>
        <td class="right text-red">(${escapeHtml(
          formatNum(data.detail.bpjs_deduction)
        )})</td>
      </tr>
      <tr>
        <td>${escapeHtml(labels.slipAbsence)}</td>
        <td class="right text-red">(${escapeHtml(
          formatNum(data.detail.absence_deduction)
        )})</td>
      </tr>
      <tr class="total-row">
        <td>${escapeHtml(labels.slipNetTotal)}</td>
        <td class="right">${escapeHtml(formatRp(data.detail.net_salary))}</td>
      </tr>
    </tbody>
  </table>

  <table class="signs">
    <tbody>
      <tr>
        <td>
          <div>${escapeHtml(labels.slipRecipient)}</div>
          <div class="sign-space-lg"></div>
          <strong>${escapeHtml(emp?.name || "-")}</strong>
        </td>
        <td>
          <div>Surabaya, ${escapeHtml(createdDate)}</div>
          <div>${escapeHtml(labels.slipPreparedBy)}</div>
          <div class="sign-space-md"></div>
          <strong>${escapeHtml(labels.slipDept)}</strong>
        </td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;
};

const printSalarySlipDirect = (
  data: SlipPrintData,
  labels: SlipPrintLabels
) => {
  const html = buildSalarySlipHtml(data, labels);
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
  const empName = data.detail.employee?.name || "Employee";
  document.title = `Slip_Gaji_${empName}_${data.payroll.period_month}_${data.payroll.period_year}`;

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

const computeSummary = (list: EmployeeRow[]) => {
  let estimasiGajiPokok = 0;
  let estimasiPotongan = 0;
  for (const emp of list) {
    estimasiGajiPokok += emp.basic_salary;
    const bpjs = emp.has_bpjs ? emp.basic_salary * 0.03 : 0;
    const absen = emp.absent_days * (emp.basic_salary / 22);
    estimasiPotongan += bpjs + absen;
  }
  return {
    totalEmployees: list.length,
    estimasiGajiPokok,
    estimasiPotongan,
  };
};

export default function PayrollPage() {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const empColLabels = useMemo<Record<EmpSortCol, string>>(
    () => ({
      nik: t("payroll.colNik"),
      name: t("payroll.colFullName"),
      position: t("payroll.colPosition"),
      absent_days: t("payroll.colAbsent"),
      basic_salary: t("payroll.colBasicSalary"),
      bpjs: t("payroll.colBpjsStatus"),
    }),
    [t]
  );

  const histColLabels = useMemo<Record<HistSortCol, string>>(
    () => ({
      employee_name: t("payroll.colEmpName"),
      basic_salary: t("payroll.colGross"),
      deduction: t("payroll.colDeduction"),
      net_salary: t("payroll.colNetSalary"),
    }),
    [t]
  );

  const getBpjsLabel = useCallback(
    (hasBpjs: boolean) =>
      hasBpjs ? t("payroll.bpjsRegistered") : t("payroll.bpjsNotRegistered"),
    [t]
  );

  const getDetailEmployeeName = useCallback(
    (det: PayrollDetailRow) =>
      det.employee?.name || t("payroll.fallbackEmp", { id: det.employee_id }),
    [t]
  );

  const initialCacheRef = useRef<PayrollCache | null>(
    readSwrCache<PayrollCache>(CACHE_KEY)
  );

  const [employees, setEmployees] = useState<EmployeeRow[]>(
    () => initialCacheRef.current?.employees ?? []
  );
  const [payrolls, setPayrolls] = useState<PayrollRecord[]>(
    () => initialCacheRef.current?.payrolls ?? []
  );
  const [totalEmployees, setTotalEmployees] = useState<number>(
    () => initialCacheRef.current?.totalEmployees ?? 0
  );
  const [estimasiGajiPokok, setEstimasiGajiPokok] = useState<number>(
    () => initialCacheRef.current?.estimasiGajiPokok ?? 0
  );
  const [estimasiPotongan, setEstimasiPotongan] = useState<number>(
    () => initialCacheRef.current?.estimasiPotongan ?? 0
  );
  const [permissions, setPermissions] = useState(
    () =>
      initialCacheRef.current?.permissions ?? {
        can_create: true,
        can_update: true,
        can_delete: true,
      }
  );

  const [empSearch, setEmpSearch] = useState("");
  const empControls = useTableColumnControls<EmpTextCol, EmpSortCol>(
    EMP_TEXT_COLS
  );

  const [histSearch, setHistSearch] = useState("");
  const histControls = useTableColumnControls<HistTextCol, HistSortCol>(
    HIST_TEXT_COLS
  );

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [processingPayroll, setProcessingPayroll] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  const [showEmpModal, setShowEmpModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nik, setNik] = useState("");
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [absentDays, setAbsentDays] = useState<number>(0);
  const [basicSalary, setBasicSalary] = useState<number>(0);
  const [hasBpjs, setHasBpjs] = useState<boolean>(true);

  const fetchPayroll = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/payroll", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: PayrollCache = {
          employees: d?.employees ?? [],
          payrolls: d?.payrolls ?? [],
          totalEmployees: Number(d?.totalEmployees ?? 0),
          estimasiGajiPokok: Number(d?.estimasiGajiPokok ?? 0),
          estimasiPotongan: Number(d?.estimasiPotongan ?? 0),
          permissions: d?.permissions ?? {
            can_create: true,
            can_update: true,
            can_delete: true,
          },
        };

        setEmployees(fresh.employees);
        setPayrolls(fresh.payrolls);
        setTotalEmployees(fresh.totalEmployees);
        setEstimasiGajiPokok(fresh.estimasiGajiPokok);
        setEstimasiPotongan(fresh.estimasiPotongan);
        setPermissions(fresh.permissions);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("payroll.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchPayroll(false);
    const handleUpdated = () => fetchPayroll(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchPayroll]);

  const extractEmpTextCol = useCallback(
    (emp: EmployeeRow, col: EmpTextCol): string => {
      switch (col) {
        case "nik":
          return emp.nik || "";
        case "name":
          return emp.name || "";
        case "position":
          return emp.position || "";
        case "bpjs":
          return getBpjsLabel(emp.has_bpjs);
      }
    },
    [getBpjsLabel]
  );

  const empAvailableLetters = useMemo(
    () => collectFirstLetters(employees, EMP_TEXT_COLS, extractEmpTextCol),
    [employees, extractEmpTextCol]
  );

  const displayedEmployees = useMemo(() => {
    const q = empSearch.trim().toLowerCase();

    const filtered = employees.filter((emp) => {
      const bpjsLabel = getBpjsLabel(emp.has_bpjs);

      if (q !== "") {
        const haystack = [
          emp.nik,
          emp.name,
          emp.position,
          emp.bank_account || "",
          bpjsLabel,
          String(emp.basic_salary ?? ""),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(emp.nik, empControls.columnFilters.nik))
        return false;
      if (!matchesTextColumnFilter(emp.name, empControls.columnFilters.name))
        return false;
      if (
        !matchesTextColumnFilter(
          emp.position,
          empControls.columnFilters.position
        )
      )
        return false;
      if (!matchesTextColumnFilter(bpjsLabel, empControls.columnFilters.bpjs))
        return false;

      return true;
    });

    if (!empControls.sortConfig) return filtered;
    const { key, direction } = empControls.sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "absent_days" || key === "basic_salary") {
        cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
      } else {
        cmp = compareStringsId(
          extractEmpTextCol(a, key),
          extractEmpTextCol(b, key)
        );
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    employees,
    empSearch,
    empControls.columnFilters,
    empControls.sortConfig,
    extractEmpTextCol,
    getBpjsLabel,
  ]);

  const hasAnyEmpFilterOrSort =
    empSearch.trim() !== "" ||
    empControls.hasActiveColumnFilters ||
    empControls.sortConfig !== null;

  const allPayrollDetails = useMemo(
    () => payrolls.flatMap((pr) => pr.details),
    [payrolls]
  );

  const histAvailableLetters = useMemo(
    () =>
      collectFirstLetters(allPayrollDetails, HIST_TEXT_COLS, (det) =>
        getDetailEmployeeName(det)
      ),
    [allPayrollDetails, getDetailEmployeeName]
  );

  const displayedPayrolls = useMemo(() => {
    const q = histSearch.trim().toLowerCase();
    const empColFilter = histControls.columnFilters.employee_name;

    return payrolls
      .map((pr) => {
        const periodText = `periode bulan ${pr.period_month} tahun ${pr.period_year} month ${pr.period_month} year ${pr.period_year} ${pr.period_month}/${pr.period_year} ${pr.period_month} ${pr.period_year}`;
        const periodMatches = q !== "" && periodText.includes(q);

        const filteredDetails = pr.details.filter((det) => {
          const empName = getDetailEmployeeName(det);

          if (q !== "" && !periodMatches) {
            const haystack = [
              empName,
              det.employee?.nik || "",
              det.employee?.position || "",
              String(det.net_salary ?? ""),
            ]
              .join(" ")
              .toLowerCase();
            if (!haystack.includes(q)) return false;
          }

          if (!matchesTextColumnFilter(empName, empColFilter)) return false;
          return true;
        });

        const sortedDetails = histControls.sortConfig
          ? [...filteredDetails].sort((a, b) => {
              const { key, direction } = histControls.sortConfig!;
              let cmp = 0;
              if (key === "basic_salary") {
                cmp = Number(a.basic_salary ?? 0) - Number(b.basic_salary ?? 0);
              } else if (key === "deduction") {
                const dedA =
                  Number(a.bpjs_deduction ?? 0) +
                  Number(a.absence_deduction ?? 0);
                const dedB =
                  Number(b.bpjs_deduction ?? 0) +
                  Number(b.absence_deduction ?? 0);
                cmp = dedA - dedB;
              } else if (key === "net_salary") {
                cmp = Number(a.net_salary ?? 0) - Number(b.net_salary ?? 0);
              } else {
                cmp = compareStringsId(
                  getDetailEmployeeName(a),
                  getDetailEmployeeName(b)
                );
              }
              return direction === "asc" ? cmp : -cmp;
            })
          : filteredDetails;

        return { ...pr, details: sortedDetails };
      })
      .filter((pr) => pr.details.length > 0);
  }, [
    payrolls,
    histSearch,
    histControls.columnFilters,
    histControls.sortConfig,
    getDetailEmployeeName,
  ]);

  const hasAnyHistFilterOrSort =
    histSearch.trim() !== "" ||
    histControls.hasActiveColumnFilters ||
    histControls.sortConfig !== null;

  const openCreateModal = () => {
    setEditingId(null);
    setNik("");
    setName("");
    setPosition("");
    setBankAccount("");
    setAbsentDays(0);
    setBasicSalary(0);
    setHasBpjs(true);
    setShowEmpModal(true);
  };

  const openEditModal = (emp: EmployeeRow) => {
    setEditingId(emp.id);
    setNik(emp.nik);
    setName(emp.name);
    setPosition(emp.position);
    setBankAccount(emp.bank_account || "");
    setAbsentDays(emp.absent_days ?? 0);
    setBasicSalary(Math.floor(emp.basic_salary) || 0);
    setHasBpjs(Boolean(emp.has_bpjs));
    setShowEmpModal(true);
  };

  const handleSaveEmployee = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const payload = {
      nik: nik.trim().toUpperCase(),
      name: name.trim(),
      position: position.trim(),
      bank_account: bankAccount.trim() || null,
      absent_days: absentDays,
      basic_salary: basicSalary,
      has_bpjs: hasBpjs,
    };

    try {
      const res = editingId
        ? await api.put(`/payroll/employees/${editingId}`, payload)
        : await api.post("/payroll/employees", payload);

      setFeedback({
        type: "success",
        msg: res.data?.message || t("payroll.saveEmpSuccess"),
      });
      setShowEmpModal(false);
      await fetchPayroll(true);
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("payroll.errSaveEmp")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEmployee = async (emp: EmployeeRow) => {
    if (!window.confirm(t("payroll.confirmDeleteEmp", { name: emp.name }))) {
      return;
    }

    const prevEmployees = employees;
    const prevSummary = {
      totalEmployees,
      estimasiGajiPokok,
      estimasiPotongan,
    };

    const nextEmployees = employees.filter((item) => item.id !== emp.id);
    const nextSummary = computeSummary(nextEmployees);

    setFeedback(null);
    setEmployees(nextEmployees);
    setTotalEmployees(nextSummary.totalEmployees);
    setEstimasiGajiPokok(nextSummary.estimasiGajiPokok);
    setEstimasiPotongan(nextSummary.estimasiPotongan);
    writeSwrCache(CACHE_KEY, {
      employees: nextEmployees,
      payrolls,
      ...nextSummary,
      permissions,
    });

    try {
      const res = await api.delete(`/payroll/employees/${emp.id}`);
      setFeedback({
        type: "success",
        msg: res.data?.message || t("payroll.deleteEmpSuccess"),
      });
    } catch (err) {
      setEmployees(prevEmployees);
      setTotalEmployees(prevSummary.totalEmployees);
      setEstimasiGajiPokok(prevSummary.estimasiGajiPokok);
      setEstimasiPotongan(prevSummary.estimasiPotongan);
      writeSwrCache(CACHE_KEY, {
        employees: prevEmployees,
        payrolls,
        ...prevSummary,
        permissions,
      });
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("payroll.errDeleteEmp")),
      });
    }
  };

  const handleProcessPayroll = async () => {
    if (!window.confirm(t("payroll.confirmProcess"))) return;

    setProcessingPayroll(true);
    setFeedback(null);
    try {
      const res = await api.post("/payroll/process");
      setFeedback({
        type: "success",
        msg: res.data?.message || t("payroll.processSuccess"),
      });
      clearSwrCacheByPrefix("bmp_journals_");
      clearSwrCacheByPrefix("bmp_accounts_");
      await fetchPayroll(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("payroll.errProcess")),
      });
    } finally {
      setProcessingPayroll(false);
    }
  };

  const handlePrintSlipDirect = (pr: PayrollRecord, det: PayrollDetailRow) => {
    printSalarySlipDirect(
      {
        payroll: {
          id: pr.id,
          period_month: pr.period_month,
          period_year: pr.period_year,
          created_at: pr.created_at,
        },
        detail: det,
      },
      {
        lang: locale === "en" ? "en" : "id",
        dateLocale,
        slipTitle: t("payroll.slipTitle"),
        periodText: t("payroll.periodHeader", {
          month: pr.period_month,
          year: pr.period_year,
        }),
        slipNik: t("payroll.slipNik"),
        slipPosition: t("payroll.slipPosition"),
        slipFullName: t("payroll.slipFullName"),
        slipBankAcc: t("payroll.slipBankAcc"),
        slipColDesc: t("payroll.slipColDesc"),
        slipColAmount: t("payroll.slipColAmount"),
        slipBasic: t("payroll.slipBasic"),
        slipDeductionHeader: t("payroll.slipDeductionHeader"),
        slipBpjs: t("payroll.slipBpjs"),
        slipAbsence: t("payroll.slipAbsence"),
        slipNetTotal: t("payroll.slipNetTotal"),
        slipRecipient: t("payroll.slipRecipient"),
        slipPreparedBy: t("payroll.slipPreparedBy"),
        slipDept: t("payroll.slipDept"),
      }
    );
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* FEEDBACK BANNER */}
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
            className="p-1 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-teal-600 dark:text-teal-400" />{" "}
            {t("payroll.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("payroll.subtitle")}
          </p>
        </div>

        {permissions.can_create && (
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              type="button"
              onClick={openCreateModal}
              className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
            >
              <UserPlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
              {t("payroll.addEmpBtn")}
            </button>

            <button
              type="button"
              disabled={processingPayroll || loading}
              onClick={handleProcessPayroll}
              className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
            >
              <PlayCircle className="w-4 h-4" />{" "}
              {processingPayroll
                ? t("payroll.processingBtn")
                : t("payroll.processBtn")}
            </button>
          </div>
        )}
      </div>

      {/* 3 KARTU RINGKASAN HRD */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-500">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
              {t("payroll.kpiActiveEmp")}
            </p>
            <h3 className="text-3xl font-bold text-slate-800 dark:text-white">
              {totalEmployees}{" "}
              <span className="text-sm font-normal text-slate-400">
                {t("payroll.unitPeople")}
              </span>
            </h3>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-teal-500">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
              {t("payroll.kpiGrossSalary")}
            </p>
            <h3 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
              {formatRp(estimasiGajiPokok)}
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              {t("payroll.currentMonth")}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase mb-2">
              {t("payroll.kpiDeductions")}
            </p>
            <h3 className="text-3xl font-bold text-rose-600 dark:text-rose-400">
              {formatRp(estimasiPotongan)}
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              {t("payroll.deductedFromGross")}
            </p>
          </div>
        </div>
      )}

      {/* TABEL DATABASE KARYAWAN */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
              <Users className="w-5 h-5 text-slate-500 dark:text-slate-400" />{" "}
              {t("payroll.empTableTitle")}
            </div>
            {!loading && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t("payroll.showingEmpCount", {
                  shown: displayedEmployees.length,
                  total: employees.length,
                })}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
              <input
                type="text"
                value={empSearch}
                onChange={(e) => setEmpSearch(e.target.value)}
                placeholder={t("payroll.empSearchPlaceholder")}
                className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-xs font-medium"
              />
              {empSearch && (
                <button
                  type="button"
                  onClick={() => setEmpSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {hasAnyEmpFilterOrSort && (
              <button
                type="button"
                onClick={() => {
                  setEmpSearch("");
                  empControls.resetAllColumnControls();
                }}
                className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {t("payroll.resetFilter")}
              </button>
            )}
          </div>

          {hasAnyEmpFilterOrSort && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {EMP_TEXT_COLS.map((col) => {
                const f = empControls.columnFilters[col];
                if (!f.text.trim() && !f.firstLetter) return null;
                return (
                  <span
                    key={col}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
                  >
                    {empColLabels[col]}:
                    {f.firstLetter &&
                      ` ${t("payroll.startsWith")} "${f.firstLetter}"`}
                    {f.firstLetter && f.text.trim() && " +"}
                    {f.text.trim() && ` "${f.text.trim()}"`}
                    <button
                      type="button"
                      onClick={() => empControls.resetColumnFilter(col)}
                      className="hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
              {empControls.sortConfig && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                  {t("payroll.sortPrefix")}{" "}
                  {empColLabels[empControls.sortConfig.key]} (
                  {empControls.sortConfig.direction === "asc" ? "Asc" : "Desc"})
                  <button
                    type="button"
                    onClick={() => empControls.setSortConfig(null)}
                    className="hover:text-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[900px]">
            <thead className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-36">
                  <TextColumnHeader
                    label={empColLabels.nik}
                    colKey="nik"
                    sortConfig={empControls.sortConfig}
                    filter={empControls.columnFilters.nik}
                    isOpen={empControls.openFilterCol?.key === "nik"}
                    onToggleSort={empControls.toggleSort}
                    onOpenPopover={empControls.openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={empColLabels.name}
                    colKey="name"
                    sortConfig={empControls.sortConfig}
                    filter={empControls.columnFilters.name}
                    isOpen={empControls.openFilterCol?.key === "name"}
                    onToggleSort={empControls.toggleSort}
                    onOpenPopover={empControls.openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={empColLabels.position}
                    colKey="position"
                    sortConfig={empControls.sortConfig}
                    filter={empControls.columnFilters.position}
                    isOpen={empControls.openFilterCol?.key === "position"}
                    onToggleSort={empControls.toggleSort}
                    onOpenPopover={empControls.openPopover}
                  />
                </th>
                <th className="p-4 text-center w-28">
                  <NumericColumnHeader
                    label={empColLabels.absent_days}
                    colKey="absent_days"
                    sortConfig={empControls.sortConfig}
                    onToggleSort={empControls.toggleSort}
                    align="center"
                  />
                </th>
                <th className="p-4 text-right w-44">
                  <NumericColumnHeader
                    label={empColLabels.basic_salary}
                    colKey="basic_salary"
                    sortConfig={empControls.sortConfig}
                    onToggleSort={empControls.toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-center w-40">
                  <TextColumnHeader
                    label={empColLabels.bpjs}
                    colKey="bpjs"
                    sortConfig={empControls.sortConfig}
                    filter={empControls.columnFilters.bpjs}
                    isOpen={empControls.openFilterCol?.key === "bpjs"}
                    onToggleSort={empControls.toggleSort}
                    onOpenPopover={empControls.openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 text-center w-28 font-semibold">
                  {t("payroll.colAction")}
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
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-10 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-24 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedEmployees.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-slate-500 dark:text-slate-400 font-medium"
                  >
                    <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                    {hasAnyEmpFilterOrSort
                      ? t("payroll.empEmptyFiltered")
                      : t("payroll.empEmpty")}
                  </td>
                </tr>
              ) : (
                displayedEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 font-mono font-bold text-slate-500 dark:text-slate-400">
                      {emp.nik}
                    </td>
                    <td className="p-4 font-bold text-slate-800 dark:text-white">
                      {emp.name}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs font-bold border border-slate-200 dark:border-slate-600">
                        {emp.position}
                      </span>
                    </td>
                    <td className="p-4 text-center font-bold">
                      {emp.absent_days > 0 ? (
                        <span className="text-rose-600 dark:text-rose-400">
                          {t("payroll.absentDays", { days: emp.absent_days })}
                        </span>
                      ) : (
                        <span className="text-slate-400">0</span>
                      )}
                    </td>
                    <td className="p-4 text-right font-bold text-teal-600 dark:text-teal-400">
                      {formatNum(emp.basic_salary)}
                    </td>
                    <td className="p-4 text-center">
                      {emp.has_bpjs ? (
                        <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded text-xs font-bold border border-emerald-200 dark:border-emerald-800/30">
                          {t("payroll.bpjsRegistered")}
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded text-xs font-bold border border-rose-200 dark:border-rose-800/30">
                          {t("payroll.bpjsNotRegistered")}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {permissions.can_update && (
                          <button
                            type="button"
                            onClick={() => openEditModal(emp)}
                            className="text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 p-2 rounded transition-colors"
                            title={t("payroll.editEmpTitle")}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        {permissions.can_delete && (
                          <button
                            type="button"
                            onClick={() => handleDeleteEmployee(emp)}
                            className="text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-2 rounded transition-colors"
                            title={t("payroll.deleteEmpTitle")}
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
          </table>
        </div>
      </div>

      {/* RIWAYAT PENGGAJIAN & SLIP GAJI */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
          <div className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
            <Archive className="w-4 h-4 text-slate-500 dark:text-slate-400" />{" "}
            {t("payroll.historyTitle")}
          </div>

          {payrolls.length > 0 && (
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  <input
                    type="text"
                    value={histSearch}
                    onChange={(e) => setHistSearch(e.target.value)}
                    placeholder={t("payroll.histSearchPlaceholder")}
                    className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-xs font-medium"
                  />
                  {histSearch && (
                    <button
                      type="button"
                      onClick={() => setHistSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {hasAnyHistFilterOrSort && (
                  <button
                    type="button"
                    onClick={() => {
                      setHistSearch("");
                      histControls.resetAllColumnControls();
                    }}
                    className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />{" "}
                    {t("payroll.resetFilter")}
                  </button>
                )}
              </div>

              {hasAnyHistFilterOrSort && (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {(() => {
                    const f = histControls.columnFilters.employee_name;
                    if (!f.text.trim() && !f.firstLetter) return null;
                    return (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold">
                        {histColLabels.employee_name}:
                        {f.firstLetter &&
                          ` ${t("payroll.startsWith")} "${f.firstLetter}"`}
                        {f.firstLetter && f.text.trim() && " +"}
                        {f.text.trim() && ` "${f.text.trim()}"`}
                        <button
                          type="button"
                          onClick={() =>
                            histControls.resetColumnFilter("employee_name")
                          }
                          className="hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })()}
                  {histControls.sortConfig && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                      {t("payroll.sortPrefix")}{" "}
                      {histColLabels[histControls.sortConfig.key]} (
                      {histControls.sortConfig.direction === "asc"
                        ? "Asc"
                        : "Desc"}
                      )
                      <button
                        type="button"
                        onClick={() => histControls.setSortConfig(null)}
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

        <div className="p-4 space-y-4">
          {loading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-lg" />
            </div>
          ) : payrolls.length === 0 ? (
            <div className="text-center text-slate-400 py-4 italic">
              {t("payroll.histEmpty")}
            </div>
          ) : displayedPayrolls.length === 0 ? (
            <div className="text-center text-slate-400 py-4 italic">
              {t("payroll.histEmptyFiltered")}
            </div>
          ) : (
            displayedPayrolls.map((pr) => (
              <div
                key={pr.id}
                className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
              >
                <div className="bg-slate-100 dark:bg-slate-700/50 p-3 flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-slate-800 dark:text-white">
                    {t("payroll.periodHeader", {
                      month: pr.period_month,
                      year: pr.period_year,
                    })}
                  </h4>
                  <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-400 text-xs font-bold rounded-full border border-teal-200 dark:border-teal-800/30">
                    {t("payroll.totalDisbursement", {
                      amount: formatRp(pr.total_net),
                    })}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-700/30 text-slate-600 dark:text-slate-300">
                      <tr>
                        <th className="p-3">
                          <TextColumnHeader
                            label={histColLabels.employee_name}
                            colKey="employee_name"
                            sortConfig={histControls.sortConfig}
                            filter={histControls.columnFilters.employee_name}
                            isOpen={
                              histControls.openFilterCol?.key ===
                              "employee_name"
                            }
                            onToggleSort={histControls.toggleSort}
                            onOpenPopover={histControls.openPopover}
                          />
                        </th>
                        <th className="p-3 text-right">
                          <NumericColumnHeader
                            label={histColLabels.basic_salary}
                            colKey="basic_salary"
                            sortConfig={histControls.sortConfig}
                            onToggleSort={histControls.toggleSort}
                            align="right"
                          />
                        </th>
                        <th className="p-3 text-right">
                          <NumericColumnHeader
                            label={histColLabels.deduction}
                            colKey="deduction"
                            sortConfig={histControls.sortConfig}
                            onToggleSort={histControls.toggleSort}
                            align="right"
                          />
                        </th>
                        <th className="p-3 text-right">
                          <NumericColumnHeader
                            label={histColLabels.net_salary}
                            colKey="net_salary"
                            sortConfig={histControls.sortConfig}
                            onToggleSort={histControls.toggleSort}
                            align="right"
                          />
                        </th>
                        <th className="p-3 text-center font-semibold">
                          {t("payroll.colAction")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pr.details.map((det) => (
                        <tr
                          key={det.id}
                          className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <td className="p-3 font-bold text-slate-800 dark:text-white">
                            {getDetailEmployeeName(det)}
                          </td>
                          <td className="p-3 text-right text-slate-600 dark:text-slate-400">
                            {formatRp(det.basic_salary)}
                          </td>
                          <td className="p-3 text-right text-rose-600 dark:text-rose-400 font-medium">
                            {formatRp(
                              det.bpjs_deduction + det.absence_deduction
                            )}
                          </td>
                          <td className="p-3 text-right font-bold text-teal-700 dark:text-teal-400">
                            {formatRp(det.net_salary)}
                          </td>
                          <td className="p-3 text-center">
                            <button
                              type="button"
                              onClick={() => handlePrintSlipDirect(pr, det)}
                              className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-sm inline-flex items-center gap-1.5 transition-colors"
                            >
                              <Printer className="w-3.5 h-3.5" />{" "}
                              {t("payroll.printSlipBtn")}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* POPOVER FILTER KOLOM KARYAWAN */}
      <ColumnFilterPopover
        openFilterCol={empControls.openFilterCol}
        columnLabels={empColLabels}
        columnFilters={empControls.columnFilters}
        availableLetters={empAvailableLetters}
        sortConfig={empControls.sortConfig}
        onClose={() => empControls.setOpenFilterCol(null)}
        onExplicitSort={empControls.setExplicitSort}
        onUpdateFilter={empControls.updateColumnFilter}
        onResetColumn={empControls.resetColumnFilter}
      />

      {/* POPOVER FILTER KOLOM RIWAYAT PENGGAJIAN */}
      <ColumnFilterPopover
        openFilterCol={histControls.openFilterCol}
        columnLabels={histColLabels}
        columnFilters={histControls.columnFilters}
        availableLetters={histAvailableLetters}
        sortConfig={histControls.sortConfig}
        onClose={() => histControls.setOpenFilterCol(null)}
        onExplicitSort={histControls.setExplicitSort}
        onUpdateFilter={histControls.updateColumnFilter}
        onResetColumn={histControls.resetColumnFilter}
      />

      {/* MODAL FORM TAMBAH / EDIT KARYAWAN */}
      {showEmpModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowEmpModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-teal-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {editingId
                  ? t("payroll.modalEditTitle")
                  : t("payroll.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowEmpModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEmployee} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelNik")}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={50}
                    value={nik}
                    onChange={(e) => setNik(e.target.value)}
                    placeholder={t("payroll.nikPlaceholder")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 font-mono text-sm uppercase outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelFullName")}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("payroll.fullNamePlaceholder")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelPosition")}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    placeholder={t("payroll.positionPlaceholder")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelBankAcc")}
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    placeholder={t("payroll.bankAccPlaceholder")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelAbsentDays")}
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={31}
                    value={absentDays}
                    onChange={(e) =>
                      setAbsentDays(Math.max(0, Number(e.target.value) || 0))
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-bold text-center outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelBasicSalary")}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
                      Rp
                    </span>
                    <input
                      type="number"
                      required
                      min={0}
                      value={basicSalary || ""}
                      onChange={(e) =>
                        setBasicSalary(Number(e.target.value) || 0)
                      }
                      placeholder="0"
                      className="w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg font-bold outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t("payroll.labelBpjs")}
                  </label>
                  <select
                    value={hasBpjs ? "1" : "0"}
                    onChange={(e) => setHasBpjs(e.target.value === "1")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="1">{t("payroll.bpjsOptYes")}</option>
                    <option value="0">{t("payroll.bpjsOptNo")}</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-5 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowEmpModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold transition-colors"
                >
                  {t("payroll.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
                >
                  {submitting ? t("payroll.saving") : t("payroll.saveEmpBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}