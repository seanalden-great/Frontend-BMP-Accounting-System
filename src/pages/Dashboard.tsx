// import { formatRupiah } from "../lib/utils";
// import { 
//   Wallet, TrendingUp, TrendingDown, 
//   Plus, FileText, Activity, ArrowRight, Building2, Receipt
// } from "lucide-react";
// import { 
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
// } from 'recharts';

// export default function Dashboard() {
//   const ringkasan = {
//     pendapatan: 345000000,
//     pengeluaran: 185000000,
//     labaBersih: 160000000,
//     piutang: 45000000,
//     hutang: 12000000,
//     totalKas: 215000000,
//   };

//   const dataArusKas = [
//     { name: 'Jan', Pemasukan: 40000000, Pengeluaran: 24000000 },
//     { name: 'Feb', Pemasukan: 30000000, Pengeluaran: 13980000 },
//     { name: 'Mar', Pemasukan: 20000000, Pengeluaran: 48000000 },
//     { name: 'Apr', Pemasukan: 27800000, Pengeluaran: 39080000 },
//     { name: 'Mei', Pemasukan: 18900000, Pengeluaran: 48000000 },
//     { name: 'Jun', Pemasukan: 23900000, Pengeluaran: 38000000 },
//     { name: 'Jul', Pemasukan: 34900000, Pengeluaran: 43000000 },
//   ];

//   const saldoBank = [
//     { nama: "BCA Utama", rek: "5193336999", saldo: 155000000 },
//     { nama: "BRI Operasional", rek: "02110200014", saldo: 45000000 },
//     { nama: "Kas Kecil", rek: "KAS-01", saldo: 15000000 },
//   ];

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h2 className="text-3xl font-bold text-slate-800">Dashboard Keuangan</h2>
//           <p className="text-slate-500 mt-1">Ringkasan bisnis PT Berlian Mandiri Perkasa (Bulan Ini)</p>
//         </div>
//         <div className="flex gap-2">
//           <button className="flex items-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
//             <Receipt size={18} /> Tagihan
//           </button>
//           <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
//             <Plus size={18} /> Buat Invoice
//           </button>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-sm text-slate-500 font-semibold mb-2">Total Pendapatan</p>
//           <h3 className="text-2xl font-bold text-green-600">{formatRupiah(ringkasan.pendapatan)}</h3>
//           <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
//             <TrendingUp size={14} className="text-green-500" /> +12.5% dari bulan lalu
//           </p>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-sm text-slate-500 font-semibold mb-2">Total Pengeluaran</p>
//           <h3 className="text-2xl font-bold text-red-600">{formatRupiah(ringkasan.pengeluaran)}</h3>
//           <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
//             <TrendingDown size={14} className="text-red-500" /> -2.4% dari bulan lalu
//           </p>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-sm text-slate-500 font-semibold mb-2">Laba Bersih</p>
//           <h3 className="text-2xl font-bold text-blue-600">{formatRupiah(ringkasan.labaBersih)}</h3>
//           <p className="text-xs text-slate-400 mt-2">Periode berjalan</p>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
//           <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2">
//             <Wallet size={16} /> Saldo Kas & Bank
//           </p>
//           <h3 className="text-2xl font-bold">{formatRupiah(ringkasan.totalKas)}</h3>
//           <p className="text-xs text-slate-400 mt-2">Siap digunakan</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
//           <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
//             <Activity size={20} className="text-blue-600" /> Arus Kas (6 Bulan Terakhir)
//           </h3>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={dataArusKas} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
//                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} 
//                        tickFormatter={(value) => `Rp ${value / 1000000}M`} />
//                 <Tooltip 
//                   formatter={(value: any) => formatRupiah(Number(value))}
//                   cursor={{fill: '#f1f5f9'}}
//                 />
//                 <Legend iconType="circle" />
//                 <Bar dataKey="Pemasukan" fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={40} />
//                 <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="space-y-6">
//           <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-4">
//             <div className="flex justify-between items-center border-b border-slate-100 pb-3">
//               <span className="text-slate-500 font-medium text-sm">Piutang Belum Dibayar</span>
//               <span className="font-bold text-slate-800">{formatRupiah(ringkasan.piutang)}</span>
//             </div>
//             <div className="flex justify-between items-center">
//               <span className="text-slate-500 font-medium text-sm">Hutang Jatuh Tempo</span>
//               <span className="font-bold text-red-600">{formatRupiah(ringkasan.hutang)}</span>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
//               <h3 className="font-bold text-slate-800 flex items-center gap-2">
//                 <Building2 size={18} className="text-blue-600" /> Rekening Bank
//               </h3>
//               <button className="text-blue-600 text-sm font-medium hover:underline">Lihat Semua</button>
//             </div>
//             <div className="p-0">
//               {saldoBank.map((bank, index) => (
//                 <div key={index} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 flex justify-between items-center">
//                   <div>
//                     <p className="font-semibold text-slate-700 text-sm">{bank.nama}</p>
//                     <p className="text-xs text-slate-400 font-mono mt-0.5">{bank.rek}</p>
//                   </div>
//                   <p className="font-bold text-slate-800 text-sm">{formatRupiah(bank.saldo)}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-6 border-b border-slate-100 flex justify-between items-center">
//           <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800">
//             <FileText size={20} className="text-blue-600" /> Transaksi Terakhir
//           </h3>
//           <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
//             Lihat Jurnal <ArrowRight size={16} />
//           </button>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-50">
//               <tr className="text-sm text-slate-500">
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">No. Referensi</th>
//                 <th className="p-4 font-semibold">Keterangan</th>
//                 <th className="p-4 font-semibold text-right">Nominal</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                 <td className="p-4 text-sm">24 Okt 2026</td>
//                 <td className="p-4 text-sm font-mono text-blue-600">INV-2026/10/01</td>
//                 <td className="p-4 text-sm">Pembayaran Pelunasan Invoice PT Maju Jaya</td>
//                 <td className="p-4 text-sm font-bold text-green-600 text-right">+ {formatRupiah(15000000)}</td>
//                 <td className="p-4 text-center">
//                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">Selesai</span>
//                 </td>
//               </tr>
//               <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                 <td className="p-4 text-sm">23 Okt 2026</td>
//                 <td className="p-4 text-sm font-mono text-blue-600">EXP-2026/10/12</td>
//                 <td className="p-4 text-sm">Pembelian ATK Kantor dan Tinta Printer</td>
//                 <td className="p-4 text-sm font-bold text-slate-800 text-right">- {formatRupiah(1250000)}</td>
//                 <td className="p-4 text-center">
//                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">Selesai</span>
//                 </td>
//               </tr>
//               <tr className="hover:bg-slate-50 transition-colors">
//                 <td className="p-4 text-sm">21 Okt 2026</td>
//                 <td className="p-4 text-sm font-mono text-blue-600">BILL-2026/10/05</td>
//                 <td className="p-4 text-sm">Tagihan Internet & Telepon (Indihome)</td>
//                 <td className="p-4 text-sm font-bold text-slate-800 text-right">- {formatRupiah(2500000)}</td>
//                 <td className="p-4 text-center">
//                   <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-medium">Tertunda</span>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/Dashboard.tsx
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { formatRupiah } from "../lib/utils";
// import {
//   Calendar,
//   XOctagon,
//   AlertCircle,
//   Clock,
//   TrendingUp,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Archive,
//   ArrowUpRight,
//   ArrowDownRight,
//   Shield,
//   DollarSign,
//   Activity,
//   AlertTriangle,
//   Award,
//   Package,
//   Star,
//   Users,
//   List,
//   PieChart as PieChartIcon,
//   X,
// } from "lucide-react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// type AlertRow = {
//   id: number;
//   reference_no: string;
//   contact_name: string;
//   due_date: string;
//   total: number;
// };

// type BankDetail = {
//   name: string;
//   code: string;
//   balance: number;
// };

// type LowStockRow = {
//   id: number;
//   name: string;
//   sku: string;
//   total_stock: number;
// };

// type TopProductRow = {
//   product_sku: string;
//   product_name: string;
//   total_qty: number;
// };

// type TopCustomerRow = {
//   contact_id: number;
//   contact_name: string;
//   total_spent: number;
// };

// type RecentActivityRow = {
//   id: number;
//   reference_no: string;
//   description: string;
//   date: string;
// };

// type DashboardData = {
//   pendapatanBulanIni: number;
//   pengeluaranBulanIni: number;
//   pembelianBulanIni: number;
//   biayaBulanIni: number;
//   labaBersih: number;
//   totalKasBank: number;
//   rekeningDetails: BankDetail[];
//   piutangList: AlertRow[];
//   totalPiutang: number;
//   hutangList: AlertRow[];
//   totalHutang: number;
//   chartLabels: string[];
//   chartInflows: number[];
//   chartOutflows: number[];
//   poOverdue: AlertRow[];
//   poToday: AlertRow[];
//   poUpcoming: AlertRow[];
//   soOverdue: AlertRow[];
//   soToday: AlertRow[];
//   soUpcoming: AlertRow[];
//   totalOverdue: number;
//   totalToday: number;
//   totalUpcoming: number;
//   totalAlerts: number;
//   topProducts: TopProductRow[];
//   recentActivities: RecentActivityRow[];
//   profitMargin: number;
//   targetPenjualan: number;
//   persentaseTarget: number;
//   lowStocks: LowStockRow[];
//   topCustomers: TopCustomerRow[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const BANK_COLORS = ["#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#64748b"];

// const formatShortDate = (dateStr: string, withYear = false) => {
//   const d = new Date(dateStr);
//   if (Number.isNaN(d.getTime())) return dateStr;
//   return d.toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "short",
//     ...(withYear ? { year: "numeric" } : {}),
//   });
// };

// export default function Dashboard() {
//   const [data, setData] = useState<DashboardData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [activeModal, setActiveModal] = useState<"overdue" | "today" | "upcoming" | null>(null);

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await fetch(`${API_BASE}/dashboard`, {
//           headers: {
//             Accept: "application/json",
//             ...(token ? { Authorization: `Bearer ${token}` } : {}),
//           },
//         });
//         if (!res.ok) throw new Error("Gagal memuat data dashboard");
//         const json: DashboardData = await res.json();
//         setData(json);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboard();
//   }, []);

//   const currentMonthYear = new Date().toLocaleDateString("id-ID", {
//     month: "long",
//     year: "numeric",
//   });

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 font-semibold animate-pulse">
//         Memuat Dashboard Keuangan...
//       </div>
//     );
//   }

//   const d: DashboardData = data || {
//     pendapatanBulanIni: 0,
//     pengeluaranBulanIni: 0,
//     pembelianBulanIni: 0,
//     biayaBulanIni: 0,
//     labaBersih: 0,
//     totalKasBank: 0,
//     rekeningDetails: [],
//     piutangList: [],
//     totalPiutang: 0,
//     hutangList: [],
//     totalHutang: 0,
//     chartLabels: [],
//     chartInflows: [],
//     chartOutflows: [],
//     poOverdue: [],
//     poToday: [],
//     poUpcoming: [],
//     soOverdue: [],
//     soToday: [],
//     soUpcoming: [],
//     totalOverdue: 0,
//     totalToday: 0,
//     totalUpcoming: 0,
//     totalAlerts: 0,
//     topProducts: [],
//     recentActivities: [],
//     profitMargin: 0,
//     targetPenjualan: 250000000,
//     persentaseTarget: 0,
//     lowStocks: [],
//     topCustomers: [],
//   };

//   // Data BarChart Arus Kas
//   const cashFlowData = d.chartLabels.map((label, idx) => ({
//     name: label,
//     "Uang Masuk (Kas)": d.chartInflows[idx] || 0,
//     "Uang Keluar (Kas)": d.chartOutflows[idx] || 0,
//   }));

//   // Data Doughnut Pengeluaran
//   const hasExpenseData = d.pembelianBulanIni > 0 || d.biayaBulanIni > 0;
//   const expensePieData = hasExpenseData
//     ? [
//         { name: "Pembelian Brg (PO)", value: d.pembelianBulanIni, color: "#f97316" },
//         { name: "Biaya Operasional (KBD)", value: d.biayaBulanIni, color: "#e11d48" },
//       ]
//     : [{ name: "Belum ada pengeluaran bulan ini", value: 1, color: "#cbd5e1" }];

//   // Data Doughnut Saldo Bank
//   const hasBankData = d.rekeningDetails.length > 0;
//   const bankPieData = hasBankData
//     ? d.rekeningDetails.map((b, i) => ({
//         name: b.name,
//         value: Math.max(0, b.balance),
//         color: BANK_COLORS[i % BANK_COLORS.length],
//       }))
//     : [{ name: "Belum ada saldo", value: 1, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* ALERT 1: OVERDUE */}
//       {d.totalOverdue > 0 && (
//         <div
//           onClick={() => setActiveModal("overdue")}
//           className="cursor-pointer bg-red-50 border border-red-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-red-100 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-red-600" />
//           </div>
//           <div className="p-3 bg-red-100 rounded-full text-red-600 shrink-0 relative z-10">
//             <XOctagon className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-red-800 text-lg">
//               Peringatan Kritis! Terdapat {d.totalOverdue} Tagihan Lewat Jatuh Tempo
//             </h4>
//             <p className="text-sm text-red-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               Tagihan ini sudah menunggak di luar jadwal.{" "}
//               <span className="bg-red-200 text-red-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> Tautan ICS Google Calendar
//               </span>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ALERT 2: TODAY */}
//       {d.totalToday > 0 && (
//         <div
//           onClick={() => setActiveModal("today")}
//           className="cursor-pointer bg-orange-50 border border-orange-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-orange-100 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-orange-600" />
//           </div>
//           <div className="p-3 bg-orange-100 rounded-full text-orange-600 shrink-0 relative z-10">
//             <AlertCircle className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-orange-800 text-lg">
//               Hari Ini! Terdapat {d.totalToday} Tagihan Jatuh Tempo
//             </h4>
//             <p className="text-sm text-orange-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               Sesuai sinkronisasi{" "}
//               <span className="bg-orange-200 text-orange-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> Kalender ICS
//               </span>
//               , mohon segera lunasi hari ini.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ALERT 3: UPCOMING (H-7) */}
//       {d.totalUpcoming > 0 && (
//         <div
//           onClick={() => setActiveModal("upcoming")}
//           className="cursor-pointer bg-blue-50 border border-blue-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-blue-100 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-blue-600" />
//           </div>
//           <div className="p-3 bg-blue-100 rounded-full text-blue-600 shrink-0 relative z-10">
//             <Clock className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-blue-800 text-lg">
//               Perhatian! Terdapat {d.totalUpcoming} Tagihan Terjadwal (H-7)
//             </h4>
//             <p className="text-sm text-blue-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               Tersedia di{" "}
//               <span className="bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> Tautan Berlangganan ICS
//               </span>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* HEADER DASHBOARD */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h2 className="text-3xl font-bold text-slate-800">
//             Dashboard Keuangan
//           </h2>
//           <p className="text-slate-500 mt-1">
//             Ringkasan bisnis PT Berlian Mandiri Perkasa (Bulan {currentMonthYear})
//           </p>
//         </div>

//         <a
//           href="/calendar/feed.ics"
//           target="_blank"
//           rel="noreferrer"
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//         >
//           <Calendar className="w-4 h-4" /> Dapatkan Tautan Kalender (ICS)
//         </a>
//       </div>

//       {/* KPI PROGRESS BAR & PROFIT MARGIN */}
//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-2">
//         <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
//           <div className="flex justify-between items-end mb-3">
//             <div>
//               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 Target Penjualan (Bulan Ini)
//               </p>
//               <h4 className="text-lg font-black text-slate-800 mt-1">
//                 {formatRupiah(d.pendapatanBulanIni)}{" "}
//                 <span className="text-sm font-medium text-slate-400">
//                   / {formatRupiah(d.targetPenjualan)}
//                 </span>
//               </h4>
//             </div>
//             <span className="text-xl font-black text-blue-600">
//               {d.persentaseTarget}%
//             </span>
//           </div>
//           <div className="w-full bg-slate-100 rounded-full h-3.5 mb-1 overflow-hidden border border-slate-200">
//             <div
//               className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3.5 rounded-full transition-all duration-1000 ease-out relative"
//               style={{ width: `${d.persentaseTarget}%` }}
//             >
//               <div className="absolute inset-0 bg-white/20 animate-pulse" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-sm border border-indigo-700 p-5 flex flex-col justify-center text-white relative overflow-hidden">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
//           <p className="text-xs font-bold text-indigo-100 uppercase tracking-wider mb-1 relative z-10">
//             Net Profit Margin
//           </p>
//           <div className="flex items-end gap-2 relative z-10">
//             <h3 className="text-4xl font-black text-white">
//               {d.profitMargin}
//               <span className="text-2xl">%</span>
//             </h3>
//           </div>
//           <p className="text-[10px] text-indigo-100 mt-2 relative z-10 font-medium">
//             Batas rasio sehat standar industri &gt; 10%
//           </p>
//         </div>
//       </div>

//       {/* AKSES CEPAT (QUICK ACTIONS) */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-2">
//         <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
//           Jalan Pintas Operasional
//         </h3>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//           <Link
//             to="/sales/order"
//             className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-indigo-100 shadow-sm hover:shadow"
//           >
//             <ShoppingBag className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">Buat Penjualan (SO)</span>
//           </Link>
//           <Link
//             to="/purchase/order"
//             className="bg-orange-50 hover:bg-orange-100 text-orange-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-orange-100 shadow-sm hover:shadow"
//           >
//             <ShoppingCart className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">Buat Pembelian (PO)</span>
//           </Link>
//           <Link
//             to="/expenses"
//             className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-emerald-100 shadow-sm hover:shadow"
//           >
//             <FileText className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">Catat Biaya (KBD)</span>
//           </Link>
//           <Link
//             to="/inventory"
//             className="bg-teal-50 hover:bg-teal-100 text-teal-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-teal-100 shadow-sm hover:shadow"
//           >
//             <Archive className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">Stok &amp; Mutasi Gudang</span>
//           </Link>
//         </div>
//       </div>

//       {/* KARTU RINGKASAN ATAS */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
//           <div className="absolute -right-4 -top-4 opacity-5">
//             <ArrowUpRight className="w-32 h-32 text-slate-800" />
//           </div>
//           <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
//             Total Pendapatan
//           </p>
//           <h3 className="text-2xl font-bold text-green-600 relative z-10">
//             {formatRupiah(d.pendapatanBulanIni)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">Penjualan bulan ini</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
//           <div className="absolute -right-4 -top-4 opacity-5">
//             <ArrowDownRight className="w-32 h-32 text-slate-800" />
//           </div>
//           <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
//             Total Pengeluaran
//           </p>
//           <h3 className="text-2xl font-bold text-red-600 relative z-10">
//             {formatRupiah(d.pengeluaranBulanIni)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">
//             Pembelian &amp; Biaya operasional
//           </p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-sm text-slate-500 font-semibold mb-2">
//             Laba Bersih Estimasi
//           </p>
//           <h3
//             className={`text-2xl font-bold ${
//               d.labaBersih >= 0 ? "text-blue-600" : "text-red-600"
//             }`}
//           >
//             {formatRupiah(d.labaBersih)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">Periode berjalan</p>
//         </div>

//         <div className="p-6 rounded-xl shadow-sm border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
//           <div className="absolute -right-6 -bottom-6 opacity-10">
//             <Shield className="w-40 h-40" />
//           </div>
//           <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2 relative z-10">
//             <DollarSign className="w-4 h-4" /> Saldo Kas &amp; Bank
//           </p>
//           <h3 className="text-2xl font-bold text-white relative z-10">
//             {formatRupiah(d.totalKasBank)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">Total aset likuid aktif</p>
//         </div>
//       </div>

//       {/* BAGIAN TENGAH: GRAFIK ARUS KAS & SIDE CARDS */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
//         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
//           <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
//             <Activity className="w-5 h-5 text-blue-600" /> Arus Kas (6 Bulan Terakhir)
//           </h3>
//           <div className="relative w-full h-72 flex-1">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
//                 <YAxis
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#64748b", fontSize: 12 }}
//                   tickFormatter={(v) => (v >= 1000000 ? `Rp ${v / 1000000}M` : formatRupiah(v))}
//                 />
//                 <Tooltip formatter={(v: any) => formatRupiah(Number(v))} />
//                 <Legend iconType="circle" />
//                 <Bar dataKey="Uang Masuk (Kas)" fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={35} />
//                 <Bar dataKey="Uang Keluar (Kas)" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={35} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* SISI KANAN: PIUTANG, HUTANG, STOK MENIPIS */}
//         <div className="space-y-6">
//           {/* Piutang Pelanggan */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
//             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-blue-50/70">
//               <span className="text-blue-800 font-bold text-sm flex items-center gap-2">
//                 <FileText className="w-4 h-4" /> Piutang Pelanggan
//               </span>
//               <span className="font-bold text-blue-700">
//                 {formatRupiah(d.totalPiutang)}
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
//               {d.piutangList.length > 0 ? (
//                 d.piutangList.map((p) => (
//                   <div
//                     key={p.id}
//                     className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors"
//                   >
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 text-xs truncate">
//                         {p.contact_name}
//                       </p>
//                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
//                         {p.reference_no}
//                         <span className="text-slate-300 mx-1">|</span>
//                         <span className="text-red-500 font-semibold">
//                           Tempo: {formatShortDate(p.due_date)}
//                         </span>
//                       </p>
//                     </div>
//                     <p className="font-bold text-slate-800 text-xs shrink-0">
//                       {formatRupiah(p.total)}
//                     </p>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">
//                   Bagus! Tidak ada piutang.
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Hutang Pemasok */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
//             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-red-50/70">
//               <span className="text-red-800 font-bold text-sm flex items-center gap-2">
//                 <AlertCircle className="w-4 h-4" /> Hutang Pemasok
//               </span>
//               <span className="font-bold text-red-600">
//                 {formatRupiah(d.totalHutang)}
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
//               {d.hutangList.length > 0 ? (
//                 d.hutangList.map((h) => (
//                   <div
//                     key={h.id}
//                     className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors"
//                   >
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 text-xs truncate">
//                         {h.contact_name}
//                       </p>
//                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
//                         {h.reference_no}
//                         <span className="text-slate-300 mx-1">|</span>
//                         <span className="text-red-500 font-semibold">
//                           Tempo: {formatShortDate(h.due_date)}
//                         </span>
//                       </p>
//                     </div>
//                     <p className="font-bold text-slate-800 text-xs shrink-0">
//                       {formatRupiah(h.total)}
//                     </p>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">
//                   Bagus! Tidak ada hutang.
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Peringatan Stok Menipis */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
//             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-amber-50/70">
//               <span className="text-amber-800 font-bold text-sm flex items-center gap-2">
//                 <AlertTriangle className="w-4 h-4" /> Peringatan Stok Menipis
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
//               {d.lowStocks.length > 0 ? (
//                 d.lowStocks.map((ls) => (
//                   <div
//                     key={ls.id}
//                     className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center transition-colors"
//                   >
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 text-xs truncate" title={ls.name}>
//                         {ls.name}
//                       </p>
//                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
//                         {ls.sku}
//                       </p>
//                     </div>
//                     <div className="text-right shrink-0">
//                       <p className="font-black text-rose-600 text-sm">
//                         {ls.total_stock ?? 0}
//                       </p>
//                       <p className="text-[9px] text-slate-400 font-bold uppercase">Tersisa</p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">
//                   Aman. Stok gudang mencukupi.
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BAGIAN BAWAH: TOP PRODUK, TOP KLIEN, RIWAYAT JURNAL */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
//         {/* Top 5 Produk Terlaris */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
//           <div className="p-4 border-b border-slate-100 bg-slate-50">
//             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
//               <Award className="w-4 h-4 text-amber-500" /> Produk Terlaris (Bulan Ini)
//             </h3>
//           </div>
//           <div className="flex-1 bg-white">
//             {d.topProducts.length > 0 ? (
//               d.topProducts.map((tp, idx) => (
//                 <div
//                   key={tp.product_sku}
//                   className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors"
//                 >
//                   <div className="w-6 h-6 rounded bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
//                     {idx + 1}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <p className="font-semibold text-slate-700 text-xs truncate">
//                       {tp.product_name || tp.product_sku}
//                     </p>
//                     <p className="text-[10px] text-slate-400 font-mono mt-0.5">
//                       SKU: {tp.product_sku}
//                     </p>
//                   </div>
//                   <div className="text-right shrink-0">
//                     <p className="font-black text-slate-800 text-sm">
//                       {tp.total_qty.toLocaleString("id-ID")}
//                     </p>
//                     <p className="text-[9px] text-slate-400 uppercase font-bold">Terjual</p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-8 flex flex-col items-center justify-center text-center">
//                 <Package className="w-8 h-8 text-slate-300 mb-2" />
//                 <p className="text-xs text-slate-400 font-medium">
//                   Belum ada data penjualan di bulan ini.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Top 5 Klien */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
//           <div className="p-4 border-b border-slate-100 bg-slate-50">
//             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
//               <Star className="w-4 h-4 text-yellow-500" /> Klien Terbaik (Bulan Ini)
//             </h3>
//           </div>
//           <div className="flex-1 bg-white">
//             {d.topCustomers.length > 0 ? (
//               d.topCustomers.map((tc) => (
//                 <div
//                   key={tc.contact_id}
//                   className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors"
//                 >
//                   <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
//                     {(tc.contact_name || "U").charAt(0).toUpperCase()}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <p className="font-semibold text-slate-700 text-xs truncate">
//                       {tc.contact_name || "Pelanggan Umum"}
//                     </p>
//                   </div>
//                   <div className="text-right shrink-0">
//                     <p className="font-black text-slate-800 text-sm">
//                       {formatRupiah(tc.total_spent)}
//                     </p>
//                     <p className="text-[9px] text-slate-400 uppercase font-bold">Total Belanja</p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-8 flex flex-col items-center justify-center text-center">
//                 <Users className="w-8 h-8 text-slate-300 mb-2" />
//                 <p className="text-xs text-slate-400 font-medium">Belum ada transaksi pelanggan.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Riwayat Jurnal */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
//           <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
//             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
//               <List className="w-4 h-4 text-slate-600" /> Riwayat Jurnal
//             </h3>
//             <Link
//               to="/journals"
//               className="text-[10px] font-bold text-blue-600 hover:underline"
//             >
//               Lihat Semua
//             </Link>
//           </div>
//           <div className="flex-1 relative custom-scrollbar overflow-y-auto max-h-[350px] bg-white">
//             <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100" />
//             {d.recentActivities.length > 0 ? (
//               d.recentActivities.map((act, idx) => (
//                 <div
//                   key={act.id}
//                   className="p-3 px-4 hover:bg-slate-50 flex gap-4 items-start relative z-10 transition-colors"
//                 >
//                   <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500 shrink-0 border-2 border-white shadow-sm ring-2 ring-indigo-100" />
//                   <div
//                     className={`flex-1 pb-2 ${
//                       idx !== d.recentActivities.length - 1 ? "border-b border-slate-100" : ""
//                     }`}
//                   >
//                     <p className="text-xs font-semibold text-slate-700 leading-snug">
//                       {act.description}
//                     </p>
//                     <div className="flex gap-3 mt-1 items-center">
//                       <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold font-mono">
//                         {act.reference_no}
//                       </span>
//                       <span className="text-[9px] font-medium text-slate-400 flex items-center gap-1">
//                         <Calendar className="w-2.5 h-2.5" /> {formatShortDate(act.date, true)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-6 text-center text-xs text-slate-400">
//                 Belum ada aktivitas jurnal tercatat.
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* DIAGRAM LINGKARAN (DOUGHNUT) */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
//           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
//             <PieChartIcon className="w-5 h-5 text-rose-600" /> Struktur Pengeluaran (Bulan Ini)
//           </h3>
//           <div className="w-full h-56">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={expensePieData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={55}
//                   outerRadius={80}
//                   paddingAngle={2}
//                 >
//                   {expensePieData.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(v: any) => (hasExpenseData ? formatRupiah(Number(v)) : "Belum ada data")} />
//                 <Legend verticalAlign="bottom" height={36} />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <p className="text-center text-xs text-slate-400 mt-4">
//             Perbandingan belanja stok barang vs biaya operasional
//           </p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
//           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
//             <PieChartIcon className="w-5 h-5 text-teal-600" /> Distribusi Likuiditas Bank
//           </h3>
//           <div className="w-full h-56">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={bankPieData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={55}
//                   outerRadius={80}
//                   paddingAngle={2}
//                 >
//                   {bankPieData.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(v: any) => (hasBankData ? formatRupiah(Number(v)) : "Belum ada data")} />
//                 <Legend verticalAlign="bottom" height={36} />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <p className="text-center text-xs text-slate-400 mt-4">
//             Persentase sebaran likuiditas perusahaan di berbagai rekening
//           </p>
//         </div>
//       </div>

//       {/* MODAL RINCIAN ALERT (OVERDUE / TODAY / UPCOMING) */}
//       {activeModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 ${
//               activeModal === "overdue"
//                 ? "border-red-600"
//                 : activeModal === "today"
//                 ? "border-orange-500"
//                 : "border-blue-500"
//             }`}
//           >
//             <div
//               className={`flex justify-between items-center p-5 border-b ${
//                 activeModal === "overdue"
//                   ? "border-red-200 bg-red-50 text-red-800"
//                   : activeModal === "today"
//                   ? "border-orange-200 bg-orange-50 text-orange-800"
//                   : "border-blue-200 bg-blue-50 text-blue-800"
//               }`}
//             >
//               <h3 className="text-lg font-bold flex items-center gap-2">
//                 {activeModal === "overdue" && (
//                   <>
//                     <XOctagon className="w-5 h-5" /> Rincian Tagihan Menunggak (Overdue)
//                   </>
//                 )}
//                 {activeModal === "today" && (
//                   <>
//                     <AlertCircle className="w-5 h-5" /> Rincian Jatuh Tempo Hari Ini
//                   </>
//                 )}
//                 {activeModal === "upcoming" && (
//                   <>
//                     <Clock className="w-5 h-5" /> Rincian Mendekati Jatuh Tempo (H-7)
//                   </>
//                 )}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setActiveModal(null)}
//                 className="text-slate-400 hover:text-slate-700 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="overflow-y-auto custom-scrollbar bg-slate-50 flex-1">
//               {(activeModal === "overdue"
//                 ? d.poOverdue
//                 : activeModal === "today"
//                 ? d.poToday
//                 : d.poUpcoming
//               ).map((po) => (
//                 <Link
//                   key={`po-${po.id}`}
//                   to="/purchase/bill"
//                   onClick={() => setActiveModal(null)}
//                   className="block p-5 border-b border-slate-200 bg-white hover:bg-red-50 transition-colors"
//                 >
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
//                         Hutang Pemasok (PO)
//                       </span>
//                       <h4 className="text-base font-bold text-slate-800">
//                         {po.reference_no || `PO #${po.id}`} - {po.contact_name}
//                       </h4>
//                       <p className="text-xs text-slate-500 font-bold mt-1">
//                         Tempo: {formatShortDate(po.due_date, true)}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-lg font-black text-slate-800">
//                         {formatRupiah(po.total)}
//                       </p>
//                       <p className="text-xs font-bold text-blue-600 mt-1">
//                         Bayar &rarr;
//                       </p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}

//               {(activeModal === "overdue"
//                 ? d.soOverdue
//                 : activeModal === "today"
//                 ? d.soToday
//                 : d.soUpcoming
//               ).map((so) => (
//                 <Link
//                   key={`so-${so.id}`}
//                   to="/sales/bill"
//                   onClick={() => setActiveModal(null)}
//                   className="block p-5 border-b border-slate-200 bg-white hover:bg-blue-50 transition-colors"
//                 >
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
//                         Piutang Pelanggan (SO)
//                       </span>
//                       <h4 className="text-base font-bold text-slate-800">
//                         {so.reference_no || `SO #${so.id}`} - {so.contact_name}
//                       </h4>
//                       <p className="text-xs text-slate-500 font-bold mt-1">
//                         Tempo: {formatShortDate(so.due_date, true)}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-lg font-black text-slate-800">
//                         {formatRupiah(so.total)}
//                       </p>
//                       <p className="text-xs font-bold text-blue-600 mt-1">
//                         Tagih &rarr;
//                       </p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/Dashboard.tsx
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { formatRupiah } from "../lib/utils";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   Calendar,
//   XOctagon,
//   AlertCircle,
//   Clock,
//   TrendingUp,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Archive,
//   ArrowUpRight,
//   ArrowDownRight,
//   Shield,
//   DollarSign,
//   Activity,
//   AlertTriangle,
//   Award,
//   Package,
//   Star,
//   Users,
//   List,
//   PieChart as PieChartIcon,
//   X,
// } from "lucide-react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// type AlertRow = {
//   id: number;
//   reference_no: string;
//   contact_name: string;
//   due_date: string;
//   total: number;
// };

// type BankDetail = {
//   name: string;
//   code: string;
//   balance: number;
// };

// type LowStockRow = {
//   id: number;
//   name: string;
//   sku: string;
//   total_stock: number;
// };

// type TopProductRow = {
//   product_sku: string;
//   product_name: string;
//   total_qty: number;
// };

// type TopCustomerRow = {
//   contact_id: number;
//   contact_name: string;
//   total_spent: number;
// };

// type RecentActivityRow = {
//   id: number;
//   reference_no: string;
//   description: string;
//   date: string;
// };

// type DashboardData = {
//   pendapatanBulanIni: number;
//   pengeluaranBulanIni: number;
//   pembelianBulanIni: number;
//   biayaBulanIni: number;
//   labaBersih: number;
//   totalKasBank: number;
//   rekeningDetails: BankDetail[];
//   piutangList: AlertRow[];
//   totalPiutang: number;
//   hutangList: AlertRow[];
//   totalHutang: number;
//   chartLabels: string[];
//   chartInflows: number[];
//   chartOutflows: number[];
//   poOverdue: AlertRow[];
//   poToday: AlertRow[];
//   poUpcoming: AlertRow[];
//   soOverdue: AlertRow[];
//   soToday: AlertRow[];
//   soUpcoming: AlertRow[];
//   totalOverdue: number;
//   totalToday: number;
//   totalUpcoming: number;
//   totalAlerts: number;
//   topProducts: TopProductRow[];
//   recentActivities: RecentActivityRow[];
//   profitMargin: number;
//   targetPenjualan: number;
//   persentaseTarget: number;
//   lowStocks: LowStockRow[];
//   topCustomers: TopCustomerRow[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const BANK_COLORS = ["#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#64748b"];

// export default function Dashboard() {
//   const { locale, t } = useLanguage();
//   const [data, setData] = useState<DashboardData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [activeModal, setActiveModal] = useState<"overdue" | "today" | "upcoming" | null>(null);

//   const dateLocale = locale === "id" ? "id-ID" : "en-GB";

//   const formatShortDate = (dateStr: string, withYear = false) => {
//     const d = new Date(dateStr);
//     if (Number.isNaN(d.getTime())) return dateStr;
//     return d.toLocaleDateString(dateLocale, {
//       day: "2-digit",
//       month: "short",
//       ...(withYear ? { year: "numeric" } : {}),
//     });
//   };

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await fetch(`${API_BASE}/dashboard`, {
//           headers: {
//             Accept: "application/json",
//             ...(token ? { Authorization: `Bearer ${token}` } : {}),
//           },
//         });
//         if (!res.ok) throw new Error("Gagal memuat data dashboard");
//         const json: DashboardData = await res.json();
//         setData(json);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboard();
//   }, []);

//   const currentMonthYear = new Date().toLocaleDateString(dateLocale, {
//     month: "long",
//     year: "numeric",
//   });

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 font-semibold animate-pulse">
//         {t("dash.loading")}
//       </div>
//     );
//   }

//   const d: DashboardData = data || {
//     pendapatanBulanIni: 0,
//     pengeluaranBulanIni: 0,
//     pembelianBulanIni: 0,
//     biayaBulanIni: 0,
//     labaBersih: 0,
//     totalKasBank: 0,
//     rekeningDetails: [],
//     piutangList: [],
//     totalPiutang: 0,
//     hutangList: [],
//     totalHutang: 0,
//     chartLabels: [],
//     chartInflows: [],
//     chartOutflows: [],
//     poOverdue: [],
//     poToday: [],
//     poUpcoming: [],
//     soOverdue: [],
//     soToday: [],
//     soUpcoming: [],
//     totalOverdue: 0,
//     totalToday: 0,
//     totalUpcoming: 0,
//     totalAlerts: 0,
//     topProducts: [],
//     recentActivities: [],
//     profitMargin: 0,
//     targetPenjualan: 250000000,
//     persentaseTarget: 0,
//     lowStocks: [],
//     topCustomers: [],
//   };

//   const cashInKey = t("dash.cashIn");
//   const cashOutKey = t("dash.cashOut");
//   const cashFlowData = d.chartLabels.map((label, idx) => ({
//     name: label,
//     [cashInKey]: d.chartInflows[idx] || 0,
//     [cashOutKey]: d.chartOutflows[idx] || 0,
//   }));

//   const hasExpenseData = d.pembelianBulanIni > 0 || d.biayaBulanIni > 0;
//   const expensePieData = hasExpenseData
//     ? [
//         { name: t("dash.poGoods"), value: d.pembelianBulanIni, color: "#f97316" },
//         { name: t("dash.opExpense"), value: d.biayaBulanIni, color: "#e11d48" },
//       ]
//     : [{ name: t("dash.noExpenseMonth"), value: 1, color: "#cbd5e1" }];

//   const hasBankData = d.rekeningDetails.length > 0;
//   const bankPieData = hasBankData
//     ? d.rekeningDetails.map((b, i) => ({
//         name: b.name,
//         value: Math.max(0, b.balance),
//         color: BANK_COLORS[i % BANK_COLORS.length],
//       }))
//     : [{ name: t("dash.noBalance"), value: 1, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* ALERT 1: OVERDUE */}
//       {d.totalOverdue > 0 && (
//         <div
//           onClick={() => setActiveModal("overdue")}
//           className="cursor-pointer bg-red-50 border border-red-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-red-100 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-red-600" />
//           </div>
//           <div className="p-3 bg-red-100 rounded-full text-red-600 shrink-0 relative z-10">
//             <XOctagon className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-red-800 text-lg">
//               {t("dash.alertOverdueTitle", { count: d.totalOverdue })}
//             </h4>
//             <p className="text-sm text-red-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               {t("dash.alertOverdueDesc")}{" "}
//               <span className="bg-red-200 text-red-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> {t("dash.icsLink")}
//               </span>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ALERT 2: TODAY */}
//       {d.totalToday > 0 && (
//         <div
//           onClick={() => setActiveModal("today")}
//           className="cursor-pointer bg-orange-50 border border-orange-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-orange-100 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-orange-600" />
//           </div>
//           <div className="p-3 bg-orange-100 rounded-full text-orange-600 shrink-0 relative z-10">
//             <AlertCircle className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-orange-800 text-lg">
//               {t("dash.alertTodayTitle", { count: d.totalToday })}
//             </h4>
//             <p className="text-sm text-orange-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               {t("dash.alertTodayPrefix")}{" "}
//               <span className="bg-orange-200 text-orange-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> {t("dash.icsCalendar")}
//               </span>
//               {t("dash.alertTodaySuffix")}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ALERT 3: UPCOMING (H-7) */}
//       {d.totalUpcoming > 0 && (
//         <div
//           onClick={() => setActiveModal("upcoming")}
//           className="cursor-pointer bg-blue-50 border border-blue-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-blue-100 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-blue-600" />
//           </div>
//           <div className="p-3 bg-blue-100 rounded-full text-blue-600 shrink-0 relative z-10">
//             <Clock className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-blue-800 text-lg">
//               {t("dash.alertUpcomingTitle", { count: d.totalUpcoming })}
//             </h4>
//             <p className="text-sm text-blue-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               {t("dash.alertUpcomingPrefix")}{" "}
//               <span className="bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> {t("dash.icsSubscribe")}
//               </span>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* HEADER DASHBOARD */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h2 className="text-3xl font-bold text-slate-800">{t("dash.title")}</h2>
//           <p className="text-slate-500 mt-1">
//             {t("dash.subtitle", { month: currentMonthYear })}
//           </p>
//         </div>

//         <a
//           href="/calendar/feed.ics"
//           target="_blank"
//           rel="noreferrer"
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//         >
//           <Calendar className="w-4 h-4" /> {t("dash.getIcs")}
//         </a>
//       </div>

//       {/* KPI PROGRESS BAR & PROFIT MARGIN */}
//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-2">
//         <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
//           <div className="flex justify-between items-end mb-3">
//             <div>
//               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
//                 {t("dash.salesTarget")}
//               </p>
//               <h4 className="text-lg font-black text-slate-800 mt-1">
//                 {formatRupiah(d.pendapatanBulanIni)}{" "}
//                 <span className="text-sm font-medium text-slate-400">
//                   / {formatRupiah(d.targetPenjualan)}
//                 </span>
//               </h4>
//             </div>
//             <span className="text-xl font-black text-blue-600">
//               {d.persentaseTarget}%
//             </span>
//           </div>
//           <div className="w-full bg-slate-100 rounded-full h-3.5 mb-1 overflow-hidden border border-slate-200">
//             <div
//               className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3.5 rounded-full transition-all duration-1000 ease-out relative"
//               style={{ width: `${d.persentaseTarget}%` }}
//             >
//               <div className="absolute inset-0 bg-white/20 animate-pulse" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-sm border border-indigo-700 p-5 flex flex-col justify-center text-white relative overflow-hidden">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
//           <p className="text-xs font-bold text-indigo-100 uppercase tracking-wider mb-1 relative z-10">
//             {t("dash.netProfitMargin")}
//           </p>
//           <div className="flex items-end gap-2 relative z-10">
//             <h3 className="text-4xl font-black text-white">
//               {d.profitMargin}
//               <span className="text-2xl">%</span>
//             </h3>
//           </div>
//           <p className="text-[10px] text-indigo-100 mt-2 relative z-10 font-medium">
//             {t("dash.healthyRatio")}
//           </p>
//         </div>
//       </div>

//       {/* AKSES CEPAT */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-2">
//         <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
//           {t("dash.quickActions")}
//         </h3>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//           <Link
//             to="/sales/order"
//             className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-indigo-100 shadow-sm hover:shadow"
//           >
//             <ShoppingBag className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">{t("dash.createSO")}</span>
//           </Link>
//           <Link
//             to="/purchase/order"
//             className="bg-orange-50 hover:bg-orange-100 text-orange-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-orange-100 shadow-sm hover:shadow"
//           >
//             <ShoppingCart className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">{t("dash.createPO")}</span>
//           </Link>
//           <Link
//             to="/expenses"
//             className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-emerald-100 shadow-sm hover:shadow"
//           >
//             <FileText className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">{t("dash.recordExpense")}</span>
//           </Link>
//           <Link
//             to="/inventory"
//             className="bg-teal-50 hover:bg-teal-100 text-teal-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-teal-100 shadow-sm hover:shadow"
//           >
//             <Archive className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">{t("dash.stockMutation")}</span>
//           </Link>
//         </div>
//       </div>

//       {/* KARTU RINGKASAN ATAS */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
//           <div className="absolute -right-4 -top-4 opacity-5">
//             <ArrowUpRight className="w-32 h-32 text-slate-800" />
//           </div>
//           <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
//             {t("dash.totalRevenue")}
//           </p>
//           <h3 className="text-2xl font-bold text-green-600 relative z-10">
//             {formatRupiah(d.pendapatanBulanIni)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.salesThisMonth")}</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
//           <div className="absolute -right-4 -top-4 opacity-5">
//             <ArrowDownRight className="w-32 h-32 text-slate-800" />
//           </div>
//           <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
//             {t("dash.totalExpense")}
//           </p>
//           <h3 className="text-2xl font-bold text-red-600 relative z-10">
//             {formatRupiah(d.pengeluaranBulanIni)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.purchaseAndOp")}</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-sm text-slate-500 font-semibold mb-2">{t("dash.estNetProfit")}</p>
//           <h3 className={`text-2xl font-bold ${d.labaBersih >= 0 ? "text-blue-600" : "text-red-600"}`}>
//             {formatRupiah(d.labaBersih)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">{t("dash.currentPeriod")}</p>
//         </div>

//         <div className="p-6 rounded-xl shadow-sm border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
//           <div className="absolute -right-6 -bottom-6 opacity-10">
//             <Shield className="w-40 h-40" />
//           </div>
//           <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2 relative z-10">
//             <DollarSign className="w-4 h-4" /> {t("dash.cashBankBalance")}
//           </p>
//           <h3 className="text-2xl font-bold text-white relative z-10">
//             {formatRupiah(d.totalKasBank)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.activeLiquid")}</p>
//         </div>
//       </div>

//       {/* BAGIAN TENGAH: GRAFIK ARUS KAS & SIDE CARDS */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
//         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
//           <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
//             <Activity className="w-5 h-5 text-blue-600" /> {t("dash.cashFlow6M")}
//           </h3>
//           <div className="relative w-full h-72 flex-1">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
//                 <YAxis
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#64748b", fontSize: 12 }}
//                   tickFormatter={(v) => (v >= 1000000 ? `Rp ${v / 1000000}M` : formatRupiah(v))}
//                 />
//                 <Tooltip formatter={(v: any) => formatRupiah(Number(v))} />
//                 <Legend iconType="circle" />
//                 <Bar dataKey={cashInKey} fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={35} />
//                 <Bar dataKey={cashOutKey} fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={35} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* SISI KANAN */}
//         <div className="space-y-6">
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
//             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-blue-50/70">
//               <span className="text-blue-800 font-bold text-sm flex items-center gap-2">
//                 <FileText className="w-4 h-4" /> {t("dash.receivables")}
//               </span>
//               <span className="font-bold text-blue-700">{formatRupiah(d.totalPiutang)}</span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
//               {d.piutangList.length > 0 ? (
//                 d.piutangList.map((p) => (
//                   <div key={p.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors">
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 text-xs truncate">{p.contact_name}</p>
//                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
//                         {p.reference_no}
//                         <span className="text-slate-300 mx-1">|</span>
//                         <span className="text-red-500 font-semibold">
//                           {t("header.dueLabel")} {formatShortDate(p.due_date)}
//                         </span>
//                       </p>
//                     </div>
//                     <p className="font-bold text-slate-800 text-xs shrink-0">{formatRupiah(p.total)}</p>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.noReceivables")}</div>
//               )}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
//             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-red-50/70">
//               <span className="text-red-800 font-bold text-sm flex items-center gap-2">
//                 <AlertCircle className="w-4 h-4" /> {t("dash.payables")}
//               </span>
//               <span className="font-bold text-red-600">{formatRupiah(d.totalHutang)}</span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
//               {d.hutangList.length > 0 ? (
//                 d.hutangList.map((h) => (
//                   <div key={h.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors">
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 text-xs truncate">{h.contact_name}</p>
//                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
//                         {h.reference_no}
//                         <span className="text-slate-300 mx-1">|</span>
//                         <span className="text-red-500 font-semibold">
//                           {t("header.dueLabel")} {formatShortDate(h.due_date)}
//                         </span>
//                       </p>
//                     </div>
//                     <p className="font-bold text-slate-800 text-xs shrink-0">{formatRupiah(h.total)}</p>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.noPayables")}</div>
//               )}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
//             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-amber-50/70">
//               <span className="text-amber-800 font-bold text-sm flex items-center gap-2">
//                 <AlertTriangle className="w-4 h-4" /> {t("dash.lowStockAlert")}
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
//               {d.lowStocks.length > 0 ? (
//                 d.lowStocks.map((ls) => (
//                   <div key={ls.id} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center transition-colors">
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 text-xs truncate" title={ls.name}>{ls.name}</p>
//                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">{ls.sku}</p>
//                     </div>
//                     <div className="text-right shrink-0">
//                       <p className="font-black text-rose-600 text-sm">{ls.total_stock ?? 0}</p>
//                       <p className="text-[9px] text-slate-400 font-bold uppercase">{t("dash.remaining")}</p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.stockSafe")}</div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BAGIAN BAWAH */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
//           <div className="p-4 border-b border-slate-100 bg-slate-50">
//             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
//               <Award className="w-4 h-4 text-amber-500" /> {t("dash.topProducts")}
//             </h3>
//           </div>
//           <div className="flex-1 bg-white">
//             {d.topProducts.length > 0 ? (
//               d.topProducts.map((tp, idx) => (
//                 <div key={tp.product_sku} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors">
//                   <div className="w-6 h-6 rounded bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
//                     {idx + 1}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <p className="font-semibold text-slate-700 text-xs truncate">{tp.product_name || tp.product_sku}</p>
//                     <p className="text-[10px] text-slate-400 font-mono mt-0.5">SKU: {tp.product_sku}</p>
//                   </div>
//                   <div className="text-right shrink-0">
//                     <p className="font-black text-slate-800 text-sm">{tp.total_qty.toLocaleString("id-ID")}</p>
//                     <p className="text-[9px] text-slate-400 uppercase font-bold">{t("dash.sold")}</p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-8 flex flex-col items-center justify-center text-center">
//                 <Package className="w-8 h-8 text-slate-300 mb-2" />
//                 <p className="text-xs text-slate-400 font-medium">{t("dash.noSalesData")}</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
//           <div className="p-4 border-b border-slate-100 bg-slate-50">
//             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
//               <Star className="w-4 h-4 text-yellow-500" /> {t("dash.topCustomers")}
//             </h3>
//           </div>
//           <div className="flex-1 bg-white">
//             {d.topCustomers.length > 0 ? (
//               d.topCustomers.map((tc) => (
//                 <div key={tc.contact_id} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors">
//                   <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
//                     {(tc.contact_name || "U").charAt(0).toUpperCase()}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <p className="font-semibold text-slate-700 text-xs truncate">
//                       {tc.contact_name || t("dash.generalCustomer")}
//                     </p>
//                   </div>
//                   <div className="text-right shrink-0">
//                     <p className="font-black text-slate-800 text-sm">{formatRupiah(tc.total_spent)}</p>
//                     <p className="text-[9px] text-slate-400 uppercase font-bold">{t("dash.totalSpent")}</p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-8 flex flex-col items-center justify-center text-center">
//                 <Users className="w-8 h-8 text-slate-300 mb-2" />
//                 <p className="text-xs text-slate-400 font-medium">{t("dash.noCustomerTx")}</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
//           <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
//             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
//               <List className="w-4 h-4 text-slate-600" /> {t("dash.journalHistory")}
//             </h3>
//             <Link to="/journals" className="text-[10px] font-bold text-blue-600 hover:underline">
//               {t("dash.viewAll")}
//             </Link>
//           </div>
//           <div className="flex-1 relative custom-scrollbar overflow-y-auto max-h-[350px] bg-white">
//             <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100" />
//             {d.recentActivities.length > 0 ? (
//               d.recentActivities.map((act, idx) => (
//                 <div key={act.id} className="p-3 px-4 hover:bg-slate-50 flex gap-4 items-start relative z-10 transition-colors">
//                   <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500 shrink-0 border-2 border-white shadow-sm ring-2 ring-indigo-100" />
//                   <div className={`flex-1 pb-2 ${idx !== d.recentActivities.length - 1 ? "border-b border-slate-100" : ""}`}>
//                     <p className="text-xs font-semibold text-slate-700 leading-snug">{act.description}</p>
//                     <div className="flex gap-3 mt-1 items-center">
//                       <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold font-mono">
//                         {act.reference_no}
//                       </span>
//                       <span className="text-[9px] font-medium text-slate-400 flex items-center gap-1">
//                         <Calendar className="w-2.5 h-2.5" /> {formatShortDate(act.date, true)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-6 text-center text-xs text-slate-400">{t("dash.noJournal")}</div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* DIAGRAM LINGKARAN */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
//           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
//             <PieChartIcon className="w-5 h-5 text-rose-600" /> {t("dash.expenseStructure")}
//           </h3>
//           <div className="w-full h-56">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie data={expensePieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
//                   {expensePieData.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(v: any) => (hasExpenseData ? formatRupiah(Number(v)) : t("dash.noData"))} />
//                 <Legend verticalAlign="bottom" height={36} />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <p className="text-center text-xs text-slate-400 mt-4">{t("dash.expenseDesc")}</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
//           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
//             <PieChartIcon className="w-5 h-5 text-teal-600" /> {t("dash.bankLiquidity")}
//           </h3>
//           <div className="w-full h-56">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie data={bankPieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
//                   {bankPieData.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(v: any) => (hasBankData ? formatRupiah(Number(v)) : t("dash.noData"))} />
//                 <Legend verticalAlign="bottom" height={36} />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <p className="text-center text-xs text-slate-400 mt-4">{t("dash.bankDesc")}</p>
//         </div>
//       </div>

//       {/* MODAL RINCIAN ALERT */}
//       {activeModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 ${
//               activeModal === "overdue"
//                 ? "border-red-600"
//                 : activeModal === "today"
//                 ? "border-orange-500"
//                 : "border-blue-500"
//             }`}
//           >
//             <div
//               className={`flex justify-between items-center p-5 border-b ${
//                 activeModal === "overdue"
//                   ? "border-red-200 bg-red-50 text-red-800"
//                   : activeModal === "today"
//                   ? "border-orange-200 bg-orange-50 text-orange-800"
//                   : "border-blue-200 bg-blue-50 text-blue-800"
//               }`}
//             >
//               <h3 className="text-lg font-bold flex items-center gap-2">
//                 {activeModal === "overdue" && <><XOctagon className="w-5 h-5" /> {t("dash.modalOverdue")}</>}
//                 {activeModal === "today" && <><AlertCircle className="w-5 h-5" /> {t("dash.modalToday")}</>}
//                 {activeModal === "upcoming" && <><Clock className="w-5 h-5" /> {t("dash.modalUpcoming")}</>}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setActiveModal(null)}
//                 className="text-slate-400 hover:text-slate-700 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="overflow-y-auto custom-scrollbar bg-slate-50 flex-1">
//               {(activeModal === "overdue" ? d.poOverdue : activeModal === "today" ? d.poToday : d.poUpcoming).map((po) => (
//                 <Link
//                   key={`po-${po.id}`}
//                   to="/purchase/bill"
//                   onClick={() => setActiveModal(null)}
//                   className="block p-5 border-b border-slate-200 bg-white hover:bg-red-50 transition-colors"
//                 >
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
//                         {t("dash.poLabel")}
//                       </span>
//                       <h4 className="text-base font-bold text-slate-800">
//                         {po.reference_no || `PO #${po.id}`} - {po.contact_name}
//                       </h4>
//                       <p className="text-xs text-slate-500 font-bold mt-1">
//                         {t("header.dueLabel")} {formatShortDate(po.due_date, true)}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-lg font-black text-slate-800">{formatRupiah(po.total)}</p>
//                       <p className="text-xs font-bold text-blue-600 mt-1">{t("dash.payArrow")} &rarr;</p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}

//               {(activeModal === "overdue" ? d.soOverdue : activeModal === "today" ? d.soToday : d.soUpcoming).map((so) => (
//                 <Link
//                   key={`so-${so.id}`}
//                   to="/sales/bill"
//                   onClick={() => setActiveModal(null)}
//                   className="block p-5 border-b border-slate-200 bg-white hover:bg-blue-50 transition-colors"
//                 >
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
//                         {t("dash.soLabel")}
//                       </span>
//                       <h4 className="text-base font-bold text-slate-800">
//                         {so.reference_no || `SO #${so.id}`} - {so.contact_name}
//                       </h4>
//                       <p className="text-xs text-slate-500 font-bold mt-1">
//                         {t("header.dueLabel")} {formatShortDate(so.due_date, true)}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-lg font-black text-slate-800">{formatRupiah(so.total)}</p>
//                       <p className="text-xs font-bold text-blue-600 mt-1">{t("dash.collectArrow")} &rarr;</p>
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

  // // src/pages/Dashboard.tsx
  // import { useEffect, useState } from "react";
  // import { Link } from "react-router-dom";
  // import api from "../lib/api";
  // import { formatRupiah } from "../lib/utils";
  // import { useLanguage } from "../../contexts/LanguageContext";
  // import {
  //   Calendar,
  //   XOctagon,
  //   AlertCircle,
  //   Clock,
  //   TrendingUp,
  //   ShoppingBag,
  //   ShoppingCart,
  //   FileText,
  //   Archive,
  //   ArrowUpRight,
  //   ArrowDownRight,
  //   Shield,
  //   DollarSign,
  //   Activity,
  //   AlertTriangle,
  //   Award,
  //   Package,
  //   Star,
  //   Users,
  //   List,
  //   PieChart as PieChartIcon,
  //   X,
  // } from "lucide-react";
  // import {
  //   BarChart,
  //   Bar,
  //   XAxis,
  //   YAxis,
  //   CartesianGrid,
  //   Tooltip,
  //   ResponsiveContainer,
  //   Legend,
  //   PieChart,
  //   Pie,
  //   Cell,
  // } from "recharts";

  // type AlertRow = {
  //   id: number;
  //   reference_no: string;
  //   contact_name: string;
  //   due_date: string;
  //   total: number;
  // };

  // type BankDetail = {
  //   name: string;
  //   code: string;
  //   balance: number;
  // };

  // type LowStockRow = {
  //   id: number;
  //   name: string;
  //   sku: string;
  //   total_stock: number;
  // };

  // type TopProductRow = {
  //   product_sku: string;
  //   product_name: string;
  //   total_qty: number;
  // };

  // type TopCustomerRow = {
  //   contact_id: number;
  //   contact_name: string;
  //   total_spent: number;
  // };

  // type RecentActivityRow = {
  //   id: number;
  //   reference_no: string;
  //   description: string;
  //   date: string;
  // };

  // type DashboardData = {
  //   pendapatanBulanIni: number;
  //   pengeluaranBulanIni: number;
  //   pembelianBulanIni: number;
  //   biayaBulanIni: number;
  //   labaBersih: number;
  //   totalKasBank: number;
  //   rekeningDetails: BankDetail[];
  //   piutangList: AlertRow[];
  //   totalPiutang: number;
  //   hutangList: AlertRow[];
  //   totalHutang: number;
  //   chartLabels: string[];
  //   chartInflows: number[];
  //   chartOutflows: number[];
  //   poOverdue: AlertRow[];
  //   poToday: AlertRow[];
  //   poUpcoming: AlertRow[];
  //   soOverdue: AlertRow[];
  //   soToday: AlertRow[];
  //   soUpcoming: AlertRow[];
  //   totalOverdue: number;
  //   totalToday: number;
  //   totalUpcoming: number;
  //   totalAlerts: number;
  //   topProducts: TopProductRow[];
  //   recentActivities: RecentActivityRow[];
  //   profitMargin: number;
  //   targetPenjualan: number;
  //   persentaseTarget: number;
  //   lowStocks: LowStockRow[];
  //   topCustomers: TopCustomerRow[];
  // };

  // const BANK_COLORS = ["#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#64748b"];

  // export default function Dashboard() {
  //   const { locale, t } = useLanguage();
  //   const [data, setData] = useState<DashboardData | null>(null);
  //   const [loading, setLoading] = useState(true);
  //   const [activeModal, setActiveModal] = useState<"overdue" | "today" | "upcoming" | null>(null);

  //   const dateLocale = locale === "id" ? "id-ID" : "en-GB";

  //   const formatShortDate = (dateStr: string, withYear = false) => {
  //     const d = new Date(dateStr);
  //     if (Number.isNaN(d.getTime())) return dateStr;
  //     return d.toLocaleDateString(dateLocale, {
  //       day: "2-digit",
  //       month: "short",
  //       ...(withYear ? { year: "numeric" } : {}),
  //     });
  //   };

  //   useEffect(() => {
  //     const fetchDashboard = async () => {
  //       try {
  //         const res = await api.get("/dashboard");
  //         setData(res.data?.data ?? res.data);
  //       } catch (err) {
  //         console.error("Gagal memuat data dashboard:", err);
  //       } finally {
  //         setLoading(false);
  //       }
  //     };
  //     fetchDashboard();
  //   }, []);

  //   const currentMonthYear = new Date().toLocaleDateString(dateLocale, {
  //     month: "long",
  //     year: "numeric",
  //   });

  //   if (loading) {
  //     return (
  //       <div className="p-10 text-center text-slate-500 font-semibold animate-pulse">
  //         {t("dash.loading")}
  //       </div>
  //     );
  //   }

  //   const d: DashboardData = data || {
  //     pendapatanBulanIni: 0,
  //     pengeluaranBulanIni: 0,
  //     pembelianBulanIni: 0,
  //     biayaBulanIni: 0,
  //     labaBersih: 0,
  //     totalKasBank: 0,
  //     rekeningDetails: [],
  //     piutangList: [],
  //     totalPiutang: 0,
  //     hutangList: [],
  //     totalHutang: 0,
  //     chartLabels: [],
  //     chartInflows: [],
  //     chartOutflows: [],
  //     poOverdue: [],
  //     poToday: [],
  //     poUpcoming: [],
  //     soOverdue: [],
  //     soToday: [],
  //     soUpcoming: [],
  //     totalOverdue: 0,
  //     totalToday: 0,
  //     totalUpcoming: 0,
  //     totalAlerts: 0,
  //     topProducts: [],
  //     recentActivities: [],
  //     profitMargin: 0,
  //     targetPenjualan: 250000000,
  //     persentaseTarget: 0,
  //     lowStocks: [],
  //     topCustomers: [],
  //   };

  //   const cashInKey = t("dash.cashIn");
  //   const cashOutKey = t("dash.cashOut");
  //   const cashFlowData = d.chartLabels.map((label, idx) => ({
  //     name: label,
  //     [cashInKey]: d.chartInflows[idx] || 0,
  //     [cashOutKey]: d.chartOutflows[idx] || 0,
  //   }));

  //   const hasExpenseData = d.pembelianBulanIni > 0 || d.biayaBulanIni > 0;
  //   const expensePieData = hasExpenseData
  //     ? [
  //         { name: t("dash.poGoods"), value: d.pembelianBulanIni, color: "#f97316" },
  //         { name: t("dash.opExpense"), value: d.biayaBulanIni, color: "#e11d48" },
  //       ]
  //     : [{ name: t("dash.noExpenseMonth"), value: 1, color: "#cbd5e1" }];

  //   const hasBankData = d.rekeningDetails.length > 0;
  //   const bankPieData = hasBankData
  //     ? d.rekeningDetails.map((b, i) => ({
  //         name: b.name,
  //         value: Math.max(0, b.balance),
  //         color: BANK_COLORS[i % BANK_COLORS.length],
  //       }))
  //     : [{ name: t("dash.noBalance"), value: 1, color: "#cbd5e1" }];

  //   return (
  //     <div className="space-y-6 pb-10 text-slate-800">
  //       {/* ALERT 1: OVERDUE */}
  //       {d.totalOverdue > 0 && (
  //         <div
  //           onClick={() => setActiveModal("overdue")}
  //           className="cursor-pointer bg-red-50 border border-red-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-red-100 transition-all relative overflow-hidden"
  //         >
  //           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
  //             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-red-600" />
  //           </div>
  //           <div className="p-3 bg-red-100 rounded-full text-red-600 shrink-0 relative z-10">
  //             <XOctagon className="w-6 h-6" />
  //           </div>
  //           <div className="flex-1 relative z-10">
  //             <h4 className="font-bold text-red-800 text-lg">
  //               {t("dash.alertOverdueTitle", { count: d.totalOverdue })}
  //             </h4>
  //             <p className="text-sm text-red-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
  //               {t("dash.alertOverdueDesc")}{" "}
  //               <span className="bg-red-200 text-red-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
  //                 <Calendar className="w-3 h-3" /> {t("dash.icsLink")}
  //               </span>
  //             </p>
  //           </div>
  //         </div>
  //       )}

  //       {/* ALERT 2: TODAY */}
  //       {d.totalToday > 0 && (
  //         <div
  //           onClick={() => setActiveModal("today")}
  //           className="cursor-pointer bg-orange-50 border border-orange-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-orange-100 transition-all relative overflow-hidden"
  //         >
  //           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
  //             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-orange-600" />
  //           </div>
  //           <div className="p-3 bg-orange-100 rounded-full text-orange-600 shrink-0 relative z-10">
  //             <AlertCircle className="w-6 h-6" />
  //           </div>
  //           <div className="flex-1 relative z-10">
  //             <h4 className="font-bold text-orange-800 text-lg">
  //               {t("dash.alertTodayTitle", { count: d.totalToday })}
  //             </h4>
  //             <p className="text-sm text-orange-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
  //               {t("dash.alertTodayPrefix")}{" "}
  //               <span className="bg-orange-200 text-orange-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
  //                 <Calendar className="w-3 h-3" /> {t("dash.icsCalendar")}
  //               </span>
  //               {t("dash.alertTodaySuffix")}
  //             </p>
  //           </div>
  //         </div>
  //       )}

  //       {/* ALERT 3: UPCOMING (H-7) */}
  //       {d.totalUpcoming > 0 && (
  //         <div
  //           onClick={() => setActiveModal("upcoming")}
  //           className="cursor-pointer bg-blue-50 border border-blue-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-blue-100 transition-all relative overflow-hidden"
  //         >
  //           <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
  //             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-blue-600" />
  //           </div>
  //           <div className="p-3 bg-blue-100 rounded-full text-blue-600 shrink-0 relative z-10">
  //             <Clock className="w-6 h-6" />
  //           </div>
  //           <div className="flex-1 relative z-10">
  //             <h4 className="font-bold text-blue-800 text-lg">
  //               {t("dash.alertUpcomingTitle", { count: d.totalUpcoming })}
  //             </h4>
  //             <p className="text-sm text-blue-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
  //               {t("dash.alertUpcomingPrefix")}{" "}
  //               <span className="bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
  //                 <Calendar className="w-3 h-3" /> {t("dash.icsSubscribe")}
  //               </span>
  //             </p>
  //           </div>
  //         </div>
  //       )}

  //       {/* HEADER DASHBOARD */}
  //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
  //         <div>
  //           <h2 className="text-3xl font-bold text-slate-800">{t("dash.title")}</h2>
  //           <p className="text-slate-500 mt-1">
  //             {t("dash.subtitle", { month: currentMonthYear })}
  //           </p>
  //         </div>

  //         <a
  //           href="/calendar/feed.ics"
  //           target="_blank"
  //           rel="noreferrer"
  //           className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
  //         >
  //           <Calendar className="w-4 h-4" /> {t("dash.getIcs")}
  //         </a>
  //       </div>

  //       {/* KPI PROGRESS BAR & PROFIT MARGIN */}
  //       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-2">
  //         <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
  //           <div className="flex justify-between items-end mb-3">
  //             <div>
  //               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
  //                 {t("dash.salesTarget")}
  //               </p>
  //               <h4 className="text-lg font-black text-slate-800 mt-1">
  //                 {formatRupiah(d.pendapatanBulanIni)}{" "}
  //                 <span className="text-sm font-medium text-slate-400">
  //                   / {formatRupiah(d.targetPenjualan)}
  //                 </span>
  //               </h4>
  //             </div>
  //             <span className="text-xl font-black text-blue-600">
  //               {d.persentaseTarget}%
  //             </span>
  //           </div>
  //           <div className="w-full bg-slate-100 rounded-full h-3.5 mb-1 overflow-hidden border border-slate-200">
  //             <div
  //               className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3.5 rounded-full transition-all duration-1000 ease-out relative"
  //               style={{ width: `${d.persentaseTarget}%` }}
  //             >
  //               <div className="absolute inset-0 bg-white/20 animate-pulse" />
  //             </div>
  //           </div>
  //         </div>

  //         <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-sm border border-indigo-700 p-5 flex flex-col justify-center text-white relative overflow-hidden">
  //           <TrendingUp className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
  //           <p className="text-xs font-bold text-indigo-100 uppercase tracking-wider mb-1 relative z-10">
  //             {t("dash.netProfitMargin")}
  //           </p>
  //           <div className="flex items-end gap-2 relative z-10">
  //             <h3 className="text-4xl font-black text-white">
  //               {d.profitMargin}
  //               <span className="text-2xl">%</span>
  //             </h3>
  //           </div>
  //           <p className="text-[10px] text-indigo-100 mt-2 relative z-10 font-medium">
  //             {t("dash.healthyRatio")}
  //           </p>
  //         </div>
  //       </div>

  //       {/* AKSES CEPAT */}
  //       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-2">
  //         <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
  //           {t("dash.quickActions")}
  //         </h3>
  //         <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
  //           <Link
  //             to="/sales/order"
  //             className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-indigo-100 shadow-sm hover:shadow"
  //           >
  //             <ShoppingBag className="w-5 h-5" />
  //             <span className="text-xs font-bold text-center">{t("dash.createSO")}</span>
  //           </Link>
  //           <Link
  //             to="/purchase/order"
  //             className="bg-orange-50 hover:bg-orange-100 text-orange-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-orange-100 shadow-sm hover:shadow"
  //           >
  //             <ShoppingCart className="w-5 h-5" />
  //             <span className="text-xs font-bold text-center">{t("dash.createPO")}</span>
  //           </Link>
  //           <Link
  //             to="/expenses"
  //             className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-emerald-100 shadow-sm hover:shadow"
  //           >
  //             <FileText className="w-5 h-5" />
  //             <span className="text-xs font-bold text-center">{t("dash.recordExpense")}</span>
  //           </Link>
  //           <Link
  //             to="/inventory"
  //             className="bg-teal-50 hover:bg-teal-100 text-teal-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-teal-100 shadow-sm hover:shadow"
  //           >
  //             <Archive className="w-5 h-5" />
  //             <span className="text-xs font-bold text-center">{t("dash.stockMutation")}</span>
  //           </Link>
  //         </div>
  //       </div>

  //       {/* KARTU RINGKASAN ATAS */}
  //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  //         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
  //           <div className="absolute -right-4 -top-4 opacity-5">
  //             <ArrowUpRight className="w-32 h-32 text-slate-800" />
  //           </div>
  //           <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
  //             {t("dash.totalRevenue")}
  //           </p>
  //           <h3 className="text-2xl font-bold text-green-600 relative z-10">
  //             {formatRupiah(d.pendapatanBulanIni)}
  //           </h3>
  //           <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.salesThisMonth")}</p>
  //         </div>

  //         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
  //           <div className="absolute -right-4 -top-4 opacity-5">
  //             <ArrowDownRight className="w-32 h-32 text-slate-800" />
  //           </div>
  //           <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
  //             {t("dash.totalExpense")}
  //           </p>
  //           <h3 className="text-2xl font-bold text-red-600 relative z-10">
  //             {formatRupiah(d.pengeluaranBulanIni)}
  //           </h3>
  //           <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.purchaseAndOp")}</p>
  //         </div>

  //         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
  //           <p className="text-sm text-slate-500 font-semibold mb-2">{t("dash.estNetProfit")}</p>
  //           <h3 className={`text-2xl font-bold ${d.labaBersih >= 0 ? "text-blue-600" : "text-red-600"}`}>
  //             {formatRupiah(d.labaBersih)}
  //           </h3>
  //           <p className="text-xs text-slate-400 mt-2">{t("dash.currentPeriod")}</p>
  //         </div>

  //         <div className="p-6 rounded-xl shadow-sm border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
  //           <div className="absolute -right-6 -bottom-6 opacity-10">
  //             <Shield className="w-40 h-40" />
  //           </div>
  //           <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2 relative z-10">
  //             <DollarSign className="w-4 h-4" /> {t("dash.cashBankBalance")}
  //           </p>
  //           <h3 className="text-2xl font-bold text-white relative z-10">
  //             {formatRupiah(d.totalKasBank)}
  //           </h3>
  //           <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.activeLiquid")}</p>
  //         </div>
  //       </div>

  //       {/* BAGIAN TENGAH: GRAFIK ARUS KAS & SIDE CARDS */}
  //       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
  //         <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
  //           <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
  //             <Activity className="w-5 h-5 text-blue-600" /> {t("dash.cashFlow6M")}
  //           </h3>
  //           <div className="relative w-full h-72 flex-1">
  //             <ResponsiveContainer width="100%" height="100%">
  //               <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
  //                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
  //                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
  //                 <YAxis
  //                   axisLine={false}
  //                   tickLine={false}
  //                   tick={{ fill: "#64748b", fontSize: 12 }}
  //                   tickFormatter={(v) => (v >= 1000000 ? `Rp ${v / 1000000}M` : formatRupiah(v))}
  //                 />
  //                 <Tooltip formatter={(v: any) => formatRupiah(Number(v))} />
  //                 <Legend iconType="circle" />
  //                 <Bar dataKey={cashInKey} fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={35} />
  //                 <Bar dataKey={cashOutKey} fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={35} />
  //               </BarChart>
  //             </ResponsiveContainer>
  //           </div>
  //         </div>

  //         {/* SISI KANAN */}
  //         <div className="space-y-6">
  //           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
  //             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-blue-50/70">
  //               <span className="text-blue-800 font-bold text-sm flex items-center gap-2">
  //                 <FileText className="w-4 h-4" /> {t("dash.receivables")}
  //               </span>
  //               <span className="font-bold text-blue-700">{formatRupiah(d.totalPiutang)}</span>
  //             </div>
  //             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
  //               {d.piutangList.length > 0 ? (
  //                 d.piutangList.map((p) => (
  //                   <div key={p.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors">
  //                     <div className="overflow-hidden pr-2">
  //                       <p className="font-semibold text-slate-700 text-xs truncate">{p.contact_name}</p>
  //                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
  //                         {p.reference_no}
  //                         <span className="text-slate-300 mx-1">|</span>
  //                         <span className="text-red-500 font-semibold">
  //                           {t("header.dueLabel")} {formatShortDate(p.due_date)}
  //                         </span>
  //                       </p>
  //                     </div>
  //                     <p className="font-bold text-slate-800 text-xs shrink-0">{formatRupiah(p.total)}</p>
  //                   </div>
  //                 ))
  //               ) : (
  //                 <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.noReceivables")}</div>
  //               )}
  //             </div>
  //           </div>

  //           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
  //             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-red-50/70">
  //               <span className="text-red-800 font-bold text-sm flex items-center gap-2">
  //                 <AlertCircle className="w-4 h-4" /> {t("dash.payables")}
  //               </span>
  //               <span className="font-bold text-red-600">{formatRupiah(d.totalHutang)}</span>
  //             </div>
  //             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
  //               {d.hutangList.length > 0 ? (
  //                 d.hutangList.map((h) => (
  //                   <div key={h.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors">
  //                     <div className="overflow-hidden pr-2">
  //                       <p className="font-semibold text-slate-700 text-xs truncate">{h.contact_name}</p>
  //                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">
  //                         {h.reference_no}
  //                         <span className="text-slate-300 mx-1">|</span>
  //                         <span className="text-red-500 font-semibold">
  //                           {t("header.dueLabel")} {formatShortDate(h.due_date)}
  //                         </span>
  //                       </p>
  //                     </div>
  //                     <p className="font-bold text-slate-800 text-xs shrink-0">{formatRupiah(h.total)}</p>
  //                   </div>
  //                 ))
  //               ) : (
  //                 <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.noPayables")}</div>
  //               )}
  //             </div>
  //           </div>

  //           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
  //             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-amber-50/70">
  //               <span className="text-amber-800 font-bold text-sm flex items-center gap-2">
  //                 <AlertTriangle className="w-4 h-4" /> {t("dash.lowStockAlert")}
  //               </span>
  //             </div>
  //             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
  //               {d.lowStocks.length > 0 ? (
  //                 d.lowStocks.map((ls) => (
  //                   <div key={ls.id} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center transition-colors">
  //                     <div className="overflow-hidden pr-2">
  //                       <p className="font-semibold text-slate-700 text-xs truncate" title={ls.name}>{ls.name}</p>
  //                       <p className="text-[10px] text-slate-400 font-mono mt-0.5">{ls.sku}</p>
  //                     </div>
  //                     <div className="text-right shrink-0">
  //                       <p className="font-black text-rose-600 text-sm">{ls.total_stock ?? 0}</p>
  //                       <p className="text-[9px] text-slate-400 font-bold uppercase">{t("dash.remaining")}</p>
  //                     </div>
  //                   </div>
  //                 ))
  //               ) : (
  //                 <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.stockSafe")}</div>
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       </div>

  //       {/* BAGIAN BAWAH */}
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  //         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
  //           <div className="p-4 border-b border-slate-100 bg-slate-50">
  //             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
  //               <Award className="w-4 h-4 text-amber-500" /> {t("dash.topProducts")}
  //             </h3>
  //           </div>
  //           <div className="flex-1 bg-white">
  //             {d.topProducts.length > 0 ? (
  //               d.topProducts.map((tp, idx) => (
  //                 <div key={tp.product_sku} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors">
  //                   <div className="w-6 h-6 rounded bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
  //                     {idx + 1}
  //                   </div>
  //                   <div className="flex-1 overflow-hidden">
  //                     <p className="font-semibold text-slate-700 text-xs truncate">{tp.product_name || tp.product_sku}</p>
  //                     <p className="text-[10px] text-slate-400 font-mono mt-0.5">SKU: {tp.product_sku}</p>
  //                   </div>
  //                   <div className="text-right shrink-0">
  //                     <p className="font-black text-slate-800 text-sm">{tp.total_qty.toLocaleString("id-ID")}</p>
  //                     <p className="text-[9px] text-slate-400 uppercase font-bold">{t("dash.sold")}</p>
  //                   </div>
  //                 </div>
  //               ))
  //             ) : (
  //               <div className="p-8 flex flex-col items-center justify-center text-center">
  //                 <Package className="w-8 h-8 text-slate-300 mb-2" />
  //                 <p className="text-xs text-slate-400 font-medium">{t("dash.noSalesData")}</p>
  //               </div>
  //             )}
  //           </div>
  //         </div>

  //         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
  //           <div className="p-4 border-b border-slate-100 bg-slate-50">
  //             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
  //               <Star className="w-4 h-4 text-yellow-500" /> {t("dash.topCustomers")}
  //             </h3>
  //           </div>
  //           <div className="flex-1 bg-white">
  //             {d.topCustomers.length > 0 ? (
  //               d.topCustomers.map((tc) => (
  //                 <div key={tc.contact_id} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors">
  //                   <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
  //                     {(tc.contact_name || "U").charAt(0).toUpperCase()}
  //                   </div>
  //                   <div className="flex-1 overflow-hidden">
  //                     <p className="font-semibold text-slate-700 text-xs truncate">
  //                       {tc.contact_name || t("dash.generalCustomer")}
  //                     </p>
  //                   </div>
  //                   <div className="text-right shrink-0">
  //                     <p className="font-black text-slate-800 text-sm">{formatRupiah(tc.total_spent)}</p>
  //                     <p className="text-[9px] text-slate-400 uppercase font-bold">{t("dash.totalSpent")}</p>
  //                   </div>
  //                 </div>
  //               ))
  //             ) : (
  //               <div className="p-8 flex flex-col items-center justify-center text-center">
  //                 <Users className="w-8 h-8 text-slate-300 mb-2" />
  //                 <p className="text-xs text-slate-400 font-medium">{t("dash.noCustomerTx")}</p>
  //               </div>
  //             )}
  //           </div>
  //         </div>

  //         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
  //           <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
  //             <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
  //               <List className="w-4 h-4 text-slate-600" /> {t("dash.journalHistory")}
  //             </h3>
  //             <Link to="/journals" className="text-[10px] font-bold text-blue-600 hover:underline">
  //               {t("dash.viewAll")}
  //             </Link>
  //           </div>
  //           <div className="flex-1 relative custom-scrollbar overflow-y-auto max-h-[350px] bg-white">
  //             <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100" />
  //             {d.recentActivities.length > 0 ? (
  //               d.recentActivities.map((act, idx) => (
  //                 <div key={act.id} className="p-3 px-4 hover:bg-slate-50 flex gap-4 items-start relative z-10 transition-colors">
  //                   <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500 shrink-0 border-2 border-white shadow-sm ring-2 ring-indigo-100" />
  //                   <div className={`flex-1 pb-2 ${idx !== d.recentActivities.length - 1 ? "border-b border-slate-100" : ""}`}>
  //                     <p className="text-xs font-semibold text-slate-700 leading-snug">{act.description}</p>
  //                     <div className="flex gap-3 mt-1 items-center">
  //                       <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold font-mono">
  //                         {act.reference_no}
  //                       </span>
  //                       <span className="text-[9px] font-medium text-slate-400 flex items-center gap-1">
  //                         <Calendar className="w-2.5 h-2.5" /> {formatShortDate(act.date, true)}
  //                       </span>
  //                     </div>
  //                   </div>
  //                 </div>
  //               ))
  //             ) : (
  //               <div className="p-6 text-center text-xs text-slate-400">{t("dash.noJournal")}</div>
  //             )}
  //           </div>
  //         </div>
  //       </div>

  //       {/* DIAGRAM LINGKARAN */}
  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
  //         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
  //           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
  //             <PieChartIcon className="w-5 h-5 text-rose-600" /> {t("dash.expenseStructure")}
  //           </h3>
  //           <div className="w-full h-56">
  //             <ResponsiveContainer width="100%" height="100%">
  //               <PieChart>
  //                 <Pie data={expensePieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
  //                   {expensePieData.map((entry, idx) => (
  //                     <Cell key={idx} fill={entry.color} />
  //                   ))}
  //                 </Pie>
  //                 <Tooltip formatter={(v: any) => (hasExpenseData ? formatRupiah(Number(v)) : t("dash.noData"))} />
  //                 <Legend verticalAlign="bottom" height={36} />
  //               </PieChart>
  //             </ResponsiveContainer>
  //           </div>
  //           <p className="text-center text-xs text-slate-400 mt-4">{t("dash.expenseDesc")}</p>
  //         </div>

  //         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
  //           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
  //             <PieChartIcon className="w-5 h-5 text-teal-600" /> {t("dash.bankLiquidity")}
  //           </h3>
  //           <div className="w-full h-56">
  //             <ResponsiveContainer width="100%" height="100%">
  //               <PieChart>
  //                 <Pie data={bankPieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
  //                   {bankPieData.map((entry, idx) => (
  //                     <Cell key={idx} fill={entry.color} />
  //                   ))}
  //                 </Pie>
  //                 <Tooltip formatter={(v: any) => (hasBankData ? formatRupiah(Number(v)) : t("dash.noData"))} />
  //                 <Legend verticalAlign="bottom" height={36} />
  //               </PieChart>
  //             </ResponsiveContainer>
  //           </div>
  //           <p className="text-center text-xs text-slate-400 mt-4">{t("dash.bankDesc")}</p>
  //         </div>
  //       </div>

  //       {/* MODAL RINCIAN ALERT */}
  //       {activeModal && (
  //         <div
  //           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
  //           onClick={() => setActiveModal(null)}
  //         >
  //           <div
  //             onClick={(e) => e.stopPropagation()}
  //             className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 ${
  //               activeModal === "overdue"
  //                 ? "border-red-600"
  //                 : activeModal === "today"
  //                 ? "border-orange-500"
  //                 : "border-blue-500"
  //             }`}
  //           >
  //             <div
  //               className={`flex justify-between items-center p-5 border-b ${
  //                 activeModal === "overdue"
  //                   ? "border-red-200 bg-red-50 text-red-800"
  //                   : activeModal === "today"
  //                   ? "border-orange-200 bg-orange-50 text-orange-800"
  //                   : "border-blue-200 bg-blue-50 text-blue-800"
  //               }`}
  //             >
  //               <h3 className="text-lg font-bold flex items-center gap-2">
  //                 {activeModal === "overdue" && <><XOctagon className="w-5 h-5" /> {t("dash.modalOverdue")}</>}
  //                 {activeModal === "today" && <><AlertCircle className="w-5 h-5" /> {t("dash.modalToday")}</>}
  //                 {activeModal === "upcoming" && <><Clock className="w-5 h-5" /> {t("dash.modalUpcoming")}</>}
  //               </h3>
  //               <button
  //                 type="button"
  //                 onClick={() => setActiveModal(null)}
  //                 className="text-slate-400 hover:text-slate-700 bg-white rounded-full p-1 shadow-sm"
  //               >
  //                 <X className="w-5 h-5" />
  //               </button>
  //             </div>

  //             <div className="overflow-y-auto custom-scrollbar bg-slate-50 flex-1">
  //               {(activeModal === "overdue" ? d.poOverdue : activeModal === "today" ? d.poToday : d.poUpcoming).map((po) => (
  //                 <Link
  //                   key={`po-${po.id}`}
  //                   to="/purchase/bill"
  //                   onClick={() => setActiveModal(null)}
  //                   className="block p-5 border-b border-slate-200 bg-white hover:bg-red-50 transition-colors"
  //                 >
  //                   <div className="flex justify-between items-center">
  //                     <div>
  //                       <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
  //                         {t("dash.poLabel")}
  //                       </span>
  //                       <h4 className="text-base font-bold text-slate-800">
  //                         {po.reference_no || `PO #${po.id}`} - {po.contact_name}
  //                       </h4>
  //                       <p className="text-xs text-slate-500 font-bold mt-1">
  //                         {t("header.dueLabel")} {formatShortDate(po.due_date, true)}
  //                       </p>
  //                     </div>
  //                     <div className="text-right">
  //                       <p className="text-lg font-black text-slate-800">{formatRupiah(po.total)}</p>
  //                       <p className="text-xs font-bold text-blue-600 mt-1">{t("dash.payArrow")} &rarr;</p>
  //                     </div>
  //                   </div>
  //                 </Link>
  //               ))}

  //               {(activeModal === "overdue" ? d.soOverdue : activeModal === "today" ? d.soToday : d.soUpcoming).map((so) => (
  //                 <Link
  //                   key={`so-${so.id}`}
  //                   to="/sales/bill"
  //                   onClick={() => setActiveModal(null)}
  //                   className="block p-5 border-b border-slate-200 bg-white hover:bg-blue-50 transition-colors"
  //                 >
  //                   <div className="flex justify-between items-center">
  //                     <div>
  //                       <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
  //                         {t("dash.soLabel")}
  //                       </span>
  //                       <h4 className="text-base font-bold text-slate-800">
  //                         {so.reference_no || `SO #${so.id}`} - {so.contact_name}
  //                       </h4>
  //                       <p className="text-xs text-slate-500 font-bold mt-1">
  //                         {t("header.dueLabel")} {formatShortDate(so.due_date, true)}
  //                       </p>
  //                     </div>
  //                     <div className="text-right">
  //                       <p className="text-lg font-black text-slate-800">{formatRupiah(so.total)}</p>
  //                       <p className="text-xs font-bold text-blue-600 mt-1">{t("dash.collectArrow")} &rarr;</p>
  //                     </div>
  //                   </div>
  //                 </Link>
  //               ))}
  //             </div>
  //           </div>
  //         </div>
  //       )}
  //     </div>
  //   );
  // }

// // src/pages/Dashboard.tsx
// import { useEffect, useState, useCallback } from "react";
// import { Link } from "react-router-dom";
// import api, { extractApiError } from "../lib/api";
// import { formatRupiah } from "../lib/utils";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   Calendar,
//   XOctagon,
//   AlertCircle,
//   Clock,
//   TrendingUp,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Archive,
//   ArrowUpRight,
//   ArrowDownRight,
//   Shield,
//   DollarSign,
//   Activity,
//   AlertTriangle,
//   Award,
//   Package,
//   Star,
//   Users,
//   List,
//   PieChart as PieChartIcon,
//   X,
// } from "lucide-react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// type AlertRow = {
//   id: number;
//   reference_no: string;
//   contact_name: string;
//   due_date: string;
//   total: number;
// };

// type BankDetail = {
//   name: string;
//   code: string;
//   balance: number;
// };

// type LowStockRow = {
//   id: number;
//   name: string;
//   sku: string;
//   total_stock: number;
// };

// type TopProductRow = {
//   product_sku: string;
//   product_name: string;
//   total_qty: number;
// };

// type TopCustomerRow = {
//   contact_id: number;
//   contact_name: string;
//   total_spent: number;
// };

// type RecentActivityRow = {
//   id: number;
//   reference_no: string;
//   description: string;
//   date: string;
// };

// type DashboardData = {
//   pendapatanBulanIni: number;
//   pengeluaranBulanIni: number;
//   pembelianBulanIni: number;
//   biayaBulanIni: number;
//   labaBersih: number;
//   totalKasBank: number;
//   rekeningDetails: BankDetail[];
//   piutangList: AlertRow[];
//   totalPiutang: number;
//   hutangList: AlertRow[];
//   totalHutang: number;
//   chartLabels: string[];
//   chartInflows: number[];
//   chartOutflows: number[];
//   poOverdue: AlertRow[];
//   poToday: AlertRow[];
//   poUpcoming: AlertRow[];
//   soOverdue: AlertRow[];
//   soToday: AlertRow[];
//   soUpcoming: AlertRow[];
//   totalOverdue: number;
//   totalToday: number;
//   totalUpcoming: number;
//   totalAlerts: number;
//   topProducts: TopProductRow[];
//   recentActivities: RecentActivityRow[];
//   profitMargin: number;
//   targetPenjualan: number;
//   persentaseTarget: number;
//   lowStocks: LowStockRow[];
//   topCustomers: TopCustomerRow[];
// };

// const BANK_COLORS = [
//   "#0ea5e9",
//   "#10b981",
//   "#8b5cf6",
//   "#f59e0b",
//   "#ec4899",
//   "#64748b",
// ];

// export default function Dashboard() {
//   const { locale, t } = useLanguage();
//   const [data, setData] = useState<DashboardData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [downloadingIcs, setDownloadingIcs] = useState(false);
//   const [activeModal, setActiveModal] = useState<
//     "overdue" | "today" | "upcoming" | null
//   >(null);

//   const dateLocale = locale === "id" ? "id-ID" : "en-GB";

//   const formatShortDate = (dateStr: string, withYear = false) => {
//     const d = new Date(dateStr);
//     if (Number.isNaN(d.getTime())) return dateStr;
//     return d.toLocaleDateString(dateLocale, {
//       day: "2-digit",
//       month: "short",
//       ...(withYear ? { year: "numeric" } : {}),
//     });
//   };

//   const fetchDashboard = useCallback(async () => {
//     try {
//       const res = await api.get("/dashboard");
//       setData(res.data?.data ?? res.data);
//     } catch (err) {
//       console.error("Gagal memuat data dashboard:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboard();
//     const handleUpdated = () => fetchDashboard();
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchDashboard]);

//   // Download file .ics langsung dari API backend (bukan buka halaman React)
//   const handleDownloadIcs = async () => {
//     setDownloadingIcs(true);
//     try {
//       const res = await api.get("/calendar/feed.ics", { responseType: "blob" });
//       const blob = new Blob([res.data], {
//         type: "text/calendar;charset=utf-8",
//       });
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "jadwal_tagihan_bmp.ics";
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       window.alert(extractApiError(err, "Gagal mengunduh file kalender ICS."));
//     } finally {
//       setDownloadingIcs(false);
//     }
//   };

//   // Trigger Modal Quick Pay Global milik Header.tsx
//   const triggerQuickPay = (
//     type: "po" | "so",
//     item: AlertRow,
//     isSales: boolean
//   ) => {
//     setActiveModal(null);
//     window.dispatchEvent(
//       new CustomEvent("open-quick-pay", {
//         detail: {
//           type,
//           id: item.id,
//           ref: item.reference_no || `${type.toUpperCase()} #${item.id}`,
//           amount: item.total,
//           isSales,
//         },
//       })
//     );
//   };

//   const currentMonthYear = new Date().toLocaleDateString(dateLocale, {
//     month: "long",
//     year: "numeric",
//   });

//   // --- SKELETON LOADING (MENDUKUNG DARK & LIGHT MODE) ---
//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         {/* Header Skeleton */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <div className="space-y-2">
//             <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-52" />
//         </div>

//         {/* KPI & Margin Skeleton */}
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//           <div className="lg:col-span-3 h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>

//         {/* Quick Actions Skeleton */}
//         <div className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl" />

//         {/* 4 Summary Cards Skeleton */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>

//         {/* Main Chart + Right Cards Skeleton */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="lg:col-span-2 h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="space-y-6">
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           </div>
//         </div>

//         {/* Bottom 3 Cards Skeleton */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {Array.from({ length: 3 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   const d: DashboardData = data || {
//     pendapatanBulanIni: 0,
//     pengeluaranBulanIni: 0,
//     pembelianBulanIni: 0,
//     biayaBulanIni: 0,
//     labaBersih: 0,
//     totalKasBank: 0,
//     rekeningDetails: [],
//     piutangList: [],
//     totalPiutang: 0,
//     hutangList: [],
//     totalHutang: 0,
//     chartLabels: [],
//     chartInflows: [],
//     chartOutflows: [],
//     poOverdue: [],
//     poToday: [],
//     poUpcoming: [],
//     soOverdue: [],
//     soToday: [],
//     soUpcoming: [],
//     totalOverdue: 0,
//     totalToday: 0,
//     totalUpcoming: 0,
//     totalAlerts: 0,
//     topProducts: [],
//     recentActivities: [],
//     profitMargin: 0,
//     targetPenjualan: 250000000,
//     persentaseTarget: 0,
//     lowStocks: [],
//     topCustomers: [],
//   };

//   const cashInKey = t("dash.cashIn");
//   const cashOutKey = t("dash.cashOut");
//   const cashFlowData = d.chartLabels.map((label, idx) => ({
//     name: label,
//     [cashInKey]: d.chartInflows[idx] || 0,
//     [cashOutKey]: d.chartOutflows[idx] || 0,
//   }));

//   const hasExpenseData = d.pembelianBulanIni > 0 || d.biayaBulanIni > 0;
//   const expensePieData = hasExpenseData
//     ? [
//         { name: t("dash.poGoods"), value: d.pembelianBulanIni, color: "#f97316" },
//         { name: t("dash.opExpense"), value: d.biayaBulanIni, color: "#e11d48" },
//       ]
//     : [{ name: t("dash.noExpenseMonth"), value: 1, color: "#64748b" }];

//   const hasBankData = d.rekeningDetails.length > 0;
//   const bankPieData = hasBankData
//     ? d.rekeningDetails.map((b, i) => ({
//         name: b.name,
//         value: Math.max(0, b.balance),
//         color: BANK_COLORS[i % BANK_COLORS.length],
//       }))
//     : [{ name: t("dash.noBalance"), value: 1, color: "#64748b" }];

//   const activePoList =
//     activeModal === "overdue"
//       ? d.poOverdue
//       : activeModal === "today"
//       ? d.poToday
//       : d.poUpcoming;
//   const activeSoList =
//     activeModal === "overdue"
//       ? d.soOverdue
//       : activeModal === "today"
//       ? d.soToday
//       : d.soUpcoming;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* ALERT 1: OVERDUE */}
//       {d.totalOverdue > 0 && (
//         <div
//           onClick={() => setActiveModal("overdue")}
//           className="cursor-pointer bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-red-100 dark:hover:bg-red-900/40 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 dark:opacity-5 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-red-600" />
//           </div>
//           <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-full text-red-600 dark:text-red-400 shrink-0 relative z-10">
//             <XOctagon className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-red-800 dark:text-red-400 text-lg">
//               {t("dash.alertOverdueTitle", { count: d.totalOverdue })}
//             </h4>
//             <p className="text-sm text-red-700 dark:text-red-300 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               {t("dash.alertOverdueDesc")}{" "}
//               <span className="bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> {t("dash.icsLink")}
//               </span>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ALERT 2: TODAY */}
//       {d.totalToday > 0 && (
//         <div
//           onClick={() => setActiveModal("today")}
//           className="cursor-pointer bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 dark:opacity-5 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-orange-600" />
//           </div>
//           <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full text-orange-600 dark:text-orange-400 shrink-0 relative z-10">
//             <AlertCircle className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-orange-800 dark:text-orange-400 text-lg">
//               {t("dash.alertTodayTitle", { count: d.totalToday })}
//             </h4>
//             <p className="text-sm text-orange-700 dark:text-orange-300 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               {t("dash.alertTodayPrefix")}{" "}
//               <span className="bg-orange-200 dark:bg-orange-900/50 text-orange-800 dark:text-orange-300 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> {t("dash.icsCalendar")}
//               </span>
//               {t("dash.alertTodaySuffix")}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ALERT 3: UPCOMING (H-7) */}
//       {d.totalUpcoming > 0 && (
//         <div
//           onClick={() => setActiveModal("upcoming")}
//           className="cursor-pointer bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/30 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all relative overflow-hidden"
//         >
//           <div className="absolute right-0 top-0 opacity-10 dark:opacity-5 pointer-events-none">
//             <Calendar className="w-32 h-32 -mr-6 -mt-6 text-blue-600" />
//           </div>
//           <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-600 dark:text-blue-400 shrink-0 relative z-10">
//             <Clock className="w-6 h-6" />
//           </div>
//           <div className="flex-1 relative z-10">
//             <h4 className="font-bold text-blue-800 dark:text-blue-400 text-lg">
//               {t("dash.alertUpcomingTitle", { count: d.totalUpcoming })}
//             </h4>
//             <p className="text-sm text-blue-700 dark:text-blue-300 mt-1 font-medium flex items-center gap-1 flex-wrap">
//               {t("dash.alertUpcomingPrefix")}{" "}
//               <span className="bg-blue-200 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
//                 <Calendar className="w-3 h-3" /> {t("dash.icsSubscribe")}
//               </span>
//             </p>
//           </div>
//         </div>
//       )}

//       {/* HEADER DASHBOARD */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h2 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors">
//             {t("dash.title")}
//           </h2>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("dash.subtitle", { month: currentMonthYear })}
//           </p>
//         </div>

//         <button
//           type="button"
//           disabled={downloadingIcs}
//           onClick={handleDownloadIcs}
//           className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//         >
//           <Calendar className="w-4 h-4" />{" "}
//           {downloadingIcs ? "Mengunduh ICS..." : t("dash.getIcs")}
//         </button>
//       </div>

//       {/* KPI PROGRESS BAR & PROFIT MARGIN */}
//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-2">
//         <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 flex flex-col justify-center transition-colors">
//           <div className="flex justify-between items-end mb-3">
//             <div>
//               <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
//                 {t("dash.salesTarget")}
//               </p>
//               <h4 className="text-lg font-black text-slate-800 dark:text-white mt-1">
//                 {formatRupiah(d.pendapatanBulanIni)}{" "}
//                 <span className="text-sm font-medium text-slate-400">
//                   / {formatRupiah(d.targetPenjualan)}
//                 </span>
//               </h4>
//             </div>
//             <span className="text-xl font-black text-blue-600 dark:text-blue-400">
//               {d.persentaseTarget}%
//             </span>
//           </div>
//           <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3.5 mb-1 overflow-hidden border border-slate-200 dark:border-slate-600">
//             <div
//               className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3.5 rounded-full transition-all duration-1000 ease-out relative"
//               style={{ width: `${d.persentaseTarget}%` }}
//             >
//               <div className="absolute inset-0 bg-white/20 animate-pulse" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-gradient-to-br from-indigo-600 to-blue-700 dark:from-slate-700 dark:to-slate-800 rounded-xl shadow-sm border border-indigo-700 dark:border-slate-600 p-5 flex flex-col justify-center text-white relative overflow-hidden transition-colors">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
//           <p className="text-xs font-bold text-indigo-200 dark:text-slate-400 uppercase tracking-wider mb-1 relative z-10">
//             {t("dash.netProfitMargin")}
//           </p>
//           <div className="flex items-end gap-2 relative z-10">
//             <h3 className="text-4xl font-black text-white">
//               {d.profitMargin}
//               <span className="text-2xl">%</span>
//             </h3>
//           </div>
//           <p className="text-[10px] text-indigo-100 dark:text-slate-400 mt-2 relative z-10 font-medium">
//             {t("dash.healthyRatio")}
//           </p>
//         </div>
//       </div>

//       {/* AKSES CEPAT */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 mb-2 transition-colors">
//         <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
//           {t("dash.quickActions")}
//         </h3>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//           <Link
//             to="/sales/order"
//             className="bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-indigo-100 dark:border-indigo-900/30 shadow-sm hover:shadow"
//           >
//             <ShoppingBag className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">
//               {t("dash.createSO")}
//             </span>
//           </Link>
//           <Link
//             to="/purchase/order"
//             className="bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/40 text-orange-700 dark:text-orange-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-orange-100 dark:border-orange-900/30 shadow-sm hover:shadow"
//           >
//             <ShoppingCart className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">
//               {t("dash.createPO")}
//             </span>
//           </Link>
//           <Link
//             to="/expenses"
//             className="bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-emerald-100 dark:border-emerald-900/30 shadow-sm hover:shadow"
//           >
//             <FileText className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">
//               {t("dash.recordExpense")}
//             </span>
//           </Link>
//           <Link
//             to="/inventory"
//             className="bg-teal-50 dark:bg-teal-900/20 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-teal-700 dark:text-teal-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-teal-100 dark:border-teal-900/30 shadow-sm hover:shadow"
//           >
//             <Archive className="w-5 h-5" />
//             <span className="text-xs font-bold text-center">
//               {t("dash.stockMutation")}
//             </span>
//           </Link>
//         </div>
//       </div>

//       {/* KARTU RINGKASAN ATAS */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden transition-colors">
//           <div className="absolute -right-4 -top-4 opacity-5">
//             <ArrowUpRight className="w-32 h-32 text-slate-800 dark:text-white" />
//           </div>
//           <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-2 relative z-10">
//             {t("dash.totalRevenue")}
//           </p>
//           <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 relative z-10">
//             {formatRupiah(d.pendapatanBulanIni)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">
//             {t("dash.salesThisMonth")}
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden transition-colors">
//           <div className="absolute -right-4 -top-4 opacity-5">
//             <ArrowDownRight className="w-32 h-32 text-slate-800 dark:text-white" />
//           </div>
//           <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-2 relative z-10">
//             {t("dash.totalExpense")}
//           </p>
//           <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 relative z-10">
//             {formatRupiah(d.pengeluaranBulanIni)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">
//             {t("dash.purchaseAndOp")}
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-2">
//             {t("dash.estNetProfit")}
//           </p>
//           <h3
//             className={`text-2xl font-bold ${
//               d.labaBersih >= 0
//                 ? "text-blue-600 dark:text-blue-400"
//                 : "text-red-600 dark:text-red-400"
//             }`}
//           >
//             {formatRupiah(d.labaBersih)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2">
//             {t("dash.currentPeriod")}
//           </p>
//         </div>

//         <div className="p-6 rounded-xl shadow-sm border border-slate-800 dark:border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-700 dark:to-slate-800 text-white relative overflow-hidden transition-colors">
//           <div className="absolute -right-6 -bottom-6 opacity-10">
//             <Shield className="w-40 h-40" />
//           </div>
//           <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2 relative z-10">
//             <DollarSign className="w-4 h-4" /> {t("dash.cashBankBalance")}
//           </p>
//           <h3 className="text-2xl font-bold text-white relative z-10">
//             {formatRupiah(d.totalKasBank)}
//           </h3>
//           <p className="text-xs text-slate-400 mt-2 relative z-10">
//             {t("dash.activeLiquid")}
//           </p>
//         </div>
//       </div>

//       {/* BAGIAN TENGAH: GRAFIK ARUS KAS & SIDE CARDS */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
//         <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col transition-colors">
//           <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800 dark:text-white">
//             <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
//             {t("dash.cashFlow6M")}
//           </h3>
//           <div className="relative w-full h-72 flex-1">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart
//                 data={cashFlowData}
//                 margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
//               >
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                   stroke="#94a3b8"
//                   opacity={0.2}
//                 />
//                 <XAxis
//                   dataKey="name"
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                 />
//                 <YAxis
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   tickFormatter={(v) =>
//                     v >= 1000000 ? `Rp ${v / 1000000}M` : formatRupiah(v)
//                   }
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                   formatter={(v: unknown) => formatRupiah(Number(v))}
//                 />
//                 <Legend iconType="circle" />
//                 <Bar
//                   dataKey={cashInKey}
//                   fill="#22c55e"
//                   radius={[4, 4, 0, 0]}
//                   maxBarSize={35}
//                 />
//                 <Bar
//                   dataKey={cashOutKey}
//                   fill="#ef4444"
//                   radius={[4, 4, 0, 0]}
//                   maxBarSize={35}
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* SISI KANAN */}
//         <div className="space-y-6">
//           {/* PIUTANG */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[16rem] transition-colors">
//             <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-blue-50/70 dark:bg-blue-900/20">
//               <span className="text-blue-800 dark:text-blue-400 font-bold text-sm flex items-center gap-2">
//                 <FileText className="w-4 h-4" /> {t("dash.receivables")}
//               </span>
//               <span className="font-bold text-blue-700 dark:text-blue-400">
//                 {formatRupiah(d.totalPiutang)}
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white dark:bg-slate-800">
//               {d.piutangList.length > 0 ? (
//                 d.piutangList.map((p) => (
//                   <button
//                     key={p.id}
//                     type="button"
//                     onClick={() => triggerQuickPay("so", p, true)}
//                     className="w-full text-left p-3 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex justify-between items-center px-4 transition-colors"
//                   >
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
//                         {p.contact_name}
//                       </p>
//                       <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
//                         {p.reference_no}
//                         <span className="text-slate-300 dark:text-slate-600 mx-1">
//                           |
//                         </span>
//                         <span className="text-red-500 font-semibold">
//                           {t("header.dueLabel")} {formatShortDate(p.due_date)}
//                         </span>
//                       </p>
//                     </div>
//                     <p className="font-bold text-slate-800 dark:text-white text-xs shrink-0">
//                       {formatRupiah(p.total)}
//                     </p>
//                   </button>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">
//                   {t("dash.noReceivables")}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* HUTANG */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[16rem] transition-colors">
//             <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-red-50/70 dark:bg-red-900/20">
//               <span className="text-red-800 dark:text-red-400 font-bold text-sm flex items-center gap-2">
//                 <AlertCircle className="w-4 h-4" /> {t("dash.payables")}
//               </span>
//               <span className="font-bold text-red-600 dark:text-red-400">
//                 {formatRupiah(d.totalHutang)}
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white dark:bg-slate-800">
//               {d.hutangList.length > 0 ? (
//                 d.hutangList.map((h) => (
//                   <button
//                     key={h.id}
//                     type="button"
//                     onClick={() => triggerQuickPay("po", h, false)}
//                     className="w-full text-left p-3 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex justify-between items-center px-4 transition-colors"
//                   >
//                     <div className="overflow-hidden pr-2">
//                       <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
//                         {h.contact_name}
//                       </p>
//                       <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
//                         {h.reference_no}
//                         <span className="text-slate-300 dark:text-slate-600 mx-1">
//                           |
//                         </span>
//                         <span className="text-red-500 font-semibold">
//                           {t("header.dueLabel")} {formatShortDate(h.due_date)}
//                         </span>
//                       </p>
//                     </div>
//                     <p className="font-bold text-slate-800 dark:text-white text-xs shrink-0">
//                       {formatRupiah(h.total)}
//                     </p>
//                   </button>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">
//                   {t("dash.noPayables")}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* STOK MENIPIS */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[16rem] transition-colors">
//             <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-amber-50/70 dark:bg-amber-900/20">
//               <span className="text-amber-800 dark:text-amber-400 font-bold text-sm flex items-center gap-2">
//                 <AlertTriangle className="w-4 h-4" /> {t("dash.lowStockAlert")}
//               </span>
//             </div>
//             <div className="overflow-y-auto custom-scrollbar flex-1 bg-white dark:bg-slate-800">
//               {d.lowStocks.length > 0 ? (
//                 d.lowStocks.map((ls) => (
//                   <div
//                     key={ls.id}
//                     className="p-3 px-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex justify-between items-center transition-colors"
//                   >
//                     <div className="overflow-hidden pr-2">
//                       <p
//                         className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate"
//                         title={ls.name}
//                       >
//                         {ls.name}
//                       </p>
//                       <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
//                         {ls.sku}
//                       </p>
//                     </div>
//                     <div className="text-right shrink-0">
//                       <p className="font-black text-rose-600 dark:text-rose-400 text-sm">
//                         {ls.total_stock ?? 0}
//                       </p>
//                       <p className="text-[9px] text-slate-400 font-bold uppercase">
//                         {t("dash.remaining")}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-4 text-center text-xs text-slate-400 font-medium">
//                   {t("dash.stockSafe")}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* BAGIAN BAWAH */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
//         {/* TOP PRODUK */}
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-colors">
//           <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//             <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
//               <Award className="w-4 h-4 text-amber-500" />{" "}
//               {t("dash.topProducts")}
//             </h3>
//           </div>
//           <div className="flex-1 bg-white dark:bg-slate-800">
//             {d.topProducts.length > 0 ? (
//               d.topProducts.map((tp, idx) => (
//                 <div
//                   key={tp.product_sku}
//                   className="p-3 px-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-3 transition-colors"
//                 >
//                   <div className="w-6 h-6 rounded bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
//                     {idx + 1}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
//                       {tp.product_name || tp.product_sku}
//                     </p>
//                     <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
//                       SKU: {tp.product_sku}
//                     </p>
//                   </div>
//                   <div className="text-right shrink-0">
//                     <p className="font-black text-slate-800 dark:text-white text-sm">
//                       {tp.total_qty.toLocaleString("id-ID")}
//                     </p>
//                     <p className="text-[9px] text-slate-400 uppercase font-bold">
//                       {t("dash.sold")}
//                     </p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-8 flex flex-col items-center justify-center text-center">
//                 <Package className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
//                 <p className="text-xs text-slate-400 font-medium">
//                   {t("dash.noSalesData")}
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* TOP KLIEN */}
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-colors">
//           <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//             <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
//               <Star className="w-4 h-4 text-yellow-500" />{" "}
//               {t("dash.topCustomers")}
//             </h3>
//           </div>
//           <div className="flex-1 bg-white dark:bg-slate-800">
//             {d.topCustomers.length > 0 ? (
//               d.topCustomers.map((tc) => (
//                 <div
//                   key={tc.contact_id}
//                   className="p-3 px-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-3 transition-colors"
//                 >
//                   <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
//                     {(tc.contact_name || "U").charAt(0).toUpperCase()}
//                   </div>
//                   <div className="flex-1 overflow-hidden">
//                     <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
//                       {tc.contact_name || t("dash.generalCustomer")}
//                     </p>
//                   </div>
//                   <div className="text-right shrink-0">
//                     <p className="font-black text-slate-800 dark:text-white text-sm">
//                       {formatRupiah(tc.total_spent)}
//                     </p>
//                     <p className="text-[9px] text-slate-400 uppercase font-bold">
//                       {t("dash.totalSpent")}
//                     </p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-8 flex flex-col items-center justify-center text-center">
//                 <Users className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
//                 <p className="text-xs text-slate-400 font-medium">
//                   {t("dash.noCustomerTx")}
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* RIWAYAT JURNAL */}
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-colors">
//           <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
//             <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
//               <List className="w-4 h-4 text-slate-600 dark:text-slate-400" />{" "}
//               {t("dash.journalHistory")}
//             </h3>
//             <Link
//               to="/journals"
//               className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
//             >
//               {t("dash.viewAll")}
//             </Link>
//           </div>
//           <div className="flex-1 relative custom-scrollbar overflow-y-auto max-h-[350px] bg-white dark:bg-slate-800">
//             <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-700" />
//             {d.recentActivities.length > 0 ? (
//               d.recentActivities.map((act, idx) => (
//                 <div
//                   key={act.id}
//                   className="p-3 px-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex gap-4 items-start relative z-10 transition-colors"
//                 >
//                   <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500 shrink-0 border-2 border-white dark:border-slate-800 shadow-sm ring-2 ring-indigo-100 dark:ring-slate-700" />
//                   <div
//                     className={`flex-1 pb-2 ${
//                       idx !== d.recentActivities.length - 1
//                         ? "border-b border-slate-100 dark:border-slate-700"
//                         : ""
//                     }`}
//                   >
//                     <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
//                       {act.description}
//                     </p>
//                     <div className="flex gap-3 mt-1 items-center">
//                       <span className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded text-[9px] font-bold font-mono">
//                         {act.reference_no}
//                       </span>
//                       <span className="text-[9px] font-medium text-slate-400 dark:text-slate-500 flex items-center gap-1">
//                         <Calendar className="w-2.5 h-2.5" />{" "}
//                         {formatShortDate(act.date, true)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="p-6 text-center text-xs text-slate-400">
//                 {t("dash.noJournal")}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* DIAGRAM LINGKARAN */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col hover:shadow-md transition-all">
//           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
//             <PieChartIcon className="w-5 h-5 text-rose-600 dark:text-rose-400" />{" "}
//             {t("dash.expenseStructure")}
//           </h3>
//           <div className="w-full h-56">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={expensePieData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={55}
//                   outerRadius={80}
//                   paddingAngle={2}
//                 >
//                   {expensePieData.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} stroke="none" />
//                   ))}
//                 </Pie>
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                   formatter={(v: unknown) =>
//                     hasExpenseData ? formatRupiah(Number(v)) : t("dash.noData")
//                   }
//                 />
//                 <Legend verticalAlign="bottom" height={36} />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <p className="text-center text-xs text-slate-400 mt-4">
//             {t("dash.expenseDesc")}
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col hover:shadow-md transition-all">
//           <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
//             <PieChartIcon className="w-5 h-5 text-teal-600 dark:text-teal-400" />{" "}
//             {t("dash.bankLiquidity")}
//           </h3>
//           <div className="w-full h-56">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={bankPieData}
//                   dataKey="value"
//                   nameKey="name"
//                   innerRadius={55}
//                   outerRadius={80}
//                   paddingAngle={2}
//                 >
//                   {bankPieData.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} stroke="none" />
//                   ))}
//                 </Pie>
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                   formatter={(v: unknown) =>
//                     hasBankData ? formatRupiah(Number(v)) : t("dash.noData")
//                   }
//                 />
//                 <Legend verticalAlign="bottom" height={36} />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <p className="text-center text-xs text-slate-400 mt-4">
//             {t("dash.bankDesc")}
//           </p>
//         </div>
//       </div>

//       {/* MODAL RINCIAN ALERT -> KLIK LANGSUNG MEMBUKA MODAL QUICK PAY GLOBAL */}
//       {activeModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setActiveModal(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className={`bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 transition-colors ${
//               activeModal === "overdue"
//                 ? "border-red-600"
//                 : activeModal === "today"
//                 ? "border-orange-500"
//                 : "border-blue-500"
//             }`}
//           >
//             <div
//               className={`flex justify-between items-center p-5 border-b ${
//                 activeModal === "overdue"
//                   ? "border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-400"
//                   : activeModal === "today"
//                   ? "border-orange-200 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400"
//                   : "border-blue-200 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400"
//               }`}
//             >
//               <h3 className="text-lg font-bold flex items-center gap-2">
//                 {activeModal === "overdue" && (
//                   <>
//                     <XOctagon className="w-5 h-5" /> {t("dash.modalOverdue")}
//                   </>
//                 )}
//                 {activeModal === "today" && (
//                   <>
//                     <AlertCircle className="w-5 h-5" /> {t("dash.modalToday")}
//                   </>
//                 )}
//                 {activeModal === "upcoming" && (
//                   <>
//                     <Clock className="w-5 h-5" /> {t("dash.modalUpcoming")}
//                   </>
//                 )}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setActiveModal(null)}
//                 className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="overflow-y-auto custom-scrollbar bg-slate-50 dark:bg-slate-900/50 flex-1">
//               {activePoList.map((po) => (
//                 <button
//                   key={`po-${po.id}`}
//                   type="button"
//                   onClick={() => triggerQuickPay("po", po, false)}
//                   className="w-full text-left block p-5 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group"
//                 >
//                   <div className="flex justify-between items-center gap-4">
//                     <div>
//                       <span className="px-2 py-1 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
//                         {t("dash.poLabel")}
//                       </span>
//                       <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-red-700 dark:group-hover:text-red-400">
//                         {po.reference_no || `PO #${po.id}`} - {po.contact_name}
//                       </h4>
//                       <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
//                         {t("header.dueLabel")}{" "}
//                         {formatShortDate(po.due_date, true)}
//                       </p>
//                     </div>
//                     <div className="text-right shrink-0">
//                       <p className="text-lg font-black text-slate-800 dark:text-white">
//                         {formatRupiah(po.total)}
//                       </p>
//                       <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
//                         {t("dash.payArrow")} &rarr;
//                       </p>
//                     </div>
//                   </div>
//                 </button>
//               ))}

//               {activeSoList.map((so) => (
//                 <button
//                   key={`so-${so.id}`}
//                   type="button"
//                   onClick={() => triggerQuickPay("so", so, true)}
//                   className="w-full text-left block p-5 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group"
//                 >
//                   <div className="flex justify-between items-center gap-4">
//                     <div>
//                       <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
//                         {t("dash.soLabel")}
//                       </span>
//                       <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400">
//                         {so.reference_no || `SO #${so.id}`} - {so.contact_name}
//                       </h4>
//                       <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
//                         {t("header.dueLabel")}{" "}
//                         {formatShortDate(so.due_date, true)}
//                       </p>
//                     </div>
//                     <div className="text-right shrink-0">
//                       <p className="text-lg font-black text-slate-800 dark:text-white">
//                         {formatRupiah(so.total)}
//                       </p>
//                       <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
//                         {t("dash.collectArrow")} &rarr;
//                       </p>
//                     </div>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/Dashboard.tsx
import { useEffect, useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import api, { extractApiError } from "../lib/api";
import { formatRupiah } from "../lib/utils";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  Calendar,
  XOctagon,
  AlertCircle,
  Clock,
  TrendingUp,
  ShoppingBag,
  ShoppingCart,
  FileText,
  Archive,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  DollarSign,
  Activity,
  AlertTriangle,
  Award,
  Package,
  Star,
  Users,
  List,
  PieChart as PieChartIcon,
  X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type AlertRow = {
  id: number;
  reference_no: string;
  contact_name: string;
  due_date: string;
  total: number;
};

type BankDetail = {
  name: string;
  code: string;
  balance: number;
};

type LowStockRow = {
  id: number;
  name: string;
  sku: string;
  total_stock: number;
};

type TopProductRow = {
  product_sku: string;
  product_name: string;
  total_qty: number;
};

type TopCustomerRow = {
  contact_id: number;
  contact_name: string;
  total_spent: number;
};

type RecentActivityRow = {
  id: number;
  reference_no: string;
  description: string;
  date: string;
};

type DashboardData = {
  pendapatanBulanIni: number;
  pengeluaranBulanIni: number;
  pembelianBulanIni: number;
  biayaBulanIni: number;
  labaBersih: number;
  totalKasBank: number;
  rekeningDetails: BankDetail[];
  piutangList: AlertRow[];
  totalPiutang: number;
  hutangList: AlertRow[];
  totalHutang: number;
  chartLabels: string[];
  chartInflows: number[];
  chartOutflows: number[];
  poOverdue: AlertRow[];
  poToday: AlertRow[];
  poUpcoming: AlertRow[];
  soOverdue: AlertRow[];
  soToday: AlertRow[];
  soUpcoming: AlertRow[];
  totalOverdue: number;
  totalToday: number;
  totalUpcoming: number;
  totalAlerts: number;
  topProducts: TopProductRow[];
  recentActivities: RecentActivityRow[];
  profitMargin: number;
  targetPenjualan: number;
  persentaseTarget: number;
  lowStocks: LowStockRow[];
  topCustomers: TopCustomerRow[];
};

const BANK_COLORS = [
  "#0ea5e9",
  "#10b981",
  "#8b5cf6",
  "#f59e0b",
  "#ec4899",
  "#64748b",
];

const CACHE_KEY = "bmp_dashboard_cache_v2";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 menit (tetap revalidate di background)

function readCachedDashboard(): DashboardData | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: DashboardData };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedDashboard(data: DashboardData) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Abaikan jika storage penuh
  }
}

export default function Dashboard() {
  const { locale, t } = useLanguage();
  const [data, setData] = useState<DashboardData | null>(() =>
    readCachedDashboard()
  );
  const [loading, setLoading] = useState<boolean>(() => !readCachedDashboard());
  const [downloadingIcs, setDownloadingIcs] = useState(false);
  const [activeModal, setActiveModal] = useState<
    "overdue" | "today" | "upcoming" | null
  >(null);

  const dateLocale = locale === "id" ? "id-ID" : "en-GB";

  const formatShortDate = (dateStr: string, withYear = false) => {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(dateLocale, {
      day: "2-digit",
      month: "short",
      ...(withYear ? { year: "numeric" } : {}),
    });
  };

  const fetchDashboard = useCallback(async (forceRefresh = false) => {
    try {
      const res = await api.get("/dashboard", {
        params: forceRefresh ? { refresh: 1 } : undefined,
      });
      const freshData: DashboardData | null = res.data?.data ?? res.data ?? null;
      if (freshData) {
        setData(freshData);
        writeCachedDashboard(freshData);
      }
    } catch (err) {
      console.error("Gagal memuat data dashboard:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard(false);
    const handleUpdated = () => fetchDashboard(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchDashboard]);

  // Download file .ics langsung dari API backend
  const handleDownloadIcs = async () => {
    setDownloadingIcs(true);
    try {
      const res = await api.get("/calendar/feed.ics", { responseType: "blob" });
      const blob = new Blob([res.data], {
        type: "text/calendar;charset=utf-8",
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "jadwal_tagihan_bmp.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      window.alert(extractApiError(err, "Gagal mengunduh file kalender ICS."));
    } finally {
      setDownloadingIcs(false);
    }
  };

  // Trigger Modal Quick Pay Global milik Header.tsx
  const triggerQuickPay = (
    type: "po" | "so",
    item: AlertRow,
    isSales: boolean
  ) => {
    setActiveModal(null);
    window.dispatchEvent(
      new CustomEvent("open-quick-pay", {
        detail: {
          type,
          id: item.id,
          ref: item.reference_no || `${type.toUpperCase()} #${item.id}`,
          amount: item.total,
          isSales,
        },
      })
    );
  };

  const currentMonthYear = useMemo(
    () =>
      new Date().toLocaleDateString(dateLocale, {
        month: "long",
        year: "numeric",
      }),
    [dateLocale]
  );

  // --- SKELETON LOADING (Hanya tampil saat pertama kali belum ada cache) ---
  if (loading && !data) {
    return (
      <div className="space-y-6 pb-10 animate-pulse">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
          </div>
          <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-52" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>

        <div className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="space-y-6">
            <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
      </div>
    );
  }

  const d: DashboardData = data || {
    pendapatanBulanIni: 0,
    pengeluaranBulanIni: 0,
    pembelianBulanIni: 0,
    biayaBulanIni: 0,
    labaBersih: 0,
    totalKasBank: 0,
    rekeningDetails: [],
    piutangList: [],
    totalPiutang: 0,
    hutangList: [],
    totalHutang: 0,
    chartLabels: [],
    chartInflows: [],
    chartOutflows: [],
    poOverdue: [],
    poToday: [],
    poUpcoming: [],
    soOverdue: [],
    soToday: [],
    soUpcoming: [],
    totalOverdue: 0,
    totalToday: 0,
    totalUpcoming: 0,
    totalAlerts: 0,
    topProducts: [],
    recentActivities: [],
    profitMargin: 0,
    targetPenjualan: 250000000,
    persentaseTarget: 0,
    lowStocks: [],
    topCustomers: [],
  };

  const cashInKey = t("dash.cashIn");
  const cashOutKey = t("dash.cashOut");
  const cashFlowData = d.chartLabels.map((label, idx) => ({
    name: label,
    [cashInKey]: d.chartInflows[idx] || 0,
    [cashOutKey]: d.chartOutflows[idx] || 0,
  }));

  const hasExpenseData = d.pembelianBulanIni > 0 || d.biayaBulanIni > 0;
  const expensePieData = hasExpenseData
    ? [
        { name: t("dash.poGoods"), value: d.pembelianBulanIni, color: "#f97316" },
        { name: t("dash.opExpense"), value: d.biayaBulanIni, color: "#e11d48" },
      ]
    : [{ name: t("dash.noExpenseMonth"), value: 1, color: "#64748b" }];

  const hasBankData = d.rekeningDetails.length > 0;
  const bankPieData = hasBankData
    ? d.rekeningDetails.map((b, i) => ({
        name: b.name,
        value: Math.max(0, b.balance),
        color: BANK_COLORS[i % BANK_COLORS.length],
      }))
    : [{ name: t("dash.noBalance"), value: 1, color: "#64748b" }];

  const activePoList =
    activeModal === "overdue"
      ? d.poOverdue
      : activeModal === "today"
      ? d.poToday
      : d.poUpcoming;
  const activeSoList =
    activeModal === "overdue"
      ? d.soOverdue
      : activeModal === "today"
      ? d.soToday
      : d.soUpcoming;

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* ALERT 1: OVERDUE */}
      {d.totalOverdue > 0 && (
        <div
          onClick={() => setActiveModal("overdue")}
          className="cursor-pointer bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-red-100 dark:hover:bg-red-900/40 transition-all relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 dark:opacity-5 pointer-events-none">
            <Calendar className="w-32 h-32 -mr-6 -mt-6 text-red-600" />
          </div>
          <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-full text-red-600 dark:text-red-400 shrink-0 relative z-10">
            <XOctagon className="w-6 h-6" />
          </div>
          <div className="flex-1 relative z-10">
            <h4 className="font-bold text-red-800 dark:text-red-400 text-lg">
              {t("dash.alertOverdueTitle", { count: d.totalOverdue })}
            </h4>
            <p className="text-sm text-red-700 dark:text-red-300 mt-1 font-medium flex items-center gap-1 flex-wrap">
              {t("dash.alertOverdueDesc")}{" "}
              <span className="bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t("dash.icsLink")}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* ALERT 2: TODAY */}
      {d.totalToday > 0 && (
        <div
          onClick={() => setActiveModal("today")}
          className="cursor-pointer bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/30 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-all relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 dark:opacity-5 pointer-events-none">
            <Calendar className="w-32 h-32 -mr-6 -mt-6 text-orange-600" />
          </div>
          <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-full text-orange-600 dark:text-orange-400 shrink-0 relative z-10">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1 relative z-10">
            <h4 className="font-bold text-orange-800 dark:text-orange-400 text-lg">
              {t("dash.alertTodayTitle", { count: d.totalToday })}
            </h4>
            <p className="text-sm text-orange-700 dark:text-orange-300 mt-1 font-medium flex items-center gap-1 flex-wrap">
              {t("dash.alertTodayPrefix")}{" "}
              <span className="bg-orange-200 dark:bg-orange-900/50 text-orange-800 dark:text-orange-300 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t("dash.icsCalendar")}
              </span>
              {t("dash.alertTodaySuffix")}
            </p>
          </div>
        </div>
      )}

      {/* ALERT 3: UPCOMING (H-7) */}
      {d.totalUpcoming > 0 && (
        <div
          onClick={() => setActiveModal("upcoming")}
          className="cursor-pointer bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/30 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 dark:opacity-5 pointer-events-none">
            <Calendar className="w-32 h-32 -mr-6 -mt-6 text-blue-600" />
          </div>
          <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-600 dark:text-blue-400 shrink-0 relative z-10">
            <Clock className="w-6 h-6" />
          </div>
          <div className="flex-1 relative z-10">
            <h4 className="font-bold text-blue-800 dark:text-blue-400 text-lg">
              {t("dash.alertUpcomingTitle", { count: d.totalUpcoming })}
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1 font-medium flex items-center gap-1 flex-wrap">
              {t("dash.alertUpcomingPrefix")}{" "}
              <span className="bg-blue-200 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t("dash.icsSubscribe")}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* HEADER DASHBOARD */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors">
            {t("dash.title")}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("dash.subtitle", { month: currentMonthYear })}
          </p>
        </div>

        <button
          type="button"
          disabled={downloadingIcs}
          onClick={handleDownloadIcs}
          className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />{" "}
          {downloadingIcs ? "Mengunduh ICS..." : t("dash.getIcs")}
        </button>
      </div>

      {/* KPI PROGRESS BAR & PROFIT MARGIN */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-2">
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 flex flex-col justify-center transition-colors">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {t("dash.salesTarget")}
              </p>
              <h4 className="text-lg font-black text-slate-800 dark:text-white mt-1">
                {formatRupiah(d.pendapatanBulanIni)}{" "}
                <span className="text-sm font-medium text-slate-400">
                  / {formatRupiah(d.targetPenjualan)}
                </span>
              </h4>
            </div>
            <span className="text-xl font-black text-blue-600 dark:text-blue-400">
              {d.persentaseTarget}%
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3.5 mb-1 overflow-hidden border border-slate-200 dark:border-slate-600">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3.5 rounded-full transition-all duration-500 ease-out relative"
              style={{ width: `${d.persentaseTarget}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 dark:from-slate-700 dark:to-slate-800 rounded-xl shadow-sm border border-indigo-700 dark:border-slate-600 p-5 flex flex-col justify-center text-white relative overflow-hidden transition-colors">
          <TrendingUp className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          <p className="text-xs font-bold text-indigo-200 dark:text-slate-400 uppercase tracking-wider mb-1 relative z-10">
            {t("dash.netProfitMargin")}
          </p>
          <div className="flex items-end gap-2 relative z-10">
            <h3 className="text-4xl font-black text-white">
              {d.profitMargin}
              <span className="text-2xl">%</span>
            </h3>
          </div>
          <p className="text-[10px] text-indigo-100 dark:text-slate-400 mt-2 relative z-10 font-medium">
            {t("dash.healthyRatio")}
          </p>
        </div>
      </div>

      {/* AKSES CEPAT */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 mb-2 transition-colors">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
          {t("dash.quickActions")}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link
            to="/sales/order"
            className="bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-indigo-100 dark:border-indigo-900/30 shadow-sm hover:shadow"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs font-bold text-center">
              {t("dash.createSO")}
            </span>
          </Link>
          <Link
            to="/purchase/order"
            className="bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/40 text-orange-700 dark:text-orange-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-orange-100 dark:border-orange-900/30 shadow-sm hover:shadow"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-xs font-bold text-center">
              {t("dash.createPO")}
            </span>
          </Link>
          <Link
            to="/expenses"
            className="bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-emerald-100 dark:border-emerald-900/30 shadow-sm hover:shadow"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs font-bold text-center">
              {t("dash.recordExpense")}
            </span>
          </Link>
          <Link
            to="/inventory"
            className="bg-teal-50 dark:bg-teal-900/20 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-teal-700 dark:text-teal-400 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-teal-100 dark:border-teal-900/30 shadow-sm hover:shadow"
          >
            <Archive className="w-5 h-5" />
            <span className="text-xs font-bold text-center">
              {t("dash.stockMutation")}
            </span>
          </Link>
        </div>
      </div>

      {/* KARTU RINGKASAN ATAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden transition-colors">
          <div className="absolute -right-4 -top-4 opacity-5">
            <ArrowUpRight className="w-32 h-32 text-slate-800 dark:text-white" />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-2 relative z-10">
            {t("dash.totalRevenue")}
          </p>
          <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 relative z-10">
            {formatRupiah(d.pendapatanBulanIni)}
          </h3>
          <p className="text-xs text-slate-400 mt-2 relative z-10">
            {t("dash.salesThisMonth")}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden transition-colors">
          <div className="absolute -right-4 -top-4 opacity-5">
            <ArrowDownRight className="w-32 h-32 text-slate-800 dark:text-white" />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-2 relative z-10">
            {t("dash.totalExpense")}
          </p>
          <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 relative z-10">
            {formatRupiah(d.pengeluaranBulanIni)}
          </h3>
          <p className="text-xs text-slate-400 mt-2 relative z-10">
            {t("dash.purchaseAndOp")}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mb-2">
            {t("dash.estNetProfit")}
          </p>
          <h3
            className={`text-2xl font-bold ${
              d.labaBersih >= 0
                ? "text-blue-600 dark:text-blue-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {formatRupiah(d.labaBersih)}
          </h3>
          <p className="text-xs text-slate-400 mt-2">
            {t("dash.currentPeriod")}
          </p>
        </div>

        <div className="p-6 rounded-xl shadow-sm border border-slate-800 dark:border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-700 dark:to-slate-800 text-white relative overflow-hidden transition-colors">
          <div className="absolute -right-6 -bottom-6 opacity-10">
            <Shield className="w-40 h-40" />
          </div>
          <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2 relative z-10">
            <DollarSign className="w-4 h-4" /> {t("dash.cashBankBalance")}
          </p>
          <h3 className="text-2xl font-bold text-white relative z-10">
            {formatRupiah(d.totalKasBank)}
          </h3>
          <p className="text-xs text-slate-400 mt-2 relative z-10">
            {t("dash.activeLiquid")}
          </p>
        </div>
      </div>

      {/* BAGIAN TENGAH: GRAFIK ARUS KAS & SIDE CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col transition-colors">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800 dark:text-white">
            <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
            {t("dash.cashFlow6M")}
          </h3>
          <div className="relative w-full h-72 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={cashFlowData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#94a3b8"
                  opacity={0.2}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickFormatter={(v) =>
                    v >= 1000000 ? `Rp ${v / 1000000}M` : formatRupiah(v)
                  }
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                  formatter={(v: unknown) => formatRupiah(Number(v))}
                />
                <Legend iconType="circle" />
                <Bar
                  dataKey={cashInKey}
                  fill="#22c55e"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={35}
                  animationDuration={250}
                />
                <Bar
                  dataKey={cashOutKey}
                  fill="#ef4444"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={35}
                  animationDuration={250}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SISI KANAN */}
        <div className="space-y-6">
          {/* PIUTANG */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[16rem] transition-colors">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-blue-50/70 dark:bg-blue-900/20">
              <span className="text-blue-800 dark:text-blue-400 font-bold text-sm flex items-center gap-2">
                <FileText className="w-4 h-4" /> {t("dash.receivables")}
              </span>
              <span className="font-bold text-blue-700 dark:text-blue-400">
                {formatRupiah(d.totalPiutang)}
              </span>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 bg-white dark:bg-slate-800">
              {d.piutangList.length > 0 ? (
                d.piutangList.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => triggerQuickPay("so", p, true)}
                    className="w-full text-left p-3 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex justify-between items-center px-4 transition-colors"
                  >
                    <div className="overflow-hidden pr-2">
                      <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
                        {p.contact_name}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                        {p.reference_no}
                        <span className="text-slate-300 dark:text-slate-600 mx-1">
                          |
                        </span>
                        <span className="text-red-500 font-semibold">
                          {t("header.dueLabel")} {formatShortDate(p.due_date)}
                        </span>
                      </p>
                    </div>
                    <p className="font-bold text-slate-800 dark:text-white text-xs shrink-0">
                      {formatRupiah(p.total)}
                    </p>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">
                  {t("dash.noReceivables")}
                </div>
              )}
            </div>
          </div>

          {/* HUTANG */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[16rem] transition-colors">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-red-50/70 dark:bg-red-900/20">
              <span className="text-red-800 dark:text-red-400 font-bold text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> {t("dash.payables")}
              </span>
              <span className="font-bold text-red-600 dark:text-red-400">
                {formatRupiah(d.totalHutang)}
              </span>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 bg-white dark:bg-slate-800">
              {d.hutangList.length > 0 ? (
                d.hutangList.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => triggerQuickPay("po", h, false)}
                    className="w-full text-left p-3 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex justify-between items-center px-4 transition-colors"
                  >
                    <div className="overflow-hidden pr-2">
                      <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
                        {h.contact_name}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                        {h.reference_no}
                        <span className="text-slate-300 dark:text-slate-600 mx-1">
                          |
                        </span>
                        <span className="text-red-500 font-semibold">
                          {t("header.dueLabel")} {formatShortDate(h.due_date)}
                        </span>
                      </p>
                    </div>
                    <p className="font-bold text-slate-800 dark:text-white text-xs shrink-0">
                      {formatRupiah(h.total)}
                    </p>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">
                  {t("dash.noPayables")}
                </div>
              )}
            </div>
          </div>

          {/* STOK MENIPIS */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col max-h-[16rem] transition-colors">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-amber-50/70 dark:bg-amber-900/20">
              <span className="text-amber-800 dark:text-amber-400 font-bold text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> {t("dash.lowStockAlert")}
              </span>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 bg-white dark:bg-slate-800">
              {d.lowStocks.length > 0 ? (
                d.lowStocks.map((ls) => (
                  <div
                    key={ls.id}
                    className="p-3 px-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex justify-between items-center transition-colors"
                  >
                    <div className="overflow-hidden pr-2">
                      <p
                        className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate"
                        title={ls.name}
                      >
                        {ls.name}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                        {ls.sku}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-rose-600 dark:text-rose-400 text-sm">
                        {ls.total_stock ?? 0}
                      </p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">
                        {t("dash.remaining")}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">
                  {t("dash.stockSafe")}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BAGIAN BAWAH */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* TOP PRODUK */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
              <Award className="w-4 h-4 text-amber-500" />{" "}
              {t("dash.topProducts")}
            </h3>
          </div>
          <div className="flex-1 bg-white dark:bg-slate-800">
            {d.topProducts.length > 0 ? (
              d.topProducts.map((tp, idx) => (
                <div
                  key={tp.product_sku}
                  className="p-3 px-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-3 transition-colors"
                >
                  <div className="w-6 h-6 rounded bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
                    {idx + 1}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
                      {tp.product_name || tp.product_sku}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                      SKU: {tp.product_sku}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-slate-800 dark:text-white text-sm">
                      {tp.total_qty.toLocaleString("id-ID")}
                    </p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">
                      {t("dash.sold")}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 flex flex-col items-center justify-center text-center">
                <Package className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
                <p className="text-xs text-slate-400 font-medium">
                  {t("dash.noSalesData")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* TOP KLIEN */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 text-yellow-500" />{" "}
              {t("dash.topCustomers")}
            </h3>
          </div>
          <div className="flex-1 bg-white dark:bg-slate-800">
            {d.topCustomers.length > 0 ? (
              d.topCustomers.map((tc) => (
                <div
                  key={tc.contact_id}
                  className="p-3 px-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-3 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    {(tc.contact_name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-semibold text-slate-700 dark:text-slate-200 text-xs truncate">
                      {tc.contact_name || t("dash.generalCustomer")}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-slate-800 dark:text-white text-sm">
                      {formatRupiah(tc.total_spent)}
                    </p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">
                      {t("dash.totalSpent")}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 flex flex-col items-center justify-center text-center">
                <Users className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
                <p className="text-xs text-slate-400 font-medium">
                  {t("dash.noCustomerTx")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIWAYAT JURNAL */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
              <List className="w-4 h-4 text-slate-600 dark:text-slate-400" />{" "}
              {t("dash.journalHistory")}
            </h3>
            <Link
              to="/journals"
              className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {t("dash.viewAll")}
            </Link>
          </div>
          <div className="flex-1 relative custom-scrollbar overflow-y-auto max-h-[350px] bg-white dark:bg-slate-800">
            <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-slate-700" />
            {d.recentActivities.length > 0 ? (
              d.recentActivities.map((act, idx) => (
                <div
                  key={act.id}
                  className="p-3 px-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex gap-4 items-start relative z-10 transition-colors"
                >
                  <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500 shrink-0 border-2 border-white dark:border-slate-800 shadow-sm ring-2 ring-indigo-100 dark:ring-slate-700" />
                  <div
                    className={`flex-1 pb-2 ${
                      idx !== d.recentActivities.length - 1
                        ? "border-b border-slate-100 dark:border-slate-700"
                        : ""
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                      {act.description}
                    </p>
                    <div className="flex gap-3 mt-1 items-center">
                      <span className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded text-[9px] font-bold font-mono">
                        {act.reference_no}
                      </span>
                      <span className="text-[9px] font-medium text-slate-400 dark:text-slate-500 flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" />{" "}
                        {formatShortDate(act.date, true)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-slate-400">
                {t("dash.noJournal")}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DIAGRAM LINGKARAN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col hover:shadow-md transition-all">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
            <PieChartIcon className="w-5 h-5 text-rose-600 dark:text-rose-400" />{" "}
            {t("dash.expenseStructure")}
          </h3>
          <div className="w-full h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expensePieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                  animationDuration={250}
                >
                  {expensePieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                  formatter={(v: unknown) =>
                    hasExpenseData ? formatRupiah(Number(v)) : t("dash.noData")
                  }
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">
            {t("dash.expenseDesc")}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col hover:shadow-md transition-all">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
            <PieChartIcon className="w-5 h-5 text-teal-600 dark:text-teal-400" />{" "}
            {t("dash.bankLiquidity")}
          </h3>
          <div className="w-full h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bankPieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                  animationDuration={250}
                >
                  {bankPieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                  formatter={(v: unknown) =>
                    hasBankData ? formatRupiah(Number(v)) : t("dash.noData")
                  }
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">
            {t("dash.bankDesc")}
          </p>
        </div>
      </div>

      {/* MODAL RINCIAN ALERT -> KLIK LANGSUNG MEMBUKA MODAL QUICK PAY GLOBAL */}
      {activeModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 transition-colors ${
              activeModal === "overdue"
                ? "border-red-600"
                : activeModal === "today"
                ? "border-orange-500"
                : "border-blue-500"
            }`}
          >
            <div
              className={`flex justify-between items-center p-5 border-b ${
                activeModal === "overdue"
                  ? "border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-400"
                  : activeModal === "today"
                  ? "border-orange-200 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-400"
                  : "border-blue-200 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400"
              }`}
            >
              <h3 className="text-lg font-bold flex items-center gap-2">
                {activeModal === "overdue" && (
                  <>
                    <XOctagon className="w-5 h-5" /> {t("dash.modalOverdue")}
                  </>
                )}
                {activeModal === "today" && (
                  <>
                    <AlertCircle className="w-5 h-5" /> {t("dash.modalToday")}
                  </>
                )}
                {activeModal === "upcoming" && (
                  <>
                    <Clock className="w-5 h-5" /> {t("dash.modalUpcoming")}
                  </>
                )}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 bg-white dark:bg-slate-700 rounded-full p-1 shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto custom-scrollbar bg-slate-50 dark:bg-slate-900/50 flex-1">
              {activePoList.map((po) => (
                <button
                  key={`po-${po.id}`}
                  type="button"
                  onClick={() => triggerQuickPay("po", po, false)}
                  className="w-full text-left block p-5 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group"
                >
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <span className="px-2 py-1 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                        {t("dash.poLabel")}
                      </span>
                      <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-red-700 dark:group-hover:text-red-400">
                        {po.reference_no || `PO #${po.id}`} - {po.contact_name}
                      </h4>
                      <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
                        {t("header.dueLabel")}{" "}
                        {formatShortDate(po.due_date, true)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-black text-slate-800 dark:text-white">
                        {formatRupiah(po.total)}
                      </p>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
                        {t("dash.payArrow")} &rarr;
                      </p>
                    </div>
                  </div>
                </button>
              ))}

              {activeSoList.map((so) => (
                <button
                  key={`so-${so.id}`}
                  type="button"
                  onClick={() => triggerQuickPay("so", so, true)}
                  className="w-full text-left block p-5 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group"
                >
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                        {t("dash.soLabel")}
                      </span>
                      <h4 className="text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400">
                        {so.reference_no || `SO #${so.id}`} - {so.contact_name}
                      </h4>
                      <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
                        {t("header.dueLabel")}{" "}
                        {formatShortDate(so.due_date, true)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-black text-slate-800 dark:text-white">
                        {formatRupiah(so.total)}
                      </p>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-1">
                        {t("dash.collectArrow")} &rarr;
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}