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

// src/pages/SalesOverviewPage.tsx
import { useEffect, useState, useCallback, useRef } from "react";
import { BarChart2, Award, Cpu, TrendingUp, Box } from "lucide-react";
import api from "../lib/api";
import { readSwrCache, writeSwrCache } from "../lib/swrCache";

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

const CACHE_KEY = "bmp_sales_overview_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function SalesOverviewPage() {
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
        Analitik &amp; Overview Penjualan
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* TOP 5 PRODUK */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 uppercase flex items-center gap-2 text-sm">
            <Award className="w-4 h-4 text-amber-500" /> Top 5 Produk Terlaris
            (All Time)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="p-3">Produk</th>
                  <th className="p-3 text-center">Total Unit Terjual</th>
                  <th className="p-3 text-right">Penghasilan (Omzet)</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="p-5 text-center text-slate-400 dark:text-slate-500"
                    >
                      Belum ada data penjualan.
                    </td>
                  </tr>
                ) : (
                  topProducts.map((top) => (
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
              Sistem AI Forecasting (Linear Regression)
            </span>
          </div>
          {predictions ? (
            <>
              <p className="text-slate-300 text-sm mb-2 relative z-10">
                Prediksi pesanan bulan depan untuk produk andalan{" "}
                <b>{predictions.product}</b>:
              </p>
              <h2 className="text-5xl font-extrabold mb-2 relative z-10">
                {predictions.next_month_prediction}{" "}
                <span className="text-lg font-normal text-indigo-300 dark:text-indigo-400">
                  Unit
                </span>
              </h2>
              <p className="text-sm font-bold text-amber-300 relative z-10">
                Trend Penjualan: {predictions.trend}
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
              Data histori 6 bulan terakhir belum cukup untuk prediksi.
            </p>
          )}
        </div>
      </div>

      {/* PELACAKAN HISTORI FIFO */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
          <Box className="w-4 h-4" /> Pelacakan Histori &amp; Alur Keluar Stok
          (Sistem FIFO)
        </div>
        <div className="overflow-x-auto max-h-96">
          <table className="w-full text-left text-sm border-collapse min-w-[900px]">
            <thead className="bg-white dark:bg-slate-800 sticky top-0 shadow-sm border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
              <tr>
                <th className="p-4 w-32">Tanggal</th>
                <th className="p-4 w-36">No. Dokumen</th>
                <th className="p-4 w-48">Pelanggan</th>
                <th className="p-4">Alur Pengambilan Gudang (Jejak FIFO)</th>
              </tr>
            </thead>
            <tbody>
              {sales.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    Belum ada histori transaksi penjualan.
                  </td>
                </tr>
              ) : (
                sales.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
                      {new Date(s.date).toLocaleDateString("id-ID")}
                    </td>
                    <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
                      {s.reference_no || `SO #${s.id}`}
                    </td>
                    <td className="p-4 font-bold text-slate-800 dark:text-white">
                      {s.contact?.name || "-"}
                    </td>
                    <td className="p-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                      {s.notes
                        ? s.notes.replace(/\[No\. SJ:.*?\]/g, "").trim()
                        : "Barang masih dalam pesanan"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}