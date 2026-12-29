// // src/pages/FinancialReports.tsx
// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { LineChart, BarChart3, Scale } from "lucide-react";

// type AccountBalance = { code: string; name: string; type: string; balance: number; };

// export default function FinancialReportPage() {
//   const location = useLocation();
//   const isProfitLoss = location.pathname.includes("profit-loss");

//   const [accounts, setAccounts] = useState<AccountBalance[]>([]);
//   const [netProfit, setNetProfit] = useState<number>(0);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const fetchReport = async () => {
//       setIsLoading(true);
//       try {
//         const res = await api.get('/reports');
//         setAccounts(res.data.data || []);
//         setNetProfit(res.data.net_profit || 0);
//       } catch (error) {
//         console.error("Gagal mengambil laporan:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchReport();
//   }, []);

//   // Filter Akun
//   const revenues = accounts.filter(a => a.type === "Pendapatan");
//   const cogs = accounts.filter(a => a.type === "HPP");
//   const expenses = accounts.filter(a => a.type === "Beban");

//   const assets = accounts.filter(a => a.type === "Harta");
//   const liabilities = accounts.filter(a => a.type === "Kewajiban");
//   const equities = accounts.filter(a => a.type === "Modal");

//   const totalRevenues = revenues.reduce((s, a) => s + a.balance, 0);
//   const totalCogs = cogs.reduce((s, a) => s + a.balance, 0);
//   const totalExpenses = expenses.reduce((s, a) => s + a.balance, 0);
//   const grossProfit = totalRevenues - totalCogs;

//   const totalAssets = assets.reduce((s, a) => s + a.balance, 0);
//   const totalLiabilities = liabilities.reduce((s, a) => s + a.balance, 0);
//   const totalEquities = equities.reduce((s, a) => s + a.balance, 0);
//   const liabilitiesAndEquity = totalLiabilities + totalEquities + netProfit;

//   if (isLoading) return <div className="p-10 text-center text-slate-500">Menyusun laporan keuangan...</div>;

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             {isProfitLoss ? <BarChart3 className="text-blue-600" size={28} /> : <Scale className="text-emerald-600" size={28} />}
//             {isProfitLoss ? "Laporan Laba Rugi" : "Neraca Keuangan (Balance Sheet)"}
//           </h1>
//           <p className="text-slate-500 mt-1">PT Berlian Mandiri Perkasa</p>
//         </div>
//       </div>

//       {isProfitLoss ? (
//         /* --- TAMPILAN LABA RUGI --- */
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
//           <div className="space-y-6">
//             {/* PENDAPATAN */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b pb-2 mb-3">Pendapatan</h3>
//               {revenues.map(a => (
//                 <div key={a.code} className="flex justify-between py-1.5 text-sm">
//                   <span className="text-slate-600">[{a.code}] {a.name}</span>
//                   <span className="font-medium text-slate-800">{formatRupiah(a.balance)}</span>
//                 </div>
//               ))}
//               <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <span>Total Pendapatan</span><span className="text-blue-700">{formatRupiah(totalRevenues)}</span>
//               </div>
//             </div>

//             {/* HPP */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b pb-2 mb-3">Harga Pokok Penjualan (HPP)</h3>
//               {cogs.map(a => (
//                 <div key={a.code} className="flex justify-between py-1.5 text-sm">
//                   <span className="text-slate-600">[{a.code}] {a.name}</span>
//                   <span className="font-medium text-slate-800">{formatRupiah(a.balance)}</span>
//                 </div>
//               ))}
//               <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <span>Total HPP</span><span className="text-orange-700">{formatRupiah(totalCogs)}</span>
//               </div>
//             </div>

//             <div className="flex justify-between py-3 border-y-2 border-slate-800 font-bold text-lg">
//               <span>LABA KOTOR</span><span>{formatRupiah(grossProfit)}</span>
//             </div>

//             {/* BEBAN OPERASIONAL */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b pb-2 mb-3">Beban Operasional</h3>
//               {expenses.map(a => (
//                 <div key={a.code} className="flex justify-between py-1.5 text-sm">
//                   <span className="text-slate-600">[{a.code}] {a.name}</span>
//                   <span className="font-medium text-slate-800">{formatRupiah(a.balance)}</span>
//                 </div>
//               ))}
//               <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <span>Total Beban</span><span className="text-red-700">{formatRupiah(totalExpenses)}</span>
//               </div>
//             </div>

//             {/* LABA BERSIH */}
//             <div className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${netProfit >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
//               <span>LABA (RUGI) BERSIH</span><span>{formatRupiah(netProfit)}</span>
//             </div>
//           </div>
//         </div>
//       ) : (
//         /* --- TAMPILAN NERACA --- */
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
//           {/* KOLOM AKTIVA (HARTA) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
//             <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4">AKTIVA (Harta)</h3>
//             <div className="space-y-2 mb-6 min-h-[300px]">
//               {assets.map(a => (
//                 <div key={a.code} className="flex justify-between py-1.5 text-sm">
//                   <span className="text-slate-600">[{a.code}] {a.name}</span>
//                   <span className="font-medium text-slate-800">{formatRupiah(a.balance)}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b">
//               <span>TOTAL AKTIVA</span><span className="text-emerald-700">{formatRupiah(totalAssets)}</span>
//             </div>
//           </div>

//           {/* KOLOM PASIVA (KEWAJIBAN & MODAL) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
//             <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4">PASIVA (Kewajiban & Modal)</h3>

//             <div className="flex-1 space-y-6">
//               <div>
//                 <h4 className="font-bold text-slate-700 mb-2 border-b pb-1">Kewajiban (Utang)</h4>
//                 {liabilities.map(a => (
//                   <div key={a.code} className="flex justify-between py-1.5 text-sm">
//                     <span className="text-slate-600">[{a.code}] {a.name}</span>
//                     <span className="font-medium text-slate-800">{formatRupiah(a.balance)}</span>
//                   </div>
//                 ))}
//               </div>

//               <div>
//                 <h4 className="font-bold text-slate-700 mb-2 border-b pb-1">Modal Ekuitas</h4>
//                 {equities.map(a => (
//                   <div key={a.code} className="flex justify-between py-1.5 text-sm">
//                     <span className="text-slate-600">[{a.code}] {a.name}</span>
//                     <span className="font-medium text-slate-800">{formatRupiah(a.balance)}</span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700">
//                   <span>Laba Berjalan (Tahun Ini)</span>
//                   <span>{formatRupiah(netProfit)}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-6">
//               <span>TOTAL PASIVA</span><span className={totalAssets === liabilitiesAndEquity ? "text-emerald-700" : "text-red-600"}>
//                 {formatRupiah(liabilitiesAndEquity)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FinancialReportPage.tsx
// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import api from "../lib/axios";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Search,
//   TrendingUp,
//   Package,
//   X,
// } from "lucide-react";

// type AccountBalance = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type ReportDetailItem = {
//   id: number;
//   journal_id: number;
//   date: string;
//   description: string;
//   reference_no: string;
//   account_code: string;
//   account_name: string;
//   debit: number;
//   credit: number;
// };

// const formatRp = (v: number): string => {
//   const num = Number(v || 0);
//   const formatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
//   return num < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
// };

// // Format akuntansi dengan tanda kurung untuk angka negatif: (Rp 1.000.000)
// const formatAccountingRp = (v: number): string => {
//   const num = Number(v || 0);
//   const formatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
//   return num < 0 ? `(Rp ${formatted})` : `Rp ${formatted}`;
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

// export default function FinancialReportPage() {
//   const location = useLocation();
//   const queryType = new URLSearchParams(location.search).get("type");

//   const isBalanceSheet =
//     location.pathname.includes("balance-sheet") ||
//     queryType === "balance-sheet";
//   const isCashFlow =
//     location.pathname.includes("cash-flow") || queryType === "cash-flow";
//   const isProfitLoss = !isBalanceSheet && !isCashFlow;

//   const [accounts, setAccounts] = useState<AccountBalance[]>([]);
//   const [netProfit, setNetProfit] = useState<number>(0);
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>({
//     operating_in: 0,
//     operating_out: 0,
//     investing_in: 0,
//     investing_out: 0,
//     financing_in: 0,
//     financing_out: 0,
//   });
//   const [detailPendapatan, setDetailPendapatan] = useState<ReportDetailItem[]>(
//     []
//   );
//   const [detailHPP, setDetailHPP] = useState<ReportDetailItem[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);

//   // State Modal Detail Rincian Pendapatan & HPP
//   const [showModalPendapatan, setShowModalPendapatan] = useState(false);
//   const [showModalHPP, setShowModalHPP] = useState(false);

//   useEffect(() => {
//     const fetchReport = async () => {
//       setIsLoading(true);
//       setErrorMsg(null);
//       try {
//         const res = await api.get("/reports");
//         setAccounts(res.data.data || []);
//         setNetProfit(Number(res.data.net_profit || 0));
//         setCashFlowData(
//           res.data.cash_flow || {
//             operating_in: 0,
//             operating_out: 0,
//             investing_in: 0,
//             investing_out: 0,
//             financing_in: 0,
//             financing_out: 0,
//           }
//         );
//         setDetailPendapatan(res.data.detail_pendapatan || []);
//         setDetailHPP(res.data.detail_hpp || []);
//       } catch (error) {
//         console.error("Gagal mengambil laporan:", error);
//         setErrorMsg("Gagal memuat data laporan keuangan dari server.");
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchReport();
//   }, [location.pathname, location.search]);

//   // Pengelompokan Akun Laba Rugi & Neraca
//   const revenues = accounts.filter((a) => a.type === "Pendapatan");
//   const cogs = accounts.filter((a) => a.type === "HPP");
//   const expenses = accounts.filter((a) => a.type === "Beban");

//   const assets = accounts.filter((a) => a.type === "Harta");
//   const liabilities = accounts.filter((a) => a.type === "Kewajiban");
//   const equities = accounts.filter((a) => a.type === "Modal");

//   const totalRevenues = revenues.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const totalCogs = cogs.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const totalExpenses = expenses.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const grossProfit = totalRevenues - totalCogs;

//   const totalAssets = assets.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const totalLiabilities = liabilities.reduce(
//     (s, a) => s + Number(a.balance || 0),
//     0
//   );
//   const totalEquities = equities.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const liabilitiesAndEquity = totalLiabilities + totalEquities + netProfit;
//   const isBalanced = Math.abs(totalAssets - liabilitiesAndEquity) < 0.01;

//   // Kalkulasi Arus Kas (Cash Flow)
//   const netOperating =
//     Number(cashFlowData.operating_in || 0) -
//     Number(cashFlowData.operating_out || 0);
//   const netInvesting =
//     Number(cashFlowData.investing_in || 0) -
//     Number(cashFlowData.investing_out || 0);
//   const netFinancing =
//     Number(cashFlowData.financing_in || 0) -
//     Number(cashFlowData.financing_out || 0);
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   if (isLoading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Menyusun laporan keuangan...
//       </div>
//     );
//   }

//   if (errorMsg) {
//     return (
//       <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-xl">
//         {errorMsg}
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 w-8 h-8" /> Laporan Laba
//                 Rugi
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 w-8 h-8" /> Neraca
//                 Keuangan (Balance Sheet)
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 w-8 h-8" /> Laporan Arus
//                 Kas (Cash Flow)
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 mt-1">PT Berlian Mandiri Perkasa</p>
//         </div>
//       </div>

//       {/* ==============================
//           1. TAMPILAN LABA RUGI
//          ============================== */}
//       {isProfitLoss && (
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
//           <div className="space-y-6">
//             {/* PENDAPATAN */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 Pendapatan
//               </h3>
//               {revenues.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//               <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <div className="flex items-center gap-2 text-slate-800">
//                   <span>Total Pendapatan</span>
//                   <button
//                     type="button"
//                     onClick={() => setShowModalPendapatan(true)}
//                     className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
//                   >
//                     <Search className="w-3 h-3" /> Detail
//                   </button>
//                 </div>
//                 <span className="text-blue-700">{formatRp(totalRevenues)}</span>
//               </div>
//             </div>

//             {/* HPP */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 Harga Pokok Penjualan (HPP)
//               </h3>
//               {cogs.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//               <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <div className="flex items-center gap-2 text-slate-800">
//                   <span>Total HPP</span>
//                   <button
//                     type="button"
//                     onClick={() => setShowModalHPP(true)}
//                     className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200 flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
//                   >
//                     <Search className="w-3 h-3" /> Detail
//                   </button>
//                 </div>
//                 <span className="text-orange-700">{formatRp(totalCogs)}</span>
//               </div>
//             </div>

//             <div className="flex justify-between py-3 border-y-2 border-slate-800 font-bold text-lg text-slate-800">
//               <span>LABA KOTOR</span>
//               <span>{formatRp(grossProfit)}</span>
//             </div>

//             {/* BEBAN OPERASIONAL */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 Beban Operasional
//               </h3>
//               {expenses.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//               <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <span className="text-slate-800">Total Beban</span>
//                 <span className="text-red-700">{formatRp(totalExpenses)}</span>
//               </div>
//             </div>

//             {/* LABA BERSIH */}
//             <div
//               className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                 netProfit >= 0
//                   ? "bg-emerald-100 text-emerald-800"
//                   : "bg-red-100 text-red-800"
//               }`}
//             >
//               <span>LABA (RUGI) BERSIH</span>
//               <span>{formatRp(netProfit)}</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==============================
//           2. TAMPILAN NERACA KEUANGAN
//          ============================== */}
//       {isBalanceSheet && (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
//           {/* KOLOM AKTIVA (HARTA) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
//             <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4 flex items-center gap-2">
//               AKTIVA (Harta)
//             </h3>
//             <div className="flex-1 space-y-2 mb-6">
//               {assets.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatAccountingRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-auto text-slate-800">
//               <span>TOTAL AKTIVA</span>
//               <span className="text-emerald-700">{formatRp(totalAssets)}</span>
//             </div>
//           </div>

//           {/* KOLOM PASIVA (KEWAJIBAN & MODAL) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
//             <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4">
//               PASIVA (Kewajiban &amp; Modal)
//             </h3>
//             <div className="flex-1 space-y-6">
//               <div>
//                 <h4 className="font-bold text-slate-700 mb-2 border-b border-slate-200 pb-1">
//                   Kewajiban (Utang)
//                 </h4>
//                 {liabilities.map((a) => (
//                   <div
//                     key={a.code}
//                     className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                   >
//                     <span className="text-slate-600">
//                       [{a.code}] {a.name}
//                     </span>
//                     <span className="font-medium text-slate-800">
//                       {formatRp(a.balance)}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               <div>
//                 <h4 className="font-bold text-slate-700 mb-2 border-b border-slate-200 pb-1">
//                   Modal Ekuitas
//                 </h4>
//                 {equities.map((a) => (
//                   <div
//                     key={a.code}
//                     className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                   >
//                     <span className="text-slate-600">
//                       [{a.code}] {a.name}
//                     </span>
//                     <span className="font-medium text-slate-800">
//                       {formatRp(a.balance)}
//                     </span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700">
//                   <span>Laba Berjalan (Tahun Ini)</span>
//                   <span>{formatRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-6 text-slate-800">
//               <span>TOTAL PASIVA</span>
//               <span
//                 className={isBalanced ? "text-emerald-700" : "text-red-600"}
//                 title={
//                   !isBalanced
//                     ? "Terdapat selisih saldo yang belum seimbang!"
//                     : undefined
//                 }
//               >
//                 {formatRp(liabilitiesAndEquity)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==============================
//           3. TAMPILAN ARUS KAS (CASH FLOW)
//          ============================== */}
//       {isCashFlow && (
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
//           <div className="space-y-6">
//             {/* AKTIVITAS OPERASI */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 Arus Kas dari Aktivitas Operasi
//               </h3>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                 </span>
//                 <span className="font-bold text-blue-700">
//                   {formatRp(cashFlowData.operating_in)}
//                 </span>
//               </div>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                 </span>
//                 <span className="font-bold text-red-600">
//                   ({formatRp(cashFlowData.operating_out)})
//                 </span>
//               </div>
//               <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
//                 <span>Kas Bersih yang Diperoleh dari Aktivitas Operasi</span>
//                 <span
//                   className={
//                     netOperating >= 0 ? "text-blue-700" : "text-red-700"
//                   }
//                 >
//                   {formatAccountingRp(netOperating)}
//                 </span>
//               </div>
//             </div>

//             {/* AKTIVITAS INVESTASI */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 Arus Kas dari Aktivitas Investasi
//               </h3>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   Penerimaan dari Penjualan Aset Tetap
//                 </span>
//                 <span className="font-bold text-blue-700">
//                   {formatRp(cashFlowData.investing_in)}
//                 </span>
//               </div>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   Pembayaran untuk Pembelian Aset Tetap Baru
//                 </span>
//                 <span className="font-bold text-red-600">
//                   ({formatRp(cashFlowData.investing_out)})
//                 </span>
//               </div>
//               <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
//                 <span>Kas Bersih yang Digunakan untuk Aktivitas Investasi</span>
//                 <span
//                   className={
//                     netInvesting >= 0 ? "text-blue-700" : "text-red-700"
//                   }
//                 >
//                   {formatAccountingRp(netInvesting)}
//                 </span>
//               </div>
//             </div>

//             {/* AKTIVITAS PENDANAAN */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 Arus Kas dari Aktivitas Pendanaan
//               </h3>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   Penerimaan dari Setoran Modal / Pinjaman Bank
//                 </span>
//                 <span className="font-bold text-blue-700">
//                   {formatRp(cashFlowData.financing_in)}
//                 </span>
//               </div>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   Pembayaran Dividen / Pelunasan Hutang Bank
//                 </span>
//                 <span className="font-bold text-red-600">
//                   ({formatRp(cashFlowData.financing_out)})
//                 </span>
//               </div>
//               <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
//                 <span>Kas Bersih yang Diperoleh dari Aktivitas Pendanaan</span>
//                 <span
//                   className={
//                     netFinancing >= 0 ? "text-blue-700" : "text-red-700"
//                   }
//                 >
//                   {formatAccountingRp(netFinancing)}
//                 </span>
//               </div>
//             </div>

//             {/* TOTAL KENAIKAN / PENURUNAN KAS */}
//             <div
//               className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                 netCashIncrease >= 0
//                   ? "bg-purple-100 text-purple-900 border-purple-200"
//                   : "bg-red-100 text-red-900 border-red-200"
//               }`}
//             >
//               <span>KENAIKAN (PENURUNAN) KAS BERSIH</span>
//               <span>{formatAccountingRp(netCashIncrease)}</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL PENDAPATAN (REVENUE) */}
//       {showModalPendapatan && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModalPendapatan(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
//                 <TrendingUp className="w-5 h-5 text-blue-600" /> Rincian
//                 Transaksi Pendapatan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModalPendapatan(false)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-0 overflow-y-auto custom-scrollbar flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100/90 sticky top-0 shadow-sm backdrop-blur-sm text-slate-800">
//                   <tr>
//                     <th className="p-3 border-b border-slate-200 text-center w-32">
//                       Tanggal
//                     </th>
//                     <th className="p-3 border-b border-slate-200">
//                       Uraian Transaksi Lunas
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-center w-28">
//                       No. Akun
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-right w-36">
//                       Nominal Diakui
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailPendapatan.length > 0 ? (
//                     detailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b border-slate-100 hover:bg-blue-50/50 transition-colors"
//                       >
//                         <td className="p-3 text-center text-slate-800 whitespace-nowrap">
//                           {formatDateDMY(trx.date)}
//                         </td>
//                         <td className="p-3 font-medium text-slate-700">
//                           {trx.description}
//                           {trx.reference_no &&
//                             !trx.description.includes(trx.reference_no) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border border-slate-200">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 whitespace-nowrap">
//                           {formatRp(
//                             Math.abs(
//                               Number(trx.credit || 0) - Number(trx.debit || 0)
//                             )
//                           )}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         Belum ada rincian transaksi pendapatan yang tercatat.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HARGA POKOK PENJUALAN (HPP) */}
//       {showModalHPP && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModalHPP(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
//                 <Package className="w-5 h-5 text-orange-600" /> Rincian
//                 Pemotongan HPP (Barang Keluar)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModalHPP(false)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-0 overflow-y-auto custom-scrollbar flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100/90 sticky top-0 shadow-sm backdrop-blur-sm text-slate-800">
//                   <tr>
//                     <th className="p-3 border-b border-slate-200 text-center w-32">
//                       Tanggal
//                     </th>
//                     <th className="p-3 border-b border-slate-200">
//                       Uraian Pengiriman Surat Jalan
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-center w-28">
//                       No. Akun
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-right w-36">
//                       Beban HPP
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailHPP.length > 0 ? (
//                     detailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b border-slate-100 hover:bg-orange-50/50 transition-colors"
//                       >
//                         <td className="p-3 text-center text-slate-800 whitespace-nowrap">
//                           {formatDateDMY(trx.date)}
//                         </td>
//                         <td className="p-3 font-medium text-slate-700">
//                           {trx.description}
//                           {trx.reference_no &&
//                             !trx.description.includes(trx.reference_no) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border border-slate-200">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 whitespace-nowrap">
//                           {formatRp(
//                             Math.abs(
//                               Number(trx.debit || 0) - Number(trx.credit || 0)
//                             )
//                           )}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         Belum ada rincian pemotongan HPP yang tercatat.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/FinancialReportPage.tsx
// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import api from "../lib/axios";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Search,
//   TrendingUp,
//   Package,
//   X,
// } from "lucide-react";

// type AccountBalance = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type ReportDetailItem = {
//   id: number;
//   journal_id: number;
//   date: string;
//   description: string;
//   reference_no: string;
//   account_code: string;
//   account_name: string;
//   debit: number;
//   credit: number;
// };

// const formatRp = (v: number): string => {
//   const num = Number(v || 0);
//   const formatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
//   return num < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
// };

// // Format akuntansi dengan tanda kurung untuk angka negatif: (Rp 1.000.000)
// const formatAccountingRp = (v: number): string => {
//   const num = Number(v || 0);
//   const formatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
//   return num < 0 ? `(Rp ${formatted})` : `Rp ${formatted}`;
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

// export default function FinancialReportPage() {
//   const { t } = useLanguage();
//   const location = useLocation();
//   const queryType = new URLSearchParams(location.search).get("type");

//   const isBalanceSheet =
//     location.pathname.includes("balance-sheet") ||
//     queryType === "balance-sheet";
//   const isCashFlow =
//     location.pathname.includes("cash-flow") || queryType === "cash-flow";
//   const isProfitLoss = !isBalanceSheet && !isCashFlow;

//   const [accounts, setAccounts] = useState<AccountBalance[]>([]);
//   const [netProfit, setNetProfit] = useState<number>(0);
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>({
//     operating_in: 0,
//     operating_out: 0,
//     investing_in: 0,
//     investing_out: 0,
//     financing_in: 0,
//     financing_out: 0,
//   });
//   const [detailPendapatan, setDetailPendapatan] = useState<ReportDetailItem[]>(
//     []
//   );
//   const [detailHPP, setDetailHPP] = useState<ReportDetailItem[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [hasError, setHasError] = useState(false);

//   // State Modal Detail Rincian Pendapatan & HPP
//   const [showModalPendapatan, setShowModalPendapatan] = useState(false);
//   const [showModalHPP, setShowModalHPP] = useState(false);

//   useEffect(() => {
//     const fetchReport = async () => {
//       setIsLoading(true);
//       setHasError(false);
//       try {
//         const res = await api.get("/reports");
//         setAccounts(res.data.data || []);
//         setNetProfit(Number(res.data.net_profit || 0));
//         setCashFlowData(
//           res.data.cash_flow || {
//             operating_in: 0,
//             operating_out: 0,
//             investing_in: 0,
//             investing_out: 0,
//             financing_in: 0,
//             financing_out: 0,
//           }
//         );
//         setDetailPendapatan(res.data.detail_pendapatan || []);
//         setDetailHPP(res.data.detail_hpp || []);
//       } catch (error) {
//         console.error("Gagal mengambil laporan:", error);
//         setHasError(true);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchReport();
//   }, [location.pathname, location.search]);

//   // Pengelompokan Akun Laba Rugi & Neraca (tetap mengikuti nilai `type` dari backend)
//   const revenues = accounts.filter((a) => a.type === "Pendapatan");
//   const cogs = accounts.filter((a) => a.type === "HPP");
//   const expenses = accounts.filter((a) => a.type === "Beban");

//   const assets = accounts.filter((a) => a.type === "Harta");
//   const liabilities = accounts.filter((a) => a.type === "Kewajiban");
//   const equities = accounts.filter((a) => a.type === "Modal");

//   const totalRevenues = revenues.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const totalCogs = cogs.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const totalExpenses = expenses.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const grossProfit = totalRevenues - totalCogs;

//   const totalAssets = assets.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const totalLiabilities = liabilities.reduce(
//     (s, a) => s + Number(a.balance || 0),
//     0
//   );
//   const totalEquities = equities.reduce((s, a) => s + Number(a.balance || 0), 0);
//   const liabilitiesAndEquity = totalLiabilities + totalEquities + netProfit;
//   const isBalanced = Math.abs(totalAssets - liabilitiesAndEquity) < 0.01;

//   // Kalkulasi Arus Kas (Cash Flow)
//   const netOperating =
//     Number(cashFlowData.operating_in || 0) -
//     Number(cashFlowData.operating_out || 0);
//   const netInvesting =
//     Number(cashFlowData.investing_in || 0) -
//     Number(cashFlowData.investing_out || 0);
//   const netFinancing =
//     Number(cashFlowData.financing_in || 0) -
//     Number(cashFlowData.financing_out || 0);
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   if (isLoading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         {t("report.loading")}
//       </div>
//     );
//   }

//   if (hasError) {
//     return (
//       <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-xl">
//         {t("report.errLoad")}
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 w-8 h-8" />{" "}
//                 {t("report.profitLossTitle")}
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 w-8 h-8" />{" "}
//                 {t("report.balanceSheetTitle")}
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 w-8 h-8" />{" "}
//                 {t("report.cashFlowTitle")}
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 mt-1">PT Berlian Mandiri Perkasa</p>
//         </div>
//       </div>

//       {/* ==============================
//           1. TAMPILAN LABA RUGI
//          ============================== */}
//       {isProfitLoss && (
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
//           <div className="space-y-6">
//             {/* PENDAPATAN */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 {t("report.revenue")}
//               </h3>
//               {revenues.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//               <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <div className="flex items-center gap-2 text-slate-800">
//                   <span>{t("report.totalRevenue")}</span>
//                   <button
//                     type="button"
//                     onClick={() => setShowModalPendapatan(true)}
//                     className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
//                   >
//                     <Search className="w-3 h-3" /> {t("report.detailBtn")}
//                   </button>
//                 </div>
//                 <span className="text-blue-700">{formatRp(totalRevenues)}</span>
//               </div>
//             </div>

//             {/* HPP */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 {t("report.cogs")}
//               </h3>
//               {cogs.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//               <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <div className="flex items-center gap-2 text-slate-800">
//                   <span>{t("report.totalCogs")}</span>
//                   <button
//                     type="button"
//                     onClick={() => setShowModalHPP(true)}
//                     className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200 flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
//                   >
//                     <Search className="w-3 h-3" /> {t("report.detailBtn")}
//                   </button>
//                 </div>
//                 <span className="text-orange-700">{formatRp(totalCogs)}</span>
//               </div>
//             </div>

//             <div className="flex justify-between py-3 border-y-2 border-slate-800 font-bold text-lg text-slate-800">
//               <span>{t("report.grossProfit")}</span>
//               <span>{formatRp(grossProfit)}</span>
//             </div>

//             {/* BEBAN OPERASIONAL */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 {t("report.operatingExpenses")}
//               </h3>
//               {expenses.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//               <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
//                 <span className="text-slate-800">
//                   {t("report.totalExpenses")}
//                 </span>
//                 <span className="text-red-700">{formatRp(totalExpenses)}</span>
//               </div>
//             </div>

//             {/* LABA BERSIH */}
//             <div
//               className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                 netProfit >= 0
//                   ? "bg-emerald-100 text-emerald-800"
//                   : "bg-red-100 text-red-800"
//               }`}
//             >
//               <span>{t("report.netProfitLoss")}</span>
//               <span>{formatRp(netProfit)}</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==============================
//           2. TAMPILAN NERACA KEUANGAN
//          ============================== */}
//       {isBalanceSheet && (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
//           {/* KOLOM AKTIVA (HARTA) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
//             <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4 flex items-center gap-2">
//               {t("report.assetsHeading")}
//             </h3>
//             <div className="flex-1 space-y-2 mb-6">
//               {assets.map((a) => (
//                 <div
//                   key={a.code}
//                   className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                 >
//                   <span className="text-slate-600">
//                     [{a.code}] {a.name}
//                   </span>
//                   <span className="font-medium text-slate-800">
//                     {formatAccountingRp(a.balance)}
//                   </span>
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-auto text-slate-800">
//               <span>{t("report.totalAssets")}</span>
//               <span className="text-emerald-700">{formatRp(totalAssets)}</span>
//             </div>
//           </div>

//           {/* KOLOM PASIVA (KEWAJIBAN & MODAL) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
//             <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4">
//               {t("report.liabilitiesEquityHeading")}
//             </h3>
//             <div className="flex-1 space-y-6">
//               <div>
//                 <h4 className="font-bold text-slate-700 mb-2 border-b border-slate-200 pb-1">
//                   {t("report.liabilities")}
//                 </h4>
//                 {liabilities.map((a) => (
//                   <div
//                     key={a.code}
//                     className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                   >
//                     <span className="text-slate-600">
//                       [{a.code}] {a.name}
//                     </span>
//                     <span className="font-medium text-slate-800">
//                       {formatRp(a.balance)}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               <div>
//                 <h4 className="font-bold text-slate-700 mb-2 border-b border-slate-200 pb-1">
//                   {t("report.equity")}
//                 </h4>
//                 {equities.map((a) => (
//                   <div
//                     key={a.code}
//                     className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
//                   >
//                     <span className="text-slate-600">
//                       [{a.code}] {a.name}
//                     </span>
//                     <span className="font-medium text-slate-800">
//                       {formatRp(a.balance)}
//                     </span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700">
//                   <span>{t("report.currentYearEarnings")}</span>
//                   <span>{formatRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-6 text-slate-800">
//               <span>{t("report.totalLiabilitiesEquity")}</span>
//               <span
//                 className={isBalanced ? "text-emerald-700" : "text-red-600"}
//                 title={!isBalanced ? t("report.unbalancedTooltip") : undefined}
//               >
//                 {formatRp(liabilitiesAndEquity)}
//               </span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==============================
//           3. TAMPILAN ARUS KAS (CASH FLOW)
//          ============================== */}
//       {isCashFlow && (
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
//           <div className="space-y-6">
//             {/* AKTIVITAS OPERASI */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 {t("report.cfOperatingTitle")}
//               </h3>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   {t("report.cfOperatingIn")}
//                 </span>
//                 <span className="font-bold text-blue-700">
//                   {formatRp(cashFlowData.operating_in)}
//                 </span>
//               </div>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   {t("report.cfOperatingOut")}
//                 </span>
//                 <span className="font-bold text-red-600">
//                   ({formatRp(cashFlowData.operating_out)})
//                 </span>
//               </div>
//               <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
//                 <span>{t("report.cfNetOperating")}</span>
//                 <span
//                   className={
//                     netOperating >= 0 ? "text-blue-700" : "text-red-700"
//                   }
//                 >
//                   {formatAccountingRp(netOperating)}
//                 </span>
//               </div>
//             </div>

//             {/* AKTIVITAS INVESTASI */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 {t("report.cfInvestingTitle")}
//               </h3>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   {t("report.cfInvestingIn")}
//                 </span>
//                 <span className="font-bold text-blue-700">
//                   {formatRp(cashFlowData.investing_in)}
//                 </span>
//               </div>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   {t("report.cfInvestingOut")}
//                 </span>
//                 <span className="font-bold text-red-600">
//                   ({formatRp(cashFlowData.investing_out)})
//                 </span>
//               </div>
//               <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
//                 <span>{t("report.cfNetInvesting")}</span>
//                 <span
//                   className={
//                     netInvesting >= 0 ? "text-blue-700" : "text-red-700"
//                   }
//                 >
//                   {formatAccountingRp(netInvesting)}
//                 </span>
//               </div>
//             </div>

//             {/* AKTIVITAS PENDANAAN */}
//             <div>
//               <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
//                 {t("report.cfFinancingTitle")}
//               </h3>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   {t("report.cfFinancingIn")}
//                 </span>
//                 <span className="font-bold text-blue-700">
//                   {formatRp(cashFlowData.financing_in)}
//                 </span>
//               </div>
//               <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
//                 <span className="text-slate-600 font-medium">
//                   {t("report.cfFinancingOut")}
//                 </span>
//                 <span className="font-bold text-red-600">
//                   ({formatRp(cashFlowData.financing_out)})
//                 </span>
//               </div>
//               <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
//                 <span>{t("report.cfNetFinancing")}</span>
//                 <span
//                   className={
//                     netFinancing >= 0 ? "text-blue-700" : "text-red-700"
//                   }
//                 >
//                   {formatAccountingRp(netFinancing)}
//                 </span>
//               </div>
//             </div>

//             {/* TOTAL KENAIKAN / PENURUNAN KAS */}
//             <div
//               className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                 netCashIncrease >= 0
//                   ? "bg-purple-100 text-purple-900 border-purple-200"
//                   : "bg-red-100 text-red-900 border-red-200"
//               }`}
//             >
//               <span>{t("report.cfNetIncrease")}</span>
//               <span>{formatAccountingRp(netCashIncrease)}</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL PENDAPATAN (REVENUE) */}
//       {showModalPendapatan && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModalPendapatan(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
//                 <TrendingUp className="w-5 h-5 text-blue-600" />{" "}
//                 {t("report.modalRevenueTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModalPendapatan(false)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-0 overflow-y-auto custom-scrollbar flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100/90 sticky top-0 shadow-sm backdrop-blur-sm text-slate-800">
//                   <tr>
//                     <th className="p-3 border-b border-slate-200 text-center w-32">
//                       {t("report.colDate")}
//                     </th>
//                     <th className="p-3 border-b border-slate-200">
//                       {t("report.colSettledDesc")}
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-center w-28">
//                       {t("report.colAccountNo")}
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-right w-36">
//                       {t("report.colRecognizedAmount")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailPendapatan.length > 0 ? (
//                     detailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b border-slate-100 hover:bg-blue-50/50 transition-colors"
//                       >
//                         <td className="p-3 text-center text-slate-800 whitespace-nowrap">
//                           {formatDateDMY(trx.date)}
//                         </td>
//                         <td className="p-3 font-medium text-slate-700">
//                           {trx.description}
//                           {trx.reference_no &&
//                             !trx.description.includes(trx.reference_no) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border border-slate-200">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 whitespace-nowrap">
//                           {formatRp(
//                             Math.abs(
//                               Number(trx.credit || 0) - Number(trx.debit || 0)
//                             )
//                           )}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         {t("report.emptyRevenueDetail")}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HARGA POKOK PENJUALAN (HPP) */}
//       {showModalHPP && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModalHPP(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
//                 <Package className="w-5 h-5 text-orange-600" />{" "}
//                 {t("report.modalCogsTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModalHPP(false)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-0 overflow-y-auto custom-scrollbar flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100/90 sticky top-0 shadow-sm backdrop-blur-sm text-slate-800">
//                   <tr>
//                     <th className="p-3 border-b border-slate-200 text-center w-32">
//                       {t("report.colDate")}
//                     </th>
//                     <th className="p-3 border-b border-slate-200">
//                       {t("report.colDeliveryDesc")}
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-center w-28">
//                       {t("report.colAccountNo")}
//                     </th>
//                     <th className="p-3 border-b border-slate-200 text-right w-36">
//                       {t("report.colCogsExpense")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailHPP.length > 0 ? (
//                     detailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b border-slate-100 hover:bg-orange-50/50 transition-colors"
//                       >
//                         <td className="p-3 text-center text-slate-800 whitespace-nowrap">
//                           {formatDateDMY(trx.date)}
//                         </td>
//                         <td className="p-3 font-medium text-slate-700">
//                           {trx.description}
//                           {trx.reference_no &&
//                             !trx.description.includes(trx.reference_no) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border border-slate-200">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 whitespace-nowrap">
//                           {formatRp(
//                             Math.abs(
//                               Number(trx.debit || 0) - Number(trx.credit || 0)
//                             )
//                           )}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 font-medium"
//                       >
//                         {t("report.emptyCogsDetail")}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FinancialReportPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { useLocation } from "react-router-dom";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Download,
//   Printer,
//   RotateCcw,
//   Search,
//   TrendingUp,
//   Package,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
// type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

// type AccountBalanceRow = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type DetailTrxRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     description: string;
//     reference_no?: string | null;
//   } | null;
// };

// type PrintPayload = {
//   reportType: ReportType;
//   reportTitle: string;
//   periodLabel: string;
//   printDate: string;
//   revenues: AccountBalanceRow[];
//   cogs: AccountBalanceRow[];
//   expenses: AccountBalanceRow[];
//   totalRevenues: number;
//   totalCogs: number;
//   totalExpenses: number;
//   grossProfit: number;
//   netProfit: number;
//   assets: AccountBalanceRow[];
//   liabilities: AccountBalanceRow[];
//   equities: AccountBalanceRow[];
//   totalAssets: number;
//   totalLiabilities: number;
//   totalEquities: number;
//   liabilitiesAndEquity: number;
//   cashFlowData: CashFlowData;
//   netOperating: number;
//   netInvesting: number;
//   netFinancing: number;
//   netCashIncrease: number;
// };

// const todayStr = () => new Date().toISOString().split("T")[0];
// const currentMonthStr = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
// };
// const firstDayOfMonth = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
// };
// const currentYearStr = () => String(new Date().getFullYear());

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function FinancialReportPage() {
//   const location = useLocation();

//   const resolveReportType = (): ReportType => {
//     if (location.pathname.includes("balance-sheet")) return "balance-sheet";
//     if (location.pathname.includes("cash-flow")) return "cash-flow";
//     return "profit-loss";
//   };

//   const reportType = resolveReportType();
//   const isProfitLoss = reportType === "profit-loss";
//   const isBalanceSheet = reportType === "balance-sheet";
//   const isCashFlow = reportType === "cash-flow";

//   // Filter State
//   const [period, setPeriod] = useState<PeriodMode>("all");
//   const [date, setDate] = useState(todayStr());
//   const [month, setMonth] = useState(currentMonthStr());
//   const [year, setYear] = useState(currentYearStr());
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(todayStr());
//   const [displayLabel, setDisplayLabel] = useState("Semua Periode");

//   // Data State
//   const [reportData, setReportData] = useState<AccountBalanceRow[]>([]);
//   const [netProfit, setNetProfit] = useState(0);
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>({
//     operating_in: 0,
//     operating_out: 0,
//     investing_in: 0,
//     investing_out: 0,
//     financing_in: 0,
//     financing_out: 0,
//   });
//   const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>([]);
//   const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>([]);

//   // UI State
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [showRevenueModal, setShowRevenueModal] = useState(false);
//   const [showHppModal, setShowHppModal] = useState(false);
//   const [printData, setPrintData] = useState<PrintPayload | null>(null);

//   const buildQueryParams = useCallback(
//     (
//       overridePeriod = period,
//       overrideType = reportType
//     ): Record<string, string> => {
//       const params: Record<string, string> = {
//         type: overrideType,
//         period: overridePeriod,
//       };
//       if (overridePeriod === "daily") params.date = date;
//       if (overridePeriod === "monthly") params.month = month;
//       if (overridePeriod === "yearly") params.year = year;
//       if (overridePeriod === "custom") {
//         params.start_date = startDate;
//         params.end_date = endDate;
//       }
//       return params;
//     },
//     [period, reportType, date, month, year, startDate, endDate]
//   );

//   const fetchReport = useCallback(
//     async (params: Record<string, string>) => {
//       setLoading(true);
//       setErrorMsg("");
//       try {
//         const res = await api.get("/reports", { params });
//         const d = res.data?.data;
//         setReportData(d?.reportData ?? []);
//         setNetProfit(Number(d?.netProfit ?? 0));
//         if (d?.cashFlowData) setCashFlowData(d.cashFlowData);
//         setDetailPendapatan(d?.detailPendapatan ?? []);
//         setDetailHPP(d?.detailHPP ?? []);
//         setDisplayLabel(
//           d?.filter?.displayLabel || d?.filter?.periodLabel || "Semua Periode"
//         );
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan keuangan."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   // Muat ulang otomatis saat berpindah tab Laporan (Laba Rugi / Neraca / Arus Kas)
//   useEffect(() => {
//     fetchReport(buildQueryParams(period, reportType));
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [reportType]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(buildQueryParams(period, reportType));
//   };

//   const handleReset = () => {
//     setPeriod("all");
//     fetchReport({ type: reportType, period: "all" });
//   };

//   const handleExport = async (format: "excel" | "pdf") => {
//     setExporting(true);
//     setErrorMsg("");
//     const params = {
//       ...buildQueryParams(period, reportType),
//       format: format === "excel" ? "excel" : "json",
//     };

//     try {
//       if (format === "excel") {
//         const res = await api.get("/reports/export", {
//           params,
//           responseType: "blob",
//         });
//         const prefixMap: Record<ReportType, string> = {
//           "profit-loss": "Laba_Rugi",
//           "balance-sheet": "Neraca_Keuangan",
//           "cash-flow": "Arus_Kas",
//         };
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
//         a.click();
//       } else {
//         const res = await api.get("/reports/export", { params });
//         if (res.data?.data) {
//           setPrintData(res.data.data);
//         }
//       }
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor laporan keuangan."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   // Kelompokkan data
//   const revenues = reportData.filter((r) => r.type === "Pendapatan");
//   const cogs = reportData.filter((r) => r.type === "HPP");
//   const expenses = reportData.filter((r) => r.type === "Beban");
//   const assets = reportData.filter((r) => r.type === "Harta");
//   const liabilities = reportData.filter((r) => r.type === "Kewajiban");
//   const equities = reportData.filter((r) => r.type === "Modal");

//   const totalRevenues = revenues.reduce((s, r) => s + r.balance, 0);
//   const totalCogs = cogs.reduce((s, r) => s + r.balance, 0);
//   const totalExpenses = expenses.reduce((s, r) => s + r.balance, 0);
//   const grossProfit = totalRevenues - totalCogs;

//   const totalAssets = assets.reduce((s, r) => s + r.balance, 0);
//   const totalLiabilities = liabilities.reduce((s, r) => s + r.balance, 0);
//   const totalEquities = equities.reduce((s, r) => s + r.balance, 0);
//   const liabilitiesAndEquity = totalLiabilities + totalEquities + netProfit;
//   const isBalanced =
//     Math.round(totalAssets * 100) === Math.round(liabilitiesAndEquity * 100);

//   const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
//   const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
//   const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   const yearOptions = Array.from(
//     { length: 7 },
//     (_, i) => new Date().getFullYear() + 1 - i
//   );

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
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
//                 Laporan Laba Rugi
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//                 Neraca Keuangan (Balance Sheet)
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
//                 Laporan Arus Kas (Cash Flow)
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             PT Berlianmandiri Perkasa
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={loading || exporting}
//             onClick={() => handleExport("excel")}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
//           >
//             <Download className="w-4 h-4" /> Unduh Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading || exporting}
//             onClick={() => handleExport("pdf")}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF
//           </button>
//         </div>
//       </div>

//       {/* FILTER PERIODE */}
//       <div
//         className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden ${
//           isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//         }`}
//       >
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-wrap items-end gap-3"
//         >
//           <div className="w-full sm:w-44">
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tipe Periode
//             </label>
//             <select
//               value={period}
//               onChange={(e) => setPeriod(e.target.value as PeriodMode)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm font-semibold"
//             >
//               <option value="all">Semua Waktu</option>
//               <option value="daily">Per Hari</option>
//               <option value="monthly">Per Bulan</option>
//               <option value="yearly">Per Tahun</option>
//               <option value="custom">Rentang Tanggal</option>
//             </select>
//           </div>

//           {period === "daily" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tanggal
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//               />
//             </div>
//           )}

//           {period === "monthly" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Bulan
//               </label>
//               <input
//                 type="month"
//                 value={month}
//                 onChange={(e) => setMonth(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//               />
//             </div>
//           )}

//           {period === "yearly" && (
//             <div className="w-full sm:w-32">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tahun
//               </label>
//               <select
//                 value={year}
//                 onChange={(e) => setYear(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm font-semibold"
//               >
//                 {yearOptions.map((y) => (
//                   <option key={y} value={String(y)}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           {period === "custom" && (
//             <div className="flex flex-wrap items-end gap-2">
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Dari Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Sampai Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//                 />
//               </div>
//             </div>
//           )}

//           <div className="flex items-center gap-2">
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm"
//             >
//               Tampilkan
//             </button>
//             {period !== "all" && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
//                 title="Reset Periode"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
//             <b>Periode Aktif:</b> {displayLabel}
//           </div>
//         </form>
//       </div>

//       {/* SKELETON LOADING */}
//       {loading ? (
//         <div
//           className={`space-y-4 animate-pulse print:hidden ${
//             isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//           }`}
//         >
//           {isBalanceSheet ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             </div>
//           ) : (
//             <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           )}
//         </div>
//       ) : (
//         <>
//           {/* 1. LABA RUGI */}
//           {isProfitLoss && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl print:hidden">
//               <div className="space-y-6">
//                 {/* PENDAPATAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Pendapatan
//                   </h3>
//                   {revenues.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total Pendapatan</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowRevenueModal(true)}
//                         className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 flex items-center gap-1"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-blue-700 dark:text-blue-400">
//                       {formatRp(totalRevenues)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* HPP */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Harga Pokok Penjualan (HPP)
//                   </h3>
//                   {cogs.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total HPP</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowHppModal(true)}
//                         className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 flex items-center gap-1"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-orange-700 dark:text-orange-400">
//                       {formatRp(totalCogs)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
//                   <span>LABA KOTOR</span>
//                   <span>{formatSignedRp(grossProfit)}</span>
//                 </div>

//                 {/* BEBAN OPERASIONAL */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Beban Operasional
//                   </h3>
//                   {expenses.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                   <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <span>Total Beban</span>
//                     <span className="text-red-700 dark:text-red-400">
//                       {formatRp(totalExpenses)}
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                     netProfit >= 0
//                       ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
//                   }`}
//                 >
//                   <span>LABA (RUGI) BERSIH</span>
//                   <span>{formatSignedRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 2. NERACA KEUANGAN */}
//           {isBalanceSheet && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl print:hidden">
//               {/* KOLOM AKTIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   AKTIVA (Harta)
//                 </h3>
//                 <div className="flex-1 space-y-2 mb-6">
//                   {assets.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatSignedRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
//                   <span>TOTAL AKTIVA</span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {formatSignedRp(totalAssets)}
//                   </span>
//                 </div>
//               </div>

//               {/* KOLOM PASIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   PASIVA (Kewajiban &amp; Modal)
//                 </h3>
//                 <div className="flex-1 space-y-6">
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Kewajiban (Utang)
//                     </h4>
//                     {liabilities.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Modal Ekuitas
//                     </h4>
//                     {equities.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))}
//                     <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
//                       <span>Laba Berjalan (Tahun Ini)</span>
//                       <span>{formatSignedRp(netProfit)}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
//                   <span>TOTAL PASIVA</span>
//                   <span
//                     className={
//                       isBalanced
//                         ? "text-emerald-700 dark:text-emerald-400"
//                         : "text-red-600 dark:text-red-400"
//                     }
//                     title={
//                       !isBalanced
//                         ? "Terdapat selisih saldo yang belum seimbang!"
//                         : undefined
//                     }
//                   >
//                     {formatSignedRp(liabilitiesAndEquity)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 3. ARUS KAS */}
//           {isCashFlow && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl print:hidden">
//               <div className="space-y-6">
//                 {/* OPERASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Operasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.operating_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.operating_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Diperoleh dari Aktivitas Operasi</span>
//                     <span
//                       className={
//                         netOperating >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netOperating)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* INVESTASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Investasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Penjualan Aset Tetap
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.investing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran untuk Pembelian Aset Tetap Baru
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.investing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Digunakan untuk Aktivitas Investasi</span>
//                     <span
//                       className={
//                         netInvesting >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netInvesting)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* PENDANAAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Pendanaan
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Setoran Modal / Pinjaman Bank
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.financing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Dividen / Pelunasan Hutang Bank
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.financing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Diperoleh dari Aktivitas Pendanaan</span>
//                     <span
//                       className={
//                         netFinancing >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netFinancing)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* TOTAL */}
//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                     netCashIncrease >= 0
//                       ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
//                   }`}
//                 >
//                   <span>KENAIKAN (PENURUNAN) KAS BERSIH</span>
//                   <span>{formatSignedRp(netCashIncrease)}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* MODAL DETAIL PENDAPATAN */}
//       {showRevenueModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowRevenueModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold flex items-center gap-2">
//                 <TrendingUp className="w-5 h-5 text-blue-600" /> Rincian
//                 Transaksi Pendapatan
//               </h3>
//               <button onClick={() => setShowRevenueModal(false)}>
//                 <X className="w-5 h-5 text-slate-400 hover:text-red-500" />
//               </button>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 text-center w-32">Tanggal</th>
//                     <th className="p-3">Uraian Transaksi Lunas</th>
//                     <th className="p-3 text-center w-28">No. Akun</th>
//                     <th className="p-3 text-right w-36">Nominal Diakui</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailPendapatan.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500"
//                       >
//                         Belum ada rincian transaksi pendapatan yang tercatat.
//                       </td>
//                     </tr>
//                   ) : (
//                     detailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
//                           {formatRp(Math.abs(trx.credit - trx.debit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HPP */}
//       {showHppModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowHppModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold flex items-center gap-2">
//                 <Package className="w-5 h-5 text-orange-600" /> Rincian
//                 Pemotongan HPP (Barang Keluar)
//               </h3>
//               <button onClick={() => setShowHppModal(false)}>
//                 <X className="w-5 h-5 text-slate-400 hover:text-red-500" />
//               </button>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 text-center w-32">Tanggal</th>
//                     <th className="p-3">Uraian Pengiriman Surat Jalan</th>
//                     <th className="p-3 text-center w-28">No. Akun</th>
//                     <th className="p-3 text-right w-36">Beban HPP</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailHPP.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500"
//                       >
//                         Belum ada rincian pemotongan HPP yang tercatat.
//                       </td>
//                     </tr>
//                   ) : (
//                     detailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
//                           {formatRp(Math.abs(trx.debit - trx.credit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW A4 PORTRAIT (Pengganti reports/export_print.blade.php) */}
//       {printData && (
//         <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0">
//           <style>{`@media print { @page { size: A4 portrait; margin: 14mm; } }`}</style>
//           <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-blue-950 text-white print:hidden">
//               <span className="font-bold text-sm">{printData.reportTitle}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak Laporan (PDF)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintData(null)}
//                   className="bg-blue-900 hover:bg-blue-800 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Cetak A4 */}
//             <div className="p-8 text-slate-800 text-[11px] font-sans">
//               <div className="flex justify-between items-end border-b-2 border-blue-900 pb-2 mb-4">
//                 <div>
//                   <div className="text-[17px] font-bold text-blue-900">
//                     PT. BERLIAN MANDIRI PERKASA
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Laporan Keuangan Resmi Sistem ERP
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-[13px] font-bold">
//                     {printData.reportTitle}
//                   </div>
//                   <div className="text-[10px] font-bold text-slate-800 mt-0.5">
//                     {printData.periodLabel}
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Dicetak pada: {printData.printDate}
//                   </div>
//                 </div>
//               </div>

//               {printData.reportType === "profit-loss" && (
//                 <table className="w-full border-collapse mb-4">
//                   <thead>
//                     <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                       <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                         Kode
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                         Nama Akun / Keterangan
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                         Jumlah
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         PENDAPATAN
//                       </td>
//                     </tr>
//                     {printData.revenues.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi pendapatan.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.revenues.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total Pendapatan
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalRevenues)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         HARGA POKOK PENJUALAN (HPP)
//                       </td>
//                     </tr>
//                     {printData.cogs.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi HPP.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.cogs.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total HPP
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalCogs)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-200 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         LABA KOTOR
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.grossProfit)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         BEBAN OPERASIONAL
//                       </td>
//                     </tr>
//                     {printData.expenses.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi beban operasional.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.expenses.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total Beban Operasional
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalExpenses)}
//                       </td>
//                     </tr>

//                     <tr
//                       className={`font-bold text-xs ${
//                         printData.netProfit >= 0
//                           ? "bg-green-100 text-green-900"
//                           : "bg-red-100 text-red-900"
//                       }`}
//                     >
//                       <td colSpan={2} className="border border-slate-300 p-2">
//                         LABA (RUGI) BERSIH
//                       </td>
//                       <td className="border border-slate-300 p-2 text-right">
//                         {formatSignedRp(printData.netProfit)}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               )}

//               {printData.reportType === "balance-sheet" && (
//                 <>
//                   <table className="w-full border-collapse mb-4">
//                     <thead>
//                       <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                         <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                           Kode
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                           AKTIVA (HARTA)
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                           Saldo
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {printData.assets.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr className="bg-green-100 text-green-900 font-bold text-xs">
//                         <td colSpan={2} className="border border-slate-300 p-2">
//                           TOTAL AKTIVA
//                         </td>
//                         <td className="border border-slate-300 p-2 text-right">
//                           {formatSignedRp(printData.totalAssets)}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>

//                   <table className="w-full border-collapse mb-4">
//                     <thead>
//                       <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                         <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                           Kode
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                           PASIVA (KEWAJIBAN &amp; MODAL)
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                           Saldo
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr className="bg-slate-100 font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           KEWAJIBAN (UTANG)
//                         </td>
//                       </tr>
//                       {printData.liabilities.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr className="bg-slate-50 font-bold">
//                         <td
//                           colSpan={2}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           Total Kewajiban
//                         </td>
//                         <td className="border border-slate-300 p-1.5 text-right">
//                           {formatSignedRp(printData.totalLiabilities)}
//                         </td>
//                       </tr>

//                       <tr className="bg-slate-100 font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           MODAL EKUITAS
//                         </td>
//                       </tr>
//                       {printData.equities.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr>
//                         <td className="border border-slate-300 p-1.5 text-center">
//                           -
//                         </td>
//                         <td className="border border-slate-300 p-1.5 font-bold">
//                           Laba Berjalan (Tahun Ini)
//                         </td>
//                         <td className="border border-slate-300 p-1.5 text-right font-bold">
//                           {formatSignedRp(printData.netProfit)}
//                         </td>
//                       </tr>

//                       <tr
//                         className={`font-bold text-xs ${
//                           Math.round(printData.totalAssets * 100) ===
//                           Math.round(printData.liabilitiesAndEquity * 100)
//                             ? "bg-green-100 text-green-900"
//                             : "bg-red-100 text-red-900"
//                         }`}
//                       >
//                         <td colSpan={2} className="border border-slate-300 p-2">
//                           TOTAL PASIVA (KEWAJIBAN + MODAL)
//                         </td>
//                         <td className="border border-slate-300 p-2 text-right">
//                           {formatSignedRp(printData.liabilitiesAndEquity)}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </>
//               )}

//               {printData.reportType === "cash-flow" && (
//                 <table className="w-full border-collapse mb-4">
//                   <thead>
//                     <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                       <th className="border border-slate-300 p-1.5 w-[12%] text-center">
//                         Arus
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[58%] text-left">
//                         Uraian Aktivitas Arus Kas
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                         Jumlah
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS OPERASI
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.operating_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.operating_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih dari Aktivitas Operasi
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netOperating)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS INVESTASI
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan dari Penjualan Aset Tetap
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.investing_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran untuk Pembelian Aset Tetap Baru
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.investing_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih untuk Aktivitas Investasi
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netInvesting)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS PENDANAAN
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan dari Setoran Modal / Pinjaman Bank
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.financing_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran Dividen / Pelunasan Hutang Bank
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.financing_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih dari Aktivitas Pendanaan
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netFinancing)}
//                       </td>
//                     </tr>

//                     <tr
//                       className={`font-bold text-xs ${
//                         printData.netCashIncrease >= 0
//                           ? "bg-green-100 text-green-900"
//                           : "bg-red-100 text-red-900"
//                       }`}
//                     >
//                       <td colSpan={2} className="border border-slate-300 p-2">
//                         KENAIKAN (PENURUNAN) KAS BERSIH
//                       </td>
//                       <td className="border border-slate-300 p-2 text-right">
//                         {formatSignedRp(printData.netCashIncrease)}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               )}

//               <div className="mt-8 flex justify-between text-center text-[10px]">
//                 <div className="w-[30%]">
//                   Dibuat Oleh,
//                   <div className="h-14" />( Accounting / Admin )
//                 </div>
//                 <div className="w-[30%]">
//                   Diperiksa Oleh,
//                   <div className="h-14" />( HEAD / SPV )
//                 </div>
//                 <div className="w-[30%]">
//                   Disetujui Oleh,
//                   <div className="h-14" />( Direktur )
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/FinancialReportPage.tsx
// import { useEffect, useState, useCallback, useMemo, type FormEvent } from "react";
// import { useLocation } from "react-router-dom";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Download,
//   Printer,
//   RotateCcw,
//   Search,
//   TrendingUp,
//   Package,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
// type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

// type AccountBalanceRow = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type DetailTrxRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     description: string;
//     reference_no?: string | null;
//   } | null;
// };

// type ReportCacheEntry = {
//   reportData: AccountBalanceRow[];
//   netProfit: number;
//   cashFlowData: CashFlowData;
//   detailPendapatan: DetailTrxRow[];
//   detailHPP: DetailTrxRow[];
//   displayLabel: string;
// };

// type PrintPayload = {
//   reportType: ReportType;
//   reportTitle: string;
//   periodLabel: string;
//   printDate: string;
//   revenues: AccountBalanceRow[];
//   cogs: AccountBalanceRow[];
//   expenses: AccountBalanceRow[];
//   totalRevenues: number;
//   totalCogs: number;
//   totalExpenses: number;
//   grossProfit: number;
//   netProfit: number;
//   assets: AccountBalanceRow[];
//   liabilities: AccountBalanceRow[];
//   equities: AccountBalanceRow[];
//   totalAssets: number;
//   totalLiabilities: number;
//   totalEquities: number;
//   liabilitiesAndEquity: number;
//   cashFlowData: CashFlowData;
//   netOperating: number;
//   netInvesting: number;
//   netFinancing: number;
//   netCashIncrease: number;
// };

// const CACHE_PREFIX = "bmp_reports_v1_";
// const EMPTY_CASH_FLOW: CashFlowData = {
//   operating_in: 0,
//   operating_out: 0,
//   investing_in: 0,
//   investing_out: 0,
//   financing_in: 0,
//   financing_out: 0,
// };

// const REPORT_TITLES: Record<ReportType, string> = {
//   "profit-loss": "LAPORAN LABA RUGI (PROFIT & LOSS)",
//   "balance-sheet": "NERACA KEUANGAN (BALANCE SHEET)",
//   "cash-flow": "LAPORAN ARUS KAS (CASH FLOW)",
// };

// const buildReportCacheKey = (params: Record<string, string>) =>
//   `${CACHE_PREFIX}${params.type}_${params.period}_${params.date || ""}_${params.month || ""}_${params.year || ""}_${params.start_date || ""}_${params.end_date || ""}`;

// const todayStr = () => new Date().toISOString().split("T")[0];
// const currentMonthStr = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
// };
// const firstDayOfMonth = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
// };
// const currentYearStr = () => String(new Date().getFullYear());

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function FinancialReportPage() {
//   const location = useLocation();

//   const reportType: ReportType = location.pathname.includes("balance-sheet")
//     ? "balance-sheet"
//     : location.pathname.includes("cash-flow")
//     ? "cash-flow"
//     : "profit-loss";

//   const isProfitLoss = reportType === "profit-loss";
//   const isBalanceSheet = reportType === "balance-sheet";
//   const isCashFlow = reportType === "cash-flow";

//   // Filter State
//   const [period, setPeriod] = useState<PeriodMode>("all");
//   const [date, setDate] = useState(todayStr());
//   const [month, setMonth] = useState(currentMonthStr());
//   const [year, setYear] = useState(currentYearStr());
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(todayStr());

//   const initialCache = readSwrCache<ReportCacheEntry>(
//     buildReportCacheKey({ type: reportType, period: "all" })
//   );

//   // Data State
//   const [displayLabel, setDisplayLabel] = useState(
//     () => initialCache?.displayLabel ?? "Semua Periode"
//   );
//   const [reportData, setReportData] = useState<AccountBalanceRow[]>(
//     () => initialCache?.reportData ?? []
//   );
//   const [netProfit, setNetProfit] = useState<number>(
//     () => initialCache?.netProfit ?? 0
//   );
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>(
//     () => initialCache?.cashFlowData ?? EMPTY_CASH_FLOW
//   );
//   const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailPendapatan ?? []
//   );
//   const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailHPP ?? []
//   );

//   // UI State
//   const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [showRevenueModal, setShowRevenueModal] = useState(false);
//   const [showHppModal, setShowHppModal] = useState(false);
//   const [printData, setPrintData] = useState<PrintPayload | null>(null);

//   const buildQueryParams = useCallback(
//     (
//       overridePeriod = period,
//       overrideType = reportType
//     ): Record<string, string> => {
//       const params: Record<string, string> = {
//         type: overrideType,
//         period: overridePeriod,
//       };
//       if (overridePeriod === "daily") params.date = date;
//       if (overridePeriod === "monthly") params.month = month;
//       if (overridePeriod === "yearly") params.year = year;
//       if (overridePeriod === "custom") {
//         params.start_date = startDate;
//         params.end_date = endDate;
//       }
//       return params;
//     },
//     [period, reportType, date, month, year, startDate, endDate]
//   );

//   const fetchReport = useCallback(
//     async (params: Record<string, string>, forceRefresh = false) => {
//       const key = buildReportCacheKey(params);
//       const cached = !forceRefresh
//         ? readSwrCache<ReportCacheEntry>(key)
//         : null;

//       if (cached) {
//         setReportData(cached.reportData);
//         setNetProfit(cached.netProfit);
//         setCashFlowData(cached.cashFlowData);
//         setDetailPendapatan(cached.detailPendapatan);
//         setDetailHPP(cached.detailHPP);
//         setDisplayLabel(cached.displayLabel);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const res = await api.get("/reports", {
//           params: forceRefresh ? { ...params, refresh: 1 } : params,
//         });
//         const d = res.data?.data;
//         const fresh: ReportCacheEntry = {
//           reportData: d?.reportData ?? [],
//           netProfit: Number(d?.netProfit ?? 0),
//           cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
//           detailPendapatan: d?.detailPendapatan ?? [],
//           detailHPP: d?.detailHPP ?? [],
//           displayLabel:
//             d?.filter?.displayLabel ||
//             d?.filter?.periodLabel ||
//             "Semua Periode",
//         };

//         setReportData(fresh.reportData);
//         setNetProfit(fresh.netProfit);
//         setCashFlowData(fresh.cashFlowData);
//         setDetailPendapatan(fresh.detailPendapatan);
//         setDetailHPP(fresh.detailHPP);
//         setDisplayLabel(fresh.displayLabel);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan keuangan."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   // Muat ulang otomatis saat berpindah tab Laporan (Laba Rugi / Neraca / Arus Kas)
//   useEffect(() => {
//     fetchReport(buildQueryParams(period, reportType), false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [reportType]);

//   // Sinkronisasi global jika ada jurnal/transaksi baru di modul lain
//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(buildQueryParams(period, reportType), true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [period, reportType, buildQueryParams, fetchReport]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(buildQueryParams(period, reportType), false);
//   };

//   const handleReset = () => {
//     setPeriod("all");
//     fetchReport({ type: reportType, period: "all" }, false);
//   };

//   // Kelompokkan data dengan useMemo
//   const {
//     revenues,
//     cogs,
//     expenses,
//     assets,
//     liabilities,
//     equities,
//     totalRevenues,
//     totalCogs,
//     totalExpenses,
//     grossProfit,
//     totalAssets,
//     totalLiabilities,
//     totalEquities,
//     liabilitiesAndEquity,
//     isBalanced,
//   } = useMemo(() => {
//     const rev = reportData.filter((r) => r.type === "Pendapatan");
//     const cg = reportData.filter((r) => r.type === "HPP");
//     const exp = reportData.filter((r) => r.type === "Beban");
//     const ast = reportData.filter((r) => r.type === "Harta");
//     const liab = reportData.filter((r) => r.type === "Kewajiban");
//     const eq = reportData.filter((r) => r.type === "Modal");

//     const tRev = rev.reduce((s, r) => s + r.balance, 0);
//     const tCg = cg.reduce((s, r) => s + r.balance, 0);
//     const tExp = exp.reduce((s, r) => s + r.balance, 0);
//     const tAst = ast.reduce((s, r) => s + r.balance, 0);
//     const tLiab = liab.reduce((s, r) => s + r.balance, 0);
//     const tEq = eq.reduce((s, r) => s + r.balance, 0);
//     const liabEq = tLiab + tEq + netProfit;

//     return {
//       revenues: rev,
//       cogs: cg,
//       expenses: exp,
//       assets: ast,
//       liabilities: liab,
//       equities: eq,
//       totalRevenues: tRev,
//       totalCogs: tCg,
//       totalExpenses: tExp,
//       grossProfit: tRev - tCg,
//       totalAssets: tAst,
//       totalLiabilities: tLiab,
//       totalEquities: tEq,
//       liabilitiesAndEquity: liabEq,
//       isBalanced: Math.round(tAst * 100) === Math.round(liabEq * 100),
//     };
//   }, [reportData, netProfit]);

//   const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
//   const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
//   const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   // Print Preview instan (0ms dari memori), Excel tetap stream dari backend
//   const handleExport = async (format: "excel" | "pdf") => {
//     setErrorMsg("");

//     if (format === "pdf") {
//       const nowFormatted = new Date().toLocaleString("id-ID", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//       });
//       setPrintData({
//         reportType,
//         reportTitle: REPORT_TITLES[reportType],
//         periodLabel: displayLabel,
//         printDate: nowFormatted,
//         revenues,
//         cogs,
//         expenses,
//         totalRevenues,
//         totalCogs,
//         totalExpenses,
//         grossProfit,
//         netProfit,
//         assets,
//         liabilities,
//         equities,
//         totalAssets,
//         totalLiabilities,
//         totalEquities,
//         liabilitiesAndEquity,
//         cashFlowData,
//         netOperating,
//         netInvesting,
//         netFinancing,
//         netCashIncrease,
//       });
//       return;
//     }

//     setExporting(true);
//     const params = {
//       ...buildQueryParams(period, reportType),
//       format: "excel",
//     };

//     try {
//       const res = await api.get("/reports/export", {
//         params,
//         responseType: "blob",
//       });
//       const prefixMap: Record<ReportType, string> = {
//         "profit-loss": "Laba_Rugi",
//         "balance-sheet": "Neraca_Keuangan",
//         "cash-flow": "Arus_Kas",
//       };
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor laporan keuangan."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const yearOptions = Array.from(
//     { length: 7 },
//     (_, i) => new Date().getFullYear() + 1 - i
//   );

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center print:hidden">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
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
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
//                 Laporan Laba Rugi
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//                 Neraca Keuangan (Balance Sheet)
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
//                 Laporan Arus Kas (Cash Flow)
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             PT Berlianmandiri Perkasa
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={loading || exporting}
//             onClick={() => handleExport("excel")}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> Unduh Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading}
//             onClick={() => handleExport("pdf")}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF
//           </button>
//         </div>
//       </div>

//       {/* FILTER PERIODE */}
//       <div
//         className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden transition-colors ${
//           isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//         }`}
//       >
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-wrap items-end gap-3"
//         >
//           <div className="w-full sm:w-44">
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tipe Periode
//             </label>
//             <select
//               value={period}
//               onChange={(e) => setPeriod(e.target.value as PeriodMode)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//             >
//               <option value="all">Semua Waktu</option>
//               <option value="daily">Per Hari</option>
//               <option value="monthly">Per Bulan</option>
//               <option value="yearly">Per Tahun</option>
//               <option value="custom">Rentang Tanggal</option>
//             </select>
//           </div>

//           {period === "daily" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tanggal
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "monthly" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Bulan
//               </label>
//               <input
//                 type="month"
//                 value={month}
//                 onChange={(e) => setMonth(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "yearly" && (
//             <div className="w-full sm:w-32">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tahun
//               </label>
//               <select
//                 value={year}
//                 onChange={(e) => setYear(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//               >
//                 {yearOptions.map((y) => (
//                   <option key={y} value={String(y)}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           {period === "custom" && (
//             <div className="flex flex-wrap items-end gap-2">
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Dari Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Sampai Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//             </div>
//           )}

//           <div className="flex items-center gap-2">
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Tampilkan
//             </button>
//             {period !== "all" && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//                 title="Reset Periode"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
//             <b>Periode Aktif:</b> {displayLabel}
//           </div>
//         </form>
//       </div>

//       {/* SKELETON LOADING */}
//       {loading ? (
//         <div
//           className={`space-y-4 animate-pulse print:hidden ${
//             isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//           }`}
//         >
//           {isBalanceSheet ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             </div>
//           ) : (
//             <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           )}
//         </div>
//       ) : (
//         <>
//           {/* 1. LABA RUGI */}
//           {isProfitLoss && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl print:hidden transition-colors">
//               <div className="space-y-6">
//                 {/* PENDAPATAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Pendapatan
//                   </h3>
//                   {revenues.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total Pendapatan</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowRevenueModal(true)}
//                         className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-blue-700 dark:text-blue-400">
//                       {formatRp(totalRevenues)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* HPP */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Harga Pokok Penjualan (HPP)
//                   </h3>
//                   {cogs.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total HPP</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowHppModal(true)}
//                         className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 dark:hover:bg-orange-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-orange-700 dark:text-orange-400">
//                       {formatRp(totalCogs)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
//                   <span>LABA KOTOR</span>
//                   <span>{formatSignedRp(grossProfit)}</span>
//                 </div>

//                 {/* BEBAN OPERASIONAL */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Beban Operasional
//                   </h3>
//                   {expenses.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                   <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <span>Total Beban</span>
//                     <span className="text-red-700 dark:text-red-400">
//                       {formatRp(totalExpenses)}
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                     netProfit >= 0
//                       ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
//                   }`}
//                 >
//                   <span>LABA (RUGI) BERSIH</span>
//                   <span>{formatSignedRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 2. NERACA KEUANGAN */}
//           {isBalanceSheet && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl print:hidden">
//               {/* KOLOM AKTIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   AKTIVA (Harta)
//                 </h3>
//                 <div className="flex-1 space-y-2 mb-6">
//                   {assets.map((a) => (
//                     <div
//                       key={a.code}
//                       className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                     >
//                       <span className="text-slate-600 dark:text-slate-300">
//                         [{a.code}] {a.name}
//                       </span>
//                       <span className="font-medium text-slate-800 dark:text-white">
//                         {formatSignedRp(a.balance)}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
//                   <span>TOTAL AKTIVA</span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {formatSignedRp(totalAssets)}
//                   </span>
//                 </div>
//               </div>

//               {/* KOLOM PASIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   PASIVA (Kewajiban &amp; Modal)
//                 </h3>
//                 <div className="flex-1 space-y-6">
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Kewajiban (Utang)
//                     </h4>
//                     {liabilities.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Modal Ekuitas
//                     </h4>
//                     {equities.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))}
//                     <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
//                       <span>Laba Berjalan (Tahun Ini)</span>
//                       <span>{formatSignedRp(netProfit)}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
//                   <span>TOTAL PASIVA</span>
//                   <span
//                     className={
//                       isBalanced
//                         ? "text-emerald-700 dark:text-emerald-400"
//                         : "text-red-600 dark:text-red-400"
//                     }
//                     title={
//                       !isBalanced
//                         ? "Terdapat selisih saldo yang belum seimbang!"
//                         : undefined
//                     }
//                   >
//                     {formatSignedRp(liabilitiesAndEquity)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 3. ARUS KAS */}
//           {isCashFlow && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl print:hidden transition-colors">
//               <div className="space-y-6">
//                 {/* OPERASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Operasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.operating_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.operating_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Diperoleh dari Aktivitas Operasi</span>
//                     <span
//                       className={
//                         netOperating >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netOperating)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* INVESTASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Investasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Penjualan Aset Tetap
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.investing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran untuk Pembelian Aset Tetap Baru
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.investing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Digunakan untuk Aktivitas Investasi</span>
//                     <span
//                       className={
//                         netInvesting >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netInvesting)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* PENDANAAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Pendanaan
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Setoran Modal / Pinjaman Bank
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.financing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Dividen / Pelunasan Hutang Bank
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.financing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Diperoleh dari Aktivitas Pendanaan</span>
//                     <span
//                       className={
//                         netFinancing >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netFinancing)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* TOTAL */}
//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                     netCashIncrease >= 0
//                       ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
//                   }`}
//                 >
//                   <span>KENAIKAN (PENURUNAN) KAS BERSIH</span>
//                   <span>{formatSignedRp(netCashIncrease)}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* MODAL DETAIL PENDAPATAN */}
//       {showRevenueModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowRevenueModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                 <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
//                 Rincian Transaksi Pendapatan
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowRevenueModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 text-center w-32">Tanggal</th>
//                     <th className="p-3">Uraian Transaksi Lunas</th>
//                     <th className="p-3 text-center w-28">No. Akun</th>
//                     <th className="p-3 text-right w-36">Nominal Diakui</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailPendapatan.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada rincian transaksi pendapatan yang tercatat.
//                       </td>
//                     </tr>
//                   ) : (
//                     detailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
//                           {formatRp(Math.abs(trx.credit - trx.debit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HPP */}
//       {showHppModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => setShowHppModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
//               <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                 <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />{" "}
//                 Rincian Pemotongan HPP (Barang Keluar)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowHppModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 text-center w-32">Tanggal</th>
//                     <th className="p-3">Uraian Pengiriman Surat Jalan</th>
//                     <th className="p-3 text-center w-28">No. Akun</th>
//                     <th className="p-3 text-right w-36">Beban HPP</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {detailHPP.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada rincian pemotongan HPP yang tercatat.
//                       </td>
//                     </tr>
//                   ) : (
//                     detailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
//                           {formatRp(Math.abs(trx.debit - trx.credit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* PRINT PREVIEW A4 PORTRAIT */}
//       {printData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setPrintData(null)}
//         >
//           <style>{`@media print { @page { size: A4 portrait; margin: 14mm; } }`}</style>
//           <div
//             className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-blue-950 text-white print:hidden">
//               <span className="font-bold text-sm">{printData.reportTitle}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak Laporan (PDF)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintData(null)}
//                   className="bg-blue-900 hover:bg-blue-800 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Cetak A4 */}
//             <div className="p-8 text-slate-800 text-[11px] font-sans">
//               <div className="flex justify-between items-end border-b-2 border-blue-900 pb-2 mb-4">
//                 <div>
//                   <div className="text-[17px] font-bold text-blue-900">
//                     PT. BERLIAN MANDIRI PERKASA
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Laporan Keuangan Resmi Sistem ERP
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-[13px] font-bold">
//                     {printData.reportTitle}
//                   </div>
//                   <div className="text-[10px] font-bold text-slate-800 mt-0.5">
//                     {printData.periodLabel}
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Dicetak pada: {printData.printDate}
//                   </div>
//                 </div>
//               </div>

//               {printData.reportType === "profit-loss" && (
//                 <table className="w-full border-collapse mb-4">
//                   <thead>
//                     <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                       <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                         Kode
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                         Nama Akun / Keterangan
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                         Jumlah
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         PENDAPATAN
//                       </td>
//                     </tr>
//                     {printData.revenues.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi pendapatan.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.revenues.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total Pendapatan
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalRevenues)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         HARGA POKOK PENJUALAN (HPP)
//                       </td>
//                     </tr>
//                     {printData.cogs.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi HPP.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.cogs.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total HPP
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalCogs)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-200 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         LABA KOTOR
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.grossProfit)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         BEBAN OPERASIONAL
//                       </td>
//                     </tr>
//                     {printData.expenses.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi beban operasional.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.expenses.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total Beban Operasional
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalExpenses)}
//                       </td>
//                     </tr>

//                     <tr
//                       className={`font-bold text-xs ${
//                         printData.netProfit >= 0
//                           ? "bg-green-100 text-green-900"
//                           : "bg-red-100 text-red-900"
//                       }`}
//                     >
//                       <td colSpan={2} className="border border-slate-300 p-2">
//                         LABA (RUGI) BERSIH
//                       </td>
//                       <td className="border border-slate-300 p-2 text-right">
//                         {formatSignedRp(printData.netProfit)}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               )}

//               {printData.reportType === "balance-sheet" && (
//                 <>
//                   <table className="w-full border-collapse mb-4">
//                     <thead>
//                       <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                         <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                           Kode
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                           AKTIVA (HARTA)
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                           Saldo
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {printData.assets.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr className="bg-green-100 text-green-900 font-bold text-xs">
//                         <td colSpan={2} className="border border-slate-300 p-2">
//                           TOTAL AKTIVA
//                         </td>
//                         <td className="border border-slate-300 p-2 text-right">
//                           {formatSignedRp(printData.totalAssets)}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>

//                   <table className="w-full border-collapse mb-4">
//                     <thead>
//                       <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                         <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                           Kode
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                           PASIVA (KEWAJIBAN &amp; MODAL)
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                           Saldo
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr className="bg-slate-100 font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           KEWAJIBAN (UTANG)
//                         </td>
//                       </tr>
//                       {printData.liabilities.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr className="bg-slate-50 font-bold">
//                         <td
//                           colSpan={2}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           Total Kewajiban
//                         </td>
//                         <td className="border border-slate-300 p-1.5 text-right">
//                           {formatSignedRp(printData.totalLiabilities)}
//                         </td>
//                       </tr>

//                       <tr className="bg-slate-100 font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           MODAL EKUITAS
//                         </td>
//                       </tr>
//                       {printData.equities.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr>
//                         <td className="border border-slate-300 p-1.5 text-center">
//                           -
//                         </td>
//                         <td className="border border-slate-300 p-1.5 font-bold">
//                           Laba Berjalan (Tahun Ini)
//                         </td>
//                         <td className="border border-slate-300 p-1.5 text-right font-bold">
//                           {formatSignedRp(printData.netProfit)}
//                         </td>
//                       </tr>

//                       <tr
//                         className={`font-bold text-xs ${
//                           Math.round(printData.totalAssets * 100) ===
//                           Math.round(printData.liabilitiesAndEquity * 100)
//                             ? "bg-green-100 text-green-900"
//                             : "bg-red-100 text-red-900"
//                         }`}
//                       >
//                         <td colSpan={2} className="border border-slate-300 p-2">
//                           TOTAL PASIVA (KEWAJIBAN + MODAL)
//                         </td>
//                         <td className="border border-slate-300 p-2 text-right">
//                           {formatSignedRp(printData.liabilitiesAndEquity)}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </>
//               )}

//               {printData.reportType === "cash-flow" && (
//                 <table className="w-full border-collapse mb-4">
//                   <thead>
//                     <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                       <th className="border border-slate-300 p-1.5 w-[12%] text-center">
//                         Arus
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[58%] text-left">
//                         Uraian Aktivitas Arus Kas
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                         Jumlah
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS OPERASI
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.operating_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.operating_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih dari Aktivitas Operasi
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netOperating)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS INVESTASI
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan dari Penjualan Aset Tetap
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.investing_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran untuk Pembelian Aset Tetap Baru
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.investing_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih untuk Aktivitas Investasi
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netInvesting)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS PENDANAAN
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan dari Setoran Modal / Pinjaman Bank
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.financing_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran Dividen / Pelunasan Hutang Bank
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.financing_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih dari Aktivitas Pendanaan
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netFinancing)}
//                       </td>
//                     </tr>

//                     <tr
//                       className={`font-bold text-xs ${
//                         printData.netCashIncrease >= 0
//                           ? "bg-green-100 text-green-900"
//                           : "bg-red-100 text-red-900"
//                       }`}
//                     >
//                       <td colSpan={2} className="border border-slate-300 p-2">
//                         KENAIKAN (PENURUNAN) KAS BERSIH
//                       </td>
//                       <td className="border border-slate-300 p-2 text-right">
//                         {formatSignedRp(printData.netCashIncrease)}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               )}

//               <div className="mt-8 flex justify-between text-center text-[10px]">
//                 <div className="w-[30%]">
//                   Dibuat Oleh,
//                   <div className="h-14" />( Accounting / Admin )
//                 </div>
//                 <div className="w-[30%]">
//                   Diperiksa Oleh,
//                   <div className="h-14" />( HEAD / SPV )
//                 </div>
//                 <div className="w-[30%]">
//                   Disetujui Oleh,
//                   <div className="h-14" />( Direktur )
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FinancialReportPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   type FormEvent,
// } from "react";
// import { useLocation } from "react-router-dom";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Download,
//   Printer,
//   RotateCcw,
//   Search,
//   TrendingUp,
//   Package,
//   X,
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

// type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
// type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

// type AccountBalanceRow = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type DetailTrxRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     description: string;
//     reference_no?: string | null;
//   } | null;
// };

// type ReportCacheEntry = {
//   reportData: AccountBalanceRow[];
//   netProfit: number;
//   cashFlowData: CashFlowData;
//   detailPendapatan: DetailTrxRow[];
//   detailHPP: DetailTrxRow[];
//   displayLabel: string;
// };

// type PrintPayload = {
//   reportType: ReportType;
//   reportTitle: string;
//   periodLabel: string;
//   printDate: string;
//   revenues: AccountBalanceRow[];
//   cogs: AccountBalanceRow[];
//   expenses: AccountBalanceRow[];
//   totalRevenues: number;
//   totalCogs: number;
//   totalExpenses: number;
//   grossProfit: number;
//   netProfit: number;
//   assets: AccountBalanceRow[];
//   liabilities: AccountBalanceRow[];
//   equities: AccountBalanceRow[];
//   totalAssets: number;
//   totalLiabilities: number;
//   totalEquities: number;
//   liabilitiesAndEquity: number;
//   cashFlowData: CashFlowData;
//   netOperating: number;
//   netInvesting: number;
//   netFinancing: number;
//   netCashIncrease: number;
// };

// type DetailTextCol = "description" | "account_code";
// type DetailSortCol = DetailTextCol | "date" | "amount";

// const DETAIL_TEXT_COLS: readonly DetailTextCol[] = [
//   "description",
//   "account_code",
// ];

// const REV_COL_LABELS: Record<DetailSortCol, string> = {
//   date: "Tanggal",
//   description: "Uraian Transaksi Lunas",
//   account_code: "No. Akun",
//   amount: "Nominal Diakui",
// };

// const HPP_COL_LABELS: Record<DetailSortCol, string> = {
//   date: "Tanggal",
//   description: "Uraian Pengiriman Surat Jalan",
//   account_code: "No. Akun",
//   amount: "Beban HPP",
// };

// const CACHE_PREFIX = "bmp_reports_v1_";
// const EMPTY_CASH_FLOW: CashFlowData = {
//   operating_in: 0,
//   operating_out: 0,
//   investing_in: 0,
//   investing_out: 0,
//   financing_in: 0,
//   financing_out: 0,
// };

// const REPORT_TITLES: Record<ReportType, string> = {
//   "profit-loss": "LAPORAN LABA RUGI (PROFIT & LOSS)",
//   "balance-sheet": "NERACA KEUANGAN (BALANCE SHEET)",
//   "cash-flow": "LAPORAN ARUS KAS (CASH FLOW)",
// };

// const buildReportCacheKey = (params: Record<string, string>) =>
//   `${CACHE_PREFIX}${params.type}_${params.period}_${params.date || ""}_${params.month || ""}_${params.year || ""}_${params.start_date || ""}_${params.end_date || ""}`;

// const todayStr = () => new Date().toISOString().split("T")[0];
// const currentMonthStr = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
// };
// const firstDayOfMonth = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
// };
// const currentYearStr = () => String(new Date().getFullYear());

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function FinancialReportPage() {
//   const location = useLocation();

//   const reportType: ReportType = location.pathname.includes("balance-sheet")
//     ? "balance-sheet"
//     : location.pathname.includes("cash-flow")
//     ? "cash-flow"
//     : "profit-loss";

//   const isProfitLoss = reportType === "profit-loss";
//   const isBalanceSheet = reportType === "balance-sheet";
//   const isCashFlow = reportType === "cash-flow";

//   // Filter State
//   const [period, setPeriod] = useState<PeriodMode>("all");
//   const [date, setDate] = useState(todayStr());
//   const [month, setMonth] = useState(currentMonthStr());
//   const [year, setYear] = useState(currentYearStr());
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(todayStr());

//   // Pencarian cepat 0ms pada daftar akun Laba Rugi / Neraca
//   const [accountSearch, setAccountSearch] = useState("");

//   // Kontrol 0ms Search & Per-Column Filter/Sort untuk Modal Detail Pendapatan
//   const [revSearch, setRevSearch] = useState("");
//   const revControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//     DETAIL_TEXT_COLS
//   );

//   // Kontrol 0ms Search & Per-Column Filter/Sort untuk Modal Detail HPP
//   const [hppSearch, setHppSearch] = useState("");
//   const hppControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//     DETAIL_TEXT_COLS
//   );

//   const initialCache = readSwrCache<ReportCacheEntry>(
//     buildReportCacheKey({ type: reportType, period: "all" })
//   );

//   // Data State
//   const [displayLabel, setDisplayLabel] = useState(
//     () => initialCache?.displayLabel ?? "Semua Periode"
//   );
//   const [reportData, setReportData] = useState<AccountBalanceRow[]>(
//     () => initialCache?.reportData ?? []
//   );
//   const [netProfit, setNetProfit] = useState<number>(
//     () => initialCache?.netProfit ?? 0
//   );
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>(
//     () => initialCache?.cashFlowData ?? EMPTY_CASH_FLOW
//   );
//   const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailPendapatan ?? []
//   );
//   const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailHPP ?? []
//   );

//   // UI State
//   const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [showRevenueModal, setShowRevenueModal] = useState(false);
//   const [showHppModal, setShowHppModal] = useState(false);
//   const [printData, setPrintData] = useState<PrintPayload | null>(null);

//   const buildQueryParams = useCallback(
//     (
//       overridePeriod = period,
//       overrideType = reportType
//     ): Record<string, string> => {
//       const params: Record<string, string> = {
//         type: overrideType,
//         period: overridePeriod,
//       };
//       if (overridePeriod === "daily") params.date = date;
//       if (overridePeriod === "monthly") params.month = month;
//       if (overridePeriod === "yearly") params.year = year;
//       if (overridePeriod === "custom") {
//         params.start_date = startDate;
//         params.end_date = endDate;
//       }
//       return params;
//     },
//     [period, reportType, date, month, year, startDate, endDate]
//   );

//   const fetchReport = useCallback(
//     async (params: Record<string, string>, forceRefresh = false) => {
//       const key = buildReportCacheKey(params);
//       const cached = !forceRefresh
//         ? readSwrCache<ReportCacheEntry>(key)
//         : null;

//       if (cached) {
//         setReportData(cached.reportData);
//         setNetProfit(cached.netProfit);
//         setCashFlowData(cached.cashFlowData);
//         setDetailPendapatan(cached.detailPendapatan);
//         setDetailHPP(cached.detailHPP);
//         setDisplayLabel(cached.displayLabel);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const res = await api.get("/reports", {
//           params: forceRefresh ? { ...params, refresh: 1 } : params,
//         });
//         const d = res.data?.data;
//         const fresh: ReportCacheEntry = {
//           reportData: d?.reportData ?? [],
//           netProfit: Number(d?.netProfit ?? 0),
//           cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
//           detailPendapatan: d?.detailPendapatan ?? [],
//           detailHPP: d?.detailHPP ?? [],
//           displayLabel:
//             d?.filter?.displayLabel ||
//             d?.filter?.periodLabel ||
//             "Semua Periode",
//         };

//         setReportData(fresh.reportData);
//         setNetProfit(fresh.netProfit);
//         setCashFlowData(fresh.cashFlowData);
//         setDetailPendapatan(fresh.detailPendapatan);
//         setDetailHPP(fresh.detailHPP);
//         setDisplayLabel(fresh.displayLabel);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan keuangan."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   // Muat ulang otomatis saat berpindah tab Laporan (Laba Rugi / Neraca / Arus Kas)
//   useEffect(() => {
//     setAccountSearch("");
//     fetchReport(buildQueryParams(period, reportType), false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [reportType]);

//   // Sinkronisasi global jika ada jurnal/transaksi baru di modul lain
//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(buildQueryParams(period, reportType), true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [period, reportType, buildQueryParams, fetchReport]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(buildQueryParams(period, reportType), false);
//   };

//   const handleReset = () => {
//     setPeriod("all");
//     setAccountSearch("");
//     fetchReport({ type: reportType, period: "all" }, false);
//   };

//   // Kelompokkan data + hitung total murni (tidak terpengaruh filter pencarian akun)
//   const {
//     revenues,
//     cogs,
//     expenses,
//     assets,
//     liabilities,
//     equities,
//     totalRevenues,
//     totalCogs,
//     totalExpenses,
//     grossProfit,
//     totalAssets,
//     totalLiabilities,
//     totalEquities,
//     liabilitiesAndEquity,
//     isBalanced,
//   } = useMemo(() => {
//     const rev = reportData.filter((r) => r.type === "Pendapatan");
//     const cg = reportData.filter((r) => r.type === "HPP");
//     const exp = reportData.filter((r) => r.type === "Beban");
//     const ast = reportData.filter((r) => r.type === "Harta");
//     const liab = reportData.filter((r) => r.type === "Kewajiban");
//     const eq = reportData.filter((r) => r.type === "Modal");

//     const tRev = rev.reduce((s, r) => s + r.balance, 0);
//     const tCg = cg.reduce((s, r) => s + r.balance, 0);
//     const tExp = exp.reduce((s, r) => s + r.balance, 0);
//     const tAst = ast.reduce((s, r) => s + r.balance, 0);
//     const tLiab = liab.reduce((s, r) => s + r.balance, 0);
//     const tEq = eq.reduce((s, r) => s + r.balance, 0);
//     const liabEq = tLiab + tEq + netProfit;

//     return {
//       revenues: rev,
//       cogs: cg,
//       expenses: exp,
//       assets: ast,
//       liabilities: liab,
//       equities: eq,
//       totalRevenues: tRev,
//       totalCogs: tCg,
//       totalExpenses: tExp,
//       grossProfit: tRev - tCg,
//       totalAssets: tAst,
//       totalLiabilities: tLiab,
//       totalEquities: tEq,
//       liabilitiesAndEquity: liabEq,
//       isBalanced: Math.round(tAst * 100) === Math.round(liabEq * 100),
//     };
//   }, [reportData, netProfit]);

//   // Penyaringan real-time 0ms pada daftar akun Laba Rugi & Neraca
//   const filterAccList = useCallback(
//     (list: AccountBalanceRow[]) => {
//       const q = accountSearch.trim().toLowerCase();
//       if (!q) return list;
//       return list.filter((a) => `${a.code} ${a.name}`.toLowerCase().includes(q));
//     },
//     [accountSearch]
//   );

//   const visibleRevenues = useMemo(
//     () => filterAccList(revenues),
//     [revenues, filterAccList]
//   );
//   const visibleCogs = useMemo(() => filterAccList(cogs), [cogs, filterAccList]);
//   const visibleExpenses = useMemo(
//     () => filterAccList(expenses),
//     [expenses, filterAccList]
//   );
//   const visibleAssets = useMemo(
//     () => filterAccList(assets),
//     [assets, filterAccList]
//   );
//   const visibleLiabilities = useMemo(
//     () => filterAccList(liabilities),
//     [liabilities, filterAccList]
//   );
//   const visibleEquities = useMemo(
//     () => filterAccList(equities),
//     [equities, filterAccList]
//   );

//   // --- MEMO MODAL DETAIL PENDAPATAN ---
//   const extractDetailText = useCallback(
//     (trx: DetailTrxRow, col: DetailTextCol): string => {
//       if (col === "account_code") return trx.account_code || "";
//       return trx.journal?.description || "";
//     },
//     []
//   );

//   const revAvailableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         detailPendapatan,
//         DETAIL_TEXT_COLS,
//         extractDetailText
//       ),
//     [detailPendapatan, extractDetailText]
//   );

//   const displayedDetailPendapatan = useMemo(() => {
//     const q = revSearch.trim().toLowerCase();

//     const filtered = detailPendapatan.filter((trx) => {
//       const desc = trx.journal?.description || "";
//       const ref = trx.journal?.reference_no || "";
//       const amount = Math.abs(trx.credit - trx.debit);

//       if (q !== "") {
//         const haystack = [
//           formatDate(trx.journal?.date),
//           desc,
//           ref,
//           trx.account_code,
//           String(amount),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       const descFilter = revControls.columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         if (
//           descFilter.text.trim() &&
//           !`${desc} ${ref}`
//             .toLowerCase()
//             .includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(desc, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       if (
//         !matchesTextColumnFilter(
//           trx.account_code,
//           revControls.columnFilters.account_code
//         )
//       ) {
//         return false;
//       }

//       return true;
//     });

//     if (!revControls.sortConfig) return filtered;
//     const { key, direction } = revControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (key === "amount") {
//         cmp =
//           Math.abs(a.credit - a.debit) - Math.abs(b.credit - b.debit);
//       } else {
//         cmp = compareStringsId(
//           extractDetailText(a, key),
//           extractDetailText(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     detailPendapatan,
//     revSearch,
//     revControls.columnFilters,
//     revControls.sortConfig,
//     extractDetailText,
//   ]);

//   const hasAnyRevFilter =
//     revSearch.trim() !== "" ||
//     revControls.hasActiveColumnFilters ||
//     revControls.sortConfig !== null;

//   // --- MEMO MODAL DETAIL HPP ---
//   const hppAvailableLetters = useMemo(
//     () => collectFirstLetters(detailHPP, DETAIL_TEXT_COLS, extractDetailText),
//     [detailHPP, extractDetailText]
//   );

//   const displayedDetailHPP = useMemo(() => {
//     const q = hppSearch.trim().toLowerCase();

//     const filtered = detailHPP.filter((trx) => {
//       const desc = trx.journal?.description || "";
//       const ref = trx.journal?.reference_no || "";
//       const amount = Math.abs(trx.debit - trx.credit);

//       if (q !== "") {
//         const haystack = [
//           formatDate(trx.journal?.date),
//           desc,
//           ref,
//           trx.account_code,
//           String(amount),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       const descFilter = hppControls.columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         if (
//           descFilter.text.trim() &&
//           !`${desc} ${ref}`
//             .toLowerCase()
//             .includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(desc, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       if (
//         !matchesTextColumnFilter(
//           trx.account_code,
//           hppControls.columnFilters.account_code
//         )
//       ) {
//         return false;
//       }

//       return true;
//     });

//     if (!hppControls.sortConfig) return filtered;
//     const { key, direction } = hppControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (key === "amount") {
//         cmp =
//           Math.abs(a.debit - a.credit) - Math.abs(b.debit - b.credit);
//       } else {
//         cmp = compareStringsId(
//           extractDetailText(a, key),
//           extractDetailText(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     detailHPP,
//     hppSearch,
//     hppControls.columnFilters,
//     hppControls.sortConfig,
//     extractDetailText,
//   ]);

//   const hasAnyHppFilter =
//     hppSearch.trim() !== "" ||
//     hppControls.hasActiveColumnFilters ||
//     hppControls.sortConfig !== null;

//   const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
//   const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
//   const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   // Print Preview instan (0ms dari memori), Excel tetap stream dari backend
//   const handleExport = async (format: "excel" | "pdf") => {
//     setErrorMsg("");

//     if (format === "pdf") {
//       const nowFormatted = new Date().toLocaleString("id-ID", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//       });
//       setPrintData({
//         reportType,
//         reportTitle: REPORT_TITLES[reportType],
//         periodLabel: displayLabel,
//         printDate: nowFormatted,
//         revenues,
//         cogs,
//         expenses,
//         totalRevenues,
//         totalCogs,
//         totalExpenses,
//         grossProfit,
//         netProfit,
//         assets,
//         liabilities,
//         equities,
//         totalAssets,
//         totalLiabilities,
//         totalEquities,
//         liabilitiesAndEquity,
//         cashFlowData,
//         netOperating,
//         netInvesting,
//         netFinancing,
//         netCashIncrease,
//       });
//       return;
//     }

//     setExporting(true);
//     const params = {
//       ...buildQueryParams(period, reportType),
//       format: "excel",
//     };

//     try {
//       const res = await api.get("/reports/export", {
//         params,
//         responseType: "blob",
//       });
//       const prefixMap: Record<ReportType, string> = {
//         "profit-loss": "Laba_Rugi",
//         "balance-sheet": "Neraca_Keuangan",
//         "cash-flow": "Arus_Kas",
//       };
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor laporan keuangan."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const yearOptions = Array.from(
//     { length: 7 },
//     (_, i) => new Date().getFullYear() + 1 - i
//   );

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center print:hidden">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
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
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
//                 Laporan Laba Rugi
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//                 Neraca Keuangan (Balance Sheet)
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
//                 Laporan Arus Kas (Cash Flow)
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             PT Berlianmandiri Perkasa
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={loading || exporting}
//             onClick={() => handleExport("excel")}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> Unduh Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading}
//             onClick={() => handleExport("pdf")}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF
//           </button>
//         </div>
//       </div>

//       {/* FILTER PERIODE + PENCARIAN AKUN 0ms */}
//       <div
//         className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden space-y-3 transition-colors ${
//           isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//         }`}
//       >
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-wrap items-end gap-3"
//         >
//           <div className="w-full sm:w-44">
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tipe Periode
//             </label>
//             <select
//               value={period}
//               onChange={(e) => setPeriod(e.target.value as PeriodMode)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//             >
//               <option value="all">Semua Waktu</option>
//               <option value="daily">Per Hari</option>
//               <option value="monthly">Per Bulan</option>
//               <option value="yearly">Per Tahun</option>
//               <option value="custom">Rentang Tanggal</option>
//             </select>
//           </div>

//           {period === "daily" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tanggal
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "monthly" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Bulan
//               </label>
//               <input
//                 type="month"
//                 value={month}
//                 onChange={(e) => setMonth(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "yearly" && (
//             <div className="w-full sm:w-32">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tahun
//               </label>
//               <select
//                 value={year}
//                 onChange={(e) => setYear(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//               >
//                 {yearOptions.map((y) => (
//                   <option key={y} value={String(y)}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           {period === "custom" && (
//             <div className="flex flex-wrap items-end gap-2">
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Dari Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Sampai Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//             </div>
//           )}

//           <div className="flex items-center gap-2">
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Tampilkan
//             </button>
//             {period !== "all" && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//                 title="Reset Periode"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               <b>Periode Aktif:</b> {displayLabel}
//             </span>

//             {(isProfitLoss || isBalanceSheet) && (
//               <div className="relative w-full sm:w-72">
//                 <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={accountSearch}
//                   onChange={(e) => setAccountSearch(e.target.value)}
//                   placeholder="Cari kode / nama akun di laporan (real-time)..."
//                   className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 {accountSearch && (
//                   <button
//                     type="button"
//                     onClick={() => setAccountSearch("")}
//                     className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-3.5 h-3.5" />
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* SKELETON LOADING */}
//       {loading ? (
//         <div
//           className={`space-y-4 animate-pulse print:hidden ${
//             isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//           }`}
//         >
//           {isBalanceSheet ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             </div>
//           ) : (
//             <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           )}
//         </div>
//       ) : (
//         <>
//           {/* 1. LABA RUGI */}
//           {isProfitLoss && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl print:hidden transition-colors">
//               <div className="space-y-6">
//                 {/* PENDAPATAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Pendapatan
//                   </h3>
//                   {visibleRevenues.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun pendapatan yang cocok.
//                     </p>
//                   ) : (
//                     visibleRevenues.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total Pendapatan</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowRevenueModal(true)}
//                         className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-blue-700 dark:text-blue-400">
//                       {formatRp(totalRevenues)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* HPP */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Harga Pokok Penjualan (HPP)
//                   </h3>
//                   {visibleCogs.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun HPP yang cocok.
//                     </p>
//                   ) : (
//                     visibleCogs.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total HPP</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowHppModal(true)}
//                         className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 dark:hover:bg-orange-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-orange-700 dark:text-orange-400">
//                       {formatRp(totalCogs)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
//                   <span>LABA KOTOR</span>
//                   <span>{formatSignedRp(grossProfit)}</span>
//                 </div>

//                 {/* BEBAN OPERASIONAL */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Beban Operasional
//                   </h3>
//                   {visibleExpenses.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun beban yang cocok.
//                     </p>
//                   ) : (
//                     visibleExpenses.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <span>Total Beban</span>
//                     <span className="text-red-700 dark:text-red-400">
//                       {formatRp(totalExpenses)}
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                     netProfit >= 0
//                       ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
//                   }`}
//                 >
//                   <span>LABA (RUGI) BERSIH</span>
//                   <span>{formatSignedRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 2. NERACA KEUANGAN */}
//           {isBalanceSheet && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl print:hidden">
//               {/* KOLOM AKTIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   AKTIVA (Harta)
//                 </h3>
//                 <div className="flex-1 space-y-2 mb-6">
//                   {visibleAssets.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun aktiva yang cocok.
//                     </p>
//                   ) : (
//                     visibleAssets.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                 </div>
//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
//                   <span>TOTAL AKTIVA</span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {formatSignedRp(totalAssets)}
//                   </span>
//                 </div>
//               </div>

//               {/* KOLOM PASIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   PASIVA (Kewajiban &amp; Modal)
//                 </h3>
//                 <div className="flex-1 space-y-6">
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Kewajiban (Utang)
//                     </h4>
//                     {visibleLiabilities.length === 0 && accountSearch ? (
//                       <p className="text-xs text-slate-400 italic py-1.5">
//                         Tidak ada akun kewajiban yang cocok.
//                       </p>
//                     ) : (
//                       visibleLiabilities.map((a) => (
//                         <div
//                           key={a.code}
//                           className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <span className="text-slate-600 dark:text-slate-300">
//                             [{a.code}] {a.name}
//                           </span>
//                           <span className="font-medium text-slate-800 dark:text-white">
//                             {formatSignedRp(a.balance)}
//                           </span>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Modal Ekuitas
//                     </h4>
//                     {visibleEquities.length === 0 && accountSearch ? (
//                       <p className="text-xs text-slate-400 italic py-1.5">
//                         Tidak ada akun modal yang cocok.
//                       </p>
//                     ) : (
//                       visibleEquities.map((a) => (
//                         <div
//                           key={a.code}
//                           className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <span className="text-slate-600 dark:text-slate-300">
//                             [{a.code}] {a.name}
//                           </span>
//                           <span className="font-medium text-slate-800 dark:text-white">
//                             {formatSignedRp(a.balance)}
//                           </span>
//                         </div>
//                       ))
//                     )}
//                     <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
//                       <span>Laba Berjalan (Tahun Ini)</span>
//                       <span>{formatSignedRp(netProfit)}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
//                   <span>TOTAL PASIVA</span>
//                   <span
//                     className={
//                       isBalanced
//                         ? "text-emerald-700 dark:text-emerald-400"
//                         : "text-red-600 dark:text-red-400"
//                     }
//                     title={
//                       !isBalanced
//                         ? "Terdapat selisih saldo yang belum seimbang!"
//                         : undefined
//                     }
//                   >
//                     {formatSignedRp(liabilitiesAndEquity)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 3. ARUS KAS */}
//           {isCashFlow && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl print:hidden transition-colors">
//               <div className="space-y-6">
//                 {/* OPERASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Operasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.operating_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.operating_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Diperoleh dari Aktivitas Operasi</span>
//                     <span
//                       className={
//                         netOperating >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netOperating)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* INVESTASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Investasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Penjualan Aset Tetap
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.investing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran untuk Pembelian Aset Tetap Baru
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.investing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>
//                       Kas Bersih yang Digunakan untuk Aktivitas Investasi
//                     </span>
//                     <span
//                       className={
//                         netInvesting >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netInvesting)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* PENDANAAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Pendanaan
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Setoran Modal / Pinjaman Bank
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.financing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Dividen / Pelunasan Hutang Bank
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.financing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>
//                       Kas Bersih yang Diperoleh dari Aktivitas Pendanaan
//                     </span>
//                     <span
//                       className={
//                         netFinancing >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netFinancing)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* TOTAL */}
//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                     netCashIncrease >= 0
//                       ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
//                   }`}
//                 >
//                   <span>KENAIKAN (PENURUNAN) KAS BERSIH</span>
//                   <span>{formatSignedRp(netCashIncrease)}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* MODAL DETAIL PENDAPATAN (REAL-TIME 0ms SEARCH & FILTER/SORTIR PER KOLOM) */}
//       {showRevenueModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => {
//             revControls.setOpenFilterCol(null);
//             setShowRevenueModal(false);
//           }}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                   <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
//                   Rincian Transaksi Pendapatan
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     revControls.setOpenFilterCol(null);
//                     setShowRevenueModal(false);
//                   }}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={revSearch}
//                     onChange={(e) => setRevSearch(e.target.value)}
//                     placeholder="Cari uraian transaksi, no. ref, no. akun, atau nominal (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   {revSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setRevSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyRevFilter && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setRevSearch("");
//                       revControls.resetAllColumnControls();
//                     }}
//                     className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset
//                   </button>
//                 )}
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   Menampilkan{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {displayedDetailPendapatan.length}
//                   </b>{" "}
//                   dari{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {detailPendapatan.length}
//                   </b>{" "}
//                   transaksi
//                 </span>

//                 {hasAnyRevFilter && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {DETAIL_TEXT_COLS.map((col) => {
//                       const f = revControls.columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                         >
//                           {REV_COL_LABELS[col]}:
//                           {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => revControls.resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {revControls.sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         Urut: {REV_COL_LABELS[revControls.sortConfig.key]} (
//                         {revControls.sortConfig.direction === "asc"
//                           ? "Asc"
//                           : "Desc"}
//                         )
//                         <button
//                           type="button"
//                           onClick={() => revControls.setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 w-36">
//                       <NumericColumnHeader
//                         label="Tanggal"
//                         colKey="date"
//                         sortConfig={revControls.sortConfig}
//                         onToggleSort={revControls.toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3">
//                       <TextColumnHeader
//                         label="Uraian Transaksi Lunas"
//                         colKey="description"
//                         sortConfig={revControls.sortConfig}
//                         filter={revControls.columnFilters.description}
//                         isOpen={revControls.openFilterCol?.key === "description"}
//                         onToggleSort={revControls.toggleSort}
//                         onOpenPopover={revControls.openPopover}
//                       />
//                     </th>
//                     <th className="p-3 w-32">
//                       <TextColumnHeader
//                         label="No. Akun"
//                         colKey="account_code"
//                         sortConfig={revControls.sortConfig}
//                         filter={revControls.columnFilters.account_code}
//                         isOpen={
//                           revControls.openFilterCol?.key === "account_code"
//                         }
//                         onToggleSort={revControls.toggleSort}
//                         onOpenPopover={revControls.openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3 w-40">
//                       <NumericColumnHeader
//                         label="Nominal Diakui"
//                         colKey="amount"
//                         sortConfig={revControls.sortConfig}
//                         onToggleSort={revControls.toggleSort}
//                         align="right"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedDetailPendapatan.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyRevFilter
//                           ? "Tidak ada transaksi pendapatan yang cocok dengan pencarian atau filter."
//                           : "Belum ada rincian transaksi pendapatan yang tercatat."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedDetailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
//                           {formatRp(Math.abs(trx.credit - trx.debit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HPP (REAL-TIME 0ms SEARCH & FILTER/SORTIR PER KOLOM) */}
//       {showHppModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm print:hidden"
//           onClick={() => {
//             hppControls.setOpenFilterCol(null);
//             setShowHppModal(false);
//           }}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                   <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />{" "}
//                   Rincian Pemotongan HPP (Barang Keluar)
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     hppControls.setOpenFilterCol(null);
//                     setShowHppModal(false);
//                   }}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={hppSearch}
//                     onChange={(e) => setHppSearch(e.target.value)}
//                     placeholder="Cari uraian surat jalan, no. ref, no. akun, atau beban HPP (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                   {hppSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setHppSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyHppFilter && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setHppSearch("");
//                       hppControls.resetAllColumnControls();
//                     }}
//                     className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset
//                   </button>
//                 )}
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   Menampilkan{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {displayedDetailHPP.length}
//                   </b>{" "}
//                   dari{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {detailHPP.length}
//                   </b>{" "}
//                   transaksi
//                 </span>

//                 {hasAnyHppFilter && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {DETAIL_TEXT_COLS.map((col) => {
//                       const f = hppControls.columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                         >
//                           {HPP_COL_LABELS[col]}:
//                           {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => hppControls.resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {hppControls.sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         Urut: {HPP_COL_LABELS[hppControls.sortConfig.key]} (
//                         {hppControls.sortConfig.direction === "asc"
//                           ? "Asc"
//                           : "Desc"}
//                         )
//                         <button
//                           type="button"
//                           onClick={() => hppControls.setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 w-36">
//                       <NumericColumnHeader
//                         label="Tanggal"
//                         colKey="date"
//                         sortConfig={hppControls.sortConfig}
//                         onToggleSort={hppControls.toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3">
//                       <TextColumnHeader
//                         label="Uraian Pengiriman Surat Jalan"
//                         colKey="description"
//                         sortConfig={hppControls.sortConfig}
//                         filter={hppControls.columnFilters.description}
//                         isOpen={hppControls.openFilterCol?.key === "description"}
//                         onToggleSort={hppControls.toggleSort}
//                         onOpenPopover={hppControls.openPopover}
//                       />
//                     </th>
//                     <th className="p-3 w-32">
//                       <TextColumnHeader
//                         label="No. Akun"
//                         colKey="account_code"
//                         sortConfig={hppControls.sortConfig}
//                         filter={hppControls.columnFilters.account_code}
//                         isOpen={
//                           hppControls.openFilterCol?.key === "account_code"
//                         }
//                         onToggleSort={hppControls.toggleSort}
//                         onOpenPopover={hppControls.openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3 w-40">
//                       <NumericColumnHeader
//                         label="Beban HPP"
//                         colKey="amount"
//                         sortConfig={hppControls.sortConfig}
//                         onToggleSort={hppControls.toggleSort}
//                         align="right"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedDetailHPP.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyHppFilter
//                           ? "Tidak ada rincian HPP yang cocok dengan pencarian atau filter."
//                           : "Belum ada rincian pemotongan HPP yang tercatat."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedDetailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
//                           {formatRp(Math.abs(trx.debit - trx.credit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* POPOVER FILTER KOLOM MODAL PENDAPATAN */}
//       <ColumnFilterPopover
//         openFilterCol={revControls.openFilterCol}
//         columnLabels={REV_COL_LABELS}
//         columnFilters={revControls.columnFilters}
//         availableLetters={revAvailableLetters}
//         sortConfig={revControls.sortConfig}
//         onClose={() => revControls.setOpenFilterCol(null)}
//         onExplicitSort={revControls.setExplicitSort}
//         onUpdateFilter={revControls.updateColumnFilter}
//         onResetColumn={revControls.resetColumnFilter}
//       />

//       {/* POPOVER FILTER KOLOM MODAL HPP */}
//       <ColumnFilterPopover
//         openFilterCol={hppControls.openFilterCol}
//         columnLabels={HPP_COL_LABELS}
//         columnFilters={hppControls.columnFilters}
//         availableLetters={hppAvailableLetters}
//         sortConfig={hppControls.sortConfig}
//         onClose={() => hppControls.setOpenFilterCol(null)}
//         onExplicitSort={hppControls.setExplicitSort}
//         onUpdateFilter={hppControls.updateColumnFilter}
//         onResetColumn={hppControls.resetColumnFilter}
//       />

//       {/* PRINT PREVIEW A4 PORTRAIT */}
//       {printData && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setPrintData(null)}
//         >
//           <style>{`@media print { @page { size: A4 portrait; margin: 14mm; } }`}</style>
//           <div
//             className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-blue-950 text-white print:hidden">
//               <span className="font-bold text-sm">{printData.reportTitle}</span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => window.print()}
//                   className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
//                 >
//                   <Printer className="w-4 h-4" /> Cetak Laporan (PDF)
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setPrintData(null)}
//                   className="bg-blue-900 hover:bg-blue-800 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Cetak A4 */}
//             <div className="p-8 text-slate-800 text-[11px] font-sans">
//               <div className="flex justify-between items-end border-b-2 border-blue-900 pb-2 mb-4">
//                 <div>
//                   <div className="text-[17px] font-bold text-blue-900">
//                     PT. BERLIAN MANDIRI PERKASA
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Laporan Keuangan Resmi Sistem ERP
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-[13px] font-bold">
//                     {printData.reportTitle}
//                   </div>
//                   <div className="text-[10px] font-bold text-slate-800 mt-0.5">
//                     {printData.periodLabel}
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Dicetak pada: {printData.printDate}
//                   </div>
//                 </div>
//               </div>

//               {printData.reportType === "profit-loss" && (
//                 <table className="w-full border-collapse mb-4">
//                   <thead>
//                     <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                       <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                         Kode
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                         Nama Akun / Keterangan
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                         Jumlah
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         PENDAPATAN
//                       </td>
//                     </tr>
//                     {printData.revenues.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi pendapatan.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.revenues.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total Pendapatan
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalRevenues)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         HARGA POKOK PENJUALAN (HPP)
//                       </td>
//                     </tr>
//                     {printData.cogs.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi HPP.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.cogs.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total HPP
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalCogs)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-200 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         LABA KOTOR
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.grossProfit)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         BEBAN OPERASIONAL
//                       </td>
//                     </tr>
//                     {printData.expenses.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5 text-center"
//                         >
//                           Tidak ada mutasi beban operasional.
//                         </td>
//                       </tr>
//                     ) : (
//                       printData.expenses.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Total Beban Operasional
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.totalExpenses)}
//                       </td>
//                     </tr>

//                     <tr
//                       className={`font-bold text-xs ${
//                         printData.netProfit >= 0
//                           ? "bg-green-100 text-green-900"
//                           : "bg-red-100 text-red-900"
//                       }`}
//                     >
//                       <td colSpan={2} className="border border-slate-300 p-2">
//                         LABA (RUGI) BERSIH
//                       </td>
//                       <td className="border border-slate-300 p-2 text-right">
//                         {formatSignedRp(printData.netProfit)}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               )}

//               {printData.reportType === "balance-sheet" && (
//                 <>
//                   <table className="w-full border-collapse mb-4">
//                     <thead>
//                       <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                         <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                           Kode
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                           AKTIVA (HARTA)
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                           Saldo
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {printData.assets.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr className="bg-green-100 text-green-900 font-bold text-xs">
//                         <td colSpan={2} className="border border-slate-300 p-2">
//                           TOTAL AKTIVA
//                         </td>
//                         <td className="border border-slate-300 p-2 text-right">
//                           {formatSignedRp(printData.totalAssets)}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>

//                   <table className="w-full border-collapse mb-4">
//                     <thead>
//                       <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                         <th className="border border-slate-300 p-1.5 w-[15%] text-center">
//                           Kode
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[55%] text-left">
//                           PASIVA (KEWAJIBAN &amp; MODAL)
//                         </th>
//                         <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                           Saldo
//                         </th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       <tr className="bg-slate-100 font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           KEWAJIBAN (UTANG)
//                         </td>
//                       </tr>
//                       {printData.liabilities.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr className="bg-slate-50 font-bold">
//                         <td
//                           colSpan={2}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           Total Kewajiban
//                         </td>
//                         <td className="border border-slate-300 p-1.5 text-right">
//                           {formatSignedRp(printData.totalLiabilities)}
//                         </td>
//                       </tr>

//                       <tr className="bg-slate-100 font-bold">
//                         <td
//                           colSpan={3}
//                           className="border border-slate-300 p-1.5"
//                         >
//                           MODAL EKUITAS
//                         </td>
//                       </tr>
//                       {printData.equities.map((a) => (
//                         <tr key={a.code}>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {a.code}
//                           </td>
//                           <td className="border border-slate-300 p-1.5">
//                             {a.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right">
//                             {formatSignedRp(a.balance)}
//                           </td>
//                         </tr>
//                       ))}
//                       <tr>
//                         <td className="border border-slate-300 p-1.5 text-center">
//                           -
//                         </td>
//                         <td className="border border-slate-300 p-1.5 font-bold">
//                           Laba Berjalan (Tahun Ini)
//                         </td>
//                         <td className="border border-slate-300 p-1.5 text-right font-bold">
//                           {formatSignedRp(printData.netProfit)}
//                         </td>
//                       </tr>

//                       <tr
//                         className={`font-bold text-xs ${
//                           Math.round(printData.totalAssets * 100) ===
//                           Math.round(printData.liabilitiesAndEquity * 100)
//                             ? "bg-green-100 text-green-900"
//                             : "bg-red-100 text-red-900"
//                         }`}
//                       >
//                         <td colSpan={2} className="border border-slate-300 p-2">
//                           TOTAL PASIVA (KEWAJIBAN + MODAL)
//                         </td>
//                         <td className="border border-slate-300 p-2 text-right">
//                           {formatSignedRp(printData.liabilitiesAndEquity)}
//                         </td>
//                       </tr>
//                     </tbody>
//                   </table>
//                 </>
//               )}

//               {printData.reportType === "cash-flow" && (
//                 <table className="w-full border-collapse mb-4">
//                   <thead>
//                     <tr className="bg-blue-900 text-white uppercase text-[10px]">
//                       <th className="border border-slate-300 p-1.5 w-[12%] text-center">
//                         Arus
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[58%] text-left">
//                         Uraian Aktivitas Arus Kas
//                       </th>
//                       <th className="border border-slate-300 p-1.5 w-[30%] text-right">
//                         Jumlah
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS OPERASI
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.operating_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.operating_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih dari Aktivitas Operasi
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netOperating)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS INVESTASI
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan dari Penjualan Aset Tetap
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.investing_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran untuk Pembelian Aset Tetap Baru
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.investing_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih untuk Aktivitas Investasi
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netInvesting)}
//                       </td>
//                     </tr>

//                     <tr className="bg-slate-100 font-bold">
//                       <td colSpan={3} className="border border-slate-300 p-1.5">
//                         ARUS KAS DARI AKTIVITAS PENDANAAN
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         IN
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Penerimaan dari Setoran Modal / Pinjaman Bank
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.cashFlowData.financing_in)}
//                       </td>
//                     </tr>
//                     <tr>
//                       <td className="border border-slate-300 p-1.5 text-center">
//                         OUT
//                       </td>
//                       <td className="border border-slate-300 p-1.5">
//                         Pembayaran Dividen / Pelunasan Hutang Bank
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(-printData.cashFlowData.financing_out)}
//                       </td>
//                     </tr>
//                     <tr className="bg-slate-50 font-bold">
//                       <td colSpan={2} className="border border-slate-300 p-1.5">
//                         Kas Bersih dari Aktivitas Pendanaan
//                       </td>
//                       <td className="border border-slate-300 p-1.5 text-right">
//                         {formatSignedRp(printData.netFinancing)}
//                       </td>
//                     </tr>

//                     <tr
//                       className={`font-bold text-xs ${
//                         printData.netCashIncrease >= 0
//                           ? "bg-green-100 text-green-900"
//                           : "bg-red-100 text-red-900"
//                       }`}
//                     >
//                       <td colSpan={2} className="border border-slate-300 p-2">
//                         KENAIKAN (PENURUNAN) KAS BERSIH
//                       </td>
//                       <td className="border border-slate-300 p-2 text-right">
//                         {formatSignedRp(printData.netCashIncrease)}
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               )}

//               <div className="mt-8 flex justify-between text-center text-[10px]">
//                 <div className="w-[30%]">
//                   Dibuat Oleh,
//                   <div className="h-14" />( Accounting / Admin )
//                 </div>
//                 <div className="w-[30%]">
//                   Diperiksa Oleh,
//                   <div className="h-14" />( HEAD / SPV )
//                 </div>
//                 <div className="w-[30%]">
//                   Disetujui Oleh,
//                   <div className="h-14" />( Direktur )
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FinancialReportPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   type FormEvent,
// } from "react";
// import { useLocation } from "react-router-dom";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Download,
//   Printer,
//   RotateCcw,
//   Search,
//   TrendingUp,
//   Package,
//   X,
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

// type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
// type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

// type AccountBalanceRow = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type DetailTrxRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     description: string;
//     reference_no?: string | null;
//   } | null;
// };

// type ReportCacheEntry = {
//   reportData: AccountBalanceRow[];
//   netProfit: number;
//   cashFlowData: CashFlowData;
//   detailPendapatan: DetailTrxRow[];
//   detailHPP: DetailTrxRow[];
//   displayLabel: string;
// };

// type PrintPayload = {
//   reportType: ReportType;
//   reportTitle: string;
//   periodLabel: string;
//   printDate: string;
//   revenues: AccountBalanceRow[];
//   cogs: AccountBalanceRow[];
//   expenses: AccountBalanceRow[];
//   totalRevenues: number;
//   totalCogs: number;
//   totalExpenses: number;
//   grossProfit: number;
//   netProfit: number;
//   assets: AccountBalanceRow[];
//   liabilities: AccountBalanceRow[];
//   equities: AccountBalanceRow[];
//   totalAssets: number;
//   totalLiabilities: number;
//   totalEquities: number;
//   liabilitiesAndEquity: number;
//   cashFlowData: CashFlowData;
//   netOperating: number;
//   netInvesting: number;
//   netFinancing: number;
//   netCashIncrease: number;
// };

// type DetailTextCol = "description" | "account_code";
// type DetailSortCol = DetailTextCol | "date" | "amount";

// const DETAIL_TEXT_COLS: readonly DetailTextCol[] = [
//   "description",
//   "account_code",
// ];

// const REV_COL_LABELS: Record<DetailSortCol, string> = {
//   date: "Tanggal",
//   description: "Uraian Transaksi Lunas",
//   account_code: "No. Akun",
//   amount: "Nominal Diakui",
// };

// const HPP_COL_LABELS: Record<DetailSortCol, string> = {
//   date: "Tanggal",
//   description: "Uraian Pengiriman Surat Jalan",
//   account_code: "No. Akun",
//   amount: "Beban HPP",
// };

// const CACHE_PREFIX = "bmp_reports_v1_";
// const EMPTY_CASH_FLOW: CashFlowData = {
//   operating_in: 0,
//   operating_out: 0,
//   investing_in: 0,
//   investing_out: 0,
//   financing_in: 0,
//   financing_out: 0,
// };

// const REPORT_TITLES: Record<ReportType, string> = {
//   "profit-loss": "LAPORAN LABA RUGI (PROFIT & LOSS)",
//   "balance-sheet": "NERACA KEUANGAN (BALANCE SHEET)",
//   "cash-flow": "LAPORAN ARUS KAS (CASH FLOW)",
// };

// const buildReportCacheKey = (params: Record<string, string>) =>
//   `${CACHE_PREFIX}${params.type}_${params.period}_${params.date || ""}_${
//     params.month || ""
//   }_${params.year || ""}_${params.start_date || ""}_${params.end_date || ""}`;

// const todayStr = () => new Date().toISOString().split("T")[0];
// const currentMonthStr = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
// };
// const firstDayOfMonth = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
// };
// const currentYearStr = () => String(new Date().getFullYear());

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const renderAccountRowsHtml = (
//   rows: AccountBalanceRow[],
//   emptyLabel: string
// ): string => {
//   if (rows.length === 0) {
//     return `<tr><td colspan="3" class="center text-muted">${escapeHtml(
//       emptyLabel
//     )}</td></tr>`;
//   }
//   return rows
//     .map(
//       (a) => `
//         <tr>
//           <td class="center font-mono">${escapeHtml(a.code)}</td>
//           <td>${escapeHtml(a.name)}</td>
//           <td class="right">${escapeHtml(formatSignedRp(a.balance))}</td>
//         </tr>`
//     )
//     .join("");
// };

// const buildFinancialReportHtml = (data: PrintPayload): string => {
//   let contentHtml = "";

//   if (data.reportType === "profit-loss") {
//     const netClass = data.netProfit >= 0 ? "highlight-green" : "highlight-red";
//     contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">Kode</th>
//             <th style="width: 55%;" class="left">Nama Akun / Keterangan</th>
//             <th style="width: 30%;" class="right">Jumlah</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">PENDAPATAN</td></tr>
//           ${renderAccountRowsHtml(data.revenues, "Tidak ada mutasi pendapatan.")}
//           <tr class="subtotal-row">
//             <td colspan="2">Total Pendapatan</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.totalRevenues))}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">HARGA POKOK PENJUALAN (HPP)</td></tr>
//           ${renderAccountRowsHtml(data.cogs, "Tidak ada mutasi HPP.")}
//           <tr class="subtotal-row">
//             <td colspan="2">Total HPP</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.totalCogs))}</td>
//           </tr>
//           <tr class="gross-row">
//             <td colspan="2">LABA KOTOR</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.grossProfit))}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">BEBAN OPERASIONAL</td></tr>
//           ${renderAccountRowsHtml(
//             data.expenses,
//             "Tidak ada mutasi beban operasional."
//           )}
//           <tr class="subtotal-row">
//             <td colspan="2">Total Beban Operasional</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.totalExpenses))}</td>
//           </tr>

//           <tr class="final-row ${netClass}">
//             <td colspan="2">LABA (RUGI) BERSIH</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.netProfit))}</td>
//           </tr>
//         </tbody>
//       </table>`;
//   } else if (data.reportType === "balance-sheet") {
//     const isBal =
//       Math.round(data.totalAssets * 100) ===
//       Math.round(data.liabilitiesAndEquity * 100);
//     const pasivaClass = isBal ? "highlight-green" : "highlight-red";

//     contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">Kode</th>
//             <th style="width: 55%;" class="left">AKTIVA (HARTA)</th>
//             <th style="width: 30%;" class="right">Saldo</th>
//           </tr>
//         </thead>
//         <tbody>
//           ${renderAccountRowsHtml(data.assets, "Tidak ada akun aktiva.")}
//           <tr class="final-row highlight-green">
//             <td colspan="2">TOTAL AKTIVA</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.totalAssets))}</td>
//           </tr>
//         </tbody>
//       </table>

//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">Kode</th>
//             <th style="width: 55%;" class="left">PASIVA (KEWAJIBAN &amp; MODAL)</th>
//             <th style="width: 30%;" class="right">Saldo</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">KEWAJIBAN (UTANG)</td></tr>
//           ${renderAccountRowsHtml(data.liabilities, "Tidak ada akun kewajiban.")}
//           <tr class="subtotal-row">
//             <td colspan="2">Total Kewajiban</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.totalLiabilities)
//             )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">MODAL EKUITAS</td></tr>
//           ${renderAccountRowsHtml(data.equities, "Tidak ada akun modal.")}
//           <tr>
//             <td class="center">-</td>
//             <td class="bold">Laba Berjalan (Tahun Ini)</td>
//             <td class="right bold">${escapeHtml(
//               formatSignedRp(data.netProfit)
//             )}</td>
//           </tr>

//           <tr class="final-row ${pasivaClass}">
//             <td colspan="2">TOTAL PASIVA (KEWAJIBAN + MODAL)</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.liabilitiesAndEquity)
//             )}</td>
//           </tr>
//         </tbody>
//       </table>`;
//   } else {
//     const cashClass =
//       data.netCashIncrease >= 0 ? "highlight-green" : "highlight-red";

//     contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 12%;" class="center">Arus</th>
//             <th style="width: 58%;" class="left">Uraian Aktivitas Arus Kas</th>
//             <th style="width: 30%;" class="right">Jumlah</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">ARUS KAS DARI AKTIVITAS OPERASI</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.cashFlowData.operating_in)
//             )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>Pembayaran Kas ke Pemasok &amp; Biaya Operasional</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(-data.cashFlowData.operating_out)
//             )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">Kas Bersih dari Aktivitas Operasi</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.netOperating))}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">ARUS KAS DARI AKTIVITAS INVESTASI</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>Penerimaan dari Penjualan Aset Tetap</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.cashFlowData.investing_in)
//             )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>Pembayaran untuk Pembelian Aset Tetap Baru</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(-data.cashFlowData.investing_out)
//             )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">Kas Bersih untuk Aktivitas Investasi</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.netInvesting))}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">ARUS KAS DARI AKTIVITAS PENDANAAN</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>Penerimaan dari Setoran Modal / Pinjaman Bank</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.cashFlowData.financing_in)
//             )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>Pembayaran Dividen / Pelunasan Hutang Bank</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(-data.cashFlowData.financing_out)
//             )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">Kas Bersih dari Aktivitas Pendanaan</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.netFinancing))}</td>
//           </tr>

//           <tr class="final-row ${cashClass}">
//             <td colspan="2">KENAIKAN (PENURUNAN) KAS BERSIH</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.netCashIncrease)
//             )}</td>
//           </tr>
//         </tbody>
//       </table>`;
//   }

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportTitle)} - ${escapeHtml(
//     data.periodLabel
//   )}</title>
//   <style>
//     @page { size: A4 portrait; margin: 14mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1e3a8a; padding-bottom: 8px; margin-bottom: 16px; gap: 12px; }
//     .company-name { font-size: 17px; font-weight: bold; color: #1e3a8a; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .header-right { text-align: right; }
//     .doc-title { font-size: 13px; font-weight: bold; color: #0f172a; }
//     .period-label { font-size: 10.5px; font-weight: bold; color: #1e293b; margin-top: 3px; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
//     thead th { background-color: #1e3a8a; color: #ffffff; text-transform: uppercase; font-size: 10px; font-weight: bold; }
//     .section-row td { background-color: #f1f5f9; font-weight: bold; color: #0f172a; }
//     .subtotal-row td { background-color: #f8fafc; font-weight: bold; }
//     .gross-row td { background-color: #e2e8f0; font-weight: bold; }
//     .final-row td { font-weight: bold; font-size: 12px; padding: 8px; }
//     .highlight-green td { background-color: #dcfce7; color: #14532d; }
//     .highlight-red td { background-color: #fee2e2; color: #7f1d1d; }
//     .left { text-align: left; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .text-muted { color: #64748b; font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .signatures { display: flex; justify-content: space-between; margin-top: 32px; text-align: center; font-size: 10.5px; page-break-inside: avoid; }
//     .sign-box { width: 30%; }
//     .sign-space { height: 56px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">Laporan Keuangan Resmi Sistem ERP</div>
//     </div>
//     <div class="header-right">
//       <div class="doc-title">${escapeHtml(data.reportTitle)}</div>
//       <div class="period-label">${escapeHtml(data.periodLabel)}</div>
//       <div class="print-meta">Dicetak pada: ${escapeHtml(data.printDate)}</div>
//     </div>
//   </div>

//   ${contentHtml}

//   <div class="signatures">
//     <div class="sign-box">
//       Dibuat Oleh,
//       <div class="sign-space"></div>
//       ( Accounting / Admin )
//     </div>
//     <div class="sign-box">
//       Diperiksa Oleh,
//       <div class="sign-space"></div>
//       ( HEAD / SPV )
//     </div>
//     <div class="sign-box">
//       Disetujui Oleh,
//       <div class="sign-space"></div>
//       ( Direktur )
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printFinancialReportDirect = (data: PrintPayload) => {
//   const html = buildFinancialReportHtml(data);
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

//   const prefixMap: Record<ReportType, string> = {
//     "profit-loss": "Laporan_Laba_Rugi",
//     "balance-sheet": "Neraca_Keuangan",
//     "cash-flow": "Laporan_Arus_Kas",
//   };

//   const prevTitle = document.title;
//   document.title = `${prefixMap[data.reportType]}_${todayStr()}`;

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

// export default function FinancialReportPage() {
//   const location = useLocation();

//   const reportType: ReportType = location.pathname.includes("balance-sheet")
//     ? "balance-sheet"
//     : location.pathname.includes("cash-flow")
//     ? "cash-flow"
//     : "profit-loss";

//   const isProfitLoss = reportType === "profit-loss";
//   const isBalanceSheet = reportType === "balance-sheet";
//   const isCashFlow = reportType === "cash-flow";

//   // Filter State
//   const [period, setPeriod] = useState<PeriodMode>("all");
//   const [date, setDate] = useState(todayStr());
//   const [month, setMonth] = useState(currentMonthStr());
//   const [year, setYear] = useState(currentYearStr());
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(todayStr());

//   // Pencarian cepat 0ms pada daftar akun Laba Rugi / Neraca
//   const [accountSearch, setAccountSearch] = useState("");

//   // Kontrol 0ms Search & Per-Column Filter/Sort untuk Modal Detail Pendapatan
//   const [revSearch, setRevSearch] = useState("");
//   const revControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//     DETAIL_TEXT_COLS
//   );

//   // Kontrol 0ms Search & Per-Column Filter/Sort untuk Modal Detail HPP
//   const [hppSearch, setHppSearch] = useState("");
//   const hppControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//     DETAIL_TEXT_COLS
//   );

//   const initialCache = readSwrCache<ReportCacheEntry>(
//     buildReportCacheKey({ type: reportType, period: "all" })
//   );

//   // Data State
//   const [displayLabel, setDisplayLabel] = useState(
//     () => initialCache?.displayLabel ?? "Semua Periode"
//   );
//   const [reportData, setReportData] = useState<AccountBalanceRow[]>(
//     () => initialCache?.reportData ?? []
//   );
//   const [netProfit, setNetProfit] = useState<number>(
//     () => initialCache?.netProfit ?? 0
//   );
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>(
//     () => initialCache?.cashFlowData ?? EMPTY_CASH_FLOW
//   );
//   const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailPendapatan ?? []
//   );
//   const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailHPP ?? []
//   );

//   // UI State
//   const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [showRevenueModal, setShowRevenueModal] = useState(false);
//   const [showHppModal, setShowHppModal] = useState(false);

//   const buildQueryParams = useCallback(
//     (
//       overridePeriod = period,
//       overrideType = reportType
//     ): Record<string, string> => {
//       const params: Record<string, string> = {
//         type: overrideType,
//         period: overridePeriod,
//       };
//       if (overridePeriod === "daily") params.date = date;
//       if (overridePeriod === "monthly") params.month = month;
//       if (overridePeriod === "yearly") params.year = year;
//       if (overridePeriod === "custom") {
//         params.start_date = startDate;
//         params.end_date = endDate;
//       }
//       return params;
//     },
//     [period, reportType, date, month, year, startDate, endDate]
//   );

//   const fetchReport = useCallback(
//     async (params: Record<string, string>, forceRefresh = false) => {
//       const key = buildReportCacheKey(params);
//       const cached = !forceRefresh
//         ? readSwrCache<ReportCacheEntry>(key)
//         : null;

//       if (cached) {
//         setReportData(cached.reportData);
//         setNetProfit(cached.netProfit);
//         setCashFlowData(cached.cashFlowData);
//         setDetailPendapatan(cached.detailPendapatan);
//         setDetailHPP(cached.detailHPP);
//         setDisplayLabel(cached.displayLabel);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const res = await api.get("/reports", {
//           params: forceRefresh ? { ...params, refresh: 1 } : params,
//         });
//         const d = res.data?.data;
//         const fresh: ReportCacheEntry = {
//           reportData: d?.reportData ?? [],
//           netProfit: Number(d?.netProfit ?? 0),
//           cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
//           detailPendapatan: d?.detailPendapatan ?? [],
//           detailHPP: d?.detailHPP ?? [],
//           displayLabel:
//             d?.filter?.displayLabel ||
//             d?.filter?.periodLabel ||
//             "Semua Periode",
//         };

//         setReportData(fresh.reportData);
//         setNetProfit(fresh.netProfit);
//         setCashFlowData(fresh.cashFlowData);
//         setDetailPendapatan(fresh.detailPendapatan);
//         setDetailHPP(fresh.detailHPP);
//         setDisplayLabel(fresh.displayLabel);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan keuangan."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   // Muat ulang otomatis saat berpindah tab Laporan (Laba Rugi / Neraca / Arus Kas)
//   useEffect(() => {
//     setAccountSearch("");
//     fetchReport(buildQueryParams(period, reportType), false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [reportType]);

//   // Sinkronisasi global jika ada jurnal/transaksi baru di modul lain
//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(buildQueryParams(period, reportType), true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [period, reportType, buildQueryParams, fetchReport]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(buildQueryParams(period, reportType), false);
//   };

//   const handleReset = () => {
//     setPeriod("all");
//     setAccountSearch("");
//     fetchReport({ type: reportType, period: "all" }, false);
//   };

//   // Kelompokkan data + hitung total murni (tidak terpengaruh filter pencarian akun)
//   const {
//     revenues,
//     cogs,
//     expenses,
//     assets,
//     liabilities,
//     equities,
//     totalRevenues,
//     totalCogs,
//     totalExpenses,
//     grossProfit,
//     totalAssets,
//     totalLiabilities,
//     totalEquities,
//     liabilitiesAndEquity,
//     isBalanced,
//   } = useMemo(() => {
//     const rev = reportData.filter((r) => r.type === "Pendapatan");
//     const cg = reportData.filter((r) => r.type === "HPP");
//     const exp = reportData.filter((r) => r.type === "Beban");
//     const ast = reportData.filter((r) => r.type === "Harta");
//     const liab = reportData.filter((r) => r.type === "Kewajiban");
//     const eq = reportData.filter((r) => r.type === "Modal");

//     const tRev = rev.reduce((s, r) => s + r.balance, 0);
//     const tCg = cg.reduce((s, r) => s + r.balance, 0);
//     const tExp = exp.reduce((s, r) => s + r.balance, 0);
//     const tAst = ast.reduce((s, r) => s + r.balance, 0);
//     const tLiab = liab.reduce((s, r) => s + r.balance, 0);
//     const tEq = eq.reduce((s, r) => s + r.balance, 0);
//     const liabEq = tLiab + tEq + netProfit;

//     return {
//       revenues: rev,
//       cogs: cg,
//       expenses: exp,
//       assets: ast,
//       liabilities: liab,
//       equities: eq,
//       totalRevenues: tRev,
//       totalCogs: tCg,
//       totalExpenses: tExp,
//       grossProfit: tRev - tCg,
//       totalAssets: tAst,
//       totalLiabilities: tLiab,
//       totalEquities: tEq,
//       liabilitiesAndEquity: liabEq,
//       isBalanced: Math.round(tAst * 100) === Math.round(liabEq * 100),
//     };
//   }, [reportData, netProfit]);

//   // Penyaringan real-time 0ms pada daftar akun Laba Rugi & Neraca
//   const filterAccList = useCallback(
//     (list: AccountBalanceRow[]) => {
//       const q = accountSearch.trim().toLowerCase();
//       if (!q) return list;
//       return list.filter((a) => `${a.code} ${a.name}`.toLowerCase().includes(q));
//     },
//     [accountSearch]
//   );

//   const visibleRevenues = useMemo(
//     () => filterAccList(revenues),
//     [revenues, filterAccList]
//   );
//   const visibleCogs = useMemo(() => filterAccList(cogs), [cogs, filterAccList]);
//   const visibleExpenses = useMemo(
//     () => filterAccList(expenses),
//     [expenses, filterAccList]
//   );
//   const visibleAssets = useMemo(
//     () => filterAccList(assets),
//     [assets, filterAccList]
//   );
//   const visibleLiabilities = useMemo(
//     () => filterAccList(liabilities),
//     [liabilities, filterAccList]
//   );
//   const visibleEquities = useMemo(
//     () => filterAccList(equities),
//     [equities, filterAccList]
//   );

//   // --- MEMO MODAL DETAIL PENDAPATAN ---
//   const extractDetailText = useCallback(
//     (trx: DetailTrxRow, col: DetailTextCol): string => {
//       if (col === "account_code") return trx.account_code || "";
//       return trx.journal?.description || "";
//     },
//     []
//   );

//   const revAvailableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         detailPendapatan,
//         DETAIL_TEXT_COLS,
//         extractDetailText
//       ),
//     [detailPendapatan, extractDetailText]
//   );

//   const displayedDetailPendapatan = useMemo(() => {
//     const q = revSearch.trim().toLowerCase();

//     const filtered = detailPendapatan.filter((trx) => {
//       const desc = trx.journal?.description || "";
//       const ref = trx.journal?.reference_no || "";
//       const amount = Math.abs(trx.credit - trx.debit);

//       if (q !== "") {
//         const haystack = [
//           formatDate(trx.journal?.date),
//           desc,
//           ref,
//           trx.account_code,
//           String(amount),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       const descFilter = revControls.columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         if (
//           descFilter.text.trim() &&
//           !`${desc} ${ref}`
//             .toLowerCase()
//             .includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(desc, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       if (
//         !matchesTextColumnFilter(
//           trx.account_code,
//           revControls.columnFilters.account_code
//         )
//       ) {
//         return false;
//       }

//       return true;
//     });

//     if (!revControls.sortConfig) return filtered;
//     const { key, direction } = revControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (key === "amount") {
//         cmp = Math.abs(a.credit - a.debit) - Math.abs(b.credit - b.debit);
//       } else {
//         cmp = compareStringsId(
//           extractDetailText(a, key),
//           extractDetailText(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     detailPendapatan,
//     revSearch,
//     revControls.columnFilters,
//     revControls.sortConfig,
//     extractDetailText,
//   ]);

//   const hasAnyRevFilter =
//     revSearch.trim() !== "" ||
//     revControls.hasActiveColumnFilters ||
//     revControls.sortConfig !== null;

//   // --- MEMO MODAL DETAIL HPP ---
//   const hppAvailableLetters = useMemo(
//     () => collectFirstLetters(detailHPP, DETAIL_TEXT_COLS, extractDetailText),
//     [detailHPP, extractDetailText]
//   );

//   const displayedDetailHPP = useMemo(() => {
//     const q = hppSearch.trim().toLowerCase();

//     const filtered = detailHPP.filter((trx) => {
//       const desc = trx.journal?.description || "";
//       const ref = trx.journal?.reference_no || "";
//       const amount = Math.abs(trx.debit - trx.credit);

//       if (q !== "") {
//         const haystack = [
//           formatDate(trx.journal?.date),
//           desc,
//           ref,
//           trx.account_code,
//           String(amount),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       const descFilter = hppControls.columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         if (
//           descFilter.text.trim() &&
//           !`${desc} ${ref}`
//             .toLowerCase()
//             .includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(desc, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       if (
//         !matchesTextColumnFilter(
//           trx.account_code,
//           hppControls.columnFilters.account_code
//         )
//       ) {
//         return false;
//       }

//       return true;
//     });

//     if (!hppControls.sortConfig) return filtered;
//     const { key, direction } = hppControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (key === "amount") {
//         cmp = Math.abs(a.debit - a.credit) - Math.abs(b.debit - b.credit);
//       } else {
//         cmp = compareStringsId(
//           extractDetailText(a, key),
//           extractDetailText(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     detailHPP,
//     hppSearch,
//     hppControls.columnFilters,
//     hppControls.sortConfig,
//     extractDetailText,
//   ]);

//   const hasAnyHppFilter =
//     hppSearch.trim() !== "" ||
//     hppControls.hasActiveColumnFilters ||
//     hppControls.sortConfig !== null;

//   const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
//   const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
//   const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   // Cetak PDF langsung via hidden iframe (0ms dari memori), Excel tetap stream dari backend
//   const handleExport = async (format: "excel" | "pdf") => {
//     setErrorMsg("");

//     if (format === "pdf") {
//       const nowFormatted = new Date().toLocaleString("id-ID", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//       });
//       printFinancialReportDirect({
//         reportType,
//         reportTitle: REPORT_TITLES[reportType],
//         periodLabel: displayLabel,
//         printDate: nowFormatted,
//         revenues,
//         cogs,
//         expenses,
//         totalRevenues,
//         totalCogs,
//         totalExpenses,
//         grossProfit,
//         netProfit,
//         assets,
//         liabilities,
//         equities,
//         totalAssets,
//         totalLiabilities,
//         totalEquities,
//         liabilitiesAndEquity,
//         cashFlowData,
//         netOperating,
//         netInvesting,
//         netFinancing,
//         netCashIncrease,
//       });
//       return;
//     }

//     setExporting(true);
//     const params = {
//       ...buildQueryParams(period, reportType),
//       format: "excel",
//     };

//     try {
//       const res = await api.get("/reports/export", {
//         params,
//         responseType: "blob",
//       });
//       const prefixMap: Record<ReportType, string> = {
//         "profit-loss": "Laba_Rugi",
//         "balance-sheet": "Neraca_Keuangan",
//         "cash-flow": "Arus_Kas",
//       };
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor laporan keuangan."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const yearOptions = Array.from(
//     { length: 7 },
//     (_, i) => new Date().getFullYear() + 1 - i
//   );

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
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
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
//                 Laporan Laba Rugi
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//                 Neraca Keuangan (Balance Sheet)
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
//                 Laporan Arus Kas (Cash Flow)
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             PT Berlianmandiri Perkasa
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={loading || exporting}
//             onClick={() => handleExport("excel")}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> Unduh Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading}
//             onClick={() => handleExport("pdf")}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF
//           </button>
//         </div>
//       </div>

//       {/* FILTER PERIODE + PENCARIAN AKUN 0ms */}
//       <div
//         className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors ${
//           isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//         }`}
//       >
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-wrap items-end gap-3"
//         >
//           <div className="w-full sm:w-44">
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Tipe Periode
//             </label>
//             <select
//               value={period}
//               onChange={(e) => setPeriod(e.target.value as PeriodMode)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//             >
//               <option value="all">Semua Waktu</option>
//               <option value="daily">Per Hari</option>
//               <option value="monthly">Per Bulan</option>
//               <option value="yearly">Per Tahun</option>
//               <option value="custom">Rentang Tanggal</option>
//             </select>
//           </div>

//           {period === "daily" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tanggal
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "monthly" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Bulan
//               </label>
//               <input
//                 type="month"
//                 value={month}
//                 onChange={(e) => setMonth(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "yearly" && (
//             <div className="w-full sm:w-32">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 Pilih Tahun
//               </label>
//               <select
//                 value={year}
//                 onChange={(e) => setYear(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//               >
//                 {yearOptions.map((y) => (
//                   <option key={y} value={String(y)}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           {period === "custom" && (
//             <div className="flex flex-wrap items-end gap-2">
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Dari Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   Sampai Tanggal
//                 </label>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//             </div>
//           )}

//           <div className="flex items-center gap-2">
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Tampilkan
//             </button>
//             {period !== "all" && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//                 title="Reset Periode"
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               <b>Periode Aktif:</b> {displayLabel}
//             </span>

//             {(isProfitLoss || isBalanceSheet) && (
//               <div className="relative w-full sm:w-72">
//                 <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={accountSearch}
//                   onChange={(e) => setAccountSearch(e.target.value)}
//                   placeholder="Cari kode / nama akun di laporan (real-time)..."
//                   className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 {accountSearch && (
//                   <button
//                     type="button"
//                     onClick={() => setAccountSearch("")}
//                     className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-3.5 h-3.5" />
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* SKELETON LOADING */}
//       {loading ? (
//         <div
//           className={`space-y-4 animate-pulse ${
//             isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//           }`}
//         >
//           {isBalanceSheet ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             </div>
//           ) : (
//             <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           )}
//         </div>
//       ) : (
//         <>
//           {/* 1. LABA RUGI */}
//           {isProfitLoss && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
//               <div className="space-y-6">
//                 {/* PENDAPATAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Pendapatan
//                   </h3>
//                   {visibleRevenues.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun pendapatan yang cocok.
//                     </p>
//                   ) : (
//                     visibleRevenues.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total Pendapatan</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowRevenueModal(true)}
//                         className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-blue-700 dark:text-blue-400">
//                       {formatRp(totalRevenues)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* HPP */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Harga Pokok Penjualan (HPP)
//                   </h3>
//                   {visibleCogs.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun HPP yang cocok.
//                     </p>
//                   ) : (
//                     visibleCogs.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>Total HPP</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowHppModal(true)}
//                         className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 dark:hover:bg-orange-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> Detail
//                       </button>
//                     </div>
//                     <span className="text-orange-700 dark:text-orange-400">
//                       {formatRp(totalCogs)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
//                   <span>LABA KOTOR</span>
//                   <span>{formatSignedRp(grossProfit)}</span>
//                 </div>

//                 {/* BEBAN OPERASIONAL */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Beban Operasional
//                   </h3>
//                   {visibleExpenses.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun beban yang cocok.
//                     </p>
//                   ) : (
//                     visibleExpenses.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <span>Total Beban</span>
//                     <span className="text-red-700 dark:text-red-400">
//                       {formatRp(totalExpenses)}
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                     netProfit >= 0
//                       ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
//                   }`}
//                 >
//                   <span>LABA (RUGI) BERSIH</span>
//                   <span>{formatSignedRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 2. NERACA KEUANGAN */}
//           {isBalanceSheet && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
//               {/* KOLOM AKTIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   AKTIVA (Harta)
//                 </h3>
//                 <div className="flex-1 space-y-2 mb-6">
//                   {visibleAssets.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       Tidak ada akun aktiva yang cocok.
//                     </p>
//                   ) : (
//                     visibleAssets.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                 </div>
//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
//                   <span>TOTAL AKTIVA</span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {formatSignedRp(totalAssets)}
//                   </span>
//                 </div>
//               </div>

//               {/* KOLOM PASIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   PASIVA (Kewajiban &amp; Modal)
//                 </h3>
//                 <div className="flex-1 space-y-6">
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Kewajiban (Utang)
//                     </h4>
//                     {visibleLiabilities.length === 0 && accountSearch ? (
//                       <p className="text-xs text-slate-400 italic py-1.5">
//                         Tidak ada akun kewajiban yang cocok.
//                       </p>
//                     ) : (
//                       visibleLiabilities.map((a) => (
//                         <div
//                           key={a.code}
//                           className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <span className="text-slate-600 dark:text-slate-300">
//                             [{a.code}] {a.name}
//                           </span>
//                           <span className="font-medium text-slate-800 dark:text-white">
//                             {formatSignedRp(a.balance)}
//                           </span>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       Modal Ekuitas
//                     </h4>
//                     {visibleEquities.length === 0 && accountSearch ? (
//                       <p className="text-xs text-slate-400 italic py-1.5">
//                         Tidak ada akun modal yang cocok.
//                       </p>
//                     ) : (
//                       visibleEquities.map((a) => (
//                         <div
//                           key={a.code}
//                           className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <span className="text-slate-600 dark:text-slate-300">
//                             [{a.code}] {a.name}
//                           </span>
//                           <span className="font-medium text-slate-800 dark:text-white">
//                             {formatSignedRp(a.balance)}
//                           </span>
//                         </div>
//                       ))
//                     )}
//                     <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
//                       <span>Laba Berjalan (Tahun Ini)</span>
//                       <span>{formatSignedRp(netProfit)}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
//                   <span>TOTAL PASIVA</span>
//                   <span
//                     className={
//                       isBalanced
//                         ? "text-emerald-700 dark:text-emerald-400"
//                         : "text-red-600 dark:text-red-400"
//                     }
//                     title={
//                       !isBalanced
//                         ? "Terdapat selisih saldo yang belum seimbang!"
//                         : undefined
//                     }
//                   >
//                     {formatSignedRp(liabilitiesAndEquity)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 3. ARUS KAS */}
//           {isCashFlow && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
//               <div className="space-y-6">
//                 {/* OPERASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Operasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan Kas dari Pelanggan &amp; Pendapatan Lain
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.operating_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Kas ke Pemasok &amp; Biaya Operasional
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.operating_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>Kas Bersih yang Diperoleh dari Aktivitas Operasi</span>
//                     <span
//                       className={
//                         netOperating >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netOperating)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* INVESTASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Investasi
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Penjualan Aset Tetap
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.investing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran untuk Pembelian Aset Tetap Baru
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.investing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>
//                       Kas Bersih yang Digunakan untuk Aktivitas Investasi
//                     </span>
//                     <span
//                       className={
//                         netInvesting >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netInvesting)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* PENDANAAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     Arus Kas dari Aktivitas Pendanaan
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Penerimaan dari Setoran Modal / Pinjaman Bank
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.financing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       Pembayaran Dividen / Pelunasan Hutang Bank
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.financing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>
//                       Kas Bersih yang Diperoleh dari Aktivitas Pendanaan
//                     </span>
//                     <span
//                       className={
//                         netFinancing >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netFinancing)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* TOTAL */}
//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                     netCashIncrease >= 0
//                       ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
//                   }`}
//                 >
//                   <span>KENAIKAN (PENURUNAN) KAS BERSIH</span>
//                   <span>{formatSignedRp(netCashIncrease)}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* MODAL DETAIL PENDAPATAN (REAL-TIME 0ms SEARCH & FILTER/SORTIR PER KOLOM) */}
//       {showRevenueModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
//           onClick={() => {
//             revControls.setOpenFilterCol(null);
//             setShowRevenueModal(false);
//           }}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                   <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
//                   Rincian Transaksi Pendapatan
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     revControls.setOpenFilterCol(null);
//                     setShowRevenueModal(false);
//                   }}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={revSearch}
//                     onChange={(e) => setRevSearch(e.target.value)}
//                     placeholder="Cari uraian transaksi, no. ref, no. akun, atau nominal (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   {revSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setRevSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyRevFilter && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setRevSearch("");
//                       revControls.resetAllColumnControls();
//                     }}
//                     className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset
//                   </button>
//                 )}
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   Menampilkan{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {displayedDetailPendapatan.length}
//                   </b>{" "}
//                   dari{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {detailPendapatan.length}
//                   </b>{" "}
//                   transaksi
//                 </span>

//                 {hasAnyRevFilter && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {DETAIL_TEXT_COLS.map((col) => {
//                       const f = revControls.columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                         >
//                           {REV_COL_LABELS[col]}:
//                           {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => revControls.resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {revControls.sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         Urut: {REV_COL_LABELS[revControls.sortConfig.key]} (
//                         {revControls.sortConfig.direction === "asc"
//                           ? "Asc"
//                           : "Desc"}
//                         )
//                         <button
//                           type="button"
//                           onClick={() => revControls.setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 w-36">
//                       <NumericColumnHeader
//                         label="Tanggal"
//                         colKey="date"
//                         sortConfig={revControls.sortConfig}
//                         onToggleSort={revControls.toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3">
//                       <TextColumnHeader
//                         label="Uraian Transaksi Lunas"
//                         colKey="description"
//                         sortConfig={revControls.sortConfig}
//                         filter={revControls.columnFilters.description}
//                         isOpen={revControls.openFilterCol?.key === "description"}
//                         onToggleSort={revControls.toggleSort}
//                         onOpenPopover={revControls.openPopover}
//                       />
//                     </th>
//                     <th className="p-3 w-32">
//                       <TextColumnHeader
//                         label="No. Akun"
//                         colKey="account_code"
//                         sortConfig={revControls.sortConfig}
//                         filter={revControls.columnFilters.account_code}
//                         isOpen={
//                           revControls.openFilterCol?.key === "account_code"
//                         }
//                         onToggleSort={revControls.toggleSort}
//                         onOpenPopover={revControls.openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3 w-40">
//                       <NumericColumnHeader
//                         label="Nominal Diakui"
//                         colKey="amount"
//                         sortConfig={revControls.sortConfig}
//                         onToggleSort={revControls.toggleSort}
//                         align="right"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedDetailPendapatan.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyRevFilter
//                           ? "Tidak ada transaksi pendapatan yang cocok dengan pencarian atau filter."
//                           : "Belum ada rincian transaksi pendapatan yang tercatat."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedDetailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
//                           {formatRp(Math.abs(trx.credit - trx.debit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HPP (REAL-TIME 0ms SEARCH & FILTER/SORTIR PER KOLOM) */}
//       {showHppModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
//           onClick={() => {
//             hppControls.setOpenFilterCol(null);
//             setShowHppModal(false);
//           }}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                   <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />{" "}
//                   Rincian Pemotongan HPP (Barang Keluar)
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     hppControls.setOpenFilterCol(null);
//                     setShowHppModal(false);
//                   }}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={hppSearch}
//                     onChange={(e) => setHppSearch(e.target.value)}
//                     placeholder="Cari uraian surat jalan, no. ref, no. akun, atau beban HPP (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                   {hppSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setHppSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyHppFilter && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setHppSearch("");
//                       hppControls.resetAllColumnControls();
//                     }}
//                     className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> Reset
//                   </button>
//                 )}
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   Menampilkan{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {displayedDetailHPP.length}
//                   </b>{" "}
//                   dari{" "}
//                   <b className="text-slate-800 dark:text-white">
//                     {detailHPP.length}
//                   </b>{" "}
//                   transaksi
//                 </span>

//                 {hasAnyHppFilter && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {DETAIL_TEXT_COLS.map((col) => {
//                       const f = hppControls.columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                         >
//                           {HPP_COL_LABELS[col]}:
//                           {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => hppControls.resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {hppControls.sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         Urut: {HPP_COL_LABELS[hppControls.sortConfig.key]} (
//                         {hppControls.sortConfig.direction === "asc"
//                           ? "Asc"
//                           : "Desc"}
//                         )
//                         <button
//                           type="button"
//                           onClick={() => hppControls.setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 w-36">
//                       <NumericColumnHeader
//                         label="Tanggal"
//                         colKey="date"
//                         sortConfig={hppControls.sortConfig}
//                         onToggleSort={hppControls.toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3">
//                       <TextColumnHeader
//                         label="Uraian Pengiriman Surat Jalan"
//                         colKey="description"
//                         sortConfig={hppControls.sortConfig}
//                         filter={hppControls.columnFilters.description}
//                         isOpen={hppControls.openFilterCol?.key === "description"}
//                         onToggleSort={hppControls.toggleSort}
//                         onOpenPopover={hppControls.openPopover}
//                       />
//                     </th>
//                     <th className="p-3 w-32">
//                       <TextColumnHeader
//                         label="No. Akun"
//                         colKey="account_code"
//                         sortConfig={hppControls.sortConfig}
//                         filter={hppControls.columnFilters.account_code}
//                         isOpen={
//                           hppControls.openFilterCol?.key === "account_code"
//                         }
//                         onToggleSort={hppControls.toggleSort}
//                         onOpenPopover={hppControls.openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3 w-40">
//                       <NumericColumnHeader
//                         label="Beban HPP"
//                         colKey="amount"
//                         sortConfig={hppControls.sortConfig}
//                         onToggleSort={hppControls.toggleSort}
//                         align="right"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedDetailHPP.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyHppFilter
//                           ? "Tidak ada rincian HPP yang cocok dengan pencarian atau filter."
//                           : "Belum ada rincian pemotongan HPP yang tercatat."}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedDetailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
//                           {formatRp(Math.abs(trx.debit - trx.credit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* POPOVER FILTER KOLOM MODAL PENDAPATAN */}
//       <ColumnFilterPopover
//         openFilterCol={revControls.openFilterCol}
//         columnLabels={REV_COL_LABELS}
//         columnFilters={revControls.columnFilters}
//         availableLetters={revAvailableLetters}
//         sortConfig={revControls.sortConfig}
//         onClose={() => revControls.setOpenFilterCol(null)}
//         onExplicitSort={revControls.setExplicitSort}
//         onUpdateFilter={revControls.updateColumnFilter}
//         onResetColumn={revControls.resetColumnFilter}
//       />

//       {/* POPOVER FILTER KOLOM MODAL HPP */}
//       <ColumnFilterPopover
//         openFilterCol={hppControls.openFilterCol}
//         columnLabels={HPP_COL_LABELS}
//         columnFilters={hppControls.columnFilters}
//         availableLetters={hppAvailableLetters}
//         sortConfig={hppControls.sortConfig}
//         onClose={() => hppControls.setOpenFilterCol(null)}
//         onExplicitSort={hppControls.setExplicitSort}
//         onUpdateFilter={hppControls.updateColumnFilter}
//         onResetColumn={hppControls.resetColumnFilter}
//       />
//     </div>
//   );
// }

// src/pages/FinancialReportPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   type FormEvent,
// } from "react";
// import { useLocation } from "react-router-dom";
// import {
//   BarChart2,
//   Minimize2,
//   Activity,
//   Download,
//   Printer,
//   RotateCcw,
//   Search,
//   TrendingUp,
//   Package,
//   X,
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

// type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
// type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

// type AccountBalanceRow = {
//   code: string;
//   name: string;
//   type: string;
//   balance: number;
// };

// type CashFlowData = {
//   operating_in: number;
//   operating_out: number;
//   investing_in: number;
//   investing_out: number;
//   financing_in: number;
//   financing_out: number;
// };

// type DetailTrxRow = {
//   id: number;
//   account_code: string;
//   debit: number;
//   credit: number;
//   journal?: {
//     date: string;
//     description: string;
//     reference_no?: string | null;
//   } | null;
// };

// type ReportCacheEntry = {
//   reportData: AccountBalanceRow[];
//   netProfit: number;
//   cashFlowData: CashFlowData;
//   detailPendapatan: DetailTrxRow[];
//   detailHPP: DetailTrxRow[];
//   displayLabel: string;
// };

// type PrintPayload = {
//   reportType: ReportType;
//   reportTitle: string;
//   periodLabel: string;
//   printDate: string;
//   revenues: AccountBalanceRow[];
//   cogs: AccountBalanceRow[];
//   expenses: AccountBalanceRow[];
//   totalRevenues: number;
//   totalCogs: number;
//   totalExpenses: number;
//   grossProfit: number;
//   netProfit: number;
//   assets: AccountBalanceRow[];
//   liabilities: AccountBalanceRow[];
//   equities: AccountBalanceRow[];
//   totalAssets: number;
//   totalLiabilities: number;
//   totalEquities: number;
//   liabilitiesAndEquity: number;
//   cashFlowData: CashFlowData;
//   netOperating: number;
//   netInvesting: number;
//   netFinancing: number;
//   netCashIncrease: number;
// };

// type FinancialPrintLabels = {
//   lang: string;
//   printSub: string;
//   printedAt: string;
//   colCode: string;
//   colAccDesc: string;
//   colAmount: string;
//   colBalance: string;
//   colFlow: string;
//   colCfDesc: string;
//   revenue: string;
//   totalRevenue: string;
//   cogs: string;
//   totalCogs: string;
//   grossProfit: string;
//   operatingExpenses: string;
//   totalOperatingExpenses: string;
//   netProfit: string;
//   assetsTitle: string;
//   totalAssets: string;
//   pasivaTitle: string;
//   liabilities: string;
//   totalLiabilities: string;
//   equity: string;
//   currentYearProfit: string;
//   totalPasivaPrint: string;
//   cfOperatingTitle: string;
//   cfOpIn: string;
//   cfOpOut: string;
//   cfNetOp: string;
//   cfInvestingTitle: string;
//   cfInvIn: string;
//   cfInvOut: string;
//   cfNetInv: string;
//   cfFinancingTitle: string;
//   cfFinIn: string;
//   cfFinOut: string;
//   cfNetFin: string;
//   cfNetIncrease: string;
//   emptyRev: string;
//   emptyCogs: string;
//   emptyExp: string;
//   emptyAssets: string;
//   emptyLiab: string;
//   emptyEquity: string;
//   signPrepared: string;
//   signPreparedRole: string;
//   signChecked: string;
//   signCheckedRole: string;
//   signApproved: string;
//   signApprovedRole: string;
// };

// type DetailTextCol = "description" | "account_code";
// type DetailSortCol = DetailTextCol | "date" | "amount";

// const DETAIL_TEXT_COLS: readonly DetailTextCol[] = [
//   "description",
//   "account_code",
// ];

// const CACHE_PREFIX = "bmp_reports_v1_";
// const EMPTY_CASH_FLOW: CashFlowData = {
//   operating_in: 0,
//   operating_out: 0,
//   investing_in: 0,
//   investing_out: 0,
//   financing_in: 0,
//   financing_out: 0,
// };

// const buildReportCacheKey = (params: Record<string, string>) =>
//   `${CACHE_PREFIX}${params.type}_${params.period}_${params.date || ""}_${
//     params.month || ""
//   }_${params.year || ""}_${params.start_date || ""}_${params.end_date || ""}`;

// const todayStr = () => new Date().toISOString().split("T")[0];
// const currentMonthStr = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
// };
// const firstDayOfMonth = () => {
//   const n = new Date();
//   return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
// };
// const currentYearStr = () => String(new Date().getFullYear());

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//   val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const renderAccountRowsHtml = (
//   rows: AccountBalanceRow[],
//   emptyLabel: string
// ): string => {
//   if (rows.length === 0) {
//     return `<tr><td colspan="3" class="center text-muted">${escapeHtml(
//       emptyLabel
//     )}</td></tr>`;
//   }
//   return rows
//     .map(
//       (a) => `
//         <tr>
//           <td class="center font-mono">${escapeHtml(a.code)}</td>
//           <td>${escapeHtml(a.name)}</td>
//           <td class="right">${escapeHtml(formatSignedRp(a.balance))}</td>
//         </tr>`
//     )
//     .join("");
// };

// const buildFinancialReportHtml = (
//   data: PrintPayload,
//   labels: FinancialPrintLabels
// ): string => {
//   let contentHtml = "";

//   if (data.reportType === "profit-loss") {
//     const netClass = data.netProfit >= 0 ? "highlight-green" : "highlight-red";
//     contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">${escapeHtml(
//               labels.colCode
//             )}</th>
//             <th style="width: 55%;" class="left">${escapeHtml(
//               labels.colAccDesc
//             )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//               labels.colAmount
//             )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.revenue.toUpperCase()
//           )}</td></tr>
//           ${renderAccountRowsHtml(data.revenues, labels.emptyRev)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalRevenue)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.totalRevenues)
//             )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cogs.toUpperCase()
//           )}</td></tr>
//           ${renderAccountRowsHtml(data.cogs, labels.emptyCogs)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalCogs)}</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.totalCogs))}</td>
//           </tr>
//           <tr class="gross-row">
//             <td colspan="2">${escapeHtml(labels.grossProfit)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.grossProfit)
//             )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.operatingExpenses.toUpperCase()
//           )}</td></tr>
//           ${renderAccountRowsHtml(data.expenses, labels.emptyExp)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalOperatingExpenses)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.totalExpenses)
//             )}</td>
//           </tr>

//           <tr class="final-row ${netClass}">
//             <td colspan="2">${escapeHtml(labels.netProfit)}</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.netProfit))}</td>
//           </tr>
//         </tbody>
//       </table>`;
//   } else if (data.reportType === "balance-sheet") {
//     const isBal =
//       Math.round(data.totalAssets * 100) ===
//       Math.round(data.liabilitiesAndEquity * 100);
//     const pasivaClass = isBal ? "highlight-green" : "highlight-red";

//     contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">${escapeHtml(
//               labels.colCode
//             )}</th>
//             <th style="width: 55%;" class="left">${escapeHtml(
//               labels.assetsTitle.toUpperCase()
//             )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//               labels.colBalance
//             )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           ${renderAccountRowsHtml(data.assets, labels.emptyAssets)}
//           <tr class="final-row highlight-green">
//             <td colspan="2">${escapeHtml(labels.totalAssets)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.totalAssets)
//             )}</td>
//           </tr>
//         </tbody>
//       </table>

//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">${escapeHtml(
//               labels.colCode
//             )}</th>
//             <th style="width: 55%;" class="left">${escapeHtml(
//               labels.pasivaTitle.toUpperCase()
//             )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//               labels.colBalance
//             )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.liabilities.toUpperCase()
//           )}</td></tr>
//           ${renderAccountRowsHtml(data.liabilities, labels.emptyLiab)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalLiabilities)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.totalLiabilities)
//             )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.equity.toUpperCase()
//           )}</td></tr>
//           ${renderAccountRowsHtml(data.equities, labels.emptyEquity)}
//           <tr>
//             <td class="center">-</td>
//             <td class="bold">${escapeHtml(labels.currentYearProfit)}</td>
//             <td class="right bold">${escapeHtml(
//               formatSignedRp(data.netProfit)
//             )}</td>
//           </tr>

//           <tr class="final-row ${pasivaClass}">
//             <td colspan="2">${escapeHtml(labels.totalPasivaPrint)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.liabilitiesAndEquity)
//             )}</td>
//           </tr>
//         </tbody>
//       </table>`;
//   } else {
//     const cashClass =
//       data.netCashIncrease >= 0 ? "highlight-green" : "highlight-red";

//     contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 12%;" class="center">${escapeHtml(
//               labels.colFlow
//             )}</th>
//             <th style="width: 58%;" class="left">${escapeHtml(
//               labels.colCfDesc
//             )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//               labels.colAmount
//             )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cfOperatingTitle.toUpperCase()
//           )}</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>${escapeHtml(labels.cfOpIn)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.cashFlowData.operating_in)
//             )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>${escapeHtml(labels.cfOpOut)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(-data.cashFlowData.operating_out)
//             )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.cfNetOp)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.netOperating)
//             )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cfInvestingTitle.toUpperCase()
//           )}</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>${escapeHtml(labels.cfInvIn)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.cashFlowData.investing_in)
//             )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>${escapeHtml(labels.cfInvOut)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(-data.cashFlowData.investing_out)
//             )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.cfNetInv)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.netInvesting)
//             )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cfFinancingTitle.toUpperCase()
//           )}</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>${escapeHtml(labels.cfFinIn)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.cashFlowData.financing_in)
//             )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>${escapeHtml(labels.cfFinOut)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(-data.cashFlowData.financing_out)
//             )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.cfNetFin)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.netFinancing)
//             )}</td>
//           </tr>

//           <tr class="final-row ${cashClass}">
//             <td colspan="2">${escapeHtml(labels.cfNetIncrease)}</td>
//             <td class="right">${escapeHtml(
//               formatSignedRp(data.netCashIncrease)
//             )}</td>
//           </tr>
//         </tbody>
//       </table>`;
//   }

//   return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportTitle)} - ${escapeHtml(
//     data.periodLabel
//   )}</title>
//   <style>
//     @page { size: A4 portrait; margin: 14mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1e3a8a; padding-bottom: 8px; margin-bottom: 16px; gap: 12px; }
//     .company-name { font-size: 17px; font-weight: bold; color: #1e3a8a; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .header-right { text-align: right; }
//     .doc-title { font-size: 13px; font-weight: bold; color: #0f172a; }
//     .period-label { font-size: 10.5px; font-weight: bold; color: #1e293b; margin-top: 3px; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
//     thead th { background-color: #1e3a8a; color: #ffffff; text-transform: uppercase; font-size: 10px; font-weight: bold; }
//     .section-row td { background-color: #f1f5f9; font-weight: bold; color: #0f172a; }
//     .subtotal-row td { background-color: #f8fafc; font-weight: bold; }
//     .gross-row td { background-color: #e2e8f0; font-weight: bold; }
//     .final-row td { font-weight: bold; font-size: 12px; padding: 8px; }
//     .highlight-green td { background-color: #dcfce7; color: #14532d; }
//     .highlight-red td { background-color: #fee2e2; color: #7f1d1d; }
//     .left { text-align: left; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .text-muted { color: #64748b; font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .signatures { display: flex; justify-content: space-between; margin-top: 32px; text-align: center; font-size: 10.5px; page-break-inside: avoid; }
//     .sign-box { width: 30%; }
//     .sign-space { height: 56px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">${escapeHtml(labels.printSub)}</div>
//     </div>
//     <div class="header-right">
//       <div class="doc-title">${escapeHtml(data.reportTitle)}</div>
//       <div class="period-label">${escapeHtml(data.periodLabel)}</div>
//       <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//     data.printDate
//   )}</div>
//     </div>
//   </div>

//   ${contentHtml}

//   <div class="signatures">
//     <div class="sign-box">
//       ${escapeHtml(labels.signPrepared)}
//       <div class="sign-space"></div>
//       ${escapeHtml(labels.signPreparedRole)}
//     </div>
//     <div class="sign-box">
//       ${escapeHtml(labels.signChecked)}
//       <div class="sign-space"></div>
//       ${escapeHtml(labels.signCheckedRole)}
//     </div>
//     <div class="sign-box">
//       ${escapeHtml(labels.signApproved)}
//       <div class="sign-space"></div>
//       ${escapeHtml(labels.signApprovedRole)}
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printFinancialReportDirect = (
//   data: PrintPayload,
//   labels: FinancialPrintLabels
// ) => {
//   const html = buildFinancialReportHtml(data, labels);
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

//   const prefixMap: Record<ReportType, string> = {
//     "profit-loss": "Laporan_Laba_Rugi",
//     "balance-sheet": "Neraca_Keuangan",
//     "cash-flow": "Laporan_Arus_Kas",
//   };

//   const prevTitle = document.title;
//   document.title = `${prefixMap[data.reportType]}_${todayStr()}`;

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

// export default function FinancialReportPage() {
//   const location = useLocation();
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const reportTitles = useMemo<Record<ReportType, string>>(
//     () => ({
//       "profit-loss": t("reports.plPrintTitle"),
//       "balance-sheet": t("reports.bsPrintTitle"),
//       "cash-flow": t("reports.cfPrintTitle"),
//     }),
//     [t]
//   );

//   const revColLabels = useMemo<Record<DetailSortCol, string>>(
//     () => ({
//       date: t("reports.colDate"),
//       description: t("reports.revColDesc"),
//       account_code: t("reports.colAccNo"),
//       amount: t("reports.revColAmount"),
//     }),
//     [t]
//   );

//   const hppColLabels = useMemo<Record<DetailSortCol, string>>(
//     () => ({
//       date: t("reports.colDate"),
//       description: t("reports.hppColDesc"),
//       account_code: t("reports.colAccNo"),
//       amount: t("reports.hppColAmount"),
//     }),
//     [t]
//   );

//   const reportType: ReportType = location.pathname.includes("balance-sheet")
//     ? "balance-sheet"
//     : location.pathname.includes("cash-flow")
//     ? "cash-flow"
//     : "profit-loss";

//   const isProfitLoss = reportType === "profit-loss";
//   const isBalanceSheet = reportType === "balance-sheet";
//   const isCashFlow = reportType === "cash-flow";

//   const [period, setPeriod] = useState<PeriodMode>("all");
//   const [date, setDate] = useState(todayStr());
//   const [month, setMonth] = useState(currentMonthStr());
//   const [year, setYear] = useState(currentYearStr());
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(todayStr());

//   const [accountSearch, setAccountSearch] = useState("");

//   const [revSearch, setRevSearch] = useState("");
//   const revControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//     DETAIL_TEXT_COLS
//   );

//   const [hppSearch, setHppSearch] = useState("");
//   const hppControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//     DETAIL_TEXT_COLS
//   );

//   const initialCache = readSwrCache<ReportCacheEntry>(
//     buildReportCacheKey({ type: reportType, period: "all" })
//   );

//   const [displayLabel, setDisplayLabel] = useState(
//     () => initialCache?.displayLabel ?? ""
//   );
//   const [reportData, setReportData] = useState<AccountBalanceRow[]>(
//     () => initialCache?.reportData ?? []
//   );
//   const [netProfit, setNetProfit] = useState<number>(
//     () => initialCache?.netProfit ?? 0
//   );
//   const [cashFlowData, setCashFlowData] = useState<CashFlowData>(
//     () => initialCache?.cashFlowData ?? EMPTY_CASH_FLOW
//   );
//   const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailPendapatan ?? []
//   );
//   const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>(
//     () => initialCache?.detailHPP ?? []
//   );

//   const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [showRevenueModal, setShowRevenueModal] = useState(false);
//   const [showHppModal, setShowHppModal] = useState(false);

//   const buildQueryParams = useCallback(
//     (
//       overridePeriod = period,
//       overrideType = reportType
//     ): Record<string, string> => {
//       const params: Record<string, string> = {
//         type: overrideType,
//         period: overridePeriod,
//       };
//       if (overridePeriod === "daily") params.date = date;
//       if (overridePeriod === "monthly") params.month = month;
//       if (overridePeriod === "yearly") params.year = year;
//       if (overridePeriod === "custom") {
//         params.start_date = startDate;
//         params.end_date = endDate;
//       }
//       return params;
//     },
//     [period, reportType, date, month, year, startDate, endDate]
//   );

//   const fetchReport = useCallback(
//     async (params: Record<string, string>, forceRefresh = false) => {
//       const key = buildReportCacheKey(params);
//       const cached = !forceRefresh
//         ? readSwrCache<ReportCacheEntry>(key)
//         : null;

//       if (cached) {
//         setReportData(cached.reportData);
//         setNetProfit(cached.netProfit);
//         setCashFlowData(cached.cashFlowData);
//         setDetailPendapatan(cached.detailPendapatan);
//         setDetailHPP(cached.detailHPP);
//         setDisplayLabel(cached.displayLabel);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const res = await api.get("/reports", {
//           params: forceRefresh ? { ...params, refresh: 1 } : params,
//         });
//         const d = res.data?.data;
//         const fresh: ReportCacheEntry = {
//           reportData: d?.reportData ?? [],
//           netProfit: Number(d?.netProfit ?? 0),
//           cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
//           detailPendapatan: d?.detailPendapatan ?? [],
//           detailHPP: d?.detailHPP ?? [],
//           displayLabel:
//             d?.filter?.displayLabel || d?.filter?.periodLabel || "",
//         };

//         setReportData(fresh.reportData);
//         setNetProfit(fresh.netProfit);
//         setCashFlowData(fresh.cashFlowData);
//         setDetailPendapatan(fresh.detailPendapatan);
//         setDetailHPP(fresh.detailHPP);
//         setDisplayLabel(fresh.displayLabel);
//         writeSwrCache(key, fresh);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, t("reports.errLoad")));
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     setAccountSearch("");
//     fetchReport(buildQueryParams(period, reportType), false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [reportType]);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(buildQueryParams(period, reportType), true);
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [period, reportType, buildQueryParams, fetchReport]);

//   const handleFilterSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(buildQueryParams(period, reportType), false);
//   };

//   const handleReset = () => {
//     setPeriod("all");
//     setAccountSearch("");
//     fetchReport({ type: reportType, period: "all" }, false);
//   };

//   const {
//     revenues,
//     cogs,
//     expenses,
//     assets,
//     liabilities,
//     equities,
//     totalRevenues,
//     totalCogs,
//     totalExpenses,
//     grossProfit,
//     totalAssets,
//     totalLiabilities,
//     totalEquities,
//     liabilitiesAndEquity,
//     isBalanced,
//   } = useMemo(() => {
//     const rev = reportData.filter((r) => r.type === "Pendapatan");
//     const cg = reportData.filter((r) => r.type === "HPP");
//     const exp = reportData.filter((r) => r.type === "Beban");
//     const ast = reportData.filter((r) => r.type === "Harta");
//     const liab = reportData.filter((r) => r.type === "Kewajiban");
//     const eq = reportData.filter((r) => r.type === "Modal");

//     const tRev = rev.reduce((s, r) => s + r.balance, 0);
//     const tCg = cg.reduce((s, r) => s + r.balance, 0);
//     const tExp = exp.reduce((s, r) => s + r.balance, 0);
//     const tAst = ast.reduce((s, r) => s + r.balance, 0);
//     const tLiab = liab.reduce((s, r) => s + r.balance, 0);
//     const tEq = eq.reduce((s, r) => s + r.balance, 0);
//     const liabEq = tLiab + tEq + netProfit;

//     return {
//       revenues: rev,
//       cogs: cg,
//       expenses: exp,
//       assets: ast,
//       liabilities: liab,
//       equities: eq,
//       totalRevenues: tRev,
//       totalCogs: tCg,
//       totalExpenses: tExp,
//       grossProfit: tRev - tCg,
//       totalAssets: tAst,
//       totalLiabilities: tLiab,
//       totalEquities: tEq,
//       liabilitiesAndEquity: liabEq,
//       isBalanced: Math.round(tAst * 100) === Math.round(liabEq * 100),
//     };
//   }, [reportData, netProfit]);

//   const filterAccList = useCallback(
//     (list: AccountBalanceRow[]) => {
//       const q = accountSearch.trim().toLowerCase();
//       if (!q) return list;
//       return list.filter((a) => `${a.code} ${a.name}`.toLowerCase().includes(q));
//     },
//     [accountSearch]
//   );

//   const visibleRevenues = useMemo(
//     () => filterAccList(revenues),
//     [revenues, filterAccList]
//   );
//   const visibleCogs = useMemo(() => filterAccList(cogs), [cogs, filterAccList]);
//   const visibleExpenses = useMemo(
//     () => filterAccList(expenses),
//     [expenses, filterAccList]
//   );
//   const visibleAssets = useMemo(
//     () => filterAccList(assets),
//     [assets, filterAccList]
//   );
//   const visibleLiabilities = useMemo(
//     () => filterAccList(liabilities),
//     [liabilities, filterAccList]
//   );
//   const visibleEquities = useMemo(
//     () => filterAccList(equities),
//     [equities, filterAccList]
//   );

//   const extractDetailText = useCallback(
//     (trx: DetailTrxRow, col: DetailTextCol): string => {
//       if (col === "account_code") return trx.account_code || "";
//       return trx.journal?.description || "";
//     },
//     []
//   );

//   const revAvailableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         detailPendapatan,
//         DETAIL_TEXT_COLS,
//         extractDetailText
//       ),
//     [detailPendapatan, extractDetailText]
//   );

//   const displayedDetailPendapatan = useMemo(() => {
//     const q = revSearch.trim().toLowerCase();

//     const filtered = detailPendapatan.filter((trx) => {
//       const desc = trx.journal?.description || "";
//       const ref = trx.journal?.reference_no || "";
//       const amount = Math.abs(trx.credit - trx.debit);

//       if (q !== "") {
//         const haystack = [
//           formatDate(trx.journal?.date),
//           desc,
//           ref,
//           trx.account_code,
//           String(amount),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       const descFilter = revControls.columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         if (
//           descFilter.text.trim() &&
//           !`${desc} ${ref}`
//             .toLowerCase()
//             .includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(desc, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       if (
//         !matchesTextColumnFilter(
//           trx.account_code,
//           revControls.columnFilters.account_code
//         )
//       ) {
//         return false;
//       }

//       return true;
//     });

//     if (!revControls.sortConfig) return filtered;
//     const { key, direction } = revControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (key === "amount") {
//         cmp = Math.abs(a.credit - a.debit) - Math.abs(b.credit - b.debit);
//       } else {
//         cmp = compareStringsId(
//           extractDetailText(a, key),
//           extractDetailText(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     detailPendapatan,
//     revSearch,
//     revControls.columnFilters,
//     revControls.sortConfig,
//     extractDetailText,
//     formatDate,
//   ]);

//   const hasAnyRevFilter =
//     revSearch.trim() !== "" ||
//     revControls.hasActiveColumnFilters ||
//     revControls.sortConfig !== null;

//   const hppAvailableLetters = useMemo(
//     () => collectFirstLetters(detailHPP, DETAIL_TEXT_COLS, extractDetailText),
//     [detailHPP, extractDetailText]
//   );

//   const displayedDetailHPP = useMemo(() => {
//     const q = hppSearch.trim().toLowerCase();

//     const filtered = detailHPP.filter((trx) => {
//       const desc = trx.journal?.description || "";
//       const ref = trx.journal?.reference_no || "";
//       const amount = Math.abs(trx.debit - trx.credit);

//       if (q !== "") {
//         const haystack = [
//           formatDate(trx.journal?.date),
//           desc,
//           ref,
//           trx.account_code,
//           String(amount),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       const descFilter = hppControls.columnFilters.description;
//       if (descFilter.text.trim() || descFilter.firstLetter) {
//         if (
//           descFilter.text.trim() &&
//           !`${desc} ${ref}`
//             .toLowerCase()
//             .includes(descFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           descFilter.firstLetter &&
//           !matchesTextColumnFilter(desc, {
//             text: "",
//             firstLetter: descFilter.firstLetter,
//           })
//         ) {
//           return false;
//         }
//       }

//       if (
//         !matchesTextColumnFilter(
//           trx.account_code,
//           hppControls.columnFilters.account_code
//         )
//       ) {
//         return false;
//       }

//       return true;
//     });

//     if (!hppControls.sortConfig) return filtered;
//     const { key, direction } = hppControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "date") {
//         cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//       } else if (key === "amount") {
//         cmp = Math.abs(a.debit - a.credit) - Math.abs(b.debit - b.credit);
//       } else {
//         cmp = compareStringsId(
//           extractDetailText(a, key),
//           extractDetailText(b, key)
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     detailHPP,
//     hppSearch,
//     hppControls.columnFilters,
//     hppControls.sortConfig,
//     extractDetailText,
//     formatDate,
//   ]);

//   const hasAnyHppFilter =
//     hppSearch.trim() !== "" ||
//     hppControls.hasActiveColumnFilters ||
//     hppControls.sortConfig !== null;

//   const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
//   const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
//   const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
//   const netCashIncrease = netOperating + netInvesting + netFinancing;

//   const effectivePeriodLabel =
//     period === "all" || !displayLabel
//       ? t("reports.allPeriodLabel")
//       : displayLabel;

//   const handleExport = async (format: "excel" | "pdf") => {
//     setErrorMsg("");

//     if (format === "pdf") {
//       const nowFormatted = new Date().toLocaleString(dateLocale, {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//       });
//       printFinancialReportDirect(
//         {
//           reportType,
//           reportTitle: reportTitles[reportType],
//           periodLabel: effectivePeriodLabel,
//           printDate: nowFormatted,
//           revenues,
//           cogs,
//           expenses,
//           totalRevenues,
//           totalCogs,
//           totalExpenses,
//           grossProfit,
//           netProfit,
//           assets,
//           liabilities,
//           equities,
//           totalAssets,
//           totalLiabilities,
//           totalEquities,
//           liabilitiesAndEquity,
//           cashFlowData,
//           netOperating,
//           netInvesting,
//           netFinancing,
//           netCashIncrease,
//         },
//         {
//           lang: locale === "en" ? "en" : "id",
//           printSub: t("reports.printSub"),
//           printedAt: t("reports.printedAt"),
//           colCode: t("reports.printColCode"),
//           colAccDesc: t("reports.printColAccDesc"),
//           colAmount: t("reports.printColAmount"),
//           colBalance: t("reports.printColBalance"),
//           colFlow: t("reports.printColFlow"),
//           colCfDesc: t("reports.printColCfDesc"),
//           revenue: t("reports.revenue"),
//           totalRevenue: t("reports.totalRevenue"),
//           cogs: t("reports.cogs"),
//           totalCogs: t("reports.totalCogs"),
//           grossProfit: t("reports.grossProfit"),
//           operatingExpenses: t("reports.operatingExpenses"),
//           totalOperatingExpenses: t("reports.totalOperatingExpenses"),
//           netProfit: t("reports.netProfit"),
//           assetsTitle: t("reports.assetsTitle"),
//           totalAssets: t("reports.totalAssets"),
//           pasivaTitle: t("reports.pasivaTitle"),
//           liabilities: t("reports.liabilities"),
//           totalLiabilities: t("reports.totalLiabilities"),
//           equity: t("reports.equity"),
//           currentYearProfit: t("reports.currentYearProfit"),
//           totalPasivaPrint: t("reports.totalPasivaPrint"),
//           cfOperatingTitle: t("reports.cfOperatingTitle"),
//           cfOpIn: t("reports.cfOpIn"),
//           cfOpOut: t("reports.cfOpOut"),
//           cfNetOp: t("reports.cfNetOp"),
//           cfInvestingTitle: t("reports.cfInvestingTitle"),
//           cfInvIn: t("reports.cfInvIn"),
//           cfInvOut: t("reports.cfInvOut"),
//           cfNetInv: t("reports.cfNetInv"),
//           cfFinancingTitle: t("reports.cfFinancingTitle"),
//           cfFinIn: t("reports.cfFinIn"),
//           cfFinOut: t("reports.cfFinOut"),
//           cfNetFin: t("reports.cfNetFin"),
//           cfNetIncrease: t("reports.cfNetIncrease"),
//           emptyRev: t("reports.printEmptyRev"),
//           emptyCogs: t("reports.printEmptyCogs"),
//           emptyExp: t("reports.printEmptyExp"),
//           emptyAssets: t("reports.printEmptyAssets"),
//           emptyLiab: t("reports.printEmptyLiab"),
//           emptyEquity: t("reports.printEmptyEquity"),
//           signPrepared: t("reports.signPrepared"),
//           signPreparedRole: t("reports.signPreparedRole"),
//           signChecked: t("reports.signChecked"),
//           signCheckedRole: t("reports.signCheckedRole"),
//           signApproved: t("reports.signApproved"),
//           signApprovedRole: t("reports.signApprovedRole"),
//         }
//       );
//       return;
//     }

//     setExporting(true);
//     const params = {
//       ...buildQueryParams(period, reportType),
//       format: "excel",
//     };

//     try {
//       const res = await api.get("/reports/export", {
//         params,
//         responseType: "blob",
//       });
//       const prefixMap: Record<ReportType, string> = {
//         "profit-loss": "Laba_Rugi",
//         "balance-sheet": "Neraca_Keuangan",
//         "cash-flow": "Arus_Kas",
//       };
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, t("reports.errExport")));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const yearOptions = Array.from(
//     { length: 7 },
//     (_, i) => new Date().getFullYear() + 1 - i
//   );

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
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
//             {isProfitLoss && (
//               <>
//                 <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
//                 {t("reports.plTitle")}
//               </>
//             )}
//             {isBalanceSheet && (
//               <>
//                 <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//                 {t("reports.bsTitle")}
//               </>
//             )}
//             {isCashFlow && (
//               <>
//                 <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
//                 {t("reports.cfTitle")}
//               </>
//             )}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             PT Berlianmandiri Perkasa
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={loading || exporting}
//             onClick={() => handleExport("excel")}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> {t("reports.downloadExcel")}
//           </button>
//           <button
//             type="button"
//             disabled={loading}
//             onClick={() => handleExport("pdf")}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> {t("reports.printPdf")}
//           </button>
//         </div>
//       </div>

//       {/* FILTER PERIODE + PENCARIAN AKUN 0ms */}
//       <div
//         className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors ${
//           isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//         }`}
//       >
//         <form
//           onSubmit={handleFilterSubmit}
//           className="flex flex-wrap items-end gap-3"
//         >
//           <div className="w-full sm:w-44">
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               {t("reports.periodType")}
//             </label>
//             <select
//               value={period}
//               onChange={(e) => setPeriod(e.target.value as PeriodMode)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//             >
//               <option value="all">{t("reports.periodAll")}</option>
//               <option value="daily">{t("reports.periodDaily")}</option>
//               <option value="monthly">{t("reports.periodMonthly")}</option>
//               <option value="yearly">{t("reports.periodYearly")}</option>
//               <option value="custom">{t("reports.periodCustom")}</option>
//             </select>
//           </div>

//           {period === "daily" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 {t("reports.selectDate")}
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "monthly" && (
//             <div className="w-full sm:w-44">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 {t("reports.selectMonth")}
//               </label>
//               <input
//                 type="month"
//                 value={month}
//                 onChange={(e) => setMonth(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//               />
//             </div>
//           )}

//           {period === "yearly" && (
//             <div className="w-full sm:w-32">
//               <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                 {t("reports.selectYear")}
//               </label>
//               <select
//                 value={year}
//                 onChange={(e) => setYear(e.target.value)}
//                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold"
//               >
//                 {yearOptions.map((y) => (
//                   <option key={y} value={String(y)}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}

//           {period === "custom" && (
//             <div className="flex flex-wrap items-end gap-2">
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   {t("reports.fromDate")}
//                 </label>
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                   {t("reports.toDate")}
//                 </label>
//                 <input
//                   type="date"
//                   value={endDate}
//                   onChange={(e) => setEndDate(e.target.value)}
//                   className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//                 />
//               </div>
//             </div>
//           )}

//           <div className="flex items-center gap-2">
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               {t("reports.showBtn")}
//             </button>
//             {period !== "all" && (
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//                 title={t("reports.resetPeriodTitle")}
//               >
//                 <RotateCcw className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               <b>{t("reports.activePeriod")}</b> {effectivePeriodLabel}
//             </span>

//             {(isProfitLoss || isBalanceSheet) && (
//               <div className="relative w-full sm:w-72">
//                 <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={accountSearch}
//                   onChange={(e) => setAccountSearch(e.target.value)}
//                   placeholder={t("reports.searchAccountPlaceholder")}
//                   className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//                 {accountSearch && (
//                   <button
//                     type="button"
//                     onClick={() => setAccountSearch("")}
//                     className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                   >
//                     <X className="w-3.5 h-3.5" />
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* SKELETON LOADING */}
//       {loading ? (
//         <div
//           className={`space-y-4 animate-pulse ${
//             isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//           }`}
//         >
//           {isBalanceSheet ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//               <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             </div>
//           ) : (
//             <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           )}
//         </div>
//       ) : (
//         <>
//           {/* 1. LABA RUGI */}
//           {isProfitLoss && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
//               <div className="space-y-6">
//                 {/* PENDAPATAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     {t("reports.revenue")}
//                   </h3>
//                   {visibleRevenues.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       {t("reports.noMatchRevenue")}
//                     </p>
//                   ) : (
//                     visibleRevenues.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>{t("reports.totalRevenue")}</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowRevenueModal(true)}
//                         className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> {t("reports.detailBtn")}
//                       </button>
//                     </div>
//                     <span className="text-blue-700 dark:text-blue-400">
//                       {formatRp(totalRevenues)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* HPP */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     {t("reports.cogs")}
//                   </h3>
//                   {visibleCogs.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       {t("reports.noMatchCogs")}
//                     </p>
//                   ) : (
//                     visibleCogs.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <div className="flex items-center gap-2">
//                       <span>{t("reports.totalCogs")}</span>
//                       <button
//                         type="button"
//                         onClick={() => setShowHppModal(true)}
//                         className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 dark:hover:bg-orange-900/50 flex items-center gap-1 transition-colors"
//                       >
//                         <Search className="w-3 h-3" /> {t("reports.detailBtn")}
//                       </button>
//                     </div>
//                     <span className="text-orange-700 dark:text-orange-400">
//                       {formatRp(totalCogs)}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
//                   <span>{t("reports.grossProfit")}</span>
//                   <span>{formatSignedRp(grossProfit)}</span>
//                 </div>

//                 {/* BEBAN OPERASIONAL */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     {t("reports.operatingExpenses")}
//                   </h3>
//                   {visibleExpenses.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       {t("reports.noMatchExpenses")}
//                     </p>
//                   ) : (
//                     visibleExpenses.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                   <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                     <span>{t("reports.totalExpenses")}</span>
//                     <span className="text-red-700 dark:text-red-400">
//                       {formatRp(totalExpenses)}
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
//                     netProfit >= 0
//                       ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
//                   }`}
//                 >
//                   <span>{t("reports.netProfit")}</span>
//                   <span>{formatSignedRp(netProfit)}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 2. NERACA KEUANGAN */}
//           {isBalanceSheet && (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
//               {/* KOLOM AKTIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   {t("reports.assetsTitle")}
//                 </h3>
//                 <div className="flex-1 space-y-2 mb-6">
//                   {visibleAssets.length === 0 && accountSearch ? (
//                     <p className="text-xs text-slate-400 italic py-1.5">
//                       {t("reports.noMatchAssets")}
//                     </p>
//                   ) : (
//                     visibleAssets.map((a) => (
//                       <div
//                         key={a.code}
//                         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <span className="text-slate-600 dark:text-slate-300">
//                           [{a.code}] {a.name}
//                         </span>
//                         <span className="font-medium text-slate-800 dark:text-white">
//                           {formatSignedRp(a.balance)}
//                         </span>
//                       </div>
//                     ))
//                   )}
//                 </div>
//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
//                   <span>{t("reports.totalAssets")}</span>
//                   <span className="text-emerald-700 dark:text-emerald-400">
//                     {formatSignedRp(totalAssets)}
//                   </span>
//                 </div>
//               </div>

//               {/* KOLOM PASIVA */}
//               <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                   {t("reports.pasivaTitle")}
//                 </h3>
//                 <div className="flex-1 space-y-6">
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       {t("reports.liabilities")}
//                     </h4>
//                     {visibleLiabilities.length === 0 && accountSearch ? (
//                       <p className="text-xs text-slate-400 italic py-1.5">
//                         {t("reports.noMatchLiabilities")}
//                       </p>
//                     ) : (
//                       visibleLiabilities.map((a) => (
//                         <div
//                           key={a.code}
//                           className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <span className="text-slate-600 dark:text-slate-300">
//                             [{a.code}] {a.name}
//                           </span>
//                           <span className="font-medium text-slate-800 dark:text-white">
//                             {formatSignedRp(a.balance)}
//                           </span>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                       {t("reports.equity")}
//                     </h4>
//                     {visibleEquities.length === 0 && accountSearch ? (
//                       <p className="text-xs text-slate-400 italic py-1.5">
//                         {t("reports.noMatchEquity")}
//                       </p>
//                     ) : (
//                       visibleEquities.map((a) => (
//                         <div
//                           key={a.code}
//                           className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                         >
//                           <span className="text-slate-600 dark:text-slate-300">
//                             [{a.code}] {a.name}
//                           </span>
//                           <span className="font-medium text-slate-800 dark:text-white">
//                             {formatSignedRp(a.balance)}
//                           </span>
//                         </div>
//                       ))
//                     )}
//                     <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
//                       <span>{t("reports.currentYearProfit")}</span>
//                       <span>{formatSignedRp(netProfit)}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
//                   <span>{t("reports.totalPasiva")}</span>
//                   <span
//                     className={
//                       isBalanced
//                         ? "text-emerald-700 dark:text-emerald-400"
//                         : "text-red-600 dark:text-red-400"
//                     }
//                     title={
//                       !isBalanced ? t("reports.unbalancedTooltip") : undefined
//                     }
//                   >
//                     {formatSignedRp(liabilitiesAndEquity)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* 3. ARUS KAS */}
//           {isCashFlow && (
//             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
//               <div className="space-y-6">
//                 {/* OPERASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     {t("reports.cfOperatingTitle")}
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       {t("reports.cfOpIn")}
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.operating_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       {t("reports.cfOpOut")}
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.operating_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>{t("reports.cfNetOp")}</span>
//                     <span
//                       className={
//                         netOperating >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netOperating)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* INVESTASI */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     {t("reports.cfInvestingTitle")}
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       {t("reports.cfInvIn")}
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.investing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       {t("reports.cfInvOut")}
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.investing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>{t("reports.cfNetInv")}</span>
//                     <span
//                       className={
//                         netInvesting >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netInvesting)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* PENDANAAN */}
//                 <div>
//                   <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                     {t("reports.cfFinancingTitle")}
//                   </h3>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       {t("reports.cfFinIn")}
//                     </span>
//                     <span className="font-bold text-blue-700 dark:text-blue-400">
//                       {formatRp(cashFlowData.financing_in)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-2 text-sm">
//                     <span className="text-slate-600 dark:text-slate-300 font-medium">
//                       {t("reports.cfFinOut")}
//                     </span>
//                     <span className="font-bold text-red-600 dark:text-red-400">
//                       ({formatRp(cashFlowData.financing_out)})
//                     </span>
//                   </div>
//                   <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                     <span>{t("reports.cfNetFin")}</span>
//                     <span
//                       className={
//                         netFinancing >= 0
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-red-600 dark:text-red-400"
//                       }
//                     >
//                       {formatSignedRp(netFinancing)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* TOTAL */}
//                 <div
//                   className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
//                     netCashIncrease >= 0
//                       ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
//                       : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
//                   }`}
//                 >
//                   <span>{t("reports.cfNetIncrease")}</span>
//                   <span>{formatSignedRp(netCashIncrease)}</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* MODAL DETAIL PENDAPATAN */}
//       {showRevenueModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
//           onClick={() => {
//             revControls.setOpenFilterCol(null);
//             setShowRevenueModal(false);
//           }}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                   <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
//                   {t("reports.revModalTitle")}
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     revControls.setOpenFilterCol(null);
//                     setShowRevenueModal(false);
//                   }}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={revSearch}
//                     onChange={(e) => setRevSearch(e.target.value)}
//                     placeholder={t("reports.revSearchPlaceholder")}
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   {revSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setRevSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyRevFilter && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setRevSearch("");
//                       revControls.resetAllColumnControls();
//                     }}
//                     className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> {t("reports.reset")}
//                   </button>
//                 )}
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   {t("reports.showingTrx", {
//                     shown: displayedDetailPendapatan.length,
//                     total: detailPendapatan.length,
//                   })}
//                 </span>

//                 {hasAnyRevFilter && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {DETAIL_TEXT_COLS.map((col) => {
//                       const f = revControls.columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                         >
//                           {revColLabels[col]}:
//                           {f.firstLetter &&
//                             ` ${t("reports.startsWith")} "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => revControls.resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {revControls.sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         {t("reports.sortPrefix")}{" "}
//                         {revColLabels[revControls.sortConfig.key]} (
//                         {revControls.sortConfig.direction === "asc"
//                           ? "Asc"
//                           : "Desc"}
//                         )
//                         <button
//                           type="button"
//                           onClick={() => revControls.setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 w-36">
//                       <NumericColumnHeader
//                         label={revColLabels.date}
//                         colKey="date"
//                         sortConfig={revControls.sortConfig}
//                         onToggleSort={revControls.toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3">
//                       <TextColumnHeader
//                         label={revColLabels.description}
//                         colKey="description"
//                         sortConfig={revControls.sortConfig}
//                         filter={revControls.columnFilters.description}
//                         isOpen={revControls.openFilterCol?.key === "description"}
//                         onToggleSort={revControls.toggleSort}
//                         onOpenPopover={revControls.openPopover}
//                       />
//                     </th>
//                     <th className="p-3 w-32">
//                       <TextColumnHeader
//                         label={revColLabels.account_code}
//                         colKey="account_code"
//                         sortConfig={revControls.sortConfig}
//                         filter={revControls.columnFilters.account_code}
//                         isOpen={
//                           revControls.openFilterCol?.key === "account_code"
//                         }
//                         onToggleSort={revControls.toggleSort}
//                         onOpenPopover={revControls.openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3 w-40">
//                       <NumericColumnHeader
//                         label={revColLabels.amount}
//                         colKey="amount"
//                         sortConfig={revControls.sortConfig}
//                         onToggleSort={revControls.toggleSort}
//                         align="right"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedDetailPendapatan.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyRevFilter
//                           ? t("reports.revEmptyFiltered")
//                           : t("reports.revEmpty")}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedDetailPendapatan.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
//                           {formatRp(Math.abs(trx.credit - trx.debit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL HPP */}
//       {showHppModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
//           onClick={() => {
//             hppControls.setOpenFilterCol(null);
//             setShowHppModal(false);
//           }}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                   <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />{" "}
//                   {t("reports.hppModalTitle")}
//                 </h3>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     hppControls.setOpenFilterCol(null);
//                     setShowHppModal(false);
//                   }}
//                   className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={hppSearch}
//                     onChange={(e) => setHppSearch(e.target.value)}
//                     placeholder={t("reports.hppSearchPlaceholder")}
//                     className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-orange-500"
//                   />
//                   {hppSearch && (
//                     <button
//                       type="button"
//                       onClick={() => setHppSearch("")}
//                       className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   )}
//                 </div>

//                 {hasAnyHppFilter && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setHppSearch("");
//                       hppControls.resetAllColumnControls();
//                     }}
//                     className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> {t("reports.reset")}
//                   </button>
//                 )}
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                 <span>
//                   {t("reports.showingTrx", {
//                     shown: displayedDetailHPP.length,
//                     total: detailHPP.length,
//                   })}
//                 </span>

//                 {hasAnyHppFilter && (
//                   <div className="flex flex-wrap items-center gap-1.5">
//                     {DETAIL_TEXT_COLS.map((col) => {
//                       const f = hppControls.columnFilters[col];
//                       if (!f.text.trim() && !f.firstLetter) return null;
//                       return (
//                         <span
//                           key={col}
//                           className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                         >
//                           {hppColLabels[col]}:
//                           {f.firstLetter &&
//                             ` ${t("reports.startsWith")} "${f.firstLetter}"`}
//                           {f.firstLetter && f.text.trim() && " +"}
//                           {f.text.trim() && ` "${f.text.trim()}"`}
//                           <button
//                             type="button"
//                             onClick={() => hppControls.resetColumnFilter(col)}
//                             className="hover:text-red-500"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </span>
//                       );
//                     })}
//                     {hppControls.sortConfig && (
//                       <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                         {t("reports.sortPrefix")}{" "}
//                         {hppColLabels[hppControls.sortConfig.key]} (
//                         {hppControls.sortConfig.direction === "asc"
//                           ? "Asc"
//                           : "Desc"}
//                         )
//                         <button
//                           type="button"
//                           onClick={() => hppControls.setSortConfig(null)}
//                           className="hover:text-red-500"
//                         >
//                           <X className="w-3 h-3" />
//                         </button>
//                       </span>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="overflow-y-auto flex-1">
//               <table className="w-full text-left text-sm border-collapse">
//                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                   <tr>
//                     <th className="p-3 w-36">
//                       <NumericColumnHeader
//                         label={hppColLabels.date}
//                         colKey="date"
//                         sortConfig={hppControls.sortConfig}
//                         onToggleSort={hppControls.toggleSort}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3">
//                       <TextColumnHeader
//                         label={hppColLabels.description}
//                         colKey="description"
//                         sortConfig={hppControls.sortConfig}
//                         filter={hppControls.columnFilters.description}
//                         isOpen={hppControls.openFilterCol?.key === "description"}
//                         onToggleSort={hppControls.toggleSort}
//                         onOpenPopover={hppControls.openPopover}
//                       />
//                     </th>
//                     <th className="p-3 w-32">
//                       <TextColumnHeader
//                         label={hppColLabels.account_code}
//                         colKey="account_code"
//                         sortConfig={hppControls.sortConfig}
//                         filter={hppControls.columnFilters.account_code}
//                         isOpen={
//                           hppControls.openFilterCol?.key === "account_code"
//                         }
//                         onToggleSort={hppControls.toggleSort}
//                         onOpenPopover={hppControls.openPopover}
//                         align="center"
//                       />
//                     </th>
//                     <th className="p-3 w-40">
//                       <NumericColumnHeader
//                         label={hppColLabels.amount}
//                         colKey="amount"
//                         sortConfig={hppControls.sortConfig}
//                         onToggleSort={hppControls.toggleSort}
//                         align="right"
//                       />
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedDetailHPP.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-8 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         {hasAnyHppFilter
//                           ? t("reports.hppEmptyFiltered")
//                           : t("reports.hppEmpty")}
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedDetailHPP.map((trx) => (
//                       <tr
//                         key={trx.id}
//                         className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
//                       >
//                         <td className="p-3 text-center">
//                           {formatDate(trx.journal?.date)}
//                         </td>
//                         <td className="p-3 font-medium">
//                           {trx.journal?.description || "-"}
//                           {trx.journal?.reference_no &&
//                             !trx.journal.description.includes(
//                               trx.journal.reference_no
//                             ) && (
//                               <span className="block text-[10px] text-slate-400 font-mono">
//                                 {trx.journal.reference_no}
//                               </span>
//                             )}
//                         </td>
//                         <td className="p-3 text-center">
//                           <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                             {trx.account_code}
//                           </span>
//                         </td>
//                         <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
//                           {formatRp(Math.abs(trx.debit - trx.credit))}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* POPOVER FILTER KOLOM MODAL PENDAPATAN */}
//       <ColumnFilterPopover
//         openFilterCol={revControls.openFilterCol}
//         columnLabels={revColLabels}
//         columnFilters={revControls.columnFilters}
//         availableLetters={revAvailableLetters}
//         sortConfig={revControls.sortConfig}
//         onClose={() => revControls.setOpenFilterCol(null)}
//         onExplicitSort={revControls.setExplicitSort}
//         onUpdateFilter={revControls.updateColumnFilter}
//         onResetColumn={revControls.resetColumnFilter}
//       />

//       {/* POPOVER FILTER KOLOM MODAL HPP */}
//       <ColumnFilterPopover
//         openFilterCol={hppControls.openFilterCol}
//         columnLabels={hppColLabels}
//         columnFilters={hppControls.columnFilters}
//         availableLetters={hppAvailableLetters}
//         sortConfig={hppControls.sortConfig}
//         onClose={() => hppControls.setOpenFilterCol(null)}
//         onExplicitSort={hppControls.setExplicitSort}
//         onUpdateFilter={hppControls.updateColumnFilter}
//         onResetColumn={hppControls.resetColumnFilter}
//       />
//     </div>
//   );
// }

// // src/pages/FinancialReportPage.tsx
// import {
//     useEffect,
//     useState,
//     useCallback,
//     useMemo,
//     useRef,
// } from "react";
// import { useLocation } from "react-router-dom";
// import {
//     BarChart2,
//     Minimize2,
//     Activity,
//     Download,
//     Printer,
//     RotateCcw,
//     Search,
//     TrendingUp,
//     Package,
//     X,
//     Ban,
//     CheckCircle2
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
// import {
//     readSwrCache,
//     writeSwrCache,
//     clearSwrCacheByPrefix,
// } from "../lib/swrCache";
// import {
//     useTableColumnControls,
//     TextColumnHeader,
//     NumericColumnHeader,
//     ColumnFilterPopover,
//     matchesTextColumnFilter,
//     collectFirstLetters,
//     compareStringsId,
//     compareDateStrings,
// } from "../components/TableColumnTools";

// type ExcludedAccountInfo = { code: string; name: string };

// type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
// type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

// // type AccountBalanceRow = {
// //     code: string;
// //     name: string;
// //     type: string;
// //     balance: number;
// // };

// type AccountBalanceRow = {
//     code: string;
//     name: string;
//     type: string;
//     balance: number;
//     isHeader?: boolean;
//     level?: number;
//     parentCodes?: string[];
// };

// type CashFlowData = {
//     operating_in: number;
//     operating_out: number;
//     investing_in: number;
//     investing_out: number;
//     financing_in: number;
//     financing_out: number;
// };

// type DetailTrxRow = {
//     id: number;
//     account_code: string;
//     debit: number;
//     credit: number;
//     journal?: {
//         date: string;
//         description: string;
//         reference_no?: string | null;
//     } | null;
// };

// type ReportCacheEntry = {
//     reportData: AccountBalanceRow[];
//     netProfit: number;
//     cashFlowData: CashFlowData;
//     detailPendapatan: DetailTrxRow[];
//     detailHPP: DetailTrxRow[];
//     displayLabel: string;
//     excludedAccounts: ExcludedAccountInfo[];
// };

// type PrintPayload = {
//     reportType: ReportType;
//     reportTitle: string;
//     periodLabel: string;
//     printDate: string;
//     revenues: AccountBalanceRow[];
//     cogs: AccountBalanceRow[];
//     expenses: AccountBalanceRow[];
//     totalRevenues: number;
//     totalCogs: number;
//     totalExpenses: number;
//     grossProfit: number;
//     netProfit: number;
//     assets: AccountBalanceRow[];
//     liabilities: AccountBalanceRow[];
//     equities: AccountBalanceRow[];
//     totalAssets: number;
//     totalLiabilities: number;
//     totalEquities: number;
//     liabilitiesAndEquity: number;
//     cashFlowData: CashFlowData;
//     netOperating: number;
//     netInvesting: number;
//     netFinancing: number;
//     netCashIncrease: number;
// };

// type FinancialPrintLabels = {
//     lang: string;
//     printSub: string;
//     printedAt: string;
//     colCode: string;
//     colAccDesc: string;
//     colAmount: string;
//     colBalance: string;
//     colFlow: string;
//     colCfDesc: string;
//     revenue: string;
//     totalRevenue: string;
//     cogs: string;
//     totalCogs: string;
//     grossProfit: string;
//     operatingExpenses: string;
//     totalOperatingExpenses: string;
//     netProfit: string;
//     assetsTitle: string;
//     totalAssets: string;
//     pasivaTitle: string;
//     liabilities: string;
//     totalLiabilities: string;
//     equity: string;
//     currentYearProfit: string;
//     totalPasivaPrint: string;
//     cfOperatingTitle: string;
//     cfOpIn: string;
//     cfOpOut: string;
//     cfNetOp: string;
//     cfInvestingTitle: string;
//     cfInvIn: string;
//     cfInvOut: string;
//     cfNetInv: string;
//     cfFinancingTitle: string;
//     cfFinIn: string;
//     cfFinOut: string;
//     cfNetFin: string;
//     cfNetIncrease: string;
//     emptyRev: string;
//     emptyCogs: string;
//     emptyExp: string;
//     emptyAssets: string;
//     emptyLiab: string;
//     emptyEquity: string;
//     signPrepared: string;
//     signPreparedRole: string;
//     signChecked: string;
//     signCheckedRole: string;
//     signApproved: string;
//     signApprovedRole: string;
// };

// type DetailTextCol = "description" | "account_code";
// type DetailSortCol = DetailTextCol | "date" | "amount";

// const DETAIL_TEXT_COLS: readonly DetailTextCol[] = [
//     "description",
//     "account_code",
// ];

// // const CACHE_PREFIX = "bmp_reports_v2_";
// // const CACHE_PREFIX = "bmp_reports_v3_";
// const CACHE_PREFIX = "bmp_reports_v4_";
// const EMPTY_CASH_FLOW: CashFlowData = {
//     operating_in: 0,
//     operating_out: 0,
//     investing_in: 0,
//     investing_out: 0,
//     financing_in: 0,
//     financing_out: 0,
// };

// const buildReportCacheKey = (params: Record<string, string>) =>
//     `${CACHE_PREFIX}${params.type}_${params.period}_${params.date || ""}_${params.month || ""
//     }_${params.year || ""}_${params.start_date || ""}_${params.end_date || ""}`;

// const todayStr = () => new Date().toISOString().split("T")[0];
// const currentMonthStr = () => {
//     const n = new Date();
//     return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
// };
// const firstDayOfMonth = () => {
//     const n = new Date();
//     return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
// };
// const currentYearStr = () => String(new Date().getFullYear());

// const formatRp = (val: number) =>
//     `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatSignedRp = (val: number) =>
//     val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

// const escapeHtml = (str?: string | null): string =>
//     String(str ?? "")
//         .replace(/&/g, "&amp;")
//         .replace(/</g, "&lt;")
//         .replace(/>/g, "&gt;")
//         .replace(/"/g, "&quot;")
//         .replace(/'/g, "&#039;");

// // const renderAccountRowsHtml = (
// //     rows: AccountBalanceRow[],
// //     emptyLabel: string
// // ): string => {
// //     if (rows.length === 0) {
// //         return `<tr><td colspan="3" class="center text-muted">${escapeHtml(
// //             emptyLabel
// //         )}</td></tr>`;
// //     }
// //     return rows
// //         .map(
// //             (a) => `
// //         <tr>
// //           <td class="center font-mono">${escapeHtml(a.code)}</td>
// //           <td>${escapeHtml(a.name)}</td>
// //           <td class="right">${escapeHtml(formatSignedRp(a.balance))}</td>
// //         </tr>`
// //         )
// //         .join("");
// // };

// const renderAccountRowsHtml = (
//     rows: AccountBalanceRow[],
//     emptyLabel: string
// ): string => {
//     if (rows.length === 0) {
//         return `<tr><td colspan="3" class="center text-muted">${escapeHtml(
//             emptyLabel
//         )}</td></tr>`;
//     }
//     const minLevel = Math.min(...rows.map((r) => r.level ?? 0));
//     return rows
//         .map((a) => {
//             const isHeader = Boolean(a.isHeader);
//             const relLevel = Math.max(0, (a.level ?? minLevel) - minLevel);
//             const indentStep = isHeader
//                 ? relLevel
//                 : Math.max(relLevel, a.parentCodes?.length ?? 0);
//             const padLeft = 8 + indentStep * 14;

//             return `
//         <tr class="${isHeader ? "group-row" : ""}">
//           <td class="center font-mono ${isHeader ? "bold" : ""}">${escapeHtml(
//                 a.code
//             )}</td>
//           <td style="padding-left: ${padLeft}px;" class="${
//                 isHeader ? "bold" : ""
//             }">${escapeHtml(a.name)}</td>
//           <td class="right ${isHeader ? "bold" : ""}">${escapeHtml(
//                 formatSignedRp(a.balance)
//             )}</td>
//         </tr>`;
//         })
//         .join("");
// };

// const buildFinancialReportHtml = (
//     data: PrintPayload,
//     labels: FinancialPrintLabels
// ): string => {
//     let contentHtml = "";

//     if (data.reportType === "profit-loss") {
//         const netClass = data.netProfit >= 0 ? "highlight-green" : "highlight-red";
//         contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">${escapeHtml(
//             labels.colCode
//         )}</th>
//             <th style="width: 55%;" class="left">${escapeHtml(
//             labels.colAccDesc
//         )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//             labels.colAmount
//         )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.revenue.toUpperCase()
//         )}</td></tr>
//           ${renderAccountRowsHtml(data.revenues, labels.emptyRev)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalRevenue)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.totalRevenues)
//         )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cogs.toUpperCase()
//         )}</td></tr>
//           ${renderAccountRowsHtml(data.cogs, labels.emptyCogs)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalCogs)}</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.totalCogs))}</td>
//           </tr>
//           <tr class="gross-row">
//             <td colspan="2">${escapeHtml(labels.grossProfit)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.grossProfit)
//         )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.operatingExpenses.toUpperCase()
//         )}</td></tr>
//           ${renderAccountRowsHtml(data.expenses, labels.emptyExp)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalOperatingExpenses)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.totalExpenses)
//         )}</td>
//           </tr>

//           <tr class="final-row ${netClass}">
//             <td colspan="2">${escapeHtml(labels.netProfit)}</td>
//             <td class="right">${escapeHtml(formatSignedRp(data.netProfit))}</td>
//           </tr>
//         </tbody>
//       </table>`;
//     } else if (data.reportType === "balance-sheet") {
//         const isBal =
//             Math.round(data.totalAssets * 100) ===
//             Math.round(data.liabilitiesAndEquity * 100);
//         const pasivaClass = isBal ? "highlight-green" : "highlight-red";

//         contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">${escapeHtml(
//             labels.colCode
//         )}</th>
//             <th style="width: 55%;" class="left">${escapeHtml(
//             labels.assetsTitle.toUpperCase()
//         )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//             labels.colBalance
//         )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           ${renderAccountRowsHtml(data.assets, labels.emptyAssets)}
//           <tr class="final-row highlight-green">
//             <td colspan="2">${escapeHtml(labels.totalAssets)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.totalAssets)
//         )}</td>
//           </tr>
//         </tbody>
//       </table>

//       <table>
//         <thead>
//           <tr>
//             <th style="width: 15%;" class="center">${escapeHtml(
//             labels.colCode
//         )}</th>
//             <th style="width: 55%;" class="left">${escapeHtml(
//             labels.pasivaTitle.toUpperCase()
//         )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//             labels.colBalance
//         )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.liabilities.toUpperCase()
//         )}</td></tr>
//           ${renderAccountRowsHtml(data.liabilities, labels.emptyLiab)}
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.totalLiabilities)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.totalLiabilities)
//         )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.equity.toUpperCase()
//         )}</td></tr>
//           ${renderAccountRowsHtml(data.equities, labels.emptyEquity)}
//           <tr>
//             <td class="center">-</td>
//             <td class="bold">${escapeHtml(labels.currentYearProfit)}</td>
//             <td class="right bold">${escapeHtml(
//             formatSignedRp(data.netProfit)
//         )}</td>
//           </tr>

//           <tr class="final-row ${pasivaClass}">
//             <td colspan="2">${escapeHtml(labels.totalPasivaPrint)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.liabilitiesAndEquity)
//         )}</td>
//           </tr>
//         </tbody>
//       </table>`;
//     } else {
//         const cashClass =
//             data.netCashIncrease >= 0 ? "highlight-green" : "highlight-red";

//         contentHtml = `
//       <table>
//         <thead>
//           <tr>
//             <th style="width: 12%;" class="center">${escapeHtml(
//             labels.colFlow
//         )}</th>
//             <th style="width: 58%;" class="left">${escapeHtml(
//             labels.colCfDesc
//         )}</th>
//             <th style="width: 30%;" class="right">${escapeHtml(
//             labels.colAmount
//         )}</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cfOperatingTitle.toUpperCase()
//         )}</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>${escapeHtml(labels.cfOpIn)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.cashFlowData.operating_in)
//         )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>${escapeHtml(labels.cfOpOut)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(-data.cashFlowData.operating_out)
//         )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.cfNetOp)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.netOperating)
//         )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cfInvestingTitle.toUpperCase()
//         )}</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>${escapeHtml(labels.cfInvIn)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.cashFlowData.investing_in)
//         )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>${escapeHtml(labels.cfInvOut)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(-data.cashFlowData.investing_out)
//         )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.cfNetInv)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.netInvesting)
//         )}</td>
//           </tr>

//           <tr class="section-row"><td colspan="3">${escapeHtml(
//             labels.cfFinancingTitle.toUpperCase()
//         )}</td></tr>
//           <tr>
//             <td class="center bold">IN</td>
//             <td>${escapeHtml(labels.cfFinIn)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.cashFlowData.financing_in)
//         )}</td>
//           </tr>
//           <tr>
//             <td class="center bold">OUT</td>
//             <td>${escapeHtml(labels.cfFinOut)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(-data.cashFlowData.financing_out)
//         )}</td>
//           </tr>
//           <tr class="subtotal-row">
//             <td colspan="2">${escapeHtml(labels.cfNetFin)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.netFinancing)
//         )}</td>
//           </tr>

//           <tr class="final-row ${cashClass}">
//             <td colspan="2">${escapeHtml(labels.cfNetIncrease)}</td>
//             <td class="right">${escapeHtml(
//             formatSignedRp(data.netCashIncrease)
//         )}</td>
//           </tr>
//         </tbody>
//       </table>`;
//     }

//     return `<!DOCTYPE html>
// <html lang="${escapeHtml(labels.lang)}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(data.reportTitle)} - ${escapeHtml(
//         data.periodLabel
//     )}</title>
//   <style>
//     @page { size: A4 portrait; margin: 14mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1e3a8a; padding-bottom: 8px; margin-bottom: 16px; gap: 12px; }
//     .company-name { font-size: 17px; font-weight: bold; color: #1e3a8a; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .header-right { text-align: right; }
//     .doc-title { font-size: 13px; font-weight: bold; color: #0f172a; }
//     .period-label { font-size: 10.5px; font-weight: bold; color: #1e293b; margin-top: 3px; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
//     thead th { background-color: #1e3a8a; color: #ffffff; text-transform: uppercase; font-size: 10px; font-weight: bold; }
//     .section-row td { background-color: #f1f5f9; font-weight: bold; color: #0f172a; }
//     .subtotal-row td { background-color: #f8fafc; font-weight: bold; }
//     .gross-row td { background-color: #e2e8f0; font-weight: bold; }
//     .final-row td { font-weight: bold; font-size: 12px; padding: 8px; }
//     .highlight-green td { background-color: #dcfce7; color: #14532d; }
//     .highlight-red td { background-color: #fee2e2; color: #7f1d1d; }
//     .left { text-align: left; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .text-muted { color: #64748b; font-style: italic; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .signatures { display: flex; justify-content: space-between; margin-top: 32px; text-align: center; font-size: 10.5px; page-break-inside: avoid; }
//     .sign-box { width: 30%; }
//     .sign-space { height: 56px; }
//     .group-row td { background-color: #f8fafc; font-weight: bold; color: #0f172a; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">${escapeHtml(labels.printSub)}</div>
//     </div>
//     <div class="header-right">
//       <div class="doc-title">${escapeHtml(data.reportTitle)}</div>
//       <div class="period-label">${escapeHtml(data.periodLabel)}</div>
//       <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
//         data.printDate
//     )}</div>
//     </div>
//   </div>

//   ${contentHtml}

//   <div class="signatures">
//     <div class="sign-box">
//       ${escapeHtml(labels.signPrepared)}
//       <div class="sign-space"></div>
//       ${escapeHtml(labels.signPreparedRole)}
//     </div>
//     <div class="sign-box">
//       ${escapeHtml(labels.signChecked)}
//       <div class="sign-space"></div>
//       ${escapeHtml(labels.signCheckedRole)}
//     </div>
//     <div class="sign-box">
//       ${escapeHtml(labels.signApproved)}
//       <div class="sign-space"></div>
//       ${escapeHtml(labels.signApprovedRole)}
//     </div>
//   </div>
// </body>
// </html>`;
// };

// const printFinancialReportDirect = (
//     data: PrintPayload,
//     labels: FinancialPrintLabels
// ) => {
//     const html = buildFinancialReportHtml(data, labels);
//     const iframe = document.createElement("iframe");
//     iframe.style.position = "fixed";
//     iframe.style.right = "0";
//     iframe.style.bottom = "0";
//     iframe.style.width = "0";
//     iframe.style.height = "0";
//     iframe.style.border = "0";
//     iframe.setAttribute("aria-hidden", "true");
//     document.body.appendChild(iframe);

//     const iframeDoc = iframe.contentWindow?.document;
//     if (!iframeDoc || !iframe.contentWindow) {
//         document.body.removeChild(iframe);
//         return;
//     }

//     const prefixMap: Record<ReportType, string> = {
//         "profit-loss": "Laporan_Laba_Rugi",
//         "balance-sheet": "Neraca_Keuangan",
//         "cash-flow": "Laporan_Arus_Kas",
//     };

//     const prevTitle = document.title;
//     document.title = `${prefixMap[data.reportType]}_${todayStr()}`;

//     let cleaned = false;
//     const cleanup = () => {
//         if (cleaned) return;
//         cleaned = true;
//         document.title = prevTitle;
//         if (iframe.parentNode) {
//             iframe.parentNode.removeChild(iframe);
//         }
//     };

//     iframeDoc.open();
//     iframeDoc.write(html);
//     iframeDoc.close();

//     const win = iframe.contentWindow;
//     win.addEventListener("afterprint", cleanup);

//     setTimeout(() => {
//         win.focus();
//         win.print();
//         setTimeout(cleanup, 60000);
//     }, 150);
// };

// export default function FinancialReportPage() {
//     const location = useLocation();
//     const { t, locale } = useLanguage();
//     const dateLocale = locale === "en" ? "en-US" : "id-ID";

//     const isEn = locale === "en";

//     // const [excludedAccounts, setExcludedAccounts] = useState<
//     //     ExcludedAccountInfo[]
//     // >(() => initialCache?.excludedAccounts ?? []);
//     // const [canManageExcluded, setCanManageExcluded] = useState(false);
//     // const [togglingAccCode, setTogglingAccCode] = useState<string | null>(null);

//     const formatDate = useCallback(
//         (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//         [dateLocale]
//     );

//     const reportTitles = useMemo<Record<ReportType, string>>(
//         () => ({
//             "profit-loss": t("reports.plPrintTitle"),
//             "balance-sheet": t("reports.bsPrintTitle"),
//             "cash-flow": t("reports.cfPrintTitle"),
//         }),
//         [t]
//     );

//     const revColLabels = useMemo<Record<DetailSortCol, string>>(
//         () => ({
//             date: t("reports.colDate"),
//             description: t("reports.revColDesc"),
//             account_code: t("reports.colAccNo"),
//             amount: t("reports.revColAmount"),
//         }),
//         [t]
//     );

//     const hppColLabels = useMemo<Record<DetailSortCol, string>>(
//         () => ({
//             date: t("reports.colDate"),
//             description: t("reports.hppColDesc"),
//             account_code: t("reports.colAccNo"),
//             amount: t("reports.hppColAmount"),
//         }),
//         [t]
//     );

//     const reportType: ReportType = location.pathname.includes("balance-sheet")
//         ? "balance-sheet"
//         : location.pathname.includes("cash-flow")
//             ? "cash-flow"
//             : "profit-loss";

//     const isProfitLoss = reportType === "profit-loss";
//     const isBalanceSheet = reportType === "balance-sheet";
//     const isCashFlow = reportType === "cash-flow";

//     const [period, setPeriod] = useState<PeriodMode>("all");
//     const [date, setDate] = useState(todayStr());
//     const [month, setMonth] = useState(currentMonthStr());
//     const [year, setYear] = useState(currentYearStr());
//     const [startDate, setStartDate] = useState(firstDayOfMonth());
//     const [endDate, setEndDate] = useState(todayStr());

//     const [accountSearch, setAccountSearch] = useState("");

//     const [revSearch, setRevSearch] = useState("");
//     const revControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//         DETAIL_TEXT_COLS
//     );

//     const [hppSearch, setHppSearch] = useState("");
//     const hppControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
//         DETAIL_TEXT_COLS
//     );

//     const initialCache = readSwrCache<ReportCacheEntry>(
//         buildReportCacheKey({ type: reportType, period: "all" })
//     );

//     const [displayLabel, setDisplayLabel] = useState(
//         () => initialCache?.displayLabel ?? ""
//     );
//     const [reportData, setReportData] = useState<AccountBalanceRow[]>(
//         () => initialCache?.reportData ?? []
//     );
//     const [netProfit, setNetProfit] = useState<number>(
//         () => initialCache?.netProfit ?? 0
//     );
//     const [cashFlowData, setCashFlowData] = useState<CashFlowData>(
//         () => initialCache?.cashFlowData ?? EMPTY_CASH_FLOW
//     );
//     const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>(
//         () => initialCache?.detailPendapatan ?? []
//     );

//     const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>(
//         () => initialCache?.detailHPP ?? []
//     );
//     const [excludedAccounts, setExcludedAccounts] = useState<
//         ExcludedAccountInfo[]
//     >(() => initialCache?.excludedAccounts ?? []);
//     const [canManageExcluded, setCanManageExcluded] = useState(false);
//     const [togglingAccCode, setTogglingAccCode] = useState<string | null>(null);

//     const [confirmExcludeTarget, setConfirmExcludeTarget] = useState<{
//         code: string;
//         name: string;
//         exclude: boolean;
//     } | null>(null);

//     const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//     const [exporting, setExporting] = useState(false);
//     const [errorMsg, setErrorMsg] = useState("");
//     const [showRevenueModal, setShowRevenueModal] = useState(false);
//     const [showHppModal, setShowHppModal] = useState(false);

//     // Penomoran request untuk mencegah race condition saat user ganti periode cepat
//     const requestSeqRef = useRef(0);

//     const isInvalidCustomRange =
//         period === "custom" && Boolean(startDate && endDate && startDate > endDate);

//     const activeQueryParams = useMemo<Record<string, string> | null>(() => {
//         const params: Record<string, string> = {
//             type: reportType,
//             period,
//         };
//         if (period === "daily") {
//             if (!date) return null;
//             params.date = date;
//         } else if (period === "monthly") {
//             if (!month) return null;
//             params.month = month;
//         } else if (period === "yearly") {
//             if (!year) return null;
//             params.year = year;
//         } else if (period === "custom") {
//             if (!startDate || !endDate || startDate > endDate) return null;
//             params.start_date = startDate;
//             params.end_date = endDate;
//         }
//         return params;
//     }, [reportType, period, date, month, year, startDate, endDate]);

//     // const handleToggleExcludeFromReport = async (
//     //     code: string,
//     //     exclude: boolean
//     // ) => {
//     //     if (togglingAccCode) return;
//     //     setTogglingAccCode(code);
//     //     setErrorMsg("");
//     //     try {
//     //         await api.post(
//     //             `/accounts/${encodeURIComponent(code)}/toggle-report-exclude`,
//     //             { exclude_from_report: exclude }
//     //         );
//     //         clearSwrCacheByPrefix(CACHE_PREFIX);
//     //         clearSwrCacheByPrefix("bmp_accounts_");
//     //         if (activeQueryParams) {
//     //             await fetchReport(activeQueryParams, true);
//     //         }
//     //         window.dispatchEvent(new CustomEvent("finance-updated"));
//     //     } catch (err) {
//     //         setErrorMsg(
//     //             extractApiError(
//     //                 err,
//     //                 isEn
//     //                     ? "Failed to update account report exclusion."
//     //                     : "Gagal memperbarui status pengabaian akun."
//     //             )
//     //         );
//     //     } finally {
//     //         setTogglingAccCode(null);
//     //     }
//     // };

//     // const fetchReport = useCallback(
//     //     async (params: Record<string, string>, forceRefresh = false) => {
//     //         const seq = ++requestSeqRef.current;
//     //         const key = buildReportCacheKey(params);
//     //         const cached = !forceRefresh
//     //             ? readSwrCache<ReportCacheEntry>(key)
//     //             : null;

//     //         if (cached) {
//     //             setReportData(cached.reportData);
//     //             setNetProfit(cached.netProfit);
//     //             setCashFlowData(cached.cashFlowData);
//     //             setDetailPendapatan(cached.detailPendapatan);
//     //             setDetailHPP(cached.detailHPP);
//     //             setDisplayLabel(cached.displayLabel);
//     //             setLoading(false);
//     //         } else if (!forceRefresh) {
//     //             setLoading(true);
//     //         }

//     //         setErrorMsg("");
//     //         try {
//     //             const res = await api.get("/reports", {
//     //                 params: forceRefresh ? { ...params, refresh: 1 } : params,
//     //             });
//     //             if (seq !== requestSeqRef.current) return;

//     //             const d = res.data?.data;
//     //             const fresh: ReportCacheEntry = {
//     //                 reportData: d?.reportData ?? [],
//     //                 netProfit: Number(d?.netProfit ?? 0),
//     //                 cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
//     //                 detailPendapatan: d?.detailPendapatan ?? [],
//     //                 detailHPP: d?.detailHPP ?? [],
//     //                 displayLabel:
//     //                     d?.filter?.displayLabel || d?.filter?.periodLabel || "",
//     //                 excludedAccounts: d?.excludedAccounts ?? [],
//     //             };

//     //             setReportData(fresh.reportData);
//     //             setNetProfit(fresh.netProfit);
//     //             setCashFlowData(fresh.cashFlowData);
//     //             setDetailPendapatan(fresh.detailPendapatan);
//     //             setDetailHPP(fresh.detailHPP);
//     //             setDisplayLabel(fresh.displayLabel);
//     //             writeSwrCache(key, fresh);
//     //             setCanManageExcluded(Boolean(d?.canManageExcluded));
//     //         } catch (err) {
//     //             if (seq !== requestSeqRef.current) return;
//     //             setErrorMsg(extractApiError(err, t("reports.errLoad")));
//     //         } finally {
//     //             if (seq === requestSeqRef.current) {
//     //                 setLoading(false);
//     //             }
//     //         }
//     //     },
//     //     [t]
//     // );

//     const fetchReport = useCallback(
//         async (params: Record<string, string>, forceRefresh = false) => {
//             const seq = ++requestSeqRef.current;
//             const key = buildReportCacheKey(params);
//             const cached = !forceRefresh
//                 ? readSwrCache<ReportCacheEntry>(key)
//                 : null;

//             if (cached) {
//                 setReportData(cached.reportData);
//                 setNetProfit(cached.netProfit);
//                 setCashFlowData(cached.cashFlowData);
//                 setDetailPendapatan(cached.detailPendapatan);
//                 setDetailHPP(cached.detailHPP);
//                 setDisplayLabel(cached.displayLabel);
//                 setExcludedAccounts(cached.excludedAccounts ?? []);
//                 setLoading(false);
//             } else if (!forceRefresh) {
//                 setLoading(true);
//             }

//             setErrorMsg("");
//             try {
//                 const res = await api.get("/reports", {
//                     params: forceRefresh ? { ...params, refresh: 1 } : params,
//                 });
//                 if (seq !== requestSeqRef.current) return;

//                 const d = res.data?.data;
//                 const fresh: ReportCacheEntry = {
//                     reportData: d?.reportData ?? [],
//                     netProfit: Number(d?.netProfit ?? 0),
//                     cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
//                     detailPendapatan: d?.detailPendapatan ?? [],
//                     detailHPP: d?.detailHPP ?? [],
//                     displayLabel:
//                         d?.filter?.displayLabel || d?.filter?.periodLabel || "",
//                     excludedAccounts: d?.excludedAccounts ?? [],
//                 };

//                 setReportData(fresh.reportData);
//                 setNetProfit(fresh.netProfit);
//                 setCashFlowData(fresh.cashFlowData);
//                 setDetailPendapatan(fresh.detailPendapatan);
//                 setDetailHPP(fresh.detailHPP);
//                 setDisplayLabel(fresh.displayLabel);
//                 setExcludedAccounts(fresh.excludedAccounts);
//                 setCanManageExcluded(Boolean(d?.canManageExcluded));
//                 writeSwrCache(key, fresh);
//             } catch (err) {
//                 if (seq !== requestSeqRef.current) return;
//                 setErrorMsg(extractApiError(err, t("reports.errLoad")));
//             } finally {
//                 if (seq === requestSeqRef.current) {
//                     setLoading(false);
//                 }
//             }
//         },
//         [t]
//     );

//     // const handleToggleExcludeFromReport = async (
//     //     code: string,
//     //     exclude: boolean
//     // ) => {
//     //     if (togglingAccCode) return;
//     //     setTogglingAccCode(code);
//     //     setErrorMsg("");
//     //     try {
//     //         await api.post(
//     //             `/accounts/${encodeURIComponent(code)}/toggle-report-exclude`,
//     //             { exclude_from_report: exclude }
//     //         );
//     //         clearSwrCacheByPrefix(CACHE_PREFIX);
//     //         clearSwrCacheByPrefix("bmp_accounts_");
//     //         if (activeQueryParams) {
//     //             await fetchReport(activeQueryParams, true);
//     //         }
//     //         window.dispatchEvent(new CustomEvent("finance-updated"));
//     //     } catch (err) {
//     //         setErrorMsg(
//     //             extractApiError(
//     //                 err,
//     //                 isEn
//     //                     ? "Failed to update account report exclusion."
//     //                     : "Gagal memperbarui status pengabaian akun."
//     //             )
//     //         );
//     //     } finally {
//     //         setTogglingAccCode(null);
//     //     }
//     // };

//     const handleToggleExcludeFromReport = async (
//         code: string,
//         exclude: boolean
//     ) => {
//         if (togglingAccCode) return;
//         setTogglingAccCode(code);
//         setErrorMsg("");
//         try {
//             await api.post(
//                 `/accounts/${encodeURIComponent(code)}/toggle-report-exclude`,
//                 { exclude_from_report: exclude }
//             );
//             setConfirmExcludeTarget(null);
//             clearSwrCacheByPrefix(CACHE_PREFIX);
//             clearSwrCacheByPrefix("bmp_accounts_");
//             if (activeQueryParams) {
//                 await fetchReport(activeQueryParams, true);
//             }
//             window.dispatchEvent(new CustomEvent("finance-updated"));
//         } catch (err) {
//             setErrorMsg(
//                 extractApiError(
//                     err,
//                     isEn
//                         ? "Failed to update account report exclusion."
//                         : "Gagal memperbarui status pengabaian akun."
//                 )
//             );
//         } finally {
//             setTogglingAccCode(null);
//         }
//     };

//     // Reset pencarian akun ketika berpindah jenis laporan (Laba Rugi / Neraca / Arus Kas)
//     useEffect(() => {
//         setAccountSearch("");
//     }, [reportType]);

//     // Auto-fetch langsung setiap kali jenis laporan atau filter waktu berubah
//     useEffect(() => {
//         if (!activeQueryParams) return;
//         fetchReport(activeQueryParams, false);
//     }, [activeQueryParams, fetchReport]);

//     useEffect(() => {
//         const handleUpdated = () => {
//             clearSwrCacheByPrefix(CACHE_PREFIX);
//             if (activeQueryParams) {
//                 fetchReport(activeQueryParams, true);
//             }
//         };
//         window.addEventListener("finance-updated", handleUpdated);
//         return () => window.removeEventListener("finance-updated", handleUpdated);
//     }, [activeQueryParams, fetchReport]);

//     const handleReset = () => {
//         setPeriod("all");
//         setAccountSearch("");
//     };

//     const {
//         revenues,
//         cogs,
//         expenses,
//         assets,
//         liabilities,
//         equities,
//         totalRevenues,
//         totalCogs,
//         totalExpenses,
//         grossProfit,
//         totalAssets,
//         totalLiabilities,
//         totalEquities,
//         liabilitiesAndEquity,
//         isBalanced,
//     } = useMemo(() => {
//         const rev = reportData.filter((r) => r.type === "Pendapatan");
//         const cg = reportData.filter((r) => r.type === "HPP");
//         const exp = reportData.filter((r) => r.type === "Beban");
//         const ast = reportData.filter((r) => r.type === "Harta");
//         const liab = reportData.filter((r) => r.type === "Kewajiban");
//         const eq = reportData.filter((r) => r.type === "Modal");

//         // const tRev = rev.reduce((s, r) => s + r.balance, 0);
//         // const tCg = cg.reduce((s, r) => s + r.balance, 0);
//         // const tExp = exp.reduce((s, r) => s + r.balance, 0);
//         // const tAst = ast.reduce((s, r) => s + r.balance, 0);
//         // const tLiab = liab.reduce((s, r) => s + r.balance, 0);
//         // const tEq = eq.reduce((s, r) => s + r.balance, 0);
//         const tRev = rev
//             .filter((r) => !r.isHeader)
//             .reduce((s, r) => s + r.balance, 0);
//         const tCg = cg
//             .filter((r) => !r.isHeader)
//             .reduce((s, r) => s + r.balance, 0);
//         const tExp = exp
//             .filter((r) => !r.isHeader)
//             .reduce((s, r) => s + r.balance, 0);
//         const tAst = ast
//             .filter((r) => !r.isHeader)
//             .reduce((s, r) => s + r.balance, 0);
//         const tLiab = liab
//             .filter((r) => !r.isHeader)
//             .reduce((s, r) => s + r.balance, 0);
//         const tEq = eq
//             .filter((r) => !r.isHeader)
//             .reduce((s, r) => s + r.balance, 0);
//         const liabEq = tLiab + tEq + netProfit;

//         return {
//             revenues: rev,
//             cogs: cg,
//             expenses: exp,
//             assets: ast,
//             liabilities: liab,
//             equities: eq,
//             totalRevenues: tRev,
//             totalCogs: tCg,
//             totalExpenses: tExp,
//             grossProfit: tRev - tCg,
//             totalAssets: tAst,
//             totalLiabilities: tLiab,
//             totalEquities: tEq,
//             liabilitiesAndEquity: liabEq,
//             isBalanced: Math.round(tAst * 100) === Math.round(liabEq * 100),
//         };
//     }, [reportData, netProfit]);

//     // const filterAccList = useCallback(
//     //     (list: AccountBalanceRow[]) => {
//     //         const q = accountSearch.trim().toLowerCase();
//     //         if (!q) return list;
//     //         return list.filter((a) => `${a.code} ${a.name}`.toLowerCase().includes(q));
//     //     },
//     //     [accountSearch]
//     // );

//     const filterAccList = useCallback(
//         (list: AccountBalanceRow[]) => {
//             const q = accountSearch.trim().toLowerCase();
//             if (!q) return list;

//             const directMatchedCodes = new Set<string>();
//             const keepHeaderCodes = new Set<string>();

//             for (const a of list) {
//                 const textMatch = `${a.code} ${a.name}`.toLowerCase().includes(q);
//                 if (textMatch) {
//                     directMatchedCodes.add(a.code);
//                     for (const pCode of a.parentCodes ?? []) {
//                         keepHeaderCodes.add(pCode);
//                     }
//                 }
//             }

//             return list.filter((a) => {
//                 if (directMatchedCodes.has(a.code)) return true;
//                 if (a.isHeader && keepHeaderCodes.has(a.code)) return true;
//                 if (
//                     !a.isHeader &&
//                     (a.parentCodes ?? []).some((pCode) =>
//                         directMatchedCodes.has(pCode)
//                     )
//                 ) {
//                     return true;
//                 }
//                 return false;
//             });
//         },
//         [accountSearch]
//     );

//     const visibleRevenues = useMemo(
//         () => filterAccList(revenues),
//         [revenues, filterAccList]
//     );
//     const visibleCogs = useMemo(() => filterAccList(cogs), [cogs, filterAccList]);
//     const visibleExpenses = useMemo(
//         () => filterAccList(expenses),
//         [expenses, filterAccList]
//     );
//     const visibleAssets = useMemo(
//         () => filterAccList(assets),
//         [assets, filterAccList]
//     );
//     const visibleLiabilities = useMemo(
//         () => filterAccList(liabilities),
//         [liabilities, filterAccList]
//     );
//     const visibleEquities = useMemo(
//         () => filterAccList(equities),
//         [equities, filterAccList]
//     );

//     const extractDetailText = useCallback(
//         (trx: DetailTrxRow, col: DetailTextCol): string => {
//             if (col === "account_code") return trx.account_code || "";
//             return trx.journal?.description || "";
//         },
//         []
//     );

//     const revAvailableLetters = useMemo(
//         () =>
//             collectFirstLetters(
//                 detailPendapatan,
//                 DETAIL_TEXT_COLS,
//                 extractDetailText
//             ),
//         [detailPendapatan, extractDetailText]
//     );

//     const displayedDetailPendapatan = useMemo(() => {
//         const q = revSearch.trim().toLowerCase();

//         const filtered = detailPendapatan.filter((trx) => {
//             const desc = trx.journal?.description || "";
//             const ref = trx.journal?.reference_no || "";
//             const amount = Math.abs(trx.credit - trx.debit);

//             if (q !== "") {
//                 const haystack = [
//                     formatDate(trx.journal?.date),
//                     desc,
//                     ref,
//                     trx.account_code,
//                     String(amount),
//                 ]
//                     .join(" ")
//                     .toLowerCase();
//                 if (!haystack.includes(q)) return false;
//             }

//             const descFilter = revControls.columnFilters.description;
//             if (descFilter.text.trim() || descFilter.firstLetter) {
//                 if (
//                     descFilter.text.trim() &&
//                     !`${desc} ${ref}`
//                         .toLowerCase()
//                         .includes(descFilter.text.trim().toLowerCase())
//                 ) {
//                     return false;
//                 }
//                 if (
//                     descFilter.firstLetter &&
//                     !matchesTextColumnFilter(desc, {
//                         text: "",
//                         firstLetter: descFilter.firstLetter,
//                     })
//                 ) {
//                     return false;
//                 }
//             }

//             if (
//                 !matchesTextColumnFilter(
//                     trx.account_code,
//                     revControls.columnFilters.account_code
//                 )
//             ) {
//                 return false;
//             }

//             return true;
//         });

//         if (!revControls.sortConfig) return filtered;
//         const { key, direction } = revControls.sortConfig;

//         return [...filtered].sort((a, b) => {
//             let cmp = 0;
//             if (key === "date") {
//                 cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//             } else if (key === "amount") {
//                 cmp = Math.abs(a.credit - a.debit) - Math.abs(b.credit - b.debit);
//             } else {
//                 cmp = compareStringsId(
//                     extractDetailText(a, key),
//                     extractDetailText(b, key)
//                 );
//             }
//             return direction === "asc" ? cmp : -cmp;
//         });
//     }, [
//         detailPendapatan,
//         revSearch,
//         revControls.columnFilters,
//         revControls.sortConfig,
//         extractDetailText,
//         formatDate,
//     ]);

//     const hasAnyRevFilter =
//         revSearch.trim() !== "" ||
//         revControls.hasActiveColumnFilters ||
//         revControls.sortConfig !== null;

//     const hppAvailableLetters = useMemo(
//         () => collectFirstLetters(detailHPP, DETAIL_TEXT_COLS, extractDetailText),
//         [detailHPP, extractDetailText]
//     );

//     const displayedDetailHPP = useMemo(() => {
//         const q = hppSearch.trim().toLowerCase();

//         const filtered = detailHPP.filter((trx) => {
//             const desc = trx.journal?.description || "";
//             const ref = trx.journal?.reference_no || "";
//             const amount = Math.abs(trx.debit - trx.credit);

//             if (q !== "") {
//                 const haystack = [
//                     formatDate(trx.journal?.date),
//                     desc,
//                     ref,
//                     trx.account_code,
//                     String(amount),
//                 ]
//                     .join(" ")
//                     .toLowerCase();
//                 if (!haystack.includes(q)) return false;
//             }

//             const descFilter = hppControls.columnFilters.description;
//             if (descFilter.text.trim() || descFilter.firstLetter) {
//                 if (
//                     descFilter.text.trim() &&
//                     !`${desc} ${ref}`
//                         .toLowerCase()
//                         .includes(descFilter.text.trim().toLowerCase())
//                 ) {
//                     return false;
//                 }
//                 if (
//                     descFilter.firstLetter &&
//                     !matchesTextColumnFilter(desc, {
//                         text: "",
//                         firstLetter: descFilter.firstLetter,
//                     })
//                 ) {
//                     return false;
//                 }
//             }

//             if (
//                 !matchesTextColumnFilter(
//                     trx.account_code,
//                     hppControls.columnFilters.account_code
//                 )
//             ) {
//                 return false;
//             }

//             return true;
//         });

//         if (!hppControls.sortConfig) return filtered;
//         const { key, direction } = hppControls.sortConfig;

//         return [...filtered].sort((a, b) => {
//             let cmp = 0;
//             if (key === "date") {
//                 cmp = compareDateStrings(a.journal?.date, b.journal?.date);
//             } else if (key === "amount") {
//                 cmp = Math.abs(a.debit - a.credit) - Math.abs(b.debit - b.credit);
//             } else {
//                 cmp = compareStringsId(
//                     extractDetailText(a, key),
//                     extractDetailText(b, key)
//                 );
//             }
//             return direction === "asc" ? cmp : -cmp;
//         });
//     }, [
//         detailHPP,
//         hppSearch,
//         hppControls.columnFilters,
//         hppControls.sortConfig,
//         extractDetailText,
//         formatDate,
//     ]);

//     const hasAnyHppFilter =
//         hppSearch.trim() !== "" ||
//         hppControls.hasActiveColumnFilters ||
//         hppControls.sortConfig !== null;

//     const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
//     const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
//     const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
//     const netCashIncrease = netOperating + netInvesting + netFinancing;

//     const effectivePeriodLabel =
//         period === "all" || !displayLabel
//             ? t("reports.allPeriodLabel")
//             : displayLabel;

//     const handleExport = async (format: "excel" | "pdf") => {
//         setErrorMsg("");

//         if (format === "pdf") {
//             const nowFormatted = new Date().toLocaleString(dateLocale, {
//                 day: "2-digit",
//                 month: "long",
//                 year: "numeric",
//                 hour: "2-digit",
//                 minute: "2-digit",
//             });
//             printFinancialReportDirect(
//                 {
//                     reportType,
//                     reportTitle: reportTitles[reportType],
//                     periodLabel: effectivePeriodLabel,
//                     printDate: nowFormatted,
//                     revenues,
//                     cogs,
//                     expenses,
//                     totalRevenues,
//                     totalCogs,
//                     totalExpenses,
//                     grossProfit,
//                     netProfit,
//                     assets,
//                     liabilities,
//                     equities,
//                     totalAssets,
//                     totalLiabilities,
//                     totalEquities,
//                     liabilitiesAndEquity,
//                     cashFlowData,
//                     netOperating,
//                     netInvesting,
//                     netFinancing,
//                     netCashIncrease,
//                 },
//                 {
//                     lang: locale === "en" ? "en" : "id",
//                     printSub: t("reports.printSub"),
//                     printedAt: t("reports.printedAt"),
//                     colCode: t("reports.printColCode"),
//                     colAccDesc: t("reports.printColAccDesc"),
//                     colAmount: t("reports.printColAmount"),
//                     colBalance: t("reports.printColBalance"),
//                     colFlow: t("reports.printColFlow"),
//                     colCfDesc: t("reports.printColCfDesc"),
//                     revenue: t("reports.revenue"),
//                     totalRevenue: t("reports.totalRevenue"),
//                     cogs: t("reports.cogs"),
//                     totalCogs: t("reports.totalCogs"),
//                     grossProfit: t("reports.grossProfit"),
//                     // operatingExpenses: t("reports.operatingExpenses"),
//                     // totalOperatingExpenses: t("reports.totalOperatingExpenses"),
//                     operatingExpenses: isEn ? "Expenses" : "Beban",
//                     totalOperatingExpenses: isEn ? "Total Expenses" : "Total Beban",
//                     netProfit: t("reports.netProfit"),
//                     assetsTitle: t("reports.assetsTitle"),
//                     totalAssets: t("reports.totalAssets"),
//                     pasivaTitle: t("reports.pasivaTitle"),
//                     liabilities: t("reports.liabilities"),
//                     totalLiabilities: t("reports.totalLiabilities"),
//                     equity: t("reports.equity"),
//                     currentYearProfit: t("reports.currentYearProfit"),
//                     totalPasivaPrint: t("reports.totalPasivaPrint"),
//                     cfOperatingTitle: t("reports.cfOperatingTitle"),
//                     cfOpIn: t("reports.cfOpIn"),
//                     cfOpOut: t("reports.cfOpOut"),
//                     cfNetOp: t("reports.cfNetOp"),
//                     cfInvestingTitle: t("reports.cfInvestingTitle"),
//                     cfInvIn: t("reports.cfInvIn"),
//                     cfInvOut: t("reports.cfInvOut"),
//                     cfNetInv: t("reports.cfNetInv"),
//                     cfFinancingTitle: t("reports.cfFinancingTitle"),
//                     cfFinIn: t("reports.cfFinIn"),
//                     cfFinOut: t("reports.cfFinOut"),
//                     cfNetFin: t("reports.cfNetFin"),
//                     cfNetIncrease: t("reports.cfNetIncrease"),
//                     emptyRev: t("reports.printEmptyRev"),
//                     emptyCogs: t("reports.printEmptyCogs"),
//                     emptyExp: t("reports.printEmptyExp"),
//                     emptyAssets: t("reports.printEmptyAssets"),
//                     emptyLiab: t("reports.printEmptyLiab"),
//                     emptyEquity: t("reports.printEmptyEquity"),
//                     signPrepared: t("reports.signPrepared"),
//                     signPreparedRole: t("reports.signPreparedRole"),
//                     signChecked: t("reports.signChecked"),
//                     signCheckedRole: t("reports.signCheckedRole"),
//                     signApproved: t("reports.signApproved"),
//                     signApprovedRole: t("reports.signApprovedRole"),
//                 }
//             );
//             return;
//         }

//         if (!activeQueryParams) return;

//         setExporting(true);
//         const params = {
//             ...activeQueryParams,
//             format: "excel",
//         };

//         try {
//             const res = await api.get("/reports/export", {
//                 params,
//                 responseType: "blob",
//             });
//             const prefixMap: Record<ReportType, string> = {
//                 "profit-loss": "Laba_Rugi",
//                 "balance-sheet": "Neraca_Keuangan",
//                 "cash-flow": "Arus_Kas",
//             };
//             const url = window.URL.createObjectURL(new Blob([res.data]));
//             const a = document.createElement("a");
//             a.href = url;
//             a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
//             a.click();
//             window.URL.revokeObjectURL(url);
//         } catch (err) {
//             setErrorMsg(extractApiError(err, t("reports.errExport")));
//         } finally {
//             setExporting(false);
//         }
//     };

//     const yearOptions = Array.from(
//         { length: 7 },
//         (_, i) => new Date().getFullYear() + 1 - i
//     );

//     // const renderReportAccountLine = (
//     //     a: AccountBalanceRow,
//     //     signed = false
//     // ) => (
//     //     <div
//     //         key={a.code}
//     //         className="group flex items-center justify-between gap-2 py-1.5 px-1.5 -mx-1.5 rounded text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//     //     >
//     //         <span className="text-slate-600 dark:text-slate-300 truncate">
//     //             [{a.code}] {a.name}
//     //         </span>
//     //         <div className="flex items-center gap-2 shrink-0">
//     //             <span className="font-medium text-slate-800 dark:text-white">
//     //                 {signed ? formatSignedRp(a.balance) : formatRp(a.balance)}
//     //             </span>
//     //             {/* {canManageExcluded && (
//     //                 <button
//     //                     type="button"
//     //                     disabled={togglingAccCode === a.code}
//     //                     onClick={() => handleToggleExcludeFromReport(a.code, true)}
//     //                     title={
//     //                         isEn
//     //                             ? "Exclude this account from Financial Reports"
//     //                             : "Abaikan akun ini dari Laporan Keuangan"
//     //                     }
//     //                     className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-amber-100/80 dark:hover:bg-amber-900/40 transition-all disabled:opacity-40"
//     //                 >
//     //                     <Ban className="w-3.5 h-3.5" />
//     //                 </button>
//     //             )} */}
//     //             {canManageExcluded && (
//     //                 <button
//     //                     type="button"
//     //                     disabled={togglingAccCode === a.code}
//     //                     onClick={() =>
//     //                         setConfirmExcludeTarget({
//     //                             code: a.code,
//     //                             name: a.name,
//     //                             exclude: true,
//     //                         })
//     //                     }
//     //                     title={
//     //                         isEn
//     //                             ? "Exclude this account from Financial Reports"
//     //                             : "Abaikan akun ini dari Laporan Keuangan"
//     //                     }
//     //                     className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-amber-100/80 dark:hover:bg-amber-900/40 transition-all disabled:opacity-40"
//     //                 >
//     //                     <Ban className="w-3.5 h-3.5" />
//     //                 </button>
//     //             )}
//     //         </div>
//     //     </div>
//     // );

//     const renderReportAccountSection = (
//         list: AccountBalanceRow[],
//         signed = false
//     ) => {
//         const minLevel =
//             list.length > 0 ? Math.min(...list.map((r) => r.level ?? 0)) : 0;

//         return list.map((a) => {
//             const isHeader = Boolean(a.isHeader);
//             const relLevel = Math.max(0, (a.level ?? minLevel) - minLevel);
//             const indentStep = isHeader
//                 ? relLevel
//                 : Math.max(relLevel, a.parentCodes?.length ?? 0);

//             if (isHeader) {
//                 return (
//                     <div
//                         key={`hdr-${a.code}`}
//                         style={{ paddingLeft: `${indentStep * 16 + 8}px` }}
//                         className="flex items-center justify-between gap-2 py-1.5 pr-2 mt-2.5 first:mt-0 rounded-md text-sm font-bold bg-slate-100/80 dark:bg-slate-700/50 text-slate-800 dark:text-slate-100 border-l-2 border-slate-400 dark:border-slate-500"
//                     >
//                         <span className="truncate">
//                             [{a.code}] {a.name}
//                         </span>
//                         <span className="shrink-0 text-slate-700 dark:text-slate-200">
//                             {signed ? formatSignedRp(a.balance) : formatRp(a.balance)}
//                         </span>
//                     </div>
//                 );
//             }

//             return (
//                 <div
//                     key={a.code}
//                     style={{ paddingLeft: `${indentStep * 16 + 8}px` }}
//                     className="group flex items-center justify-between gap-2 py-1.5 pr-1.5 rounded text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                     <span className="text-slate-600 dark:text-slate-300 truncate">
//                         [{a.code}] {a.name}
//                     </span>
//                     <div className="flex items-center gap-2 shrink-0">
//                         <span className="font-medium text-slate-800 dark:text-white">
//                             {signed ? formatSignedRp(a.balance) : formatRp(a.balance)}
//                         </span>
//                         {canManageExcluded && (
//                             <button
//                                 type="button"
//                                 disabled={togglingAccCode === a.code}
//                                 onClick={() =>
//                                     setConfirmExcludeTarget({
//                                         code: a.code,
//                                         name: a.name,
//                                         exclude: true,
//                                     })
//                                 }
//                                 title={
//                                     isEn
//                                         ? "Exclude this account from Financial Reports"
//                                         : "Abaikan akun ini dari Laporan Keuangan"
//                                 }
//                                 className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-amber-100/80 dark:hover:bg-amber-900/40 transition-all disabled:opacity-40"
//                             >
//                                 <Ban className="w-3.5 h-3.5" />
//                             </button>
//                         )}
//                     </div>
//                 </div>
//             );
//         });
//     };

//     return (
//         <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//             {errorMsg && (
//                 <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center">
//                     <span>{errorMsg}</span>
//                     <button
//                         type="button"
//                         onClick={() => setErrorMsg("")}
//                         className="p-1 hover:opacity-70"
//                     >
//                         <X className="w-4 h-4" />
//                     </button>
//                 </div>
//             )}

//             {/* HEADER */}
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//                 <div>
//                     <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//                         {isProfitLoss && (
//                             <>
//                                 <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
//                                 {t("reports.plTitle")}
//                             </>
//                         )}
//                         {isBalanceSheet && (
//                             <>
//                                 <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
//                                 {t("reports.bsTitle")}
//                             </>
//                         )}
//                         {isCashFlow && (
//                             <>
//                                 <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
//                                 {t("reports.cfTitle")}
//                             </>
//                         )}
//                     </h1>
//                     <p className="text-slate-500 dark:text-slate-400 mt-1">
//                         PT Berlianmandiri Perkasa
//                     </p>
//                 </div>

//                 <div className="flex items-center gap-2 w-full sm:w-auto">
//                     <button
//                         type="button"
//                         disabled={loading || exporting || !activeQueryParams}
//                         onClick={() => handleExport("excel")}
//                         className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//                     >
//                         <Download className="w-4 h-4" /> {t("reports.downloadExcel")}
//                     </button>
//                     <button
//                         type="button"
//                         disabled={loading}
//                         onClick={() => handleExport("pdf")}
//                         className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//                     >
//                         <Printer className="w-4 h-4" /> {t("reports.printPdf")}
//                     </button>
//                 </div>
//             </div>

//             {/* FILTER PERIODE (AUTO-APPLY) + PENCARIAN AKUN 0ms */}
//             <div
//                 className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors ${isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//                     }`}
//             >
//                 <div className="flex flex-wrap items-end gap-3">
//                     <div className="w-full sm:w-44">
//                         <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                             {t("reports.periodType")}
//                         </label>
//                         <select
//                             value={period}
//                             onChange={(e) => setPeriod(e.target.value as PeriodMode)}
//                             className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                         >
//                             <option value="all">{t("reports.periodAll")}</option>
//                             <option value="daily">{t("reports.periodDaily")}</option>
//                             <option value="monthly">{t("reports.periodMonthly")}</option>
//                             <option value="yearly">{t("reports.periodYearly")}</option>
//                             <option value="custom">{t("reports.periodCustom")}</option>
//                         </select>
//                     </div>

//                     {period === "daily" && (
//                         <div className="w-full sm:w-44">
//                             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                                 {t("reports.selectDate")}
//                             </label>
//                             <input
//                                 type="date"
//                                 value={date}
//                                 onChange={(e) => setDate(e.target.value)}
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                             />
//                         </div>
//                     )}

//                     {period === "monthly" && (
//                         <div className="w-full sm:w-44">
//                             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                                 {t("reports.selectMonth")}
//                             </label>
//                             <input
//                                 type="month"
//                                 value={month}
//                                 onChange={(e) => setMonth(e.target.value)}
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                             />
//                         </div>
//                     )}

//                     {period === "yearly" && (
//                         <div className="w-full sm:w-32">
//                             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                                 {t("reports.selectYear")}
//                             </label>
//                             <select
//                                 value={year}
//                                 onChange={(e) => setYear(e.target.value)}
//                                 className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500"
//                             >
//                                 {yearOptions.map((y) => (
//                                     <option key={y} value={String(y)}>
//                                         {y}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>
//                     )}

//                     {period === "custom" && (
//                         <div className="flex flex-wrap items-end gap-2">
//                             <div>
//                                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                                     {t("reports.fromDate")}
//                                 </label>
//                                 <input
//                                     type="date"
//                                     value={startDate}
//                                     onChange={(e) => setStartDate(e.target.value)}
//                                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//                                     {t("reports.toDate")}
//                                 </label>
//                                 <input
//                                     type="date"
//                                     value={endDate}
//                                     onChange={(e) => setEndDate(e.target.value)}
//                                     className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>
//                         </div>
//                     )}

//                     {period !== "all" && (
//                         <button
//                             type="button"
//                             onClick={handleReset}
//                             className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center gap-1.5 text-sm font-semibold"
//                             title={t("reports.resetPeriodTitle")}
//                         >
//                             <RotateCcw className="w-4 h-4" />
//                         </button>
//                     )}

//                     {isInvalidCustomRange && (
//                         <p className="w-full text-xs font-semibold text-red-600 dark:text-red-400">
//                             {locale === "en"
//                                 ? "Start date cannot be later than end date."
//                                 : "Tanggal awal tidak boleh lebih besar dari tanggal akhir."}
//                         </p>
//                     )}

//                     <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                         <span>
//                             <b>{t("reports.activePeriod")}</b> {effectivePeriodLabel}
//                         </span>

//                         {(isProfitLoss || isBalanceSheet) && (
//                             <div className="relative w-full sm:w-72">
//                                 <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//                                 <input
//                                     type="text"
//                                     value={accountSearch}
//                                     onChange={(e) => setAccountSearch(e.target.value)}
//                                     placeholder={t("reports.searchAccountPlaceholder")}
//                                     className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500"
//                                 />
//                                 {accountSearch && (
//                                     <button
//                                         type="button"
//                                         onClick={() => setAccountSearch("")}
//                                         className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                                     >
//                                         <X className="w-3.5 h-3.5" />
//                                     </button>
//                                 )}
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             {/* BANNER DAFTAR AKUN YANG DIABAIKAN DARI PERHITUNGAN LAPORAN */}
//             {!loading && excludedAccounts.length > 0 && (
//                 <div
//                     className={`bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/60 rounded-xl p-4 space-y-2.5 transition-colors ${isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//                         }`}
//                 >
//                     <div className="flex flex-wrap items-center justify-between gap-2">
//                         <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
//                             <Ban className="w-4 h-4 shrink-0" />
//                             <span>
//                                 {isEn
//                                     ? `${excludedAccounts.length} account(s) are currently excluded from Financial Report calculations (still active in Journals & CoA):`
//                                     : `${excludedAccounts.length} akun sedang diabaikan dari perhitungan Laporan Keuangan (tetap tercatat di Jurnal & CoA):`}
//                             </span>
//                         </div>
//                     </div>
//                     <div className="flex flex-wrap gap-1.5">
//                         {excludedAccounts.map((acc) => (
//                             <span
//                                 key={acc.code}
//                                 className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 shadow-sm"
//                             >
//                                 <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
//                                     [{acc.code}]
//                                 </span>
//                                 <span>{acc.name}</span>
//                                 {/* {canManageExcluded && (
//                                     <button
//                                         type="button"
//                                         disabled={togglingAccCode === acc.code}
//                                         onClick={() =>
//                                             handleToggleExcludeFromReport(acc.code, false)
//                                         }
//                                         title={
//                                             isEn
//                                                 ? "Include this account back in reports"
//                                                 : "Sertakan kembali akun ini ke laporan"
//                                         }
//                                         className="ml-0.5 p-0.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-600 dark:text-amber-400 hover:text-emerald-600 transition-colors disabled:opacity-40"
//                                     >
//                                         <X className="w-3.5 h-3.5" />
//                                     </button>
//                                 )} */}
//                                 {canManageExcluded && (
//                                     <button
//                                         type="button"
//                                         disabled={togglingAccCode === acc.code}
//                                         onClick={() =>
//                                             setConfirmExcludeTarget({
//                                                 code: acc.code,
//                                                 name: acc.name,
//                                                 exclude: false,
//                                             })
//                                         }
//                                         title={
//                                             isEn
//                                                 ? "Include this account back in reports"
//                                                 : "Sertakan kembali akun ini ke laporan"
//                                         }
//                                         className="ml-0.5 p-0.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-600 dark:text-amber-400 hover:text-emerald-600 transition-colors disabled:opacity-40"
//                                     >
//                                         <X className="w-3.5 h-3.5" />
//                                     </button>
//                                 )}
//                             </span>
//                         ))}
//                     </div>
//                 </div>
//             )}

//             {/* SKELETON LOADING */}
//             {loading ? (
//                 <div
//                     className={`space-y-4 animate-pulse ${isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
//                         }`}
//                 >
//                     {isBalanceSheet ? (
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                             <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//                             <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//                         </div>
//                     ) : (
//                         <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
//                     )}
//                 </div>
//             ) : (
//                 <>
//                     {/* 1. LABA RUGI */}
//                     {isProfitLoss && (
//                         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
//                             <div className="space-y-6">
//                                 {/* PENDAPATAN */}
//                                 <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {t("reports.revenue")}
//                                     </h3>
//                                     {visibleRevenues.length === 0 && accountSearch ? (
//                                         <p className="text-xs text-slate-400 italic py-1.5">
//                                             {t("reports.noMatchRevenue")}
//                                         </p>
//                                     ) : (
//                                         // visibleRevenues.map((a) => (
//                                         //     <div
//                                         //         key={a.code}
//                                         //         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                         //     >
//                                         //         <span className="text-slate-600 dark:text-slate-300">
//                                         //             [{a.code}] {a.name}
//                                         //         </span>
//                                         //         <span className="font-medium text-slate-800 dark:text-white">
//                                         //             {formatRp(a.balance)}
//                                         //         </span>
//                                         //     </div>
//                                         // ))
//                                         // visibleRevenues.map((a) => renderReportAccountLine(a, false))
//                                         renderReportAccountSection(visibleRevenues, false)
//                                     )}
//                                     <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                                         <div className="flex items-center gap-2">
//                                             <span>{t("reports.totalRevenue")}</span>
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setShowRevenueModal(true)}
//                                                 className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 flex items-center gap-1 transition-colors"
//                                             >
//                                                 <Search className="w-3 h-3" /> {t("reports.detailBtn")}
//                                             </button>
//                                         </div>
//                                         <span className="text-blue-700 dark:text-blue-400">
//                                             {formatRp(totalRevenues)}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* HPP */}
//                                 <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {t("reports.cogs")}
//                                     </h3>
//                                     {visibleCogs.length === 0 && accountSearch ? (
//                                         <p className="text-xs text-slate-400 italic py-1.5">
//                                             {t("reports.noMatchCogs")}
//                                         </p>
//                                     ) : (
//                                         // visibleCogs.map((a) => (
//                                         //     <div
//                                         //         key={a.code}
//                                         //         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                         //     >
//                                         //         <span className="text-slate-600 dark:text-slate-300">
//                                         //             [{a.code}] {a.name}
//                                         //         </span>
//                                         //         <span className="font-medium text-slate-800 dark:text-white">
//                                         //             {formatRp(a.balance)}
//                                         //         </span>
//                                         //     </div>
//                                         // ))
//                                         renderReportAccountSection(visibleCogs, false)
//                                     )}
//                                     <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                                         <div className="flex items-center gap-2">
//                                             <span>{t("reports.totalCogs")}</span>
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setShowHppModal(true)}
//                                                 className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 dark:hover:bg-orange-900/50 flex items-center gap-1 transition-colors"
//                                             >
//                                                 <Search className="w-3 h-3" /> {t("reports.detailBtn")}
//                                             </button>
//                                         </div>
//                                         <span className="text-orange-700 dark:text-orange-400">
//                                             {formatRp(totalCogs)}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
//                                     <span>{t("reports.grossProfit")}</span>
//                                     <span>{formatSignedRp(grossProfit)}</span>
//                                 </div>

//                                 {/* BEBAN OPERASIONAL */}
//                                 {/* <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {t("reports.operatingExpenses")}
//                                     </h3>
//                                     {visibleExpenses.length === 0 && accountSearch ? (
//                                         <p className="text-xs text-slate-400 italic py-1.5">
//                                             {t("reports.noMatchExpenses")}
//                                         </p>
//                                     ) : (
//                                         // visibleExpenses.map((a) => (
//                                         //     <div
//                                         //         key={a.code}
//                                         //         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                         //     >
//                                         //         <span className="text-slate-600 dark:text-slate-300">
//                                         //             [{a.code}] {a.name}
//                                         //         </span>
//                                         //         <span className="font-medium text-slate-800 dark:text-white">
//                                         //             {formatRp(a.balance)}
//                                         //         </span>
//                                         //     </div>
//                                         // ))
//                                         renderReportAccountSection(visibleExpenses, false)
//                                     )}
//                                     <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                                         <span>{t("reports.totalExpenses")}</span>
//                                         <span className="text-red-700 dark:text-red-400">
//                                             {formatRp(totalExpenses)}
//                                         </span>
//                                     </div>
//                                 </div> */}

//                                 {/* BEBAN */}
//                                 <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {isEn ? "Expenses" : "Beban"}
//                                     </h3>
//                                     {visibleExpenses.length === 0 && accountSearch ? (
//                                         <p className="text-xs text-slate-400 italic py-1.5">
//                                             {t("reports.noMatchExpenses")}
//                                         </p>
//                                     ) : (
//                                         renderReportAccountSection(visibleExpenses, false)
//                                     )}
//                                     <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
//                                         <span>{isEn ? "Total Expenses" : "Total Beban"}</span>
//                                         <span className="text-red-700 dark:text-red-400">
//                                             {formatRp(totalExpenses)}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 <div
//                                     className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${netProfit >= 0
//                                         ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
//                                         : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
//                                         }`}
//                                 >
//                                     <span>{t("reports.netProfit")}</span>
//                                     <span>{formatSignedRp(netProfit)}</span>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* 2. NERACA KEUANGAN */}
//                     {isBalanceSheet && (
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
//                             {/* KOLOM AKTIVA */}
//                             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                                     {t("reports.assetsTitle")}
//                                 </h3>
//                                 <div className="flex-1 space-y-2 mb-6">
//                                     {visibleAssets.length === 0 && accountSearch ? (
//                                         <p className="text-xs text-slate-400 italic py-1.5">
//                                             {t("reports.noMatchAssets")}
//                                         </p>
//                                     ) : (
//                                         // visibleAssets.map((a) => (
//                                         //     <div
//                                         //         key={a.code}
//                                         //         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                         //     >
//                                         //         <span className="text-slate-600 dark:text-slate-300">
//                                         //             [{a.code}] {a.name}
//                                         //         </span>
//                                         //         <span className="font-medium text-slate-800 dark:text-white">
//                                         //             {formatSignedRp(a.balance)}
//                                         //         </span>
//                                         //     </div>
//                                         // ))
//                                         renderReportAccountSection(visibleAssets, true)
//                                     )}
//                                 </div>
//                                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
//                                     <span>{t("reports.totalAssets")}</span>
//                                     <span className="text-emerald-700 dark:text-emerald-400">
//                                         {formatSignedRp(totalAssets)}
//                                     </span>
//                                 </div>
//                             </div>

//                             {/* KOLOM PASIVA */}
//                             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
//                                 <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
//                                     {t("reports.pasivaTitle")}
//                                 </h3>
//                                 <div className="flex-1 space-y-6">
//                                     <div>
//                                         <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                                             {t("reports.liabilities")}
//                                         </h4>
//                                         {visibleLiabilities.length === 0 && accountSearch ? (
//                                             <p className="text-xs text-slate-400 italic py-1.5">
//                                                 {t("reports.noMatchLiabilities")}
//                                             </p>
//                                         ) : (
//                                             // visibleLiabilities.map((a) => (
//                                             //     <div
//                                             //         key={a.code}
//                                             //         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                             //     >
//                                             //         <span className="text-slate-600 dark:text-slate-300">
//                                             //             [{a.code}] {a.name}
//                                             //         </span>
//                                             //         <span className="font-medium text-slate-800 dark:text-white">
//                                             //             {formatSignedRp(a.balance)}
//                                             //         </span>
//                                             //     </div>
//                                             // ))
//                                             // visibleLiabilities.map((a) => renderReportAccountLine(a, true))
//                                             renderReportAccountSection(visibleLiabilities, true)
//                                         )}
//                                     </div>
//                                     <div>
//                                         <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
//                                             {t("reports.equity")}
//                                         </h4>
//                                         {visibleEquities.length === 0 && accountSearch ? (
//                                             <p className="text-xs text-slate-400 italic py-1.5">
//                                                 {t("reports.noMatchEquity")}
//                                             </p>
//                                         ) : (
//                                             // visibleEquities.map((a) => (
//                                             //     <div
//                                             //         key={a.code}
//                                             //         className="flex justify-between py-1.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                             //     >
//                                             //         <span className="text-slate-600 dark:text-slate-300">
//                                             //             [{a.code}] {a.name}
//                                             //         </span>
//                                             //         <span className="font-medium text-slate-800 dark:text-white">
//                                             //             {formatSignedRp(a.balance)}
//                                             //         </span>
//                                             //     </div>
//                                             // ))
//                                             // visibleEquities.map((a) => renderReportAccountLine(a, true))
//                                             renderReportAccountSection(visibleEquities, true)
//                                         )}
//                                         <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
//                                             <span>{t("reports.currentYearProfit")}</span>
//                                             <span>{formatSignedRp(netProfit)}</span>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
//                                     <span>{t("reports.totalPasiva")}</span>
//                                     <span
//                                         className={
//                                             isBalanced
//                                                 ? "text-emerald-700 dark:text-emerald-400"
//                                                 : "text-red-600 dark:text-red-400"
//                                         }
//                                         title={
//                                             !isBalanced ? t("reports.unbalancedTooltip") : undefined
//                                         }
//                                     >
//                                         {formatSignedRp(liabilitiesAndEquity)}
//                                     </span>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* 3. ARUS KAS */}
//                     {isCashFlow && (
//                         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
//                             <div className="space-y-6">
//                                 {/* OPERASI */}
//                                 <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {t("reports.cfOperatingTitle")}
//                                     </h3>
//                                     <div className="flex justify-between py-2 text-sm">
//                                         <span className="text-slate-600 dark:text-slate-300 font-medium">
//                                             {t("reports.cfOpIn")}
//                                         </span>
//                                         <span className="font-bold text-blue-700 dark:text-blue-400">
//                                             {formatRp(cashFlowData.operating_in)}
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between py-2 text-sm">
//                                         <span className="text-slate-600 dark:text-slate-300 font-medium">
//                                             {t("reports.cfOpOut")}
//                                         </span>
//                                         <span className="font-bold text-red-600 dark:text-red-400">
//                                             ({formatRp(cashFlowData.operating_out)})
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                                         <span>{t("reports.cfNetOp")}</span>
//                                         <span
//                                             className={
//                                                 netOperating >= 0
//                                                     ? "text-blue-700 dark:text-blue-400"
//                                                     : "text-red-600 dark:text-red-400"
//                                             }
//                                         >
//                                             {formatSignedRp(netOperating)}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* INVESTASI */}
//                                 <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {t("reports.cfInvestingTitle")}
//                                     </h3>
//                                     <div className="flex justify-between py-2 text-sm">
//                                         <span className="text-slate-600 dark:text-slate-300 font-medium">
//                                             {t("reports.cfInvIn")}
//                                         </span>
//                                         <span className="font-bold text-blue-700 dark:text-blue-400">
//                                             {formatRp(cashFlowData.investing_in)}
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between py-2 text-sm">
//                                         <span className="text-slate-600 dark:text-slate-300 font-medium">
//                                             {t("reports.cfInvOut")}
//                                         </span>
//                                         <span className="font-bold text-red-600 dark:text-red-400">
//                                             ({formatRp(cashFlowData.investing_out)})
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                                         <span>{t("reports.cfNetInv")}</span>
//                                         <span
//                                             className={
//                                                 netInvesting >= 0
//                                                     ? "text-blue-700 dark:text-blue-400"
//                                                     : "text-red-600 dark:text-red-400"
//                                             }
//                                         >
//                                             {formatSignedRp(netInvesting)}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* PENDANAAN */}
//                                 <div>
//                                     <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
//                                         {t("reports.cfFinancingTitle")}
//                                     </h3>
//                                     <div className="flex justify-between py-2 text-sm">
//                                         <span className="text-slate-600 dark:text-slate-300 font-medium">
//                                             {t("reports.cfFinIn")}
//                                         </span>
//                                         <span className="font-bold text-blue-700 dark:text-blue-400">
//                                             {formatRp(cashFlowData.financing_in)}
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between py-2 text-sm">
//                                         <span className="text-slate-600 dark:text-slate-300 font-medium">
//                                             {t("reports.cfFinOut")}
//                                         </span>
//                                         <span className="font-bold text-red-600 dark:text-red-400">
//                                             ({formatRp(cashFlowData.financing_out)})
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
//                                         <span>{t("reports.cfNetFin")}</span>
//                                         <span
//                                             className={
//                                                 netFinancing >= 0
//                                                     ? "text-blue-700 dark:text-blue-400"
//                                                     : "text-red-600 dark:text-red-400"
//                                             }
//                                         >
//                                             {formatSignedRp(netFinancing)}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* TOTAL */}
//                                 <div
//                                     className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${netCashIncrease >= 0
//                                         ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
//                                         : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
//                                         }`}
//                                 >
//                                     <span>{t("reports.cfNetIncrease")}</span>
//                                     <span>{formatSignedRp(netCashIncrease)}</span>
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                 </>
//             )}

//             {/* MODAL DETAIL PENDAPATAN */}
//             {showRevenueModal && (
//                 <div
//                     className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
//                     onClick={() => {
//                         revControls.setOpenFilterCol(null);
//                         setShowRevenueModal(false);
//                     }}
//                 >
//                     <div
//                         className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//                             <div className="flex justify-between items-center">
//                                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                                     <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
//                                     {t("reports.revModalTitle")}
//                                 </h3>
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         revControls.setOpenFilterCol(null);
//                                         setShowRevenueModal(false);
//                                     }}
//                                     className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                                 >
//                                     <X className="w-5 h-5" />
//                                 </button>
//                             </div>

//                             <div className="flex flex-col sm:flex-row items-center gap-2">
//                                 <div className="relative flex-1 w-full">
//                                     <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                                     <input
//                                         type="text"
//                                         value={revSearch}
//                                         onChange={(e) => setRevSearch(e.target.value)}
//                                         placeholder={t("reports.revSearchPlaceholder")}
//                                         className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
//                                     />
//                                     {revSearch && (
//                                         <button
//                                             type="button"
//                                             onClick={() => setRevSearch("")}
//                                             className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                                         >
//                                             <X className="w-3.5 h-3.5" />
//                                         </button>
//                                     )}
//                                 </div>

//                                 {hasAnyRevFilter && (
//                                     <button
//                                         type="button"
//                                         onClick={() => {
//                                             setRevSearch("");
//                                             revControls.resetAllColumnControls();
//                                         }}
//                                         className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                                     >
//                                         <RotateCcw className="w-3.5 h-3.5" /> {t("reports.reset")}
//                                     </button>
//                                 )}
//                             </div>

//                             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                                 <span>
//                                     {t("reports.showingTrx", {
//                                         shown: displayedDetailPendapatan.length,
//                                         total: detailPendapatan.length,
//                                     })}
//                                 </span>

//                                 {hasAnyRevFilter && (
//                                     <div className="flex flex-wrap items-center gap-1.5">
//                                         {DETAIL_TEXT_COLS.map((col) => {
//                                             const f = revControls.columnFilters[col];
//                                             if (!f.text.trim() && !f.firstLetter) return null;
//                                             return (
//                                                 <span
//                                                     key={col}
//                                                     className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
//                                                 >
//                                                     {revColLabels[col]}:
//                                                     {f.firstLetter &&
//                                                         ` ${t("reports.startsWith")} "${f.firstLetter}"`}
//                                                     {f.firstLetter && f.text.trim() && " +"}
//                                                     {f.text.trim() && ` "${f.text.trim()}"`}
//                                                     <button
//                                                         type="button"
//                                                         onClick={() => revControls.resetColumnFilter(col)}
//                                                         className="hover:text-red-500"
//                                                     >
//                                                         <X className="w-3 h-3" />
//                                                     </button>
//                                                 </span>
//                                             );
//                                         })}
//                                         {revControls.sortConfig && (
//                                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                                                 {t("reports.sortPrefix")}{" "}
//                                                 {revColLabels[revControls.sortConfig.key]} (
//                                                 {revControls.sortConfig.direction === "asc"
//                                                     ? "Asc"
//                                                     : "Desc"}
//                                                 )
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => revControls.setSortConfig(null)}
//                                                     className="hover:text-red-500"
//                                                 >
//                                                     <X className="w-3 h-3" />
//                                                 </button>
//                                             </span>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         <div className="overflow-y-auto flex-1">
//                             <table className="w-full text-left text-sm border-collapse">
//                                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                                     <tr>
//                                         <th className="p-3 w-36">
//                                             <NumericColumnHeader
//                                                 label={revColLabels.date}
//                                                 colKey="date"
//                                                 sortConfig={revControls.sortConfig}
//                                                 onToggleSort={revControls.toggleSort}
//                                                 align="center"
//                                             />
//                                         </th>
//                                         <th className="p-3">
//                                             <TextColumnHeader
//                                                 label={revColLabels.description}
//                                                 colKey="description"
//                                                 sortConfig={revControls.sortConfig}
//                                                 filter={revControls.columnFilters.description}
//                                                 isOpen={revControls.openFilterCol?.key === "description"}
//                                                 onToggleSort={revControls.toggleSort}
//                                                 onOpenPopover={revControls.openPopover}
//                                             />
//                                         </th>
//                                         <th className="p-3 w-32">
//                                             <TextColumnHeader
//                                                 label={revColLabels.account_code}
//                                                 colKey="account_code"
//                                                 sortConfig={revControls.sortConfig}
//                                                 filter={revControls.columnFilters.account_code}
//                                                 isOpen={
//                                                     revControls.openFilterCol?.key === "account_code"
//                                                 }
//                                                 onToggleSort={revControls.toggleSort}
//                                                 onOpenPopover={revControls.openPopover}
//                                                 align="center"
//                                             />
//                                         </th>
//                                         <th className="p-3 w-40">
//                                             <NumericColumnHeader
//                                                 label={revColLabels.amount}
//                                                 colKey="amount"
//                                                 sortConfig={revControls.sortConfig}
//                                                 onToggleSort={revControls.toggleSort}
//                                                 align="right"
//                                             />
//                                         </th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {displayedDetailPendapatan.length === 0 ? (
//                                         <tr>
//                                             <td
//                                                 colSpan={4}
//                                                 className="p-8 text-center text-slate-500 dark:text-slate-400"
//                                             >
//                                                 {hasAnyRevFilter
//                                                     ? t("reports.revEmptyFiltered")
//                                                     : t("reports.revEmpty")}
//                                             </td>
//                                         </tr>
//                                     ) : (
//                                         displayedDetailPendapatan.map((trx) => (
//                                             <tr
//                                                 key={trx.id}
//                                                 className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
//                                             >
//                                                 <td className="p-3 text-center">
//                                                     {formatDate(trx.journal?.date)}
//                                                 </td>
//                                                 <td className="p-3 font-medium">
//                                                     {trx.journal?.description || "-"}
//                                                     {trx.journal?.reference_no &&
//                                                         !trx.journal.description.includes(
//                                                             trx.journal.reference_no
//                                                         ) && (
//                                                             <span className="block text-[10px] text-slate-400 font-mono">
//                                                                 {trx.journal.reference_no}
//                                                             </span>
//                                                         )}
//                                                 </td>
//                                                 <td className="p-3 text-center">
//                                                     <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                                                         {trx.account_code}
//                                                     </span>
//                                                 </td>
//                                                 <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
//                                                     {formatRp(Math.abs(trx.credit - trx.debit))}
//                                                 </td>
//                                             </tr>
//                                         ))
//                                     )}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* MODAL DETAIL HPP */}
//             {showHppModal && (
//                 <div
//                     className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
//                     onClick={() => {
//                         hppControls.setOpenFilterCol(null);
//                         setShowHppModal(false);
//                     }}
//                 >
//                     <div
//                         className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//                             <div className="flex justify-between items-center">
//                                 <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
//                                     <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />{" "}
//                                     {t("reports.hppModalTitle")}
//                                 </h3>
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         hppControls.setOpenFilterCol(null);
//                                         setShowHppModal(false);
//                                     }}
//                                     className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//                                 >
//                                     <X className="w-5 h-5" />
//                                 </button>
//                             </div>

//                             <div className="flex flex-col sm:flex-row items-center gap-2">
//                                 <div className="relative flex-1 w-full">
//                                     <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                                     <input
//                                         type="text"
//                                         value={hppSearch}
//                                         onChange={(e) => setHppSearch(e.target.value)}
//                                         placeholder={t("reports.hppSearchPlaceholder")}
//                                         className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-orange-500"
//                                     />
//                                     {hppSearch && (
//                                         <button
//                                             type="button"
//                                             onClick={() => setHppSearch("")}
//                                             className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                                         >
//                                             <X className="w-3.5 h-3.5" />
//                                         </button>
//                                     )}
//                                 </div>

//                                 {hasAnyHppFilter && (
//                                     <button
//                                         type="button"
//                                         onClick={() => {
//                                             setHppSearch("");
//                                             hppControls.resetAllColumnControls();
//                                         }}
//                                         className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
//                                     >
//                                         <RotateCcw className="w-3.5 h-3.5" /> {t("reports.reset")}
//                                     </button>
//                                 )}
//                             </div>

//                             <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//                                 <span>
//                                     {t("reports.showingTrx", {
//                                         shown: displayedDetailHPP.length,
//                                         total: detailHPP.length,
//                                     })}
//                                 </span>

//                                 {hasAnyHppFilter && (
//                                     <div className="flex flex-wrap items-center gap-1.5">
//                                         {DETAIL_TEXT_COLS.map((col) => {
//                                             const f = hppControls.columnFilters[col];
//                                             if (!f.text.trim() && !f.firstLetter) return null;
//                                             return (
//                                                 <span
//                                                     key={col}
//                                                     className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
//                                                 >
//                                                     {hppColLabels[col]}:
//                                                     {f.firstLetter &&
//                                                         ` ${t("reports.startsWith")} "${f.firstLetter}"`}
//                                                     {f.firstLetter && f.text.trim() && " +"}
//                                                     {f.text.trim() && ` "${f.text.trim()}"`}
//                                                     <button
//                                                         type="button"
//                                                         onClick={() => hppControls.resetColumnFilter(col)}
//                                                         className="hover:text-red-500"
//                                                     >
//                                                         <X className="w-3 h-3" />
//                                                     </button>
//                                                 </span>
//                                             );
//                                         })}
//                                         {hppControls.sortConfig && (
//                                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                                                 {t("reports.sortPrefix")}{" "}
//                                                 {hppColLabels[hppControls.sortConfig.key]} (
//                                                 {hppControls.sortConfig.direction === "asc"
//                                                     ? "Asc"
//                                                     : "Desc"}
//                                                 )
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => hppControls.setSortConfig(null)}
//                                                     className="hover:text-red-500"
//                                                 >
//                                                     <X className="w-3 h-3" />
//                                                 </button>
//                                             </span>
//                                         )}
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         <div className="overflow-y-auto flex-1">
//                             <table className="w-full text-left text-sm border-collapse">
//                                 <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
//                                     <tr>
//                                         <th className="p-3 w-36">
//                                             <NumericColumnHeader
//                                                 label={hppColLabels.date}
//                                                 colKey="date"
//                                                 sortConfig={hppControls.sortConfig}
//                                                 onToggleSort={hppControls.toggleSort}
//                                                 align="center"
//                                             />
//                                         </th>
//                                         <th className="p-3">
//                                             <TextColumnHeader
//                                                 label={hppColLabels.description}
//                                                 colKey="description"
//                                                 sortConfig={hppControls.sortConfig}
//                                                 filter={hppControls.columnFilters.description}
//                                                 isOpen={hppControls.openFilterCol?.key === "description"}
//                                                 onToggleSort={hppControls.toggleSort}
//                                                 onOpenPopover={hppControls.openPopover}
//                                             />
//                                         </th>
//                                         <th className="p-3 w-32">
//                                             <TextColumnHeader
//                                                 label={hppColLabels.account_code}
//                                                 colKey="account_code"
//                                                 sortConfig={hppControls.sortConfig}
//                                                 filter={hppControls.columnFilters.account_code}
//                                                 isOpen={
//                                                     hppControls.openFilterCol?.key === "account_code"
//                                                 }
//                                                 onToggleSort={hppControls.toggleSort}
//                                                 onOpenPopover={hppControls.openPopover}
//                                                 align="center"
//                                             />
//                                         </th>
//                                         <th className="p-3 w-40">
//                                             <NumericColumnHeader
//                                                 label={hppColLabels.amount}
//                                                 colKey="amount"
//                                                 sortConfig={hppControls.sortConfig}
//                                                 onToggleSort={hppControls.toggleSort}
//                                                 align="right"
//                                             />
//                                         </th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {displayedDetailHPP.length === 0 ? (
//                                         <tr>
//                                             <td
//                                                 colSpan={4}
//                                                 className="p-8 text-center text-slate-500 dark:text-slate-400"
//                                             >
//                                                 {hasAnyHppFilter
//                                                     ? t("reports.hppEmptyFiltered")
//                                                     : t("reports.hppEmpty")}
//                                             </td>
//                                         </tr>
//                                     ) : (
//                                         displayedDetailHPP.map((trx) => (
//                                             <tr
//                                                 key={trx.id}
//                                                 className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
//                                             >
//                                                 <td className="p-3 text-center">
//                                                     {formatDate(trx.journal?.date)}
//                                                 </td>
//                                                 <td className="p-3 font-medium">
//                                                     {trx.journal?.description || "-"}
//                                                     {trx.journal?.reference_no &&
//                                                         !trx.journal.description.includes(
//                                                             trx.journal.reference_no
//                                                         ) && (
//                                                             <span className="block text-[10px] text-slate-400 font-mono">
//                                                                 {trx.journal.reference_no}
//                                                             </span>
//                                                         )}
//                                                 </td>
//                                                 <td className="p-3 text-center">
//                                                     <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
//                                                         {trx.account_code}
//                                                     </span>
//                                                 </td>
//                                                 <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
//                                                     {formatRp(Math.abs(trx.debit - trx.credit))}
//                                                 </td>
//                                             </tr>
//                                         ))
//                                     )}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* POPOVER FILTER KOLOM MODAL PENDAPATAN */}
//             <ColumnFilterPopover
//                 openFilterCol={revControls.openFilterCol}
//                 columnLabels={revColLabels}
//                 columnFilters={revControls.columnFilters}
//                 availableLetters={revAvailableLetters}
//                 sortConfig={revControls.sortConfig}
//                 onClose={() => revControls.setOpenFilterCol(null)}
//                 onExplicitSort={revControls.setExplicitSort}
//                 onUpdateFilter={revControls.updateColumnFilter}
//                 onResetColumn={revControls.resetColumnFilter}
//             />

//             {/* POPOVER FILTER KOLOM MODAL HPP */}
//             <ColumnFilterPopover
//                 openFilterCol={hppControls.openFilterCol}
//                 columnLabels={hppColLabels}
//                 columnFilters={hppControls.columnFilters}
//                 availableLetters={hppAvailableLetters}
//                 sortConfig={hppControls.sortConfig}
//                 onClose={() => hppControls.setOpenFilterCol(null)}
//                 onExplicitSort={hppControls.setExplicitSort}
//                 onUpdateFilter={hppControls.updateColumnFilter}
//                 onResetColumn={hppControls.resetColumnFilter}
//             />

//             {/* MODAL KONFIRMASI ABAIKAN / SERTAKAN KEMBALI AKUN DI LAPORAN */}
//             {confirmExcludeTarget && (
//                 <div
//                     className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//                     onClick={() => {
//                         if (!togglingAccCode) setConfirmExcludeTarget(null);
//                     }}
//                 >
//                     <div
//                         className={`bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 transition-colors ${
//                             confirmExcludeTarget.exclude
//                                 ? "border-amber-500"
//                                 : "border-emerald-600"
//                         }`}
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
//                             <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
//                                 {confirmExcludeTarget.exclude ? (
//                                     <>
//                                         <Ban className="w-5 h-5 text-amber-500 shrink-0" />
//                                         {isEn
//                                             ? "Exclude Account from Reports?"
//                                             : "Abaikan Akun dari Laporan?"}
//                                     </>
//                                 ) : (
//                                     <>
//                                         <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
//                                         {isEn
//                                             ? "Include Account in Reports?"
//                                             : "Sertakan Akun di Laporan?"}
//                                     </>
//                                 )}
//                             </h3>
//                             <button
//                                 type="button"
//                                 disabled={Boolean(togglingAccCode)}
//                                 onClick={() => setConfirmExcludeTarget(null)}
//                                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1 disabled:opacity-40"
//                             >
//                                 <X className="w-4 h-4" />
//                             </button>
//                         </div>

//                         <div className="p-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
//                             <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
//                                 <div className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
//                                     {confirmExcludeTarget.code}
//                                 </div>
//                                 <div className="font-bold text-slate-800 dark:text-white mt-0.5">
//                                     {confirmExcludeTarget.name}
//                                 </div>
//                             </div>

//                             {confirmExcludeTarget.exclude ? (
//                                 <p>
//                                     {isEn
//                                         ? "Do you want to exclude this account from Financial Report calculations? This account will remain active in Journals and other modules."
//                                         : "Apakah Anda yakin ingin mengabaikan akun ini dari perhitungan Laporan Keuangan? Akun ini tetap aktif di Jurnal dan modul lainnya."}
//                                 </p>
//                             ) : (
//                                 <p>
//                                     {isEn
//                                         ? "Do you want to include this account back into Financial Report calculations (Profit & Loss, Balance Sheet, and Cash Flow)?"
//                                         : "Apakah Anda yakin ingin menyertakan kembali akun ini ke dalam perhitungan Laporan Keuangan (Laba Rugi, Neraca, dan Arus Kas)?"}
//                                 </p>
//                             )}
//                         </div>

//                         <div className="flex justify-end gap-2.5 px-5 py-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50">
//                             <button
//                                 type="button"
//                                 disabled={Boolean(togglingAccCode)}
//                                 onClick={() => setConfirmExcludeTarget(null)}
//                                 className="px-5 py-2 rounded-lg text-sm font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
//                             >
//                                 {isEn ? "No" : "Tidak"}
//                             </button>
//                             <button
//                                 type="button"
//                                 disabled={Boolean(togglingAccCode)}
//                                 onClick={() =>
//                                     handleToggleExcludeFromReport(
//                                         confirmExcludeTarget.code,
//                                         confirmExcludeTarget.exclude
//                                     )
//                                 }
//                                 className={`px-5 py-2 rounded-lg text-sm font-bold text-white shadow-sm disabled:opacity-50 transition-colors ${
//                                     confirmExcludeTarget.exclude
//                                         ? "bg-amber-600 hover:bg-amber-700"
//                                         : "bg-emerald-600 hover:bg-emerald-700"
//                                 }`}
//                             >
//                                 {togglingAccCode === confirmExcludeTarget.code
//                                     ? isEn
//                                         ? "Processing..."
//                                         : "Memproses..."
//                                     : isEn
//                                     ? "Yes"
//                                     : "Ya"}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

// src/pages/FinancialReportPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { useLocation } from "react-router-dom";
import {
  BarChart2,
  Minimize2,
  Activity,
  Download,
  Printer,
  RotateCcw,
  Search,
  TrendingUp,
  Package,
  X,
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
  compareDateStrings,
} from "../components/TableColumnTools";
import { swalSuccess, swalError, swalConfirm } from "../lib/swal";

type ExcludedAccountInfo = { code: string; name: string };

type ReportType = "profit-loss" | "balance-sheet" | "cash-flow";
type PeriodMode = "all" | "daily" | "monthly" | "yearly" | "custom";

type AccountBalanceRow = {
  code: string;
  name: string;
  type: string;
  balance: number;
  isHeader?: boolean;
  level?: number;
  parentCodes?: string[];
};

type CashFlowData = {
  operating_in: number;
  operating_out: number;
  investing_in: number;
  investing_out: number;
  financing_in: number;
  financing_out: number;
};

type DetailTrxRow = {
  id: number;
  account_code: string;
  debit: number;
  credit: number;
  journal?: {
    date: string;
    description: string;
    reference_no?: string | null;
  } | null;
};

type ReportCacheEntry = {
  reportData: AccountBalanceRow[];
  netProfit: number;
  cashFlowData: CashFlowData;
  detailPendapatan: DetailTrxRow[];
  detailHPP: DetailTrxRow[];
  displayLabel: string;
  excludedAccounts: ExcludedAccountInfo[];
};

type PrintPayload = {
  reportType: ReportType;
  reportTitle: string;
  periodLabel: string;
  printDate: string;
  revenues: AccountBalanceRow[];
  cogs: AccountBalanceRow[];
  expenses: AccountBalanceRow[];
  totalRevenues: number;
  totalCogs: number;
  totalExpenses: number;
  grossProfit: number;
  netProfit: number;
  assets: AccountBalanceRow[];
  liabilities: AccountBalanceRow[];
  equities: AccountBalanceRow[];
  totalAssets: number;
  totalLiabilities: number;
  totalEquities: number;
  liabilitiesAndEquity: number;
  cashFlowData: CashFlowData;
  netOperating: number;
  netInvesting: number;
  netFinancing: number;
  netCashIncrease: number;
};

type FinancialPrintLabels = {
  lang: string;
  printSub: string;
  printedAt: string;
  colCode: string;
  colAccDesc: string;
  colAmount: string;
  colBalance: string;
  colFlow: string;
  colCfDesc: string;
  revenue: string;
  totalRevenue: string;
  cogs: string;
  totalCogs: string;
  grossProfit: string;
  operatingExpenses: string;
  totalOperatingExpenses: string;
  netProfit: string;
  assetsTitle: string;
  totalAssets: string;
  pasivaTitle: string;
  liabilities: string;
  totalLiabilities: string;
  equity: string;
  currentYearProfit: string;
  totalPasivaPrint: string;
  cfOperatingTitle: string;
  cfOpIn: string;
  cfOpOut: string;
  cfNetOp: string;
  cfInvestingTitle: string;
  cfInvIn: string;
  cfInvOut: string;
  cfNetInv: string;
  cfFinancingTitle: string;
  cfFinIn: string;
  cfFinOut: string;
  cfNetFin: string;
  cfNetIncrease: string;
  emptyRev: string;
  emptyCogs: string;
  emptyExp: string;
  emptyAssets: string;
  emptyLiab: string;
  emptyEquity: string;
  signPrepared: string;
  signPreparedRole: string;
  signChecked: string;
  signCheckedRole: string;
  signApproved: string;
  signApprovedRole: string;
};

type DetailExportKind = "revenue" | "hpp";

type DetailExportPayload = {
  kind: DetailExportKind;
  title: string;
  periodLabel: string;
  printDate: string;
  dateLocale: string;
  lang: string;
  isFiltered: boolean;
  rows: DetailTrxRow[];
  totalAmount: number;
  labels: {
    printSub: string;
    printedAt: string;
    filteredNote: string;
    colNo: string;
    colDate: string;
    colRef: string;
    colDesc: string;
    colAccCode: string;
    colAmount: string;
    totalLabel: string;
    emptyLabel: string;
    signPrepared: string;
    signPreparedRole: string;
    signChecked: string;
    signCheckedRole: string;
    signApproved: string;
    signApprovedRole: string;
  };
};

type DetailTextCol = "description" | "account_code";
type DetailSortCol = DetailTextCol | "date" | "amount";

const DETAIL_TEXT_COLS: readonly DetailTextCol[] = [
  "description",
  "account_code",
];

const CACHE_PREFIX = "bmp_reports_v4_";
const EMPTY_CASH_FLOW: CashFlowData = {
  operating_in: 0,
  operating_out: 0,
  investing_in: 0,
  investing_out: 0,
  financing_in: 0,
  financing_out: 0,
};

const buildReportCacheKey = (params: Record<string, string>) =>
  `${CACHE_PREFIX}${params.type}_${params.period}_${params.date || ""}_${
    params.month || ""
  }_${params.year || ""}_${params.start_date || ""}_${params.end_date || ""}`;

const todayStr = () => new Date().toISOString().split("T")[0];
const currentMonthStr = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`;
};
const firstDayOfMonth = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-01`;
};
const currentYearStr = () => String(new Date().getFullYear());

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const formatSignedRp = (val: number) =>
  val < 0 ? `(${formatRp(Math.abs(val))})` : formatRp(val);

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const calcDetailTrxAmount = (
  trx: DetailTrxRow,
  kind: DetailExportKind
): number =>
  kind === "revenue"
    ? Number(trx.credit ?? 0) - Number(trx.debit ?? 0)
    : Number(trx.debit ?? 0) - Number(trx.credit ?? 0);

const renderAccountRowsHtml = (
  rows: AccountBalanceRow[],
  emptyLabel: string
): string => {
  if (rows.length === 0) {
    return `<tr><td colspan="3" class="center text-muted">${escapeHtml(
      emptyLabel
    )}</td></tr>`;
  }
  const minLevel = Math.min(...rows.map((r) => r.level ?? 0));
  return rows
    .map((a) => {
      const isHeader = Boolean(a.isHeader);
      const relLevel = Math.max(0, (a.level ?? minLevel) - minLevel);
      const indentStep = isHeader
        ? relLevel
        : Math.max(relLevel, a.parentCodes?.length ?? 0);
      const padLeft = 8 + indentStep * 14;

      return `
        <tr class="${isHeader ? "group-row" : ""}">
          <td class="center font-mono ${isHeader ? "bold" : ""}">${escapeHtml(
        a.code
      )}</td>
          <td style="padding-left: ${padLeft}px;" class="${
        isHeader ? "bold" : ""
      }">${escapeHtml(a.name)}</td>
          <td class="right ${isHeader ? "bold" : ""}">${escapeHtml(
        formatSignedRp(a.balance)
      )}</td>
        </tr>`;
    })
    .join("");
};

const buildFinancialReportHtml = (
  data: PrintPayload,
  labels: FinancialPrintLabels
): string => {
  let contentHtml = "";

  if (data.reportType === "profit-loss") {
    const netClass = data.netProfit >= 0 ? "highlight-green" : "highlight-red";
    contentHtml = `
      <table>
        <thead>
          <tr>
            <th style="width: 15%;" class="center">${escapeHtml(
              labels.colCode
            )}</th>
            <th style="width: 55%;" class="left">${escapeHtml(
              labels.colAccDesc
            )}</th>
            <th style="width: 30%;" class="right">${escapeHtml(
              labels.colAmount
            )}</th>
          </tr>
        </thead>
        <tbody>
          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.revenue.toUpperCase()
          )}</td></tr>
          ${renderAccountRowsHtml(data.revenues, labels.emptyRev)}
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.totalRevenue)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.totalRevenues)
            )}</td>
          </tr>

          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.cogs.toUpperCase()
          )}</td></tr>
          ${renderAccountRowsHtml(data.cogs, labels.emptyCogs)}
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.totalCogs)}</td>
            <td class="right">${escapeHtml(formatSignedRp(data.totalCogs))}</td>
          </tr>
          <tr class="gross-row">
            <td colspan="2">${escapeHtml(labels.grossProfit)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.grossProfit)
            )}</td>
          </tr>

          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.operatingExpenses.toUpperCase()
          )}</td></tr>
          ${renderAccountRowsHtml(data.expenses, labels.emptyExp)}
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.totalOperatingExpenses)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.totalExpenses)
            )}</td>
          </tr>

          <tr class="final-row ${netClass}">
            <td colspan="2">${escapeHtml(labels.netProfit)}</td>
            <td class="right">${escapeHtml(formatSignedRp(data.netProfit))}</td>
          </tr>
        </tbody>
      </table>`;
  } else if (data.reportType === "balance-sheet") {
    const isBal =
      Math.round(data.totalAssets * 100) ===
      Math.round(data.liabilitiesAndEquity * 100);
    const pasivaClass = isBal ? "highlight-green" : "highlight-red";

    contentHtml = `
      <table>
        <thead>
          <tr>
            <th style="width: 15%;" class="center">${escapeHtml(
              labels.colCode
            )}</th>
            <th style="width: 55%;" class="left">${escapeHtml(
              labels.assetsTitle.toUpperCase()
            )}</th>
            <th style="width: 30%;" class="right">${escapeHtml(
              labels.colBalance
            )}</th>
          </tr>
        </thead>
        <tbody>
          ${renderAccountRowsHtml(data.assets, labels.emptyAssets)}
          <tr class="final-row highlight-green">
            <td colspan="2">${escapeHtml(labels.totalAssets)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.totalAssets)
            )}</td>
          </tr>
        </tbody>
      </table>

      <table>
        <thead>
          <tr>
            <th style="width: 15%;" class="center">${escapeHtml(
              labels.colCode
            )}</th>
            <th style="width: 55%;" class="left">${escapeHtml(
              labels.pasivaTitle.toUpperCase()
            )}</th>
            <th style="width: 30%;" class="right">${escapeHtml(
              labels.colBalance
            )}</th>
          </tr>
        </thead>
        <tbody>
          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.liabilities.toUpperCase()
          )}</td></tr>
          ${renderAccountRowsHtml(data.liabilities, labels.emptyLiab)}
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.totalLiabilities)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.totalLiabilities)
            )}</td>
          </tr>

          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.equity.toUpperCase()
          )}</td></tr>
          ${renderAccountRowsHtml(data.equities, labels.emptyEquity)}
          <tr>
            <td class="center">-</td>
            <td class="bold">${escapeHtml(labels.currentYearProfit)}</td>
            <td class="right bold">${escapeHtml(
              formatSignedRp(data.netProfit)
            )}</td>
          </tr>

          <tr class="final-row ${pasivaClass}">
            <td colspan="2">${escapeHtml(labels.totalPasivaPrint)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.liabilitiesAndEquity)
            )}</td>
          </tr>
        </tbody>
      </table>`;
  } else {
    const cashClass =
      data.netCashIncrease >= 0 ? "highlight-green" : "highlight-red";

    contentHtml = `
      <table>
        <thead>
          <tr>
            <th style="width: 12%;" class="center">${escapeHtml(
              labels.colFlow
            )}</th>
            <th style="width: 58%;" class="left">${escapeHtml(
              labels.colCfDesc
            )}</th>
            <th style="width: 30%;" class="right">${escapeHtml(
              labels.colAmount
            )}</th>
          </tr>
        </thead>
        <tbody>
          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.cfOperatingTitle.toUpperCase()
          )}</td></tr>
          <tr>
            <td class="center bold">IN</td>
            <td>${escapeHtml(labels.cfOpIn)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.cashFlowData.operating_in)
            )}</td>
          </tr>
          <tr>
            <td class="center bold">OUT</td>
            <td>${escapeHtml(labels.cfOpOut)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(-data.cashFlowData.operating_out)
            )}</td>
          </tr>
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.cfNetOp)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.netOperating)
            )}</td>
          </tr>

          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.cfInvestingTitle.toUpperCase()
          )}</td></tr>
          <tr>
            <td class="center bold">IN</td>
            <td>${escapeHtml(labels.cfInvIn)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.cashFlowData.investing_in)
            )}</td>
          </tr>
          <tr>
            <td class="center bold">OUT</td>
            <td>${escapeHtml(labels.cfInvOut)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(-data.cashFlowData.investing_out)
            )}</td>
          </tr>
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.cfNetInv)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.netInvesting)
            )}</td>
          </tr>

          <tr class="section-row"><td colspan="3">${escapeHtml(
            labels.cfFinancingTitle.toUpperCase()
          )}</td></tr>
          <tr>
            <td class="center bold">IN</td>
            <td>${escapeHtml(labels.cfFinIn)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.cashFlowData.financing_in)
            )}</td>
          </tr>
          <tr>
            <td class="center bold">OUT</td>
            <td>${escapeHtml(labels.cfFinOut)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(-data.cashFlowData.financing_out)
            )}</td>
          </tr>
          <tr class="subtotal-row">
            <td colspan="2">${escapeHtml(labels.cfNetFin)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.netFinancing)
            )}</td>
          </tr>

          <tr class="final-row ${cashClass}">
            <td colspan="2">${escapeHtml(labels.cfNetIncrease)}</td>
            <td class="right">${escapeHtml(
              formatSignedRp(data.netCashIncrease)
            )}</td>
          </tr>
        </tbody>
      </table>`;
  }

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.reportTitle)} - ${escapeHtml(
    data.periodLabel
  )}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #1e293b; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1e3a8a; padding-bottom: 8px; margin-bottom: 16px; gap: 12px; }
    .company-name { font-size: 17px; font-weight: bold; color: #1e3a8a; }
    .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .header-right { text-align: right; }
    .doc-title { font-size: 13px; font-weight: bold; color: #0f172a; }
    .period-label { font-size: 10.5px; font-weight: bold; color: #1e293b; margin-top: 3px; }
    .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; }
    thead th { background-color: #1e3a8a; color: #ffffff; text-transform: uppercase; font-size: 10px; font-weight: bold; }
    .section-row td { background-color: #f1f5f9; font-weight: bold; color: #0f172a; }
    .group-row td { background-color: #f8fafc; font-weight: bold; color: #0f172a; }
    .subtotal-row td { background-color: #f8fafc; font-weight: bold; }
    .gross-row td { background-color: #e2e8f0; font-weight: bold; }
    .final-row td { font-weight: bold; font-size: 12px; padding: 8px; }
    .highlight-green td { background-color: #dcfce7; color: #14532d; }
    .highlight-red td { background-color: #fee2e2; color: #7f1d1d; }
    .left { text-align: left; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .text-muted { color: #64748b; font-style: italic; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
    .signatures { display: flex; justify-content: space-between; margin-top: 32px; text-align: center; font-size: 10.5px; page-break-inside: avoid; }
    .sign-box { width: 30%; }
    .sign-space { height: 56px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
      <div class="company-sub">${escapeHtml(labels.printSub)}</div>
    </div>
    <div class="header-right">
      <div class="doc-title">${escapeHtml(data.reportTitle)}</div>
      <div class="period-label">${escapeHtml(data.periodLabel)}</div>
      <div class="print-meta">${escapeHtml(labels.printedAt)} ${escapeHtml(
    data.printDate
  )}</div>
    </div>
  </div>

  ${contentHtml}

  <div class="signatures">
    <div class="sign-box">
      ${escapeHtml(labels.signPrepared)}
      <div class="sign-space"></div>
      ${escapeHtml(labels.signPreparedRole)}
    </div>
    <div class="sign-box">
      ${escapeHtml(labels.signChecked)}
      <div class="sign-space"></div>
      ${escapeHtml(labels.signCheckedRole)}
    </div>
    <div class="sign-box">
      ${escapeHtml(labels.signApproved)}
      <div class="sign-space"></div>
      ${escapeHtml(labels.signApprovedRole)}
    </div>
  </div>
</body>
</html>`;
};

const printFinancialReportDirect = (
  data: PrintPayload,
  labels: FinancialPrintLabels
) => {
  const html = buildFinancialReportHtml(data, labels);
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

  const prefixMap: Record<ReportType, string> = {
    "profit-loss": "Laporan_Laba_Rugi",
    "balance-sheet": "Neraca_Keuangan",
    "cash-flow": "Laporan_Arus_Kas",
  };

  const prevTitle = document.title;
  document.title = `${prefixMap[data.reportType]}_${todayStr()}`;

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

const buildDetailTrxPdfHtml = (data: DetailExportPayload): string => {
  const isRev = data.kind === "revenue";
  const accentBg = isRev ? "#1e3a8a" : "#c2410c";
  const totalBg = isRev ? "#dbeafe" : "#ffedd5";
  const totalColor = isRev ? "#1e3a8a" : "#9a3412";

  const fmtDate = (s?: string) =>
    s ? new Date(s).toLocaleDateString(data.dateLocale) : "-";

  const rowsHtml =
    data.rows.length === 0
      ? `<tr><td colspan="6" class="center text-muted" style="padding:14px;">${escapeHtml(
          data.labels.emptyLabel
        )}</td></tr>`
      : data.rows
          .map((trx, idx) => {
            const amt = calcDetailTrxAmount(trx, data.kind);
            return `
              <tr>
                <td class="center">${idx + 1}</td>
                <td class="center nowrap">${escapeHtml(
                  fmtDate(trx.journal?.date)
                )}</td>
                <td class="center font-mono">${escapeHtml(
                  trx.journal?.reference_no || "-"
                )}</td>
                <td>${escapeHtml(trx.journal?.description || "-")}</td>
                <td class="center font-mono bold">${escapeHtml(
                  trx.account_code
                )}</td>
                <td class="right bold nowrap">${escapeHtml(
                  formatSignedRp(amt)
                )}</td>
              </tr>`;
          })
          .join("");

  const filterNoteHtml = data.isFiltered
    ? `<div class="filter-note">${escapeHtml(data.labels.filteredNote)}</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="${escapeHtml(data.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.title)} - ${escapeHtml(data.periodLabel)}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #1e293b; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid ${accentBg}; padding-bottom: 8px; margin-bottom: 14px; gap: 12px; }
    .company-name { font-size: 16px; font-weight: bold; color: ${accentBg}; }
    .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .header-right { text-align: right; }
    .doc-title { font-size: 13px; font-weight: bold; color: #0f172a; }
    .period-label { font-size: 10.5px; font-weight: bold; color: #1e293b; margin-top: 3px; }
    .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
    .filter-note { margin-bottom: 10px; padding: 5px 8px; background: #fef3c7; border: 1px solid #fcd34d; color: #92400e; font-size: 9.5px; font-weight: bold; border-radius: 4px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    thead { display: table-header-group; }
    tfoot { display: table-row-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 7px; vertical-align: top; }
    thead th { background-color: ${accentBg}; color: #ffffff; text-transform: uppercase; font-size: 9.5px; font-weight: bold; }
    tfoot td { background-color: ${totalBg}; color: ${totalColor}; font-weight: bold; font-size: 11.5px; padding: 7px; }
    .left { text-align: left; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .nowrap { white-space: nowrap; }
    .text-muted { color: #64748b; font-style: italic; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 9.5px; }
    .signatures { display: flex; justify-content: space-between; margin-top: 28px; text-align: center; font-size: 10.5px; page-break-inside: avoid; }
    .sign-box { width: 30%; }
    .sign-space { height: 52px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
      <div class="company-sub">${escapeHtml(data.labels.printSub)}</div>
    </div>
    <div class="header-right">
      <div class="doc-title">${escapeHtml(data.title)}</div>
      <div class="period-label">${escapeHtml(data.periodLabel)}</div>
      <div class="print-meta">${escapeHtml(data.labels.printedAt)} ${escapeHtml(
    data.printDate
  )}</div>
    </div>
  </div>

  ${filterNoteHtml}

  <table>
    <thead>
      <tr>
        <th style="width: 6%;" class="center">${escapeHtml(data.labels.colNo)}</th>
        <th style="width: 13%;" class="center">${escapeHtml(data.labels.colDate)}</th>
        <th style="width: 16%;" class="center">${escapeHtml(data.labels.colRef)}</th>
        <th style="width: 35%;" class="left">${escapeHtml(data.labels.colDesc)}</th>
        <th style="width: 11%;" class="center">${escapeHtml(data.labels.colAccCode)}</th>
        <th style="width: 19%;" class="right">${escapeHtml(data.labels.colAmount)}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="5" class="right">${escapeHtml(data.labels.totalLabel)}</td>
        <td class="right nowrap">${escapeHtml(formatSignedRp(data.totalAmount))}</td>
      </tr>
    </tfoot>
  </table>

  <div class="signatures">
    <div class="sign-box">
      ${escapeHtml(data.labels.signPrepared)}
      <div class="sign-space"></div>
      ${escapeHtml(data.labels.signPreparedRole)}
    </div>
    <div class="sign-box">
      ${escapeHtml(data.labels.signChecked)}
      <div class="sign-space"></div>
      ${escapeHtml(data.labels.signCheckedRole)}
    </div>
    <div class="sign-box">
      ${escapeHtml(data.labels.signApproved)}
      <div class="sign-space"></div>
      ${escapeHtml(data.labels.signApprovedRole)}
    </div>
  </div>
</body>
</html>`;
};

const printDetailTrxDirect = (data: DetailExportPayload) => {
  const html = buildDetailTrxPdfHtml(data);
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

  const prefix =
    data.kind === "revenue" ? "Rincian_Pendapatan" : "Rincian_HPP";
  const prevTitle = document.title;
  document.title = `${prefix}_${todayStr()}`;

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

const exportDetailTrxExcel = (data: DetailExportPayload) => {
  const isRev = data.kind === "revenue";
  const totalBg = isRev ? "#eff6ff" : "#fff7ed";
  const fmtDate = (s?: string) =>
    s ? new Date(s).toLocaleDateString(data.dateLocale) : "-";

  const rowsHtml =
    data.rows.length === 0
      ? `<tr><td colspan="6" style="padding:10px; text-align:center;">${escapeHtml(
          data.labels.emptyLabel
        )}</td></tr>`
      : data.rows
          .map((trx, idx) => {
            const amt = calcDetailTrxAmount(trx, data.kind);
            return `<tr>
              <td style="padding:6px; text-align:center;">${idx + 1}</td>
              <td style="padding:6px; text-align:center;">${escapeHtml(
                fmtDate(trx.journal?.date)
              )}</td>
              <td style="padding:6px; text-align:center; mso-number-format:'\\@';">${escapeHtml(
                trx.journal?.reference_no || "-"
              )}</td>
              <td style="padding:6px;">${escapeHtml(
                trx.journal?.description || "-"
              )}</td>
              <td style="padding:6px; text-align:center; mso-number-format:'\\@';">${escapeHtml(
                trx.account_code
              )}</td>
              <td style="padding:6px; text-align:right;">${escapeHtml(
                formatSignedRp(amt)
              )}</td>
            </tr>`;
          })
          .join("");

  const filterRowHtml = data.isFiltered
    ? `<tr><td colspan="6" style="font-size:10px; text-align:center; color:#b45309;">${escapeHtml(
        data.labels.filteredNote
      )}</td></tr>`
    : "";

  const html = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
<body>
  <table border="0" style="font-family: Arial, sans-serif;">
    <tr><th colspan="6" style="font-size:16px; font-weight:bold; text-align:center;">PT. BERLIAN MANDIRI PERKASA</th></tr>
    <tr><th colspan="6" style="font-size:13px; font-weight:bold; text-align:center;">${escapeHtml(
      data.title
    )}</th></tr>
    <tr><td colspan="6" style="font-size:11px; font-weight:bold; text-align:center;">${escapeHtml(
      data.periodLabel
    )}</td></tr>
    <tr><td colspan="6" style="font-size:10px; text-align:center;">${escapeHtml(
      data.labels.printedAt
    )} ${escapeHtml(data.printDate)}</td></tr>
    ${filterRowHtml}
    <tr><td colspan="6"></td></tr>
  </table>
  <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
    <thead style="background-color:#e2e8f0;">
      <tr>
        <th style="padding:8px; width:45px;">${escapeHtml(data.labels.colNo)}</th>
        <th style="padding:8px; width:110px;">${escapeHtml(data.labels.colDate)}</th>
        <th style="padding:8px; width:140px;">${escapeHtml(data.labels.colRef)}</th>
        <th style="padding:8px; width:340px;">${escapeHtml(data.labels.colDesc)}</th>
        <th style="padding:8px; width:95px;">${escapeHtml(data.labels.colAccCode)}</th>
        <th style="padding:8px; width:150px;">${escapeHtml(data.labels.colAmount)}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
      <tr style="font-weight:bold; background-color:${totalBg};">
        <td colspan="5" style="padding:8px; text-align:right;">${escapeHtml(
          data.labels.totalLabel
        )}</td>
        <td style="padding:8px; text-align:right;">${escapeHtml(
          formatSignedRp(data.totalAmount)
        )}</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;

  const blob = new Blob(["\uFEFF", html], {
    type: "application/vnd.ms-excel;charset=utf-8",
  });
  const prefix =
    data.kind === "revenue" ? "Rincian_Pendapatan" : "Rincian_HPP";
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${prefix}_${todayStr()}.xls`;
  a.click();
  window.URL.revokeObjectURL(url);
};

export default function FinancialReportPage() {
  const location = useLocation();
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const reportTitles = useMemo<Record<ReportType, string>>(
    () => ({
      "profit-loss": t("reports.plPrintTitle"),
      "balance-sheet": t("reports.bsPrintTitle"),
      "cash-flow": t("reports.cfPrintTitle"),
    }),
    [t]
  );

  const revColLabels = useMemo<Record<DetailSortCol, string>>(
    () => ({
      date: t("reports.colDate"),
      description: t("reports.revColDesc"),
      account_code: t("reports.colAccNo"),
      amount: t("reports.revColAmount"),
    }),
    [t]
  );

  const hppColLabels = useMemo<Record<DetailSortCol, string>>(
    () => ({
      date: t("reports.colDate"),
      description: t("reports.hppColDesc"),
      account_code: t("reports.colAccNo"),
      amount: t("reports.hppColAmount"),
    }),
    [t]
  );

  const reportType: ReportType = location.pathname.includes("balance-sheet")
    ? "balance-sheet"
    : location.pathname.includes("cash-flow")
    ? "cash-flow"
    : "profit-loss";

  const isProfitLoss = reportType === "profit-loss";
  const isBalanceSheet = reportType === "balance-sheet";
  const isCashFlow = reportType === "cash-flow";

  const [period, setPeriod] = useState<PeriodMode>("all");
  const [date, setDate] = useState(todayStr());
  const [month, setMonth] = useState(currentMonthStr());
  const [year, setYear] = useState(currentYearStr());
  const [startDate, setStartDate] = useState(firstDayOfMonth());
  const [endDate, setEndDate] = useState(todayStr());

  const [accountSearch, setAccountSearch] = useState("");

  const [revSearch, setRevSearch] = useState("");
  const revControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
    DETAIL_TEXT_COLS
  );

  const [hppSearch, setHppSearch] = useState("");
  const hppControls = useTableColumnControls<DetailTextCol, DetailSortCol>(
    DETAIL_TEXT_COLS
  );

  const initialCache = readSwrCache<ReportCacheEntry>(
    buildReportCacheKey({ type: reportType, period: "all" })
  );

  const [displayLabel, setDisplayLabel] = useState(
    () => initialCache?.displayLabel ?? ""
  );
  const [reportData, setReportData] = useState<AccountBalanceRow[]>(
    () => initialCache?.reportData ?? []
  );
  const [netProfit, setNetProfit] = useState<number>(
    () => initialCache?.netProfit ?? 0
  );
  const [cashFlowData, setCashFlowData] = useState<CashFlowData>(
    () => initialCache?.cashFlowData ?? EMPTY_CASH_FLOW
  );
  const [detailPendapatan, setDetailPendapatan] = useState<DetailTrxRow[]>(
    () => initialCache?.detailPendapatan ?? []
  );
  const [detailHPP, setDetailHPP] = useState<DetailTrxRow[]>(
    () => initialCache?.detailHPP ?? []
  );
  const [excludedAccounts, setExcludedAccounts] = useState<
    ExcludedAccountInfo[]
  >(() => initialCache?.excludedAccounts ?? []);
  const [canManageExcluded, setCanManageExcluded] = useState(false);
  const [togglingAccCode, setTogglingAccCode] = useState<string | null>(null);

  const [loading, setLoading] = useState<boolean>(() => initialCache === null);
  const [exporting, setExporting] = useState(false);
  const [showRevenueModal, setShowRevenueModal] = useState(false);
  const [showHppModal, setShowHppModal] = useState(false);

  // Penomoran request untuk mencegah race condition & skip double-fetch saat dispatch internal
  const requestSeqRef = useRef(0);
  const skipNextFinanceEventRef = useRef(false);

  const isInvalidCustomRange =
    period === "custom" && Boolean(startDate && endDate && startDate > endDate);

  const activeQueryParams = useMemo<Record<string, string> | null>(() => {
    const params: Record<string, string> = {
      type: reportType,
      period,
    };
    if (period === "daily") {
      if (!date) return null;
      params.date = date;
    } else if (period === "monthly") {
      if (!month) return null;
      params.month = month;
    } else if (period === "yearly") {
      if (!year) return null;
      params.year = year;
    } else if (period === "custom") {
      if (!startDate || !endDate || startDate > endDate) return null;
      params.start_date = startDate;
      params.end_date = endDate;
    }
    return params;
  }, [reportType, period, date, month, year, startDate, endDate]);

  const fetchReport = useCallback(
    async (params: Record<string, string>, forceRefresh = false) => {
      const seq = ++requestSeqRef.current;
      const key = buildReportCacheKey(params);
      const cached = !forceRefresh
        ? readSwrCache<ReportCacheEntry>(key)
        : null;

      if (cached) {
        setReportData(cached.reportData);
        setNetProfit(cached.netProfit);
        setCashFlowData(cached.cashFlowData);
        setDetailPendapatan(cached.detailPendapatan);
        setDetailHPP(cached.detailHPP);
        setDisplayLabel(cached.displayLabel);
        setExcludedAccounts(cached.excludedAccounts ?? []);
        setLoading(false);
      } else if (!forceRefresh) {
        setLoading(true);
      }

      try {
        const res = await api.get("/reports", {
          params: forceRefresh ? { ...params, refresh: 1 } : params,
        });
        if (seq !== requestSeqRef.current) return;

        const d = res.data?.data;
        const fresh: ReportCacheEntry = {
          reportData: d?.reportData ?? [],
          netProfit: Number(d?.netProfit ?? 0),
          cashFlowData: d?.cashFlowData ?? EMPTY_CASH_FLOW,
          detailPendapatan: d?.detailPendapatan ?? [],
          detailHPP: d?.detailHPP ?? [],
          displayLabel:
            d?.filter?.displayLabel || d?.filter?.periodLabel || "",
          excludedAccounts: d?.excludedAccounts ?? [],
        };

        setReportData(fresh.reportData);
        setNetProfit(fresh.netProfit);
        setCashFlowData(fresh.cashFlowData);
        setDetailPendapatan(fresh.detailPendapatan);
        setDetailHPP(fresh.detailHPP);
        setDisplayLabel(fresh.displayLabel);
        setExcludedAccounts(fresh.excludedAccounts);
        setCanManageExcluded(Boolean(d?.canManageExcluded));
        writeSwrCache(key, fresh);
      } catch (err) {
        if (seq !== requestSeqRef.current) return;
        void swalError(extractApiError(err, t("reports.errLoad")), { isEn });
      } finally {
        if (seq === requestSeqRef.current) {
          setLoading(false);
        }
      }
    },
    [t, isEn]
  );

  const handleToggleExcludeFromReport = async (
    code: string,
    name: string,
    exclude: boolean
  ) => {
    if (togglingAccCode) return;

    const bodyText = exclude
      ? isEn
        ? "Do you want to exclude this account from Financial Report calculations? This account will remain active in Journals and other modules."
        : "Apakah Anda yakin ingin mengabaikan akun ini dari perhitungan Laporan Keuangan? Akun ini tetap aktif di Jurnal dan modul lainnya."
      : isEn
      ? "Do you want to include this account back into Financial Report calculations (Profit & Loss, Balance Sheet, and Cash Flow)?"
      : "Apakah Anda yakin ingin menyertakan kembali akun ini ke dalam perhitungan Laporan Keuangan (Laba Rugi, Neraca, dan Arus Kas)?";

    const confirmed = await swalConfirm({
      icon: exclude ? "warning" : "question",
      variant: exclude ? "warning" : "success",
      title: exclude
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
              code
            )}</div>
            <div style="font-weight:700;margin-top:2px;">${escapeHtml(
              name
            )}</div>
          </div>
          <p style="margin:0;">${escapeHtml(bodyText)}</p>
        </div>
      `,
      isEn,
    });

    if (!confirmed) return;

    setTogglingAccCode(code);
    try {
      const res = await api.post(
        `/accounts/${encodeURIComponent(code)}/toggle-report-exclude`,
        { exclude_from_report: exclude }
      );
      clearSwrCacheByPrefix(CACHE_PREFIX);
      clearSwrCacheByPrefix("bmp_accounts_");
      if (activeQueryParams) {
        await fetchReport(activeQueryParams, true);
      }
      skipNextFinanceEventRef.current = true;
      window.dispatchEvent(new CustomEvent("finance-updated"));

      void swalSuccess(
        res.data?.message ||
          (exclude
            ? isEn
              ? `Account [${code}] excluded from financial reports.`
              : `Akun [${code}] berhasil diabaikan dari Laporan Keuangan.`
            : isEn
            ? `Account [${code}] re-included in financial reports.`
            : `Akun [${code}] diikutsertakan kembali di Laporan Keuangan.`),
        { isEn }
      );
    } catch (err) {
      void swalError(
        extractApiError(
          err,
          isEn
            ? "Failed to update account report exclusion."
            : "Gagal memperbarui status pengabaian akun."
        ),
        { isEn }
      );
    } finally {
      setTogglingAccCode(null);
    }
  };

  // Reset pencarian akun ketika berpindah jenis laporan (Laba Rugi / Neraca / Arus Kas)
  useEffect(() => {
    setAccountSearch("");
  }, [reportType]);

  // Auto-fetch langsung setiap kali jenis laporan atau filter waktu berubah
  useEffect(() => {
    if (!activeQueryParams) return;
    void fetchReport(activeQueryParams, false);
  }, [activeQueryParams, fetchReport]);

  useEffect(() => {
    const handleUpdated = () => {
      if (skipNextFinanceEventRef.current) {
        skipNextFinanceEventRef.current = false;
        return;
      }
      clearSwrCacheByPrefix(CACHE_PREFIX);
      if (activeQueryParams) {
        void fetchReport(activeQueryParams, true);
      }
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [activeQueryParams, fetchReport]);

  const handleReset = () => {
    setPeriod("all");
    setAccountSearch("");
  };

  const {
    revenues,
    cogs,
    expenses,
    assets,
    liabilities,
    equities,
    totalRevenues,
    totalCogs,
    totalExpenses,
    grossProfit,
    totalAssets,
    totalLiabilities,
    totalEquities,
    liabilitiesAndEquity,
    isBalanced,
  } = useMemo(() => {
    const rev = reportData.filter((r) => r.type === "Pendapatan");
    const cg = reportData.filter((r) => r.type === "HPP");
    const exp = reportData.filter((r) => r.type === "Beban");
    const ast = reportData.filter((r) => r.type === "Harta");
    const liab = reportData.filter((r) => r.type === "Kewajiban");
    const eq = reportData.filter((r) => r.type === "Modal");

    const tRev = rev
      .filter((r) => !r.isHeader)
      .reduce((s, r) => s + r.balance, 0);
    const tCg = cg
      .filter((r) => !r.isHeader)
      .reduce((s, r) => s + r.balance, 0);
    const tExp = exp
      .filter((r) => !r.isHeader)
      .reduce((s, r) => s + r.balance, 0);
    const tAst = ast
      .filter((r) => !r.isHeader)
      .reduce((s, r) => s + r.balance, 0);
    const tLiab = liab
      .filter((r) => !r.isHeader)
      .reduce((s, r) => s + r.balance, 0);
    const tEq = eq
      .filter((r) => !r.isHeader)
      .reduce((s, r) => s + r.balance, 0);
    const liabEq = tLiab + tEq + netProfit;

    return {
      revenues: rev,
      cogs: cg,
      expenses: exp,
      assets: ast,
      liabilities: liab,
      equities: eq,
      totalRevenues: tRev,
      totalCogs: tCg,
      totalExpenses: tExp,
      grossProfit: tRev - tCg,
      totalAssets: tAst,
      totalLiabilities: tLiab,
      totalEquities: tEq,
      liabilitiesAndEquity: liabEq,
      isBalanced: Math.round(tAst * 100) === Math.round(liabEq * 100),
    };
  }, [reportData, netProfit]);

  const filterAccList = useCallback(
    (list: AccountBalanceRow[]) => {
      const q = accountSearch.trim().toLowerCase();
      if (!q) return list;

      const directMatchedCodes = new Set<string>();
      const keepHeaderCodes = new Set<string>();

      for (const a of list) {
        const textMatch = `${a.code} ${a.name}`.toLowerCase().includes(q);
        if (textMatch) {
          directMatchedCodes.add(a.code);
          for (const pCode of a.parentCodes ?? []) {
            keepHeaderCodes.add(pCode);
          }
        }
      }

      return list.filter((a) => {
        if (directMatchedCodes.has(a.code)) return true;
        if (a.isHeader && keepHeaderCodes.has(a.code)) return true;
        if (
          !a.isHeader &&
          (a.parentCodes ?? []).some((pCode) => directMatchedCodes.has(pCode))
        ) {
          return true;
        }
        return false;
      });
    },
    [accountSearch]
  );

  const visibleRevenues = useMemo(
    () => filterAccList(revenues),
    [revenues, filterAccList]
  );
  const visibleCogs = useMemo(() => filterAccList(cogs), [cogs, filterAccList]);
  const visibleExpenses = useMemo(
    () => filterAccList(expenses),
    [expenses, filterAccList]
  );
  const visibleAssets = useMemo(
    () => filterAccList(assets),
    [assets, filterAccList]
  );
  const visibleLiabilities = useMemo(
    () => filterAccList(liabilities),
    [liabilities, filterAccList]
  );
  const visibleEquities = useMemo(
    () => filterAccList(equities),
    [equities, filterAccList]
  );

  const extractDetailText = useCallback(
    (trx: DetailTrxRow, col: DetailTextCol): string => {
      if (col === "account_code") return trx.account_code || "";
      return trx.journal?.description || "";
    },
    []
  );

  const revAvailableLetters = useMemo(
    () =>
      collectFirstLetters(
        detailPendapatan,
        DETAIL_TEXT_COLS,
        extractDetailText
      ),
    [detailPendapatan, extractDetailText]
  );

  const displayedDetailPendapatan = useMemo(() => {
    const q = revSearch.trim().toLowerCase();

    const filtered = detailPendapatan.filter((trx) => {
      const desc = trx.journal?.description || "";
      const ref = trx.journal?.reference_no || "";
      const amount = calcDetailTrxAmount(trx, "revenue");

      if (q !== "") {
        const haystack = [
          formatDate(trx.journal?.date),
          desc,
          ref,
          trx.account_code,
          String(amount),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      const descFilter = revControls.columnFilters.description;
      if (descFilter.text.trim() || descFilter.firstLetter) {
        if (
          descFilter.text.trim() &&
          !`${desc} ${ref}`
            .toLowerCase()
            .includes(descFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          descFilter.firstLetter &&
          !matchesTextColumnFilter(desc, {
            text: "",
            firstLetter: descFilter.firstLetter,
          })
        ) {
          return false;
        }
      }

      if (
        !matchesTextColumnFilter(
          trx.account_code,
          revControls.columnFilters.account_code
        )
      ) {
        return false;
      }

      return true;
    });

    if (!revControls.sortConfig) return filtered;
    const { key, direction } = revControls.sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "date") {
        cmp = compareDateStrings(a.journal?.date, b.journal?.date);
      } else if (key === "amount") {
        cmp =
          calcDetailTrxAmount(a, "revenue") - calcDetailTrxAmount(b, "revenue");
      } else {
        cmp = compareStringsId(
          extractDetailText(a, key),
          extractDetailText(b, key)
        );
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    detailPendapatan,
    revSearch,
    revControls.columnFilters,
    revControls.sortConfig,
    extractDetailText,
    formatDate,
  ]);

  const hasAnyRevFilter =
    revSearch.trim() !== "" ||
    revControls.hasActiveColumnFilters ||
    revControls.sortConfig !== null;

  const displayedRevTotal = useMemo(
    () =>
      displayedDetailPendapatan.reduce(
        (sum, trx) => sum + calcDetailTrxAmount(trx, "revenue"),
        0
      ),
    [displayedDetailPendapatan]
  );

  const hppAvailableLetters = useMemo(
    () => collectFirstLetters(detailHPP, DETAIL_TEXT_COLS, extractDetailText),
    [detailHPP, extractDetailText]
  );

  const displayedDetailHPP = useMemo(() => {
    const q = hppSearch.trim().toLowerCase();

    const filtered = detailHPP.filter((trx) => {
      const desc = trx.journal?.description || "";
      const ref = trx.journal?.reference_no || "";
      const amount = calcDetailTrxAmount(trx, "hpp");

      if (q !== "") {
        const haystack = [
          formatDate(trx.journal?.date),
          desc,
          ref,
          trx.account_code,
          String(amount),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      const descFilter = hppControls.columnFilters.description;
      if (descFilter.text.trim() || descFilter.firstLetter) {
        if (
          descFilter.text.trim() &&
          !`${desc} ${ref}`
            .toLowerCase()
            .includes(descFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          descFilter.firstLetter &&
          !matchesTextColumnFilter(desc, {
            text: "",
            firstLetter: descFilter.firstLetter,
          })
        ) {
          return false;
        }
      }

      if (
        !matchesTextColumnFilter(
          trx.account_code,
          hppControls.columnFilters.account_code
        )
      ) {
        return false;
      }

      return true;
    });

    if (!hppControls.sortConfig) return filtered;
    const { key, direction } = hppControls.sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "date") {
        cmp = compareDateStrings(a.journal?.date, b.journal?.date);
      } else if (key === "amount") {
        cmp = calcDetailTrxAmount(a, "hpp") - calcDetailTrxAmount(b, "hpp");
      } else {
        cmp = compareStringsId(
          extractDetailText(a, key),
          extractDetailText(b, key)
        );
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    detailHPP,
    hppSearch,
    hppControls.columnFilters,
    hppControls.sortConfig,
    extractDetailText,
    formatDate,
  ]);

  const hasAnyHppFilter =
    hppSearch.trim() !== "" ||
    hppControls.hasActiveColumnFilters ||
    hppControls.sortConfig !== null;

  const displayedHppTotal = useMemo(
    () =>
      displayedDetailHPP.reduce(
        (sum, trx) => sum + calcDetailTrxAmount(trx, "hpp"),
        0
      ),
    [displayedDetailHPP]
  );

  const netOperating = cashFlowData.operating_in - cashFlowData.operating_out;
  const netInvesting = cashFlowData.investing_in - cashFlowData.investing_out;
  const netFinancing = cashFlowData.financing_in - cashFlowData.financing_out;
  const netCashIncrease = netOperating + netInvesting + netFinancing;

  const effectivePeriodLabel =
    period === "all" || !displayLabel
      ? t("reports.allPeriodLabel")
      : displayLabel;

  const handleExport = async (format: "excel" | "pdf") => {
    if (format === "pdf") {
      const nowFormatted = new Date().toLocaleString(dateLocale, {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      printFinancialReportDirect(
        {
          reportType,
          reportTitle: reportTitles[reportType],
          periodLabel: effectivePeriodLabel,
          printDate: nowFormatted,
          revenues,
          cogs,
          expenses,
          totalRevenues,
          totalCogs,
          totalExpenses,
          grossProfit,
          netProfit,
          assets,
          liabilities,
          equities,
          totalAssets,
          totalLiabilities,
          totalEquities,
          liabilitiesAndEquity,
          cashFlowData,
          netOperating,
          netInvesting,
          netFinancing,
          netCashIncrease,
        },
        {
          lang: isEn ? "en" : "id",
          printSub: t("reports.printSub"),
          printedAt: t("reports.printedAt"),
          colCode: t("reports.printColCode"),
          colAccDesc: t("reports.printColAccDesc"),
          colAmount: t("reports.printColAmount"),
          colBalance: t("reports.printColBalance"),
          colFlow: t("reports.printColFlow"),
          colCfDesc: t("reports.printColCfDesc"),
          revenue: t("reports.revenue"),
          totalRevenue: t("reports.totalRevenue"),
          cogs: t("reports.cogs"),
          totalCogs: t("reports.totalCogs"),
          grossProfit: t("reports.grossProfit"),
          operatingExpenses: isEn ? "Expenses" : "Beban",
          totalOperatingExpenses: isEn ? "Total Expenses" : "Total Beban",
          netProfit: t("reports.netProfit"),
          assetsTitle: t("reports.assetsTitle"),
          totalAssets: t("reports.totalAssets"),
          pasivaTitle: t("reports.pasivaTitle"),
          liabilities: t("reports.liabilities"),
          totalLiabilities: t("reports.totalLiabilities"),
          equity: t("reports.equity"),
          currentYearProfit: t("reports.currentYearProfit"),
          totalPasivaPrint: t("reports.totalPasivaPrint"),
          cfOperatingTitle: t("reports.cfOperatingTitle"),
          cfOpIn: t("reports.cfOpIn"),
          cfOpOut: t("reports.cfOpOut"),
          cfNetOp: t("reports.cfNetOp"),
          cfInvestingTitle: t("reports.cfInvestingTitle"),
          cfInvIn: t("reports.cfInvIn"),
          cfInvOut: t("reports.cfInvOut"),
          cfNetInv: t("reports.cfNetInv"),
          cfFinancingTitle: t("reports.cfFinancingTitle"),
          cfFinIn: t("reports.cfFinIn"),
          cfFinOut: t("reports.cfFinOut"),
          cfNetFin: t("reports.cfNetFin"),
          cfNetIncrease: t("reports.cfNetIncrease"),
          emptyRev: t("reports.printEmptyRev"),
          emptyCogs: t("reports.printEmptyCogs"),
          emptyExp: t("reports.printEmptyExp"),
          emptyAssets: t("reports.printEmptyAssets"),
          emptyLiab: t("reports.printEmptyLiab"),
          emptyEquity: t("reports.printEmptyEquity"),
          signPrepared: t("reports.signPrepared"),
          signPreparedRole: t("reports.signPreparedRole"),
          signChecked: t("reports.signChecked"),
          signCheckedRole: t("reports.signCheckedRole"),
          signApproved: t("reports.signApproved"),
          signApprovedRole: t("reports.signApprovedRole"),
        }
      );
      return;
    }

    if (!activeQueryParams) return;

    setExporting(true);
    const params = {
      ...activeQueryParams,
      format: "excel",
    };

    try {
      const res = await api.get("/reports/export", {
        params,
        responseType: "blob",
      });
      const prefixMap: Record<ReportType, string> = {
        "profit-loss": "Laba_Rugi",
        "balance-sheet": "Neraca_Keuangan",
        "cash-flow": "Arus_Kas",
      };
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${prefixMap[reportType]}_${todayStr()}.xls`;
      a.click();
      window.URL.revokeObjectURL(url);

      void swalSuccess(
        isEn
          ? "Financial report Excel file downloaded."
          : "File Excel laporan keuangan berhasil diunduh.",
        { isEn }
      );
    } catch (err) {
      void swalError(extractApiError(err, t("reports.errExport")), { isEn });
    } finally {
      setExporting(false);
    }
  };

  const handleExportDetail = (
    kind: DetailExportKind,
    format: "excel" | "pdf"
  ) => {
    const isRev = kind === "revenue";
    const rows = isRev ? displayedDetailPendapatan : displayedDetailHPP;
    const totalAmount = isRev ? displayedRevTotal : displayedHppTotal;
    const isFiltered = isRev ? hasAnyRevFilter : hasAnyHppFilter;

    const nowFormatted = new Date().toLocaleString(dateLocale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const payload: DetailExportPayload = {
      kind,
      title: isRev
        ? isEn
          ? "REVENUE TRANSACTION DETAILS"
          : "RINCIAN TRANSAKSI PENDAPATAN"
        : isEn
        ? "COGS (HPP) TRANSACTION DETAILS"
        : "RINCIAN TRANSAKSI HARGA POKOK PENJUALAN (HPP)",
      periodLabel: effectivePeriodLabel,
      printDate: nowFormatted,
      dateLocale,
      lang: isEn ? "en" : "id",
      isFiltered,
      rows,
      totalAmount,
      labels: {
        printSub: t("reports.printSub"),
        printedAt: t("reports.printedAt"),
        filteredNote: isEn
          ? "Note: Data exported reflects active search/column filters in the detail dialog."
          : "Catatan: Data yang diekspor mengikuti filter pencarian/kolom yang sedang aktif di pop-up.",
        colNo: "No.",
        colDate: t("reports.colDate"),
        colRef: isEn ? "Ref No." : "No. Referensi",
        colDesc: isRev ? t("reports.revColDesc") : t("reports.hppColDesc"),
        colAccCode: t("reports.colAccNo"),
        colAmount: isRev
          ? t("reports.revColAmount")
          : t("reports.hppColAmount"),
        totalLabel: isRev ? t("reports.totalRevenue") : t("reports.totalCogs"),
        emptyLabel: isRev ? t("reports.revEmpty") : t("reports.hppEmpty"),
        signPrepared: t("reports.signPrepared"),
        signPreparedRole: t("reports.signPreparedRole"),
        signChecked: t("reports.signChecked"),
        signCheckedRole: t("reports.signCheckedRole"),
        signApproved: t("reports.signApproved"),
        signApprovedRole: t("reports.signApprovedRole"),
      },
    };

    if (format === "excel") {
      exportDetailTrxExcel(payload);
      void swalSuccess(
        isRev
          ? isEn
            ? "Revenue detail Excel file downloaded."
            : "File Excel rincian pendapatan berhasil diunduh."
          : isEn
          ? "COGS (HPP) detail Excel file downloaded."
          : "File Excel rincian HPP berhasil diunduh.",
        { isEn }
      );
    } else {
      printDetailTrxDirect(payload);
    }
  };

  const yearOptions = Array.from(
    { length: 7 },
    (_, i) => new Date().getFullYear() + 1 - i
  );

  const renderReportAccountSection = (
    list: AccountBalanceRow[],
    signed = false
  ) => {
    const minLevel =
      list.length > 0 ? Math.min(...list.map((r) => r.level ?? 0)) : 0;

    return list.map((a) => {
      const isHeader = Boolean(a.isHeader);
      const relLevel = Math.max(0, (a.level ?? minLevel) - minLevel);
      const indentStep = isHeader
        ? relLevel
        : Math.max(relLevel, a.parentCodes?.length ?? 0);

      if (isHeader) {
        return (
          <div
            key={`hdr-${a.code}`}
            style={{ paddingLeft: `${indentStep * 16 + 8}px` }}
            className="flex items-center justify-between gap-2 py-1.5 pr-2 mt-2.5 first:mt-0 rounded-md text-sm font-bold bg-slate-100/80 dark:bg-slate-700/50 text-slate-800 dark:text-slate-100 border-l-2 border-slate-400 dark:border-slate-500"
          >
            <span className="truncate">
              [{a.code}] {a.name}
            </span>
            <span className="shrink-0 text-slate-700 dark:text-slate-200">
              {signed ? formatSignedRp(a.balance) : formatRp(a.balance)}
            </span>
          </div>
        );
      }

      return (
        <div
          key={a.code}
          style={{ paddingLeft: `${indentStep * 16 + 8}px` }}
          className="group flex items-center justify-between gap-2 py-1.5 pr-1.5 rounded text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
        >
          <span className="text-slate-600 dark:text-slate-300 truncate">
            [{a.code}] {a.name}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-medium text-slate-800 dark:text-white">
              {signed ? formatSignedRp(a.balance) : formatRp(a.balance)}
            </span>
            {canManageExcluded && (
              <button
                type="button"
                disabled={togglingAccCode === a.code}
                onClick={() =>
                  handleToggleExcludeFromReport(a.code, a.name, true)
                }
                title={
                  isEn
                    ? "Exclude this account from Financial Reports"
                    : "Abaikan akun ini dari Laporan Keuangan"
                }
                className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-amber-600 hover:bg-amber-100/80 dark:hover:bg-amber-900/40 transition-all disabled:opacity-40"
              >
                <Ban className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            {isProfitLoss && (
              <>
                <BarChart2 className="text-blue-600 dark:text-blue-400 w-8 h-8" />{" "}
                {t("reports.plTitle")}
              </>
            )}
            {isBalanceSheet && (
              <>
                <Minimize2 className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />{" "}
                {t("reports.bsTitle")}
              </>
            )}
            {isCashFlow && (
              <>
                <Activity className="text-purple-600 dark:text-purple-400 w-8 h-8" />{" "}
                {t("reports.cfTitle")}
              </>
            )}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            PT Berlianmandiri Perkasa
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            disabled={loading || exporting || !activeQueryParams}
            onClick={() => handleExport("excel")}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" /> {t("reports.downloadExcel")}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => handleExport("pdf")}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" /> {t("reports.printPdf")}
          </button>
        </div>
      </div>

      {/* FILTER PERIODE (AUTO-APPLY) + PENCARIAN AKUN 0ms */}
      <div
        className={`bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors ${
          isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-full sm:w-44">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("reports.periodType")}
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as PeriodMode)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">{t("reports.periodAll")}</option>
              <option value="daily">{t("reports.periodDaily")}</option>
              <option value="monthly">{t("reports.periodMonthly")}</option>
              <option value="yearly">{t("reports.periodYearly")}</option>
              <option value="custom">{t("reports.periodCustom")}</option>
            </select>
          </div>

          {period === "daily" && (
            <div className="w-full sm:w-44">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                {t("reports.selectDate")}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {period === "monthly" && (
            <div className="w-full sm:w-44">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                {t("reports.selectMonth")}
              </label>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {period === "yearly" && (
            <div className="w-full sm:w-32">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                {t("reports.selectYear")}
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm font-semibold outline-none focus:ring-2 focus:ring-blue-500"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          )}

          {period === "custom" && (
            <div className="flex flex-wrap items-end gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                  {t("reports.fromDate")}
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                  {t("reports.toDate")}
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg p-2 text-sm dark:[color-scheme:dark] outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {period !== "all" && (
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center gap-1.5 text-sm font-semibold"
              title={t("reports.resetPeriodTitle")}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          {isInvalidCustomRange && (
            <p className="w-full text-xs font-semibold text-red-600 dark:text-red-400">
              {isEn
                ? "Start date cannot be later than end date."
                : "Tanggal awal tidak boleh lebih besar dari tanggal akhir."}
            </p>
          )}

          <div className="w-full pt-2 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              <b>{t("reports.activePeriod")}</b> {effectivePeriodLabel}
            </span>

            {(isProfitLoss || isBalanceSheet) && (
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={accountSearch}
                  onChange={(e) => setAccountSearch(e.target.value)}
                  placeholder={t("reports.searchAccountPlaceholder")}
                  className="w-full pl-8 pr-7 py-1.5 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500"
                />
                {accountSearch && (
                  <button
                    type="button"
                    onClick={() => setAccountSearch("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BANNER DAFTAR AKUN YANG DIABAIKAN DARI PERHITUNGAN LAPORAN */}
      {!loading && excludedAccounts.length > 0 && (
        <div
          className={`bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/60 rounded-xl p-4 space-y-2.5 transition-colors ${
            isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
              <Ban className="w-4 h-4 shrink-0" />
              <span>
                {isEn
                  ? `${excludedAccounts.length} account(s) are currently excluded from Financial Report calculations (still active in Journals & CoA):`
                  : `${excludedAccounts.length} akun sedang diabaikan dari perhitungan Laporan Keuangan (tetap tercatat di Jurnal & CoA):`}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {excludedAccounts.map((acc) => (
              <span
                key={acc.code}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 shadow-sm"
              >
                <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                  [{acc.code}]
                </span>
                <span>{acc.name}</span>
                {canManageExcluded && (
                  <button
                    type="button"
                    disabled={togglingAccCode === acc.code}
                    onClick={() =>
                      handleToggleExcludeFromReport(acc.code, acc.name, false)
                    }
                    title={
                      isEn
                        ? "Include this account back in reports"
                        : "Sertakan kembali akun ini ke laporan"
                    }
                    className="ml-0.5 p-0.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-600 dark:text-amber-400 hover:text-emerald-600 transition-colors disabled:opacity-40"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* SKELETON LOADING */}
      {loading ? (
        <div
          className={`space-y-4 animate-pulse ${
            isBalanceSheet ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          {isBalanceSheet ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
              <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            </div>
          ) : (
            <div className="h-[460px] bg-slate-200 dark:bg-slate-700 rounded-xl" />
          )}
        </div>
      ) : (
        <>
          {/* 1. LABA RUGI */}
          {isProfitLoss && (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
              <div className="space-y-6">
                {/* PENDAPATAN */}
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
                    {t("reports.revenue")}
                  </h3>
                  {visibleRevenues.length === 0 && accountSearch ? (
                    <p className="text-xs text-slate-400 italic py-1.5">
                      {t("reports.noMatchRevenue")}
                    </p>
                  ) : (
                    renderReportAccountSection(visibleRevenues, false)
                  )}
                  <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
                    <div className="flex items-center gap-2">
                      <span>{t("reports.totalRevenue")}</span>
                      <button
                        type="button"
                        onClick={() => setShowRevenueModal(true)}
                        className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 flex items-center gap-1 transition-colors"
                      >
                        <Search className="w-3 h-3" /> {t("reports.detailBtn")}
                      </button>
                    </div>
                    <span className="text-blue-700 dark:text-blue-400">
                      {formatRp(totalRevenues)}
                    </span>
                  </div>
                </div>

                {/* HPP */}
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
                    {t("reports.cogs")}
                  </h3>
                  {visibleCogs.length === 0 && accountSearch ? (
                    <p className="text-xs text-slate-400 italic py-1.5">
                      {t("reports.noMatchCogs")}
                    </p>
                  ) : (
                    renderReportAccountSection(visibleCogs, false)
                  )}
                  <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
                    <div className="flex items-center gap-2">
                      <span>{t("reports.totalCogs")}</span>
                      <button
                        type="button"
                        onClick={() => setShowHppModal(true)}
                        className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-1 rounded hover:bg-orange-200 dark:hover:bg-orange-900/50 flex items-center gap-1 transition-colors"
                      >
                        <Search className="w-3 h-3" /> {t("reports.detailBtn")}
                      </button>
                    </div>
                    <span className="text-orange-700 dark:text-orange-400">
                      {formatRp(totalCogs)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between py-3 border-y-2 border-slate-800 dark:border-slate-500 font-bold text-lg text-slate-800 dark:text-white">
                  <span>{t("reports.grossProfit")}</span>
                  <span>{formatSignedRp(grossProfit)}</span>
                </div>

                {/* BEBAN */}
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
                    {isEn ? "Expenses" : "Beban"}
                  </h3>
                  {visibleExpenses.length === 0 && accountSearch ? (
                    <p className="text-xs text-slate-400 italic py-1.5">
                      {t("reports.noMatchExpenses")}
                    </p>
                  ) : (
                    renderReportAccountSection(visibleExpenses, false)
                  )}
                  <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded">
                    <span>{isEn ? "Total Expenses" : "Total Beban"}</span>
                    <span className="text-red-700 dark:text-red-400">
                      {formatRp(totalExpenses)}
                    </span>
                  </div>
                </div>

                <div
                  className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
                    netProfit >= 0
                      ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-400"
                      : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400"
                  }`}
                >
                  <span>{t("reports.netProfit")}</span>
                  <span>{formatSignedRp(netProfit)}</span>
                </div>
              </div>
            </div>
          )}

          {/* 2. NERACA KEUANGAN */}
          {isBalanceSheet && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
              {/* KOLOM AKTIVA */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
                <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
                  {t("reports.assetsTitle")}
                </h3>
                <div className="flex-1 space-y-2 mb-6">
                  {visibleAssets.length === 0 && accountSearch ? (
                    <p className="text-xs text-slate-400 italic py-1.5">
                      {t("reports.noMatchAssets")}
                    </p>
                  ) : (
                    renderReportAccountSection(visibleAssets, true)
                  )}
                </div>
                <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-auto">
                  <span>{t("reports.totalAssets")}</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {formatSignedRp(totalAssets)}
                  </span>
                </div>
              </div>

              {/* KOLOM PASIVA */}
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col transition-colors">
                <h3 className="font-black text-xl text-slate-800 dark:text-white border-b-2 border-slate-800 dark:border-slate-500 pb-3 mb-4">
                  {t("reports.pasivaTitle")}
                </h3>
                <div className="flex-1 space-y-6">
                  <div>
                    <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
                      {t("reports.liabilities")}
                    </h4>
                    {visibleLiabilities.length === 0 && accountSearch ? (
                      <p className="text-xs text-slate-400 italic py-1.5">
                        {t("reports.noMatchLiabilities")}
                      </p>
                    ) : (
                      renderReportAccountSection(visibleLiabilities, true)
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2 border-b dark:border-slate-700 pb-1">
                      {t("reports.equity")}
                    </h4>
                    {visibleEquities.length === 0 && accountSearch ? (
                      <p className="text-xs text-slate-400 italic py-1.5">
                        {t("reports.noMatchEquity")}
                      </p>
                    ) : (
                      renderReportAccountSection(visibleEquities, true)
                    )}
                    <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700 dark:text-blue-400">
                      <span>{t("reports.currentYearProfit")}</span>
                      <span>{formatSignedRp(netProfit)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between py-4 border-t-2 border-slate-800 dark:border-slate-500 font-black text-lg bg-slate-50 dark:bg-slate-700/50 px-3 rounded-b mt-6">
                  <span>{t("reports.totalPasiva")}</span>
                  <span
                    className={
                      isBalanced
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }
                    title={
                      !isBalanced ? t("reports.unbalancedTooltip") : undefined
                    }
                  >
                    {formatSignedRp(liabilitiesAndEquity)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 3. ARUS KAS */}
          {isCashFlow && (
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-4xl transition-colors">
              <div className="space-y-6">
                {/* OPERASI */}
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
                    {t("reports.cfOperatingTitle")}
                  </h3>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {t("reports.cfOpIn")}
                    </span>
                    <span className="font-bold text-blue-700 dark:text-blue-400">
                      {formatRp(cashFlowData.operating_in)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {t("reports.cfOpOut")}
                    </span>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      ({formatRp(cashFlowData.operating_out)})
                    </span>
                  </div>
                  <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
                    <span>{t("reports.cfNetOp")}</span>
                    <span
                      className={
                        netOperating >= 0
                          ? "text-blue-700 dark:text-blue-400"
                          : "text-red-600 dark:text-red-400"
                      }
                    >
                      {formatSignedRp(netOperating)}
                    </span>
                  </div>
                </div>

                {/* INVESTASI */}
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
                    {t("reports.cfInvestingTitle")}
                  </h3>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {t("reports.cfInvIn")}
                    </span>
                    <span className="font-bold text-blue-700 dark:text-blue-400">
                      {formatRp(cashFlowData.investing_in)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {t("reports.cfInvOut")}
                    </span>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      ({formatRp(cashFlowData.investing_out)})
                    </span>
                  </div>
                  <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
                    <span>{t("reports.cfNetInv")}</span>
                    <span
                      className={
                        netInvesting >= 0
                          ? "text-blue-700 dark:text-blue-400"
                          : "text-red-600 dark:text-red-400"
                      }
                    >
                      {formatSignedRp(netInvesting)}
                    </span>
                  </div>
                </div>

                {/* PENDANAAN */}
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b dark:border-slate-700 pb-2 mb-3">
                    {t("reports.cfFinancingTitle")}
                  </h3>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {t("reports.cfFinIn")}
                    </span>
                    <span className="font-bold text-blue-700 dark:text-blue-400">
                      {formatRp(cashFlowData.financing_in)}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      {t("reports.cfFinOut")}
                    </span>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      ({formatRp(cashFlowData.financing_out)})
                    </span>
                  </div>
                  <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 dark:bg-slate-700/50 px-3 rounded border border-slate-200 dark:border-slate-600">
                    <span>{t("reports.cfNetFin")}</span>
                    <span
                      className={
                        netFinancing >= 0
                          ? "text-blue-700 dark:text-blue-400"
                          : "text-red-600 dark:text-red-400"
                      }
                    >
                      {formatSignedRp(netFinancing)}
                    </span>
                  </div>
                </div>

                {/* TOTAL */}
                <div
                  className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
                    netCashIncrease >= 0
                      ? "bg-purple-100 dark:bg-purple-900/20 text-purple-900 dark:text-purple-400 border-purple-200 dark:border-purple-800/30"
                      : "bg-red-100 dark:bg-red-900/30 text-red-900 dark:text-red-400 border-red-200 dark:border-red-800/30"
                  }`}
                >
                  <span>{t("reports.cfNetIncrease")}</span>
                  <span>{formatSignedRp(netCashIncrease)}</span>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* MODAL DETAIL PENDAPATAN */}
      {showRevenueModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
          onClick={() => {
            revControls.setOpenFilterCol(null);
            setShowRevenueModal(false);
          }}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                  <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />{" "}
                  {t("reports.revModalTitle")}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={displayedDetailPendapatan.length === 0}
                    onClick={() => handleExportDetail("revenue", "excel")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Excel
                  </button>
                  <button
                    type="button"
                    disabled={displayedDetailPendapatan.length === 0}
                    onClick={() => handleExportDetail("revenue", "pdf")}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" /> PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      revControls.setOpenFilterCol(null);
                      setShowRevenueModal(false);
                    }}
                    className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={revSearch}
                    onChange={(e) => setRevSearch(e.target.value)}
                    placeholder={t("reports.revSearchPlaceholder")}
                    className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {revSearch && (
                    <button
                      type="button"
                      onClick={() => setRevSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {hasAnyRevFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setRevSearch("");
                      revControls.resetAllColumnControls();
                    }}
                    className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {t("reports.reset")}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {t("reports.showingTrx", {
                    shown: displayedDetailPendapatan.length,
                    total: detailPendapatan.length,
                  })}
                </span>

                {hasAnyRevFilter && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {DETAIL_TEXT_COLS.map((col) => {
                      const f = revControls.columnFilters[col];
                      if (!f.text.trim() && !f.firstLetter) return null;
                      return (
                        <span
                          key={col}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold"
                        >
                          {revColLabels[col]}:
                          {f.firstLetter &&
                            ` ${t("reports.startsWith")} "${f.firstLetter}"`}
                          {f.firstLetter && f.text.trim() && " +"}
                          {f.text.trim() && ` "${f.text.trim()}"`}
                          <button
                            type="button"
                            onClick={() => revControls.resetColumnFilter(col)}
                            className="hover:text-red-500"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                    {revControls.sortConfig && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                        {t("reports.sortPrefix")}{" "}
                        {revColLabels[revControls.sortConfig.key]} (
                        {revControls.sortConfig.direction === "asc"
                          ? "Asc"
                          : "Desc"}
                        )
                        <button
                          type="button"
                          onClick={() => revControls.setSortConfig(null)}
                          className="hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="overflow-y-auto flex-1">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
                  <tr>
                    <th className="p-3 w-36">
                      <NumericColumnHeader
                        label={revColLabels.date}
                        colKey="date"
                        sortConfig={revControls.sortConfig}
                        onToggleSort={revControls.toggleSort}
                        align="center"
                      />
                    </th>
                    <th className="p-3">
                      <TextColumnHeader
                        label={revColLabels.description}
                        colKey="description"
                        sortConfig={revControls.sortConfig}
                        filter={revControls.columnFilters.description}
                        isOpen={revControls.openFilterCol?.key === "description"}
                        onToggleSort={revControls.toggleSort}
                        onOpenPopover={revControls.openPopover}
                      />
                    </th>
                    <th className="p-3 w-32">
                      <TextColumnHeader
                        label={revColLabels.account_code}
                        colKey="account_code"
                        sortConfig={revControls.sortConfig}
                        filter={revControls.columnFilters.account_code}
                        isOpen={
                          revControls.openFilterCol?.key === "account_code"
                        }
                        onToggleSort={revControls.toggleSort}
                        onOpenPopover={revControls.openPopover}
                        align="center"
                      />
                    </th>
                    <th className="p-3 w-40">
                      <NumericColumnHeader
                        label={revColLabels.amount}
                        colKey="amount"
                        sortConfig={revControls.sortConfig}
                        onToggleSort={revControls.toggleSort}
                        align="right"
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayedDetailPendapatan.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-8 text-center text-slate-500 dark:text-slate-400"
                      >
                        {hasAnyRevFilter
                          ? t("reports.revEmptyFiltered")
                          : t("reports.revEmpty")}
                      </td>
                    </tr>
                  ) : (
                    displayedDetailPendapatan.map((trx) => (
                      <tr
                        key={trx.id}
                        className="border-b dark:border-slate-700 hover:bg-blue-50/40 dark:hover:bg-blue-900/20"
                      >
                        <td className="p-3 text-center">
                          {formatDate(trx.journal?.date)}
                        </td>
                        <td className="p-3 font-medium">
                          {trx.journal?.description || "-"}
                          {trx.journal?.reference_no &&
                            !trx.journal.description.includes(
                              trx.journal.reference_no
                            ) && (
                              <span className="block text-[10px] text-slate-400 font-mono">
                                {trx.journal.reference_no}
                              </span>
                            )}
                        </td>
                        <td className="p-3 text-center">
                          <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
                            {trx.account_code}
                          </span>
                        </td>
                        <td className="p-3 text-right font-bold text-blue-700 dark:text-blue-400">
                          {formatSignedRp(calcDetailTrxAmount(trx, "revenue"))}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                {displayedDetailPendapatan.length > 0 && (
                  <tfoot className="bg-blue-50 dark:bg-blue-900/30 border-t-2 border-blue-200 dark:border-blue-800 sticky bottom-0">
                    <tr>
                      <td
                        colSpan={3}
                        className="p-3 text-right font-bold text-slate-700 dark:text-slate-200"
                      >
                        {t("reports.totalRevenue")}
                      </td>
                      <td className="p-3 text-right font-black text-blue-700 dark:text-blue-400">
                        {formatSignedRp(displayedRevTotal)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL HPP */}
      {showHppModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-40 p-4 backdrop-blur-sm"
          onClick={() => {
            hppControls.setOpenFilterCol(null);
            setShowHppModal(false);
          }}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                  <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />{" "}
                  {t("reports.hppModalTitle")}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={displayedDetailHPP.length === 0}
                    onClick={() => handleExportDetail("hpp", "excel")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Excel
                  </button>
                  <button
                    type="button"
                    disabled={displayedDetailHPP.length === 0}
                    onClick={() => handleExportDetail("hpp", "pdf")}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" /> PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      hppControls.setOpenFilterCol(null);
                      setShowHppModal(false);
                    }}
                    className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={hppSearch}
                    onChange={(e) => setHppSearch(e.target.value)}
                    placeholder={t("reports.hppSearchPlaceholder")}
                    className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg text-xs font-medium outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  {hppSearch && (
                    <button
                      type="button"
                      onClick={() => setHppSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {hasAnyHppFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setHppSearch("");
                      hppControls.resetAllColumnControls();
                    }}
                    className="px-3 py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {t("reports.reset")}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {t("reports.showingTrx", {
                    shown: displayedDetailHPP.length,
                    total: detailHPP.length,
                  })}
                </span>

                {hasAnyHppFilter && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {DETAIL_TEXT_COLS.map((col) => {
                      const f = hppControls.columnFilters[col];
                      if (!f.text.trim() && !f.firstLetter) return null;
                      return (
                        <span
                          key={col}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 font-semibold"
                        >
                          {hppColLabels[col]}:
                          {f.firstLetter &&
                            ` ${t("reports.startsWith")} "${f.firstLetter}"`}
                          {f.firstLetter && f.text.trim() && " +"}
                          {f.text.trim() && ` "${f.text.trim()}"`}
                          <button
                            type="button"
                            onClick={() => hppControls.resetColumnFilter(col)}
                            className="hover:text-red-500"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                    {hppControls.sortConfig && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                        {t("reports.sortPrefix")}{" "}
                        {hppColLabels[hppControls.sortConfig.key]} (
                        {hppControls.sortConfig.direction === "asc"
                          ? "Asc"
                          : "Desc"}
                        )
                        <button
                          type="button"
                          onClick={() => hppControls.setSortConfig(null)}
                          className="hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="overflow-y-auto flex-1">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-700 sticky top-0">
                  <tr>
                    <th className="p-3 w-36">
                      <NumericColumnHeader
                        label={hppColLabels.date}
                        colKey="date"
                        sortConfig={hppControls.sortConfig}
                        onToggleSort={hppControls.toggleSort}
                        align="center"
                      />
                    </th>
                    <th className="p-3">
                      <TextColumnHeader
                        label={hppColLabels.description}
                        colKey="description"
                        sortConfig={hppControls.sortConfig}
                        filter={hppControls.columnFilters.description}
                        isOpen={hppControls.openFilterCol?.key === "description"}
                        onToggleSort={hppControls.toggleSort}
                        onOpenPopover={hppControls.openPopover}
                      />
                    </th>
                    <th className="p-3 w-32">
                      <TextColumnHeader
                        label={hppColLabels.account_code}
                        colKey="account_code"
                        sortConfig={hppControls.sortConfig}
                        filter={hppControls.columnFilters.account_code}
                        isOpen={
                          hppControls.openFilterCol?.key === "account_code"
                        }
                        onToggleSort={hppControls.toggleSort}
                        onOpenPopover={hppControls.openPopover}
                        align="center"
                      />
                    </th>
                    <th className="p-3 w-40">
                      <NumericColumnHeader
                        label={hppColLabels.amount}
                        colKey="amount"
                        sortConfig={hppControls.sortConfig}
                        onToggleSort={hppControls.toggleSort}
                        align="right"
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayedDetailHPP.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-8 text-center text-slate-500 dark:text-slate-400"
                      >
                        {hasAnyHppFilter
                          ? t("reports.hppEmptyFiltered")
                          : t("reports.hppEmpty")}
                      </td>
                    </tr>
                  ) : (
                    displayedDetailHPP.map((trx) => (
                      <tr
                        key={trx.id}
                        className="border-b dark:border-slate-700 hover:bg-orange-50/40 dark:hover:bg-orange-900/20"
                      >
                        <td className="p-3 text-center">
                          {formatDate(trx.journal?.date)}
                        </td>
                        <td className="p-3 font-medium">
                          {trx.journal?.description || "-"}
                          {trx.journal?.reference_no &&
                            !trx.journal.description.includes(
                              trx.journal.reference_no
                            ) && (
                              <span className="block text-[10px] text-slate-400 font-mono">
                                {trx.journal.reference_no}
                              </span>
                            )}
                        </td>
                        <td className="p-3 text-center">
                          <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-bold border dark:border-slate-600">
                            {trx.account_code}
                          </span>
                        </td>
                        <td className="p-3 text-right font-bold text-orange-700 dark:text-orange-400">
                          {formatSignedRp(calcDetailTrxAmount(trx, "hpp"))}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                {displayedDetailHPP.length > 0 && (
                  <tfoot className="bg-orange-50 dark:bg-orange-900/30 border-t-2 border-orange-200 dark:border-orange-800 sticky bottom-0">
                    <tr>
                      <td
                        colSpan={3}
                        className="p-3 text-right font-bold text-slate-700 dark:text-slate-200"
                      >
                        {t("reports.totalCogs")}
                      </td>
                      <td className="p-3 text-right font-black text-orange-700 dark:text-orange-400">
                        {formatSignedRp(displayedHppTotal)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        </div>
      )}

      {/* POPOVER FILTER KOLOM MODAL PENDAPATAN */}
      <ColumnFilterPopover
        openFilterCol={revControls.openFilterCol}
        columnLabels={revColLabels}
        columnFilters={revControls.columnFilters}
        availableLetters={revAvailableLetters}
        sortConfig={revControls.sortConfig}
        onClose={() => revControls.setOpenFilterCol(null)}
        onExplicitSort={revControls.setExplicitSort}
        onUpdateFilter={revControls.updateColumnFilter}
        onResetColumn={revControls.resetColumnFilter}
      />

      {/* POPOVER FILTER KOLOM MODAL HPP */}
      <ColumnFilterPopover
        openFilterCol={hppControls.openFilterCol}
        columnLabels={hppColLabels}
        columnFilters={hppControls.columnFilters}
        availableLetters={hppAvailableLetters}
        sortConfig={hppControls.sortConfig}
        onClose={() => hppControls.setOpenFilterCol(null)}
        onExplicitSort={hppControls.setExplicitSort}
        onUpdateFilter={hppControls.updateColumnFilter}
        onResetColumn={hppControls.resetColumnFilter}
      />
    </div>
  );
}