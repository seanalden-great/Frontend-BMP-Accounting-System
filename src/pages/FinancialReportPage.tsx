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
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import api from "../lib/axios";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  BarChart2,
  Minimize2,
  Activity,
  Search,
  TrendingUp,
  Package,
  X,
} from "lucide-react";

type AccountBalance = {
  code: string;
  name: string;
  type: string;
  balance: number;
};

type CashFlowData = {
  operating_in: number;
  operating_out: number;
  investing_in: number;
  investing_out: number;
  financing_in: number;
  financing_out: number;
};

type ReportDetailItem = {
  id: number;
  journal_id: number;
  date: string;
  description: string;
  reference_no: string;
  account_code: string;
  account_name: string;
  debit: number;
  credit: number;
};

const formatRp = (v: number): string => {
  const num = Number(v || 0);
  const formatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
  return num < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
};

// Format akuntansi dengan tanda kurung untuk angka negatif: (Rp 1.000.000)
const formatAccountingRp = (v: number): string => {
  const num = Number(v || 0);
  const formatted = Math.round(Math.abs(num)).toLocaleString("id-ID");
  return num < 0 ? `(Rp ${formatted})` : `Rp ${formatted}`;
};

const formatDateDMY = (dateStr: string): string => {
  if (!dateStr) return "-";
  const datePart = dateStr.split("T")[0];
  const parts = datePart.split("-");
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return dateStr;
};

export default function FinancialReportPage() {
  const { t } = useLanguage();
  const location = useLocation();
  const queryType = new URLSearchParams(location.search).get("type");

  const isBalanceSheet =
    location.pathname.includes("balance-sheet") ||
    queryType === "balance-sheet";
  const isCashFlow =
    location.pathname.includes("cash-flow") || queryType === "cash-flow";
  const isProfitLoss = !isBalanceSheet && !isCashFlow;

  const [accounts, setAccounts] = useState<AccountBalance[]>([]);
  const [netProfit, setNetProfit] = useState<number>(0);
  const [cashFlowData, setCashFlowData] = useState<CashFlowData>({
    operating_in: 0,
    operating_out: 0,
    investing_in: 0,
    investing_out: 0,
    financing_in: 0,
    financing_out: 0,
  });
  const [detailPendapatan, setDetailPendapatan] = useState<ReportDetailItem[]>(
    []
  );
  const [detailHPP, setDetailHPP] = useState<ReportDetailItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // State Modal Detail Rincian Pendapatan & HPP
  const [showModalPendapatan, setShowModalPendapatan] = useState(false);
  const [showModalHPP, setShowModalHPP] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      setIsLoading(true);
      setHasError(false);
      try {
        const res = await api.get("/reports");
        setAccounts(res.data.data || []);
        setNetProfit(Number(res.data.net_profit || 0));
        setCashFlowData(
          res.data.cash_flow || {
            operating_in: 0,
            operating_out: 0,
            investing_in: 0,
            investing_out: 0,
            financing_in: 0,
            financing_out: 0,
          }
        );
        setDetailPendapatan(res.data.detail_pendapatan || []);
        setDetailHPP(res.data.detail_hpp || []);
      } catch (error) {
        console.error("Gagal mengambil laporan:", error);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReport();
  }, [location.pathname, location.search]);

  // Pengelompokan Akun Laba Rugi & Neraca (tetap mengikuti nilai `type` dari backend)
  const revenues = accounts.filter((a) => a.type === "Pendapatan");
  const cogs = accounts.filter((a) => a.type === "HPP");
  const expenses = accounts.filter((a) => a.type === "Beban");

  const assets = accounts.filter((a) => a.type === "Harta");
  const liabilities = accounts.filter((a) => a.type === "Kewajiban");
  const equities = accounts.filter((a) => a.type === "Modal");

  const totalRevenues = revenues.reduce((s, a) => s + Number(a.balance || 0), 0);
  const totalCogs = cogs.reduce((s, a) => s + Number(a.balance || 0), 0);
  const totalExpenses = expenses.reduce((s, a) => s + Number(a.balance || 0), 0);
  const grossProfit = totalRevenues - totalCogs;

  const totalAssets = assets.reduce((s, a) => s + Number(a.balance || 0), 0);
  const totalLiabilities = liabilities.reduce(
    (s, a) => s + Number(a.balance || 0),
    0
  );
  const totalEquities = equities.reduce((s, a) => s + Number(a.balance || 0), 0);
  const liabilitiesAndEquity = totalLiabilities + totalEquities + netProfit;
  const isBalanced = Math.abs(totalAssets - liabilitiesAndEquity) < 0.01;

  // Kalkulasi Arus Kas (Cash Flow)
  const netOperating =
    Number(cashFlowData.operating_in || 0) -
    Number(cashFlowData.operating_out || 0);
  const netInvesting =
    Number(cashFlowData.investing_in || 0) -
    Number(cashFlowData.investing_out || 0);
  const netFinancing =
    Number(cashFlowData.financing_in || 0) -
    Number(cashFlowData.financing_out || 0);
  const netCashIncrease = netOperating + netInvesting + netFinancing;

  if (isLoading) {
    return (
      <div className="p-10 text-center text-slate-500 animate-pulse">
        {t("report.loading")}
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-xl">
        {t("report.errLoad")}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            {isProfitLoss && (
              <>
                <BarChart2 className="text-blue-600 w-8 h-8" />{" "}
                {t("report.profitLossTitle")}
              </>
            )}
            {isBalanceSheet && (
              <>
                <Minimize2 className="text-emerald-600 w-8 h-8" />{" "}
                {t("report.balanceSheetTitle")}
              </>
            )}
            {isCashFlow && (
              <>
                <Activity className="text-purple-600 w-8 h-8" />{" "}
                {t("report.cashFlowTitle")}
              </>
            )}
          </h1>
          <p className="text-slate-500 mt-1">PT Berlian Mandiri Perkasa</p>
        </div>
      </div>

      {/* ==============================
          1. TAMPILAN LABA RUGI
         ============================== */}
      {isProfitLoss && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
          <div className="space-y-6">
            {/* PENDAPATAN */}
            <div>
              <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
                {t("report.revenue")}
              </h3>
              {revenues.map((a) => (
                <div
                  key={a.code}
                  className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
                >
                  <span className="text-slate-600">
                    [{a.code}] {a.name}
                  </span>
                  <span className="font-medium text-slate-800">
                    {formatRp(a.balance)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
                <div className="flex items-center gap-2 text-slate-800">
                  <span>{t("report.totalRevenue")}</span>
                  <button
                    type="button"
                    onClick={() => setShowModalPendapatan(true)}
                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
                  >
                    <Search className="w-3 h-3" /> {t("report.detailBtn")}
                  </button>
                </div>
                <span className="text-blue-700">{formatRp(totalRevenues)}</span>
              </div>
            </div>

            {/* HPP */}
            <div>
              <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
                {t("report.cogs")}
              </h3>
              {cogs.map((a) => (
                <div
                  key={a.code}
                  className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
                >
                  <span className="text-slate-600">
                    [{a.code}] {a.name}
                  </span>
                  <span className="font-medium text-slate-800">
                    {formatRp(a.balance)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
                <div className="flex items-center gap-2 text-slate-800">
                  <span>{t("report.totalCogs")}</span>
                  <button
                    type="button"
                    onClick={() => setShowModalHPP(true)}
                    className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded hover:bg-orange-200 flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
                  >
                    <Search className="w-3 h-3" /> {t("report.detailBtn")}
                  </button>
                </div>
                <span className="text-orange-700">{formatRp(totalCogs)}</span>
              </div>
            </div>

            <div className="flex justify-between py-3 border-y-2 border-slate-800 font-bold text-lg text-slate-800">
              <span>{t("report.grossProfit")}</span>
              <span>{formatRp(grossProfit)}</span>
            </div>

            {/* BEBAN OPERASIONAL */}
            <div>
              <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
                {t("report.operatingExpenses")}
              </h3>
              {expenses.map((a) => (
                <div
                  key={a.code}
                  className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
                >
                  <span className="text-slate-600">
                    [{a.code}] {a.name}
                  </span>
                  <span className="font-medium text-slate-800">
                    {formatRp(a.balance)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between py-2 mt-2 font-bold bg-slate-50 px-3 rounded">
                <span className="text-slate-800">
                  {t("report.totalExpenses")}
                </span>
                <span className="text-red-700">{formatRp(totalExpenses)}</span>
              </div>
            </div>

            {/* LABA BERSIH */}
            <div
              className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl ${
                netProfit >= 0
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              <span>{t("report.netProfitLoss")}</span>
              <span>{formatRp(netProfit)}</span>
            </div>
          </div>
        </div>
      )}

      {/* ==============================
          2. TAMPILAN NERACA KEUANGAN
         ============================== */}
      {isBalanceSheet && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
          {/* KOLOM AKTIVA (HARTA) */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4 flex items-center gap-2">
              {t("report.assetsHeading")}
            </h3>
            <div className="flex-1 space-y-2 mb-6">
              {assets.map((a) => (
                <div
                  key={a.code}
                  className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
                >
                  <span className="text-slate-600">
                    [{a.code}] {a.name}
                  </span>
                  <span className="font-medium text-slate-800">
                    {formatAccountingRp(a.balance)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-auto text-slate-800">
              <span>{t("report.totalAssets")}</span>
              <span className="text-emerald-700">{formatRp(totalAssets)}</span>
            </div>
          </div>

          {/* KOLOM PASIVA (KEWAJIBAN & MODAL) */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <h3 className="font-black text-xl text-slate-800 border-b-2 border-slate-800 pb-3 mb-4">
              {t("report.liabilitiesEquityHeading")}
            </h3>
            <div className="flex-1 space-y-6">
              <div>
                <h4 className="font-bold text-slate-700 mb-2 border-b border-slate-200 pb-1">
                  {t("report.liabilities")}
                </h4>
                {liabilities.map((a) => (
                  <div
                    key={a.code}
                    className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-slate-600">
                      [{a.code}] {a.name}
                    </span>
                    <span className="font-medium text-slate-800">
                      {formatRp(a.balance)}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-bold text-slate-700 mb-2 border-b border-slate-200 pb-1">
                  {t("report.equity")}
                </h4>
                {equities.map((a) => (
                  <div
                    key={a.code}
                    className="flex justify-between py-1.5 text-sm hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-slate-600">
                      [{a.code}] {a.name}
                    </span>
                    <span className="font-medium text-slate-800">
                      {formatRp(a.balance)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between py-1.5 text-sm mt-2 font-bold text-blue-700">
                  <span>{t("report.currentYearEarnings")}</span>
                  <span>{formatRp(netProfit)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between py-4 border-t-2 border-slate-800 font-black text-lg bg-slate-50 px-3 rounded-b mt-6 text-slate-800">
              <span>{t("report.totalLiabilitiesEquity")}</span>
              <span
                className={isBalanced ? "text-emerald-700" : "text-red-600"}
                title={!isBalanced ? t("report.unbalancedTooltip") : undefined}
              >
                {formatRp(liabilitiesAndEquity)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ==============================
          3. TAMPILAN ARUS KAS (CASH FLOW)
         ============================== */}
      {isCashFlow && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
          <div className="space-y-6">
            {/* AKTIVITAS OPERASI */}
            <div>
              <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
                {t("report.cfOperatingTitle")}
              </h3>
              <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
                <span className="text-slate-600 font-medium">
                  {t("report.cfOperatingIn")}
                </span>
                <span className="font-bold text-blue-700">
                  {formatRp(cashFlowData.operating_in)}
                </span>
              </div>
              <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
                <span className="text-slate-600 font-medium">
                  {t("report.cfOperatingOut")}
                </span>
                <span className="font-bold text-red-600">
                  ({formatRp(cashFlowData.operating_out)})
                </span>
              </div>
              <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
                <span>{t("report.cfNetOperating")}</span>
                <span
                  className={
                    netOperating >= 0 ? "text-blue-700" : "text-red-700"
                  }
                >
                  {formatAccountingRp(netOperating)}
                </span>
              </div>
            </div>

            {/* AKTIVITAS INVESTASI */}
            <div>
              <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
                {t("report.cfInvestingTitle")}
              </h3>
              <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
                <span className="text-slate-600 font-medium">
                  {t("report.cfInvestingIn")}
                </span>
                <span className="font-bold text-blue-700">
                  {formatRp(cashFlowData.investing_in)}
                </span>
              </div>
              <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
                <span className="text-slate-600 font-medium">
                  {t("report.cfInvestingOut")}
                </span>
                <span className="font-bold text-red-600">
                  ({formatRp(cashFlowData.investing_out)})
                </span>
              </div>
              <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
                <span>{t("report.cfNetInvesting")}</span>
                <span
                  className={
                    netInvesting >= 0 ? "text-blue-700" : "text-red-700"
                  }
                >
                  {formatAccountingRp(netInvesting)}
                </span>
              </div>
            </div>

            {/* AKTIVITAS PENDANAAN */}
            <div>
              <h3 className="font-bold text-lg text-slate-800 border-b border-slate-200 pb-2 mb-3">
                {t("report.cfFinancingTitle")}
              </h3>
              <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
                <span className="text-slate-600 font-medium">
                  {t("report.cfFinancingIn")}
                </span>
                <span className="font-bold text-blue-700">
                  {formatRp(cashFlowData.financing_in)}
                </span>
              </div>
              <div className="flex justify-between py-2 text-sm hover:bg-slate-50 transition-colors">
                <span className="text-slate-600 font-medium">
                  {t("report.cfFinancingOut")}
                </span>
                <span className="font-bold text-red-600">
                  ({formatRp(cashFlowData.financing_out)})
                </span>
              </div>
              <div className="flex justify-between py-3 mt-2 font-bold bg-slate-50 px-3 rounded border border-slate-200 text-slate-800">
                <span>{t("report.cfNetFinancing")}</span>
                <span
                  className={
                    netFinancing >= 0 ? "text-blue-700" : "text-red-700"
                  }
                >
                  {formatAccountingRp(netFinancing)}
                </span>
              </div>
            </div>

            {/* TOTAL KENAIKAN / PENURUNAN KAS */}
            <div
              className={`flex justify-between py-4 rounded-lg px-4 font-black text-xl border shadow-sm ${
                netCashIncrease >= 0
                  ? "bg-purple-100 text-purple-900 border-purple-200"
                  : "bg-red-100 text-red-900 border-red-200"
              }`}
            >
              <span>{t("report.cfNetIncrease")}</span>
              <span>{formatAccountingRp(netCashIncrease)}</span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL PENDAPATAN (REVENUE) */}
      {showModalPendapatan && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModalPendapatan(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />{" "}
                {t("report.modalRevenueTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModalPendapatan(false)}
                className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-0 overflow-y-auto custom-scrollbar flex-1">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100/90 sticky top-0 shadow-sm backdrop-blur-sm text-slate-800">
                  <tr>
                    <th className="p-3 border-b border-slate-200 text-center w-32">
                      {t("report.colDate")}
                    </th>
                    <th className="p-3 border-b border-slate-200">
                      {t("report.colSettledDesc")}
                    </th>
                    <th className="p-3 border-b border-slate-200 text-center w-28">
                      {t("report.colAccountNo")}
                    </th>
                    <th className="p-3 border-b border-slate-200 text-right w-36">
                      {t("report.colRecognizedAmount")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {detailPendapatan.length > 0 ? (
                    detailPendapatan.map((trx) => (
                      <tr
                        key={trx.id}
                        className="border-b border-slate-100 hover:bg-blue-50/50 transition-colors"
                      >
                        <td className="p-3 text-center text-slate-800 whitespace-nowrap">
                          {formatDateDMY(trx.date)}
                        </td>
                        <td className="p-3 font-medium text-slate-700">
                          {trx.description}
                          {trx.reference_no &&
                            !trx.description.includes(trx.reference_no) && (
                              <span className="block text-[10px] text-slate-400 font-mono">
                                {trx.reference_no}
                              </span>
                            )}
                        </td>
                        <td className="p-3 text-center">
                          <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border border-slate-200">
                            {trx.account_code}
                          </span>
                        </td>
                        <td className="p-3 text-right font-bold text-blue-700 whitespace-nowrap">
                          {formatRp(
                            Math.abs(
                              Number(trx.credit || 0) - Number(trx.debit || 0)
                            )
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-8 text-center text-slate-500 font-medium"
                      >
                        {t("report.emptyRevenueDetail")}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL HARGA POKOK PENJUALAN (HPP) */}
      {showModalHPP && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModalHPP(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />{" "}
                {t("report.modalCogsTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModalHPP(false)}
                className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-0 overflow-y-auto custom-scrollbar flex-1">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100/90 sticky top-0 shadow-sm backdrop-blur-sm text-slate-800">
                  <tr>
                    <th className="p-3 border-b border-slate-200 text-center w-32">
                      {t("report.colDate")}
                    </th>
                    <th className="p-3 border-b border-slate-200">
                      {t("report.colDeliveryDesc")}
                    </th>
                    <th className="p-3 border-b border-slate-200 text-center w-28">
                      {t("report.colAccountNo")}
                    </th>
                    <th className="p-3 border-b border-slate-200 text-right w-36">
                      {t("report.colCogsExpense")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {detailHPP.length > 0 ? (
                    detailHPP.map((trx) => (
                      <tr
                        key={trx.id}
                        className="border-b border-slate-100 hover:bg-orange-50/50 transition-colors"
                      >
                        <td className="p-3 text-center text-slate-800 whitespace-nowrap">
                          {formatDateDMY(trx.date)}
                        </td>
                        <td className="p-3 font-medium text-slate-700">
                          {trx.description}
                          {trx.reference_no &&
                            !trx.description.includes(trx.reference_no) && (
                              <span className="block text-[10px] text-slate-400 font-mono">
                                {trx.reference_no}
                              </span>
                            )}
                        </td>
                        <td className="p-3 text-center">
                          <span className="px-2 py-1 bg-slate-100 rounded text-xs font-bold text-slate-600 border border-slate-200">
                            {trx.account_code}
                          </span>
                        </td>
                        <td className="p-3 text-right font-bold text-orange-700 whitespace-nowrap">
                          {formatRp(
                            Math.abs(
                              Number(trx.debit || 0) - Number(trx.credit || 0)
                            )
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-8 text-center text-slate-500 font-medium"
                      >
                        {t("report.emptyCogsDetail")}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}