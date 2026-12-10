// // src/pages/SalesOverviewPage.tsx
// import { useEffect, useState } from "react";
// import { BarChart2, Award, TrendingUp, Cpu, Box } from "lucide-react";

// type TopProduct = {
//   product_sku: string;
//   product_name: string;
//   total_qty: number;
//   total_revenue: number;
// };

// type Prediction = {
//   product: string;
//   history: { month: string; qty: number }[];
//   next_month_prediction: number;
//   trend: string;
// };

// type SaleRow = {
//   id: number;
//   date: string;
//   reference_no: string;
//   notes: string;
//   contact?: { name: string };
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesOverviewPage() {
//   const [sales, setSales] = useState<SaleRow[]>([]);
//   const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
//   const [predictions, setPredictions] = useState<Prediction | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     fetch(`${API_BASE}/sales/overview`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then((r) => r.json())
//       .then((json) => {
//         setSales(json.sales || []);
//         setTopProducts(json.topProducts || []);
//         setPredictions(json.predictions || null);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const trendColorClass = (trend: string) => {
//     if (trend.includes("Meningkat") || trend.includes("Naik")) return "text-green-400";
//     if (trend.includes("Menurun") || trend.includes("Turun")) return "text-red-400";
//     return "text-amber-400";
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//         <BarChart2 className="w-7 h-7 text-indigo-600" /> Analitik &amp; Overview Penjualan
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Top 5 Produk Terlaris */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//           <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 uppercase flex items-center gap-2 text-sm">
//             <Award className="w-4 h-4 text-amber-500" /> Top 5 Produk Terlaris (All Time)
//           </div>
//           <table className="w-full text-left text-sm">
//             <thead className="bg-slate-100 border-b border-slate-200 text-slate-700">
//               <tr>
//                 <th className="p-3">Produk</th>
//                 <th className="p-3 text-center">Total Unit Terjual</th>
//                 <th className="p-3 text-right">Penghasilan (Omzet)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={3} className="p-5 text-center text-slate-400 animate-pulse">
//                     Memuat data...
//                   </td>
//                 </tr>
//               ) : topProducts.length > 0 ? (
//                 topProducts.map((top) => (
//                   <tr key={top.product_sku} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-3 font-semibold text-indigo-700">
//                       {top.product_name || top.product_sku}
//                     </td>
//                     <td className="p-3 text-center font-bold text-slate-800">
//                       {top.total_qty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="p-3 text-right font-medium text-slate-600">
//                       {formatRp(top.total_revenue)}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={3} className="p-5 text-center text-slate-400">
//                     Belum ada data penjualan tercatat.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Kartu Prediksi Mesin (Linear Regression) */}
//         <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-xl shadow-md border border-slate-800 p-7 text-white flex flex-col justify-center relative overflow-hidden">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20 pointer-events-none" />

//           <div className="flex items-center gap-2 mb-5 text-indigo-300 relative z-10">
//             <Cpu className="w-5 h-5" />
//             <span className="font-bold tracking-widest text-xs uppercase">
//               Sistem AI Forecasting (Linear Regression)
//             </span>
//           </div>

//           {predictions ? (
//             <>
//               <p className="text-slate-300 text-sm mb-2 relative z-10">
//                 Prediksi pesanan di bulan depan untuk produk andalan <b>{predictions.product}</b>:
//               </p>
//               <h2 className="text-5xl font-extrabold text-white mb-2 relative z-10 drop-shadow-md">
//                 {predictions.next_month_prediction}{" "}
//                 <span className="text-lg font-normal text-indigo-300">Unit</span>
//               </h2>
//               <p className={`text-sm font-bold relative z-10 ${trendColorClass(predictions.trend)}`}>
//                 Trend Penjualan: {predictions.trend}
//               </p>

//               <div className="mt-6 pt-4 border-t border-slate-700 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
//                 {predictions.history.map((hist) => (
//                   <div
//                     key={hist.month}
//                     className="bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-lg text-center shrink-0"
//                   >
//                     <div className="text-slate-400 mb-1 font-medium">{hist.month}</div>
//                     <div className="font-bold text-white text-sm">{hist.qty}</div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p className="text-slate-400 italic relative z-10">
//               Data histori (6 bulan terakhir) belum cukup untuk mengaktifkan modul prediksi sistem.
//             </p>
//           )}
//         </div>
//       </div>

//       {/* Riwayat Transaksi & Pelacakan Alur Stok */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-6">
//         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex items-center gap-2 text-sm">
//           <Box className="w-4 h-4" /> Pelacakan Histori &amp; Alur Keluar Stok (Sistem FIFO)
//         </div>
//         <div className="overflow-x-auto max-h-96">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white sticky top-0 shadow-sm z-10 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 text-slate-700">Tanggal</th>
//                 <th className="p-4 w-36 text-slate-700">No. Dokumen</th>
//                 <th className="p-4 w-48 text-slate-700">Pelanggan (Customer)</th>
//                 <th className="p-4 font-bold text-slate-600">Alur Pengambilan Gudang (Jejak FIFO)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sales.length > 0 ? (
//                 sales.map((sale) => {
//                   const cleanNotes = (sale.notes || "").replace(/\[No\. SJ:.*?\]/g, "").trim();
//                   return (
//                     <tr key={sale.id} className="border-b border-slate-100 hover:bg-slate-50">
//                       <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
//                         {new Date(sale.date).toLocaleDateString("id-ID", {
//                           day: "2-digit",
//                           month: "short",
//                           year: "numeric",
//                         })}
//                       </td>
//                       <td className="p-4 font-bold text-indigo-700">
//                         {sale.reference_no || `SO #${sale.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-slate-800">{sale.contact?.name || "-"}</td>
//                       <td className="p-4 text-xs font-mono text-slate-600 leading-relaxed whitespace-pre-wrap">
//                         {cleanNotes || "Barang masih dalam pesanan (Belum ada pergerakan stok)"}
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-8 text-center text-slate-400">
//                     Belum ada riwayat transaksi penjualan.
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

// src/pages/SalesOverviewPage.tsx
// import { useEffect, useState } from "react";
// import { BarChart2, Award, TrendingUp, Cpu, Box } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type TopProduct = {
//   product_sku: string;
//   product_name: string;
//   total_qty: number;
//   total_revenue: number;
// };

// type Prediction = {
//   product: string;
//   history: { month: string; qty: number }[];
//   next_month_prediction: number;
//   trend: string;
// };

// type SaleRow = {
//   id: number;
//   date: string;
//   reference_no: string;
//   notes: string;
//   contact?: { name: string };
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesOverviewPage() {
//   const { locale, t } = useLanguage();
//   const [sales, setSales] = useState<SaleRow[]>([]);
//   const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
//   const [predictions, setPredictions] = useState<Prediction | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     fetch(`${API_BASE}/sales/overview`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then((r) => r.json())
//       .then((json) => {
//         setSales(json.sales || []);
//         setTopProducts(json.topProducts || []);
//         setPredictions(json.predictions || null);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const trendColorClass = (trend: string) => {
//     if (trend.includes("Meningkat") || trend.includes("Naik")) return "text-green-400";
//     if (trend.includes("Menurun") || trend.includes("Turun")) return "text-red-400";
//     return "text-amber-400";
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//         <BarChart2 className="w-7 h-7 text-indigo-600" /> {t("salesOverview.title")}
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Top 5 Produk Terlaris */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//           <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 uppercase flex items-center gap-2 text-sm">
//             <Award className="w-4 h-4 text-amber-500" /> {t("salesOverview.topProductsTitle")}
//           </div>
//           <table className="w-full text-left text-sm">
//             <thead className="bg-slate-100 border-b border-slate-200 text-slate-700">
//               <tr>
//                 <th className="p-3">{t("salesOverview.colProduct")}</th>
//                 <th className="p-3 text-center">{t("salesOverview.colTotalSold")}</th>
//                 <th className="p-3 text-right">{t("salesOverview.colRevenue")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={3} className="p-5 text-center text-slate-400 animate-pulse">
//                     {t("salesOverview.loading")}
//                   </td>
//                 </tr>
//               ) : topProducts.length > 0 ? (
//                 topProducts.map((top) => (
//                   <tr key={top.product_sku} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-3 font-semibold text-indigo-700">
//                       {top.product_name || top.product_sku}
//                     </td>
//                     <td className="p-3 text-center font-bold text-slate-800">
//                       {top.total_qty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="p-3 text-right font-medium text-slate-600">
//                       {formatRp(top.total_revenue)}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={3} className="p-5 text-center text-slate-400">
//                     {t("salesOverview.noSalesData")}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Kartu Prediksi Mesin (Linear Regression) */}
//         <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-xl shadow-md border border-slate-800 p-7 text-white flex flex-col justify-center relative overflow-hidden">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20 pointer-events-none" />

//           <div className="flex items-center gap-2 mb-5 text-indigo-300 relative z-10">
//             <Cpu className="w-5 h-5" />
//             <span className="font-bold tracking-widest text-xs uppercase">
//               {t("salesOverview.aiBadge")}
//             </span>
//           </div>

//           {predictions ? (
//             <>
//               <p className="text-slate-300 text-sm mb-2 relative z-10">
//                 {t("salesOverview.aiDesc")} <b>{predictions.product}</b>:
//               </p>
//               <h2 className="text-5xl font-extrabold text-white mb-2 relative z-10 drop-shadow-md">
//                 {predictions.next_month_prediction}{" "}
//                 <span className="text-lg font-normal text-indigo-300">
//                   {t("salesOverview.unit")}
//                 </span>
//               </h2>
//               <p className={`text-sm font-bold relative z-10 ${trendColorClass(predictions.trend)}`}>
//                 {t("salesOverview.trendLabel")} {predictions.trend}
//               </p>

//               <div className="mt-6 pt-4 border-t border-slate-700 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
//                 {predictions.history.map((hist) => (
//                   <div
//                     key={hist.month}
//                     className="bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-lg text-center shrink-0"
//                   >
//                     <div className="text-slate-400 mb-1 font-medium">{hist.month}</div>
//                     <div className="font-bold text-white text-sm">{hist.qty}</div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p className="text-slate-400 italic relative z-10">
//               {t("salesOverview.noHistory")}
//             </p>
//           )}
//         </div>
//       </div>

//       {/* Riwayat Transaksi & Pelacakan Alur Stok */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-6">
//         <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex items-center gap-2 text-sm">
//           <Box className="w-4 h-4" /> {t("salesOverview.fifoTitle")}
//         </div>
//         <div className="overflow-x-auto max-h-96">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white sticky top-0 shadow-sm z-10 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 text-slate-700">{t("salesOverview.colDate")}</th>
//                 <th className="p-4 w-36 text-slate-700">{t("salesOverview.colDocNo")}</th>
//                 <th className="p-4 w-48 text-slate-700">{t("salesOverview.colCustomer")}</th>
//                 <th className="p-4 font-bold text-slate-600">{t("salesOverview.colFifoTrail")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sales.length > 0 ? (
//                 sales.map((sale) => {
//                   const cleanNotes = (sale.notes || "").replace(/\[No\. SJ:.*?\]/g, "").trim();
//                   return (
//                     <tr key={sale.id} className="border-b border-slate-100 hover:bg-slate-50">
//                       <td className="p-4 whitespace-nowrap text-slate-500 font-medium">
//                         {new Date(sale.date).toLocaleDateString(
//                           locale === "id" ? "id-ID" : "en-GB",
//                           { day: "2-digit", month: "short", year: "numeric" }
//                         )}
//                       </td>
//                       <td className="p-4 font-bold text-indigo-700">
//                         {sale.reference_no || `SO #${sale.id}`}
//                       </td>
//                       <td className="p-4 font-bold text-slate-800">{sale.contact?.name || "-"}</td>
//                       <td className="p-4 text-xs font-mono text-slate-600 leading-relaxed whitespace-pre-wrap">
//                         {cleanNotes || t("salesOverview.noStockMovement")}
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-8 text-center text-slate-400">
//                     {t("salesOverview.noTxHistory")}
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

// src/pages/sales/SalesOverviewPage.tsx
// import { useEffect, useState } from "react";
// import { BarChart2, Award, Cpu, TrendingUp, Box } from "lucide-react";
// import api from "../lib/api";

// type TopProduct = {
//   product_sku: string;
//   total_qty: number;
//   total_revenue: number;
//   product?: { name: string };
// };
// type Prediction = {
//   product: string;
//   next_month_prediction: number;
//   trend: string;
//   history: { month: string; qty: number }[];
// };
// type SaleRow = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   notes?: string;
//   contact?: { name: string };
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function SalesOverviewPage() {
//   const [sales, setSales] = useState<SaleRow[]>([]);
//   const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
//   const [predictions, setPredictions] = useState<Prediction | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.get("/sales/overview").then((res) => {
//       const d = res.data?.data;
//       setSales(d?.sales ?? []);
//       setTopProducts(d?.topProducts ?? []);
//       setPredictions(d?.predictions ?? null);
//     }).finally(() => setLoading(false));
//   }, []);

//   if (loading) return <div className="p-10 text-center text-slate-500">Memuat analitik penjualan...</div>;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <h1 className="text-3xl font-bold flex items-center gap-3">
//         <BarChart2 className="w-7 h-7 text-indigo-600" /> Analitik & Overview Penjualan
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//           <div className="p-4 border-b bg-slate-50 font-bold text-slate-700 uppercase flex items-center gap-2 text-sm">
//             <Award className="w-4 h-4 text-amber-500" /> Top 5 Produk Terlaris (All Time)
//           </div>
//           <table className="w-full text-left text-sm">
//             <thead className="bg-slate-100 border-b text-slate-700">
//               <tr>
//                 <th className="p-3">Produk</th>
//                 <th className="p-3 text-center">Total Unit Terjual</th>
//                 <th className="p-3 text-right">Penghasilan (Omzet)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {topProducts.length === 0 ? (
//                 <tr><td colSpan={3} className="p-5 text-center text-slate-400">Belum ada data penjualan.</td></tr>
//               ) : (
//                 topProducts.map((top) => (
//                   <tr key={top.product_sku} className="border-b hover:bg-slate-50">
//                     <td className="p-3 font-semibold text-indigo-700">{top.product?.name || top.product_sku}</td>
//                     <td className="p-3 text-center font-bold">{Number(top.total_qty).toLocaleString("id-ID")}</td>
//                     <td className="p-3 text-right text-slate-600">{formatRp(Number(top.total_revenue))}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-xl shadow-md p-7 text-white flex flex-col justify-center relative overflow-hidden">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20" />
//           <div className="flex items-center gap-2 mb-5 text-indigo-300 relative z-10">
//             <Cpu className="w-5 h-5" />
//             <span className="font-bold tracking-widest text-xs uppercase">Sistem AI Forecasting (Linear Regression)</span>
//           </div>
//           {predictions ? (
//             <>
//               <p className="text-slate-300 text-sm mb-2 relative z-10">
//                 Prediksi pesanan bulan depan untuk produk andalan <b>{predictions.product}</b>:
//               </p>
//               <h2 className="text-5xl font-extrabold mb-2 relative z-10">
//                 {predictions.next_month_prediction} <span className="text-lg font-normal text-indigo-300">Unit</span>
//               </h2>
//               <p className="text-sm font-bold text-amber-300 relative z-10">Trend Penjualan: {predictions.trend}</p>
//               <div className="mt-6 pt-4 border-t border-slate-700 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
//                 {predictions.history.map((h, i) => (
//                   <div key={i} className="bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-lg text-center shrink-0">
//                     <div className="text-slate-400 mb-1">{h.month}</div>
//                     <div className="font-bold text-sm">{h.qty}</div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p className="text-slate-400 italic relative z-10">Data histori 6 bulan terakhir belum cukup untuk prediksi.</p>
//           )}
//         </div>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b bg-slate-50 font-bold text-slate-700 flex items-center gap-2">
//           <Box className="w-4 h-4" /> Pelacakan Histori & Alur Keluar Stok (Sistem FIFO)
//         </div>
//         <div className="overflow-x-auto max-h-96">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white sticky top-0 shadow-sm border-b">
//               <tr>
//                 <th className="p-4 w-32">Tanggal</th>
//                 <th className="p-4 w-36">No. Dokumen</th>
//                 <th className="p-4 w-48">Pelanggan</th>
//                 <th className="p-4">Alur Pengambilan Gudang (Jejak FIFO)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sales.map((s) => (
//                 <tr key={s.id} className="border-b hover:bg-slate-50">
//                   <td className="p-4 whitespace-nowrap text-slate-500">{new Date(s.date).toLocaleDateString("id-ID")}</td>
//                   <td className="p-4 font-bold text-indigo-700">{s.reference_no || `SO #${s.id}`}</td>
//                   <td className="p-4 font-bold">{s.contact?.name || "-"}</td>
//                   <td className="p-4 text-xs font-mono text-slate-600 whitespace-pre-wrap">
//                     {s.notes ? s.notes.replace(/\[No\. SJ:.*?\]/g, "").trim() : "Barang masih dalam pesanan"}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/sales/SalesOverviewPage.tsx
// import { useEffect, useState } from "react";
// import { BarChart2, Award, Cpu, TrendingUp, Box } from "lucide-react";
// import api from "../lib/api";

// type TopProduct = {
//   product_sku: string;
//   total_qty: number;
//   total_revenue: number;
//   product?: { name: string };
// };
// type Prediction = {
//   product: string;
//   next_month_prediction: number;
//   trend: string;
//   history: { month: string; qty: number }[];
// };
// type SaleRow = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   notes?: string;
//   contact?: { name: string };
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function SalesOverviewPage() {
//   const [sales, setSales] = useState<SaleRow[]>([]);
//   const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
//   const [predictions, setPredictions] = useState<Prediction | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get("/sales/overview")
//       .then((res) => {
//         const d = res.data?.data;
//         setSales(d?.sales ?? []);
//         setTopProducts(d?.topProducts ?? []);
//         setPredictions(d?.predictions ?? null);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-72 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//         <BarChart2 className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//         Analitik &amp; Overview Penjualan
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* TOP 5 PRODUK */}
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//           <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 uppercase flex items-center gap-2 text-sm">
//             <Award className="w-4 h-4 text-amber-500" /> Top 5 Produk Terlaris
//             (All Time)
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
//                 <tr>
//                   <th className="p-3">Produk</th>
//                   <th className="p-3 text-center">Total Unit Terjual</th>
//                   <th className="p-3 text-right">Penghasilan (Omzet)</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {topProducts.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={3}
//                       className="p-5 text-center text-slate-400 dark:text-slate-500"
//                     >
//                       Belum ada data penjualan.
//                     </td>
//                   </tr>
//                 ) : (
//                   topProducts.map((top) => (
//                     <tr
//                       key={top.product_sku}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-3 font-semibold text-indigo-700 dark:text-indigo-400">
//                         {top.product?.name || top.product_sku}
//                       </td>
//                       <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
//                         {Number(top.total_qty).toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                         {formatRp(Number(top.total_revenue))}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* AI FORECASTING CARD */}
//         <div className="bg-gradient-to-br from-slate-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 rounded-xl shadow-md border border-slate-800 dark:border-slate-700 p-7 text-white flex flex-col justify-center relative overflow-hidden transition-colors">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20 dark:text-indigo-400/10" />
//           <div className="flex items-center gap-2 mb-5 text-indigo-300 dark:text-indigo-400 relative z-10">
//             <Cpu className="w-5 h-5" />
//             <span className="font-bold tracking-widest text-xs uppercase">
//               Sistem AI Forecasting (Linear Regression)
//             </span>
//           </div>
//           {predictions ? (
//             <>
//               <p className="text-slate-300 text-sm mb-2 relative z-10">
//                 Prediksi pesanan bulan depan untuk produk andalan{" "}
//                 <b>{predictions.product}</b>:
//               </p>
//               <h2 className="text-5xl font-extrabold mb-2 relative z-10">
//                 {predictions.next_month_prediction}{" "}
//                 <span className="text-lg font-normal text-indigo-300 dark:text-indigo-400">
//                   Unit
//                 </span>
//               </h2>
//               <p className="text-sm font-bold text-amber-300 relative z-10">
//                 Trend Penjualan: {predictions.trend}
//               </p>
//               <div className="mt-6 pt-4 border-t border-slate-700 dark:border-slate-600 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
//                 {predictions.history.map((h, i) => (
//                   <div
//                     key={i}
//                     className="bg-slate-800/80 dark:bg-slate-900/60 border border-slate-700 dark:border-slate-600 px-3 py-2 rounded-lg text-center shrink-0"
//                   >
//                     <div className="text-slate-400 mb-1">{h.month}</div>
//                     <div className="font-bold text-sm">{h.qty}</div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p className="text-slate-400 italic relative z-10">
//               Data histori 6 bulan terakhir belum cukup untuk prediksi.
//             </p>
//           )}
//         </div>
//       </div>

//       {/* PELACAKAN HISTORI FIFO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//           <Box className="w-4 h-4" /> Pelacakan Histori &amp; Alur Keluar Stok
//           (Sistem FIFO)
//         </div>
//         <div className="overflow-x-auto max-h-96">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800 sticky top-0 shadow-sm border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32">Tanggal</th>
//                 <th className="p-4 w-36">No. Dokumen</th>
//                 <th className="p-4 w-48">Pelanggan</th>
//                 <th className="p-4">Alur Pengambilan Gudang (Jejak FIFO)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada histori transaksi penjualan.
//                   </td>
//                 </tr>
//               ) : (
//                 sales.map((s) => (
//                   <tr
//                     key={s.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
//                       {new Date(s.date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {s.reference_no || `SO #${s.id}`}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800 dark:text-white">
//                       {s.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {s.notes
//                         ? s.notes.replace(/\[No\. SJ:.*?\]/g, "").trim()
//                         : "Barang masih dalam pesanan"}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/SalesOverviewPage.tsx
// import { useEffect, useState, useCallback, useRef } from "react";
// import { BarChart2, Award, Cpu, TrendingUp, Box } from "lucide-react";
// import api from "../lib/api";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";

// type TopProduct = {
//   product_sku: string;
//   total_qty: number;
//   total_revenue: number;
//   product?: { name: string };
// };
// type Prediction = {
//   product: string;
//   next_month_prediction: number;
//   trend: string;
//   history: { month: string; qty: number }[];
// };
// type SaleRow = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   notes?: string;
//   contact?: { name: string };
// };

// type OverviewCache = {
//   sales: SaleRow[];
//   topProducts: TopProduct[];
//   predictions: Prediction | null;
// };

// const CACHE_KEY = "bmp_sales_overview_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function SalesOverviewPage() {
//   const initialCacheRef = useRef<OverviewCache | null>(
//     readSwrCache<OverviewCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleRow[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [topProducts, setTopProducts] = useState<TopProduct[]>(
//     () => initialCacheRef.current?.topProducts ?? []
//   );
//   const [predictions, setPredictions] = useState<Prediction | null>(
//     () => initialCacheRef.current?.predictions ?? null
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

//   const fetchOverview = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/overview", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: OverviewCache = {
//         sales: d?.sales ?? [],
//         topProducts: d?.topProducts ?? [],
//         predictions: d?.predictions ?? null,
//       };
//       setSales(fresh.sales);
//       setTopProducts(fresh.topProducts);
//       setPredictions(fresh.predictions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchOverview(false);
//     const handleUpdated = () => fetchOverview(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchOverview]);

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-72 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//         <BarChart2 className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//         Analitik &amp; Overview Penjualan
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* TOP 5 PRODUK */}
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//           <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 uppercase flex items-center gap-2 text-sm">
//             <Award className="w-4 h-4 text-amber-500" /> Top 5 Produk Terlaris
//             (All Time)
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
//                 <tr>
//                   <th className="p-3">Produk</th>
//                   <th className="p-3 text-center">Total Unit Terjual</th>
//                   <th className="p-3 text-right">Penghasilan (Omzet)</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {topProducts.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={3}
//                       className="p-5 text-center text-slate-400 dark:text-slate-500"
//                     >
//                       Belum ada data penjualan.
//                     </td>
//                   </tr>
//                 ) : (
//                   topProducts.map((top) => (
//                     <tr
//                       key={top.product_sku}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-3 font-semibold text-indigo-700 dark:text-indigo-400">
//                         {top.product?.name || top.product_sku}
//                       </td>
//                       <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
//                         {Number(top.total_qty).toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                         {formatRp(Number(top.total_revenue))}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* AI FORECASTING CARD */}
//         <div className="bg-gradient-to-br from-slate-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 rounded-xl shadow-md border border-slate-800 dark:border-slate-700 p-7 text-white flex flex-col justify-center relative overflow-hidden transition-colors">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20 dark:text-indigo-400/10" />
//           <div className="flex items-center gap-2 mb-5 text-indigo-300 dark:text-indigo-400 relative z-10">
//             <Cpu className="w-5 h-5" />
//             <span className="font-bold tracking-widest text-xs uppercase">
//               Sistem AI Forecasting (Linear Regression)
//             </span>
//           </div>
//           {predictions ? (
//             <>
//               <p className="text-slate-300 text-sm mb-2 relative z-10">
//                 Prediksi pesanan bulan depan untuk produk andalan{" "}
//                 <b>{predictions.product}</b>:
//               </p>
//               <h2 className="text-5xl font-extrabold mb-2 relative z-10">
//                 {predictions.next_month_prediction}{" "}
//                 <span className="text-lg font-normal text-indigo-300 dark:text-indigo-400">
//                   Unit
//                 </span>
//               </h2>
//               <p className="text-sm font-bold text-amber-300 relative z-10">
//                 Trend Penjualan: {predictions.trend}
//               </p>
//               <div className="mt-6 pt-4 border-t border-slate-700 dark:border-slate-600 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
//                 {predictions.history.map((h, i) => (
//                   <div
//                     key={i}
//                     className="bg-slate-800/80 dark:bg-slate-900/60 border border-slate-700 dark:border-slate-600 px-3 py-2 rounded-lg text-center shrink-0"
//                   >
//                     <div className="text-slate-400 mb-1">{h.month}</div>
//                     <div className="font-bold text-sm">{h.qty}</div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p className="text-slate-400 italic relative z-10">
//               Data histori 6 bulan terakhir belum cukup untuk prediksi.
//             </p>
//           )}
//         </div>
//       </div>

//       {/* PELACAKAN HISTORI FIFO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//           <Box className="w-4 h-4" /> Pelacakan Histori &amp; Alur Keluar Stok
//           (Sistem FIFO)
//         </div>
//         <div className="overflow-x-auto max-h-96">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800 sticky top-0 shadow-sm border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32">Tanggal</th>
//                 <th className="p-4 w-36">No. Dokumen</th>
//                 <th className="p-4 w-48">Pelanggan</th>
//                 <th className="p-4">Alur Pengambilan Gudang (Jejak FIFO)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sales.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada histori transaksi penjualan.
//                   </td>
//                 </tr>
//               ) : (
//                 sales.map((s) => (
//                   <tr
//                     key={s.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
//                       {new Date(s.date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {s.reference_no || `SO #${s.id}`}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800 dark:text-white">
//                       {s.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {s.notes
//                         ? s.notes.replace(/\[No\. SJ:.*?\]/g, "").trim()
//                         : "Barang masih dalam pesanan"}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/SalesOverviewPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import {
//   BarChart2,
//   Award,
//   Cpu,
//   TrendingUp,
//   Box,
//   Search,
//   X,
//   RotateCcw,
// } from "lucide-react";
// import api from "../lib/api";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";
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

// type TopProduct = {
//   product_sku: string;
//   total_qty: number;
//   total_revenue: number;
//   product?: { name: string };
// };
// type Prediction = {
//   product: string;
//   next_month_prediction: number;
//   trend: string;
//   history: { month: string; qty: number }[];
// };
// type SaleRow = {
//   id: number;
//   date: string;
//   reference_no?: string | null;
//   notes?: string;
//   contact?: { name: string };
// };

// type OverviewCache = {
//   sales: SaleRow[];
//   topProducts: TopProduct[];
//   predictions: Prediction | null;
// };

// type TopTextCol = "product";
// type TopSortCol = TopTextCol | "total_qty" | "total_revenue";
// const TOP_TEXT_COLS: readonly TopTextCol[] = ["product"];
// const TOP_COL_LABELS: Record<TopSortCol, string> = {
//   product: "Produk",
//   total_qty: "Total Unit Terjual",
//   total_revenue: "Penghasilan (Omzet)",
// };

// type HistTextCol = "reference_no" | "customer" | "notes";
// type HistSortCol = HistTextCol | "date";
// const HIST_TEXT_COLS: readonly HistTextCol[] = [
//   "reference_no",
//   "customer",
//   "notes",
// ];
// const HIST_COL_LABELS: Record<HistSortCol, string> = {
//   date: "Tanggal",
//   reference_no: "No. Dokumen",
//   customer: "Pelanggan",
//   notes: "Alur Pengambilan Gudang",
// };

// const CACHE_KEY = "bmp_sales_overview_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const cleanFifoNotes = (notes?: string) =>
//   notes
//     ? notes.replace(/\[No\. SJ:.*?\]/g, "").trim()
//     : "Barang masih dalam pesanan";

// export default function SalesOverviewPage() {
//   const initialCacheRef = useRef<OverviewCache | null>(
//     readSwrCache<OverviewCache>(CACHE_KEY)
//   );

//   const [sales, setSales] = useState<SaleRow[]>(
//     () => initialCacheRef.current?.sales ?? []
//   );
//   const [topProducts, setTopProducts] = useState<TopProduct[]>(
//     () => initialCacheRef.current?.topProducts ?? []
//   );
//   const [predictions, setPredictions] = useState<Prediction | null>(
//     () => initialCacheRef.current?.predictions ?? null
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

//   // Kontrol Tabel 1: Top 5 Produk
//   const topControls = useTableColumnControls<TopTextCol, TopSortCol>(
//     TOP_TEXT_COLS
//   );

//   // Kontrol Tabel 2: Pelacakan Histori FIFO
//   const [histSearch, setHistSearch] = useState("");
//   const histControls = useTableColumnControls<HistTextCol, HistSortCol>(
//     HIST_TEXT_COLS
//   );

//   const fetchOverview = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/overview", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: OverviewCache = {
//         sales: d?.sales ?? [],
//         topProducts: d?.topProducts ?? [],
//         predictions: d?.predictions ?? null,
//       };
//       setSales(fresh.sales);
//       setTopProducts(fresh.topProducts);
//       setPredictions(fresh.predictions);
//       writeSwrCache(CACHE_KEY, fresh);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchOverview(false);
//     const handleUpdated = () => fetchOverview(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchOverview]);

//   // Memo Tabel Top 5 Produk
//   const topAvailableLetters = useMemo(
//     () =>
//       collectFirstLetters(
//         topProducts,
//         TOP_TEXT_COLS,
//         (t) => t.product?.name || t.product_sku || ""
//       ),
//     [topProducts]
//   );

//   const displayedTopProducts = useMemo(() => {
//     const filtered = topProducts.filter((t) =>
//       matchesTextColumnFilter(
//         t.product?.name || t.product_sku,
//         topControls.columnFilters.product
//       )
//     );

//     if (!topControls.sortConfig) return filtered;
//     const { key, direction } = topControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "total_qty") {
//         cmp = Number(a.total_qty ?? 0) - Number(b.total_qty ?? 0);
//       } else if (key === "total_revenue") {
//         cmp = Number(a.total_revenue ?? 0) - Number(b.total_revenue ?? 0);
//       } else {
//         cmp = compareStringsId(
//           a.product?.name || a.product_sku || "",
//           b.product?.name || b.product_sku || ""
//         );
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [topProducts, topControls.columnFilters, topControls.sortConfig]);

//   // Memo Tabel Histori FIFO
//   const extractHistTextCol = useCallback(
//     (s: SaleRow, col: HistTextCol): string => {
//       switch (col) {
//         case "reference_no":
//           return s.reference_no || `SO #${s.id}`;
//         case "customer":
//           return s.contact?.name || "";
//         case "notes":
//           return cleanFifoNotes(s.notes);
//       }
//     },
//     []
//   );

//   const histAvailableLetters = useMemo(
//     () => collectFirstLetters(sales, HIST_TEXT_COLS, extractHistTextCol),
//     [sales, extractHistTextCol]
//   );

//   const displayedHistory = useMemo(() => {
//     const q = histSearch.trim().toLowerCase();

//     const filtered = sales.filter((s) => {
//       const docLabel = s.reference_no || `SO #${s.id}`;
//       const noteText = cleanFifoNotes(s.notes);

//       if (q !== "") {
//         const haystack = [
//           docLabel,
//           s.contact?.name || "",
//           noteText,
//           formatDate(s.date),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (
//         !matchesTextColumnFilter(
//           docLabel,
//           histControls.columnFilters.reference_no
//         )
//       )
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           s.contact?.name,
//           histControls.columnFilters.customer
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(noteText, histControls.columnFilters.notes))
//         return false;

//       return true;
//     });

//     if (!histControls.sortConfig) return filtered;
//     const { key, direction } = histControls.sortConfig;

//     return [...filtered].sort((a, b) => {
//       const cmp =
//         key === "date"
//           ? compareDateStrings(a.date, b.date)
//           : compareStringsId(
//               extractHistTextCol(a, key),
//               extractHistTextCol(b, key)
//             );
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     sales,
//     histSearch,
//     histControls.columnFilters,
//     histControls.sortConfig,
//     extractHistTextCol,
//   ]);

//   const hasAnyHistFilter =
//     histSearch.trim() !== "" ||
//     histControls.hasActiveColumnFilters ||
//     histControls.sortConfig !== null;

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-72 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//         <BarChart2 className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
//         Analitik &amp; Overview Penjualan
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* TOP 5 PRODUK */}
//         <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//           <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 uppercase flex items-center justify-between gap-2 text-sm">
//             <span className="flex items-center gap-2">
//               <Award className="w-4 h-4 text-amber-500" /> Top 5 Produk Terlaris
//               (All Time)
//             </span>
//             {(topControls.hasActiveColumnFilters || topControls.sortConfig) && (
//               <button
//                 type="button"
//                 onClick={topControls.resetAllColumnControls}
//                 className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 normal-case"
//               >
//                 <RotateCcw className="w-3 h-3" /> Reset
//               </button>
//             )}
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
//                 <tr>
//                   <th className="p-3">
//                     <TextColumnHeader
//                       label="Produk"
//                       colKey="product"
//                       sortConfig={topControls.sortConfig}
//                       filter={topControls.columnFilters.product}
//                       isOpen={topControls.openFilterCol?.key === "product"}
//                       onToggleSort={topControls.toggleSort}
//                       onOpenPopover={topControls.openPopover}
//                     />
//                   </th>
//                   <th className="p-3 text-center">
//                     <NumericColumnHeader
//                       label="Total Unit Terjual"
//                       colKey="total_qty"
//                       sortConfig={topControls.sortConfig}
//                       onToggleSort={topControls.toggleSort}
//                       align="center"
//                     />
//                   </th>
//                   <th className="p-3 text-right">
//                     <NumericColumnHeader
//                       label="Penghasilan (Omzet)"
//                       colKey="total_revenue"
//                       sortConfig={topControls.sortConfig}
//                       onToggleSort={topControls.toggleSort}
//                       align="right"
//                     />
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {displayedTopProducts.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={3}
//                       className="p-5 text-center text-slate-400 dark:text-slate-500"
//                     >
//                       Tidak ada data produk yang cocok.
//                     </td>
//                   </tr>
//                 ) : (
//                   displayedTopProducts.map((top) => (
//                     <tr
//                       key={top.product_sku}
//                       className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                     >
//                       <td className="p-3 font-semibold text-indigo-700 dark:text-indigo-400">
//                         {top.product?.name || top.product_sku}
//                       </td>
//                       <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
//                         {Number(top.total_qty).toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-3 text-right text-slate-600 dark:text-slate-400">
//                         {formatRp(Number(top.total_revenue))}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* AI FORECASTING CARD */}
//         <div className="bg-gradient-to-br from-slate-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 rounded-xl shadow-md border border-slate-800 dark:border-slate-700 p-7 text-white flex flex-col justify-center relative overflow-hidden transition-colors">
//           <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20 dark:text-indigo-400/10" />
//           <div className="flex items-center gap-2 mb-5 text-indigo-300 dark:text-indigo-400 relative z-10">
//             <Cpu className="w-5 h-5" />
//             <span className="font-bold tracking-widest text-xs uppercase">
//               Sistem AI Forecasting (Linear Regression)
//             </span>
//           </div>
//           {predictions ? (
//             <>
//               <p className="text-slate-300 text-sm mb-2 relative z-10">
//                 Prediksi pesanan bulan depan untuk produk andalan{" "}
//                 <b>{predictions.product}</b>:
//               </p>
//               <h2 className="text-5xl font-extrabold mb-2 relative z-10">
//                 {predictions.next_month_prediction}{" "}
//                 <span className="text-lg font-normal text-indigo-300 dark:text-indigo-400">
//                   Unit
//                 </span>
//               </h2>
//               <p className="text-sm font-bold text-amber-300 relative z-10">
//                 Trend Penjualan: {predictions.trend}
//               </p>
//               <div className="mt-6 pt-4 border-t border-slate-700 dark:border-slate-600 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
//                 {predictions.history.map((h, i) => (
//                   <div
//                     key={i}
//                     className="bg-slate-800/80 dark:bg-slate-900/60 border border-slate-700 dark:border-slate-600 px-3 py-2 rounded-lg text-center shrink-0"
//                   >
//                     <div className="text-slate-400 mb-1">{h.month}</div>
//                     <div className="font-bold text-sm">{h.qty}</div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           ) : (
//             <p className="text-slate-400 italic relative z-10">
//               Data histori 6 bulan terakhir belum cukup untuk prediksi.
//             </p>
//           )}
//         </div>
//       </div>

//       {/* PELACAKAN HISTORI FIFO */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
//             <div className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
//               <Box className="w-4 h-4" /> Pelacakan Histori &amp; Alur Keluar
//               Stok (Sistem FIFO)
//             </div>
//             <span className="text-xs text-slate-500 dark:text-slate-400">
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedHistory.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">{sales.length}</b>{" "}
//               histori
//             </span>
//           </div>

//           <div className="flex flex-col sm:flex-row items-center gap-2">
//             <div className="relative flex-1 w-full">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//               <input
//                 type="text"
//                 value={histSearch}
//                 onChange={(e) => setHistSearch(e.target.value)}
//                 placeholder="Cari no. dokumen, pelanggan, atau jejak gudang FIFO (real-time)..."
//                 className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-medium"
//               />
//               {histSearch && (
//                 <button
//                   type="button"
//                   onClick={() => setHistSearch("")}
//                   className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//                 >
//                   <X className="w-3.5 h-3.5" />
//                 </button>
//               )}
//             </div>
//             {hasAnyHistFilter && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setHistSearch("");
//                   histControls.resetAllColumnControls();
//                 }}
//                 className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//               >
//                 <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//               </button>
//             )}
//           </div>
//         </div>

//         <div className="overflow-x-auto max-h-96">
//           <table className="w-full text-left text-sm border-collapse min-w-[900px]">
//             <thead className="bg-white dark:bg-slate-800 sticky top-0 shadow-sm border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-36">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={histControls.sortConfig}
//                     onToggleSort={histControls.toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4 w-44">
//                   <TextColumnHeader
//                     label="No. Dokumen"
//                     colKey="reference_no"
//                     sortConfig={histControls.sortConfig}
//                     filter={histControls.columnFilters.reference_no}
//                     isOpen={histControls.openFilterCol?.key === "reference_no"}
//                     onToggleSort={histControls.toggleSort}
//                     onOpenPopover={histControls.openPopover}
//                   />
//                 </th>
//                 <th className="p-4 w-52">
//                   <TextColumnHeader
//                     label="Pelanggan"
//                     colKey="customer"
//                     sortConfig={histControls.sortConfig}
//                     filter={histControls.columnFilters.customer}
//                     isOpen={histControls.openFilterCol?.key === "customer"}
//                     onToggleSort={histControls.toggleSort}
//                     onOpenPopover={histControls.openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Alur Pengambilan Gudang (Jejak FIFO)"
//                     colKey="notes"
//                     sortConfig={histControls.sortConfig}
//                     filter={histControls.columnFilters.notes}
//                     isOpen={histControls.openFilterCol?.key === "notes"}
//                     onToggleSort={histControls.toggleSort}
//                     onOpenPopover={histControls.openPopover}
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {displayedHistory.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyHistFilter
//                       ? "Tidak ada histori penjualan yang cocok dengan pencarian atau filter."
//                       : "Belum ada histori transaksi penjualan."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedHistory.map((s) => (
//                   <tr
//                     key={s.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
//                       {formatDate(s.date)}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {s.reference_no || `SO #${s.id}`}
//                     </td>
//                     <td className="p-4 font-bold text-slate-800 dark:text-white">
//                       {s.contact?.name || "-"}
//                     </td>
//                     <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
//                       {cleanFifoNotes(s.notes)}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM TOP 5 PRODUK */}
//       <ColumnFilterPopover
//         openFilterCol={topControls.openFilterCol}
//         columnLabels={TOP_COL_LABELS}
//         columnFilters={topControls.columnFilters}
//         availableLetters={topAvailableLetters}
//         sortConfig={topControls.sortConfig}
//         onClose={() => topControls.setOpenFilterCol(null)}
//         onExplicitSort={topControls.setExplicitSort}
//         onUpdateFilter={topControls.updateColumnFilter}
//         onResetColumn={topControls.resetColumnFilter}
//       />

//       {/* POPOVER FILTER KOLOM HISTORI FIFO */}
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
//     </div>
//   );
// }

// src/pages/SalesOverviewPage.tsx
import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import {
  BarChart2,
  Award,
  Cpu,
  TrendingUp,
  Box,
  Search,
  X,
  RotateCcw,
} from "lucide-react";
import api from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";
import { readSwrCache, writeSwrCache } from "../lib/swrCache";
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

type TopProduct = {
  product_sku: string;
  total_qty: number;
  total_revenue: number;
  product?: { name: string };
};
type Prediction = {
  product: string;
  next_month_prediction: number;
  trend: string;
  history: { month: string; qty: number }[];
};
type SaleRow = {
  id: number;
  date: string;
  reference_no?: string | null;
  notes?: string;
  contact?: { name: string };
};

type OverviewCache = {
  sales: SaleRow[];
  topProducts: TopProduct[];
  predictions: Prediction | null;
};

type TopTextCol = "product";
type TopSortCol = TopTextCol | "total_qty" | "total_revenue";
const TOP_TEXT_COLS: readonly TopTextCol[] = ["product"];

type HistTextCol = "reference_no" | "customer" | "notes";
type HistSortCol = HistTextCol | "date";
const HIST_TEXT_COLS: readonly HistTextCol[] = [
  "reference_no",
  "customer",
  "notes",
];

const CACHE_KEY = "bmp_sales_overview_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function SalesOverviewPage() {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const cleanFifoNotes = useCallback(
    (notes?: string) =>
      notes
        ? notes.replace(/\[No\. SJ:.*?\]/g, "").trim()
        : t("salesOverview.noStockMovement"),
    [t]
  );

  const topColLabels = useMemo<Record<TopSortCol, string>>(
    () => ({
      product: t("salesOverview.colProduct"),
      total_qty: t("salesOverview.colTotalSold"),
      total_revenue: t("salesOverview.colRevenue"),
    }),
    [t]
  );

  const histColLabels = useMemo<Record<HistSortCol, string>>(
    () => ({
      date: t("salesOverview.colDate"),
      reference_no: t("salesOverview.colDocNo"),
      customer: t("salesOverview.colCustomer"),
      notes: t("salesOverview.colFifoTrail"),
    }),
    [t]
  );

  const initialCacheRef = useRef<OverviewCache | null>(
    readSwrCache<OverviewCache>(CACHE_KEY)
  );

  const [sales, setSales] = useState<SaleRow[]>(
    () => initialCacheRef.current?.sales ?? []
  );
  const [topProducts, setTopProducts] = useState<TopProduct[]>(
    () => initialCacheRef.current?.topProducts ?? []
  );
  const [predictions, setPredictions] = useState<Prediction | null>(
    () => initialCacheRef.current?.predictions ?? null
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );

  // Kontrol Tabel 1: Top 5 Produk
  const topControls = useTableColumnControls<TopTextCol, TopSortCol>(
    TOP_TEXT_COLS
  );

  // Kontrol Tabel 2: Pelacakan Histori FIFO
  const [histSearch, setHistSearch] = useState("");
  const histControls = useTableColumnControls<HistTextCol, HistSortCol>(
    HIST_TEXT_COLS
  );

  const fetchOverview = useCallback(async (forceRefresh = false) => {
    try {
      const res = await api.get("/sales/overview", {
        params: forceRefresh ? { refresh: 1 } : undefined,
      });
      const d = res.data?.data;
      const fresh: OverviewCache = {
        sales: d?.sales ?? [],
        topProducts: d?.topProducts ?? [],
        predictions: d?.predictions ?? null,
      };
      setSales(fresh.sales);
      setTopProducts(fresh.topProducts);
      setPredictions(fresh.predictions);
      writeSwrCache(CACHE_KEY, fresh);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview(false);
    const handleUpdated = () => fetchOverview(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchOverview]);

  // Memo Tabel Top 5 Produk
  const topAvailableLetters = useMemo(
    () =>
      collectFirstLetters(
        topProducts,
        TOP_TEXT_COLS,
        (item) => item.product?.name || item.product_sku || ""
      ),
    [topProducts]
  );

  const displayedTopProducts = useMemo(() => {
    const filtered = topProducts.filter((item) =>
      matchesTextColumnFilter(
        item.product?.name || item.product_sku,
        topControls.columnFilters.product
      )
    );

    if (!topControls.sortConfig) return filtered;
    const { key, direction } = topControls.sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "total_qty") {
        cmp = Number(a.total_qty ?? 0) - Number(b.total_qty ?? 0);
      } else if (key === "total_revenue") {
        cmp = Number(a.total_revenue ?? 0) - Number(b.total_revenue ?? 0);
      } else {
        cmp = compareStringsId(
          a.product?.name || a.product_sku || "",
          b.product?.name || b.product_sku || ""
        );
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [topProducts, topControls.columnFilters, topControls.sortConfig]);

  // Memo Tabel Histori FIFO
  const extractHistTextCol = useCallback(
    (s: SaleRow, col: HistTextCol): string => {
      switch (col) {
        case "reference_no":
          return s.reference_no || `SO #${s.id}`;
        case "customer":
          return s.contact?.name || "";
        case "notes":
          return cleanFifoNotes(s.notes);
      }
    },
    [cleanFifoNotes]
  );

  const histAvailableLetters = useMemo(
    () => collectFirstLetters(sales, HIST_TEXT_COLS, extractHistTextCol),
    [sales, extractHistTextCol]
  );

  const displayedHistory = useMemo(() => {
    const q = histSearch.trim().toLowerCase();

    const filtered = sales.filter((s) => {
      const docLabel = s.reference_no || `SO #${s.id}`;
      const noteText = cleanFifoNotes(s.notes);

      if (q !== "") {
        const haystack = [
          docLabel,
          s.contact?.name || "",
          noteText,
          formatDate(s.date),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (
        !matchesTextColumnFilter(
          docLabel,
          histControls.columnFilters.reference_no
        )
      )
        return false;
      if (
        !matchesTextColumnFilter(
          s.contact?.name,
          histControls.columnFilters.customer
        )
      )
        return false;
      if (!matchesTextColumnFilter(noteText, histControls.columnFilters.notes))
        return false;

      return true;
    });

    if (!histControls.sortConfig) return filtered;
    const { key, direction } = histControls.sortConfig;

    return [...filtered].sort((a, b) => {
      const cmp =
        key === "date"
          ? compareDateStrings(a.date, b.date)
          : compareStringsId(
              extractHistTextCol(a, key),
              extractHistTextCol(b, key)
            );
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    sales,
    histSearch,
    histControls.columnFilters,
    histControls.sortConfig,
    extractHistTextCol,
    cleanFifoNotes,
    formatDate,
  ]);

  const hasAnyHistFilter =
    histSearch.trim() !== "" ||
    histControls.hasActiveColumnFilters ||
    histControls.sortConfig !== null;

  if (loading) {
    return (
      <div className="space-y-6 pb-10 animate-pulse">
        <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
        <div className="h-72 bg-slate-200 dark:bg-slate-700 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
        <BarChart2 className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />{" "}
        {t("salesOverview.title")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* TOP 5 PRODUK */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 uppercase flex items-center justify-between gap-2 text-sm">
            <span className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />{" "}
              {t("salesOverview.topProductsTitle")}
            </span>
            {(topControls.hasActiveColumnFilters || topControls.sortConfig) && (
              <button
                type="button"
                onClick={topControls.resetAllColumnControls}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 normal-case"
              >
                <RotateCcw className="w-3 h-3" /> {t("table.reset")}
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="p-3">
                    <TextColumnHeader
                      label={topColLabels.product}
                      colKey="product"
                      sortConfig={topControls.sortConfig}
                      filter={topControls.columnFilters.product}
                      isOpen={topControls.openFilterCol?.key === "product"}
                      onToggleSort={topControls.toggleSort}
                      onOpenPopover={topControls.openPopover}
                    />
                  </th>
                  <th className="p-3 text-center">
                    <NumericColumnHeader
                      label={topColLabels.total_qty}
                      colKey="total_qty"
                      sortConfig={topControls.sortConfig}
                      onToggleSort={topControls.toggleSort}
                      align="center"
                    />
                  </th>
                  <th className="p-3 text-right">
                    <NumericColumnHeader
                      label={topColLabels.total_revenue}
                      colKey="total_revenue"
                      sortConfig={topControls.sortConfig}
                      onToggleSort={topControls.toggleSort}
                      align="right"
                    />
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayedTopProducts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="p-5 text-center text-slate-400 dark:text-slate-500"
                    >
                      {topProducts.length === 0
                        ? t("salesOverview.noSalesData")
                        : t("salesOverview.emptyTopFiltered")}
                    </td>
                  </tr>
                ) : (
                  displayedTopProducts.map((top) => (
                    <tr
                      key={top.product_sku}
                      className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <td className="p-3 font-semibold text-indigo-700 dark:text-indigo-400">
                        {top.product?.name || top.product_sku}
                      </td>
                      <td className="p-3 text-center font-bold text-slate-800 dark:text-white">
                        {Number(top.total_qty).toLocaleString("id-ID")}
                      </td>
                      <td className="p-3 text-right text-slate-600 dark:text-slate-400">
                        {formatRp(Number(top.total_revenue))}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI FORECASTING CARD */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-900 dark:from-slate-800 dark:to-indigo-950 rounded-xl shadow-md border border-slate-800 dark:border-slate-700 p-7 text-white flex flex-col justify-center relative overflow-hidden transition-colors">
          <TrendingUp className="absolute -right-4 -bottom-4 w-40 h-40 text-indigo-500/20 dark:text-indigo-400/10" />
          <div className="flex items-center gap-2 mb-5 text-indigo-300 dark:text-indigo-400 relative z-10">
            <Cpu className="w-5 h-5" />
            <span className="font-bold tracking-widest text-xs uppercase">
              {t("salesOverview.aiBadge")}
            </span>
          </div>
          {predictions ? (
            <>
              <p className="text-slate-300 text-sm mb-2 relative z-10">
                {t("salesOverview.aiDesc")} <b>{predictions.product}</b>:
              </p>
              <h2 className="text-5xl font-extrabold mb-2 relative z-10">
                {predictions.next_month_prediction}{" "}
                <span className="text-lg font-normal text-indigo-300 dark:text-indigo-400">
                  {t("salesOverview.unit")}
                </span>
              </h2>
              <p className="text-sm font-bold text-amber-300 relative z-10">
                {t("salesOverview.trendLabel")} {predictions.trend}
              </p>
              <div className="mt-6 pt-4 border-t border-slate-700 dark:border-slate-600 flex gap-2 overflow-x-auto text-xs relative z-10 pb-2">
                {predictions.history.map((h, i) => (
                  <div
                    key={i}
                    className="bg-slate-800/80 dark:bg-slate-900/60 border border-slate-700 dark:border-slate-600 px-3 py-2 rounded-lg text-center shrink-0"
                  >
                    <div className="text-slate-400 mb-1">{h.month}</div>
                    <div className="font-bold text-sm">{h.qty}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-slate-400 italic relative z-10">
              {t("salesOverview.noHistory")}
            </p>
          )}
        </div>
      </div>

      {/* PELACAKAN HISTORI FIFO */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
              <Box className="w-4 h-4" /> {t("salesOverview.fifoTitle")}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t("table.showingOf", {
                shown: displayedHistory.length,
                total: sales.length,
              })}{" "}
              {t("salesOverview.histUnit")}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
              <input
                type="text"
                value={histSearch}
                onChange={(e) => setHistSearch(e.target.value)}
                placeholder={t("salesOverview.histSearchPlaceholder")}
                className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-medium"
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
            {hasAnyHistFilter && (
              <button
                type="button"
                onClick={() => {
                  setHistSearch("");
                  histControls.resetAllColumnControls();
                }}
                className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto max-h-96">
          <table className="w-full text-left text-sm border-collapse min-w-[900px]">
            <thead className="bg-white dark:bg-slate-800 sticky top-0 shadow-sm border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
              <tr>
                <th className="p-4 w-36">
                  <NumericColumnHeader
                    label={histColLabels.date}
                    colKey="date"
                    sortConfig={histControls.sortConfig}
                    onToggleSort={histControls.toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4 w-44">
                  <TextColumnHeader
                    label={histColLabels.reference_no}
                    colKey="reference_no"
                    sortConfig={histControls.sortConfig}
                    filter={histControls.columnFilters.reference_no}
                    isOpen={histControls.openFilterCol?.key === "reference_no"}
                    onToggleSort={histControls.toggleSort}
                    onOpenPopover={histControls.openPopover}
                  />
                </th>
                <th className="p-4 w-52">
                  <TextColumnHeader
                    label={histColLabels.customer}
                    colKey="customer"
                    sortConfig={histControls.sortConfig}
                    filter={histControls.columnFilters.customer}
                    isOpen={histControls.openFilterCol?.key === "customer"}
                    onToggleSort={histControls.toggleSort}
                    onOpenPopover={histControls.openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={histColLabels.notes}
                    colKey="notes"
                    sortConfig={histControls.sortConfig}
                    filter={histControls.columnFilters.notes}
                    isOpen={histControls.openFilterCol?.key === "notes"}
                    onToggleSort={histControls.toggleSort}
                    onOpenPopover={histControls.openPopover}
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {displayedHistory.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyHistFilter
                      ? t("salesOverview.emptyHistFiltered")
                      : t("salesOverview.noTxHistory")}
                  </td>
                </tr>
              ) : (
                displayedHistory.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
                      {formatDate(s.date)}
                    </td>
                    <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
                      {s.reference_no || `SO #${s.id}`}
                    </td>
                    <td className="p-4 font-bold text-slate-800 dark:text-white">
                      {s.contact?.name || "-"}
                    </td>
                    <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                      {cleanFifoNotes(s.notes)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* POPOVER FILTER KOLOM TOP 5 PRODUK */}
      <ColumnFilterPopover
        openFilterCol={topControls.openFilterCol}
        columnLabels={topColLabels}
        columnFilters={topControls.columnFilters}
        availableLetters={topAvailableLetters}
        sortConfig={topControls.sortConfig}
        onClose={() => topControls.setOpenFilterCol(null)}
        onExplicitSort={topControls.setExplicitSort}
        onUpdateFilter={topControls.updateColumnFilter}
        onResetColumn={topControls.resetColumnFilter}
      />

      {/* POPOVER FILTER KOLOM HISTORI FIFO */}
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
    </div>
  );
}