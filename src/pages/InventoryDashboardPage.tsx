// // src/pages/inventory/InventoryDashboardPage.tsx
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   BarChart2,
//   Archive,
//   Package,
//   AlertTriangle,
//   AlertCircle,
//   Eye,
//   CheckCircle,
// } from "lucide-react";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   Cell,
// } from "recharts";
// import api from "../lib/api";

// type LowStockProduct = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit: string;
//   min_stock: number;
//   total_stock: number;
// };

// type InventoryDashData = {
//   totalStock: number;
//   todayIn: number;
//   todayOut: number;
//   lowStockProducts: LowStockProduct[];
//   chart7Labels: string[];
//   chart7In: number[];
//   chart7Out: number[];
//   chart30Labels: string[];
//   chart30Values: number[];
// };

// const PG_COLORS = ["#3b82f6", "#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#14b8a6", "#64748b"];

// export default function InventoryDashboardPage() {
//   const [data, setData] = useState<InventoryDashData | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get("/inventory/dashboard")
//       .then((res) => setData(res.data?.data ?? null))
//       .catch((err) => console.error("Gagal memuat dashboard inventory:", err))
//       .finally(() => setLoading(false));
//   }, []);

//   const todayFormatted = new Date().toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-96" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div key={i} className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           ))}
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   const d: InventoryDashData = data || {
//     totalStock: 0,
//     todayIn: 0,
//     todayOut: 0,
//     lowStockProducts: [],
//     chart7Labels: [],
//     chart7In: [],
//     chart7Out: [],
//     chart30Labels: [],
//     chart30Values: [],
//   };

//   const chart7Data = d.chart7Labels.map((label, idx) => ({
//     name: label,
//     "Gula Masuk": d.chart7In[idx] ?? 0,
//     "Gula Keluar": d.chart7Out[idx] ?? 0,
//   }));

//   const chart30Data =
//     d.chart30Labels.length > 0
//       ? d.chart30Labels.map((label, idx) => ({
//           name: label,
//           qty: d.chart30Values[idx] ?? 0,
//           color: PG_COLORS[idx % PG_COLORS.length],
//         }))
//       : [{ name: "Belum ada data", qty: 0, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" /> Dashboard Inventory
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Pantau total stok gula, pergerakan harian, dan peringatan stok menipis
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <Link
//             to="/inventory"
//             className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
//           >
//             <Archive className="w-4 h-4" /> Stok &amp; Opname
//           </Link>
//           <Link
//             to="/produk"
//             className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
//           >
//             <Package className="w-4 h-4" /> Master Produk
//           </Link>
//         </div>
//       </div>

//       {/* BANNER STOK MENIPIS */}
//       {d.lowStockProducts.length > 0 && (
//         <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
//           <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
//           <div>
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
//               Peringatan Stok Menipis! ({d.lowStockProducts.length} Produk)
//             </h3>
//             <p className="text-xs text-red-700 dark:text-red-400 mt-1">
//               Terdapat produk dengan stok akhir di bawah batas minimum atau habis. Segera lakukan pengadaan / pembelian ulang.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* 4 KARTU KPI */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Total Stok Gula (All Gudang)</p>
//           <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//             {d.totalStock.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">Akumulasi seluruh gudang aktif</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Gula Masuk Hari Ini</p>
//           <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//             +{d.todayIn.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Gula Keluar Hari Ini</p>
//           <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//             -{d.todayOut.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Produk Stok Menipis</p>
//           <h3
//             className={`text-2xl font-black mt-1 ${
//               d.lowStockProducts.length > 0
//                 ? "text-red-600 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {d.lowStockProducts.length}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">Di bawah stok minimum / kosong</p>
//         </div>
//       </div>

//       {/* GRAFIK 7 HARI & 30 HARI */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             Pergerakan Gula 7 Hari Terakhir
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             Perbandingan kuantitas Barang Masuk vs Barang Keluar
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chart7Data}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.4} />
//                 <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <Tooltip />
//                 <Legend />
//                 <Bar dataKey="Gula Masuk" fill="#10b981" radius={[6, 6, 0, 0]} />
//                 <Bar dataKey="Gula Keluar" fill="#f43f5e" radius={[6, 6, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             Gula Keluar Terbanyak per PG (30 Hari)
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             Berdasarkan kategori / asal Pabrik Gula (PG) pada penjualan
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chart30Data} layout="vertical" margin={{ left: 20 }}>
//                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#cbd5e1" opacity={0.4} />
//                 <XAxis type="number" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
//                 <YAxis type="category" dataKey="name" width={120} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
//                 <Tooltip />
//                 <Bar dataKey="qty" name="Qty Keluar" radius={[0, 6, 6, 0]}>
//                   {chart30Data.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* TABEL STOK MENIPIS */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-200 dark:border-red-900/40 overflow-hidden">
//         <div className="p-4 border-b border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20 flex items-center justify-between">
//           <h3 className="font-bold text-red-800 dark:text-red-300 text-sm uppercase tracking-wide flex items-center gap-2">
//             <AlertCircle className="w-4 h-4" /> Tabel Stok Menipis (Stok Akhir &lt; Stok Minimum)
//           </h3>
//           <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white">
//             {d.lowStockProducts.length} Item
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">SKU</th>
//                 <th className="p-4 font-semibold">Nama Produk</th>
//                 <th className="p-4 font-semibold">Kategori / PG</th>
//                 <th className="p-4 font-semibold text-center">Stok Akhir</th>
//                 <th className="p-4 font-semibold text-center">Stok Minimum</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {d.lowStockProducts.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="p-8 text-center text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
//                     <CheckCircle className="w-5 h-5 inline mr-1" /> Semua stok produk berada di atas batas minimum.
//                   </td>
//                 </tr>
//               ) : (
//                 d.lowStockProducts.map((p) => (
//                   <tr
//                     key={p.id}
//                     className="border-b border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20"
//                   >
//                     <td className="p-4 text-sm font-mono font-bold text-red-700 dark:text-red-400">{p.sku}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">{p.name}</td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">{p.category || "-"}</td>
//                     <td className="p-4 text-center font-black text-red-600 dark:text-red-400 text-base">
//                       {p.total_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
//                       {p.min_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/50">
//                         {p.total_stock <= 0 ? "Stok Habis" : "Stok Menipis"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <Link
//                         to={`/produk/${p.id}`}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                       >
//                         <Eye className="w-3.5 h-3.5" /> Kartu Stok
//                       </Link>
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

// src/pages/InventoryDashboardPage.tsx
// import { useEffect, useState, useCallback, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   BarChart2,
//   Archive,
//   Package,
//   AlertTriangle,
//   AlertCircle,
//   Eye,
//   CheckCircle,
// } from "lucide-react";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   Cell,
// } from "recharts";
// import api from "../lib/api";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";

// type LowStockProduct = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit: string;
//   min_stock: number;
//   total_stock: number;
// };

// type InventoryDashData = {
//   totalStock: number;
//   todayIn: number;
//   todayOut: number;
//   lowStockProducts: LowStockProduct[];
//   chart7Labels: string[];
//   chart7In: number[];
//   chart7Out: number[];
//   chart30Labels: string[];
//   chart30Values: number[];
// };

// const CACHE_KEY = "bmp_inventory_dashboard_v1";
// const PG_COLORS = [
//   "#3b82f6",
//   "#6366f1",
//   "#8b5cf6",
//   "#ec4899",
//   "#f59e0b",
//   "#14b8a6",
//   "#64748b",
// ];

// export default function InventoryDashboardPage() {
//   const initialCacheRef = useRef<InventoryDashData | null>(
//     readSwrCache<InventoryDashData>(CACHE_KEY)
//   );

//   const [data, setData] = useState<InventoryDashData | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

//   const fetchDashboard = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/dashboard", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const fresh: InventoryDashData | null = res.data?.data ?? null;
//       if (fresh) {
//         setData(fresh);
//         writeSwrCache(CACHE_KEY, fresh);
//       }
//     } catch (err) {
//       console.error("Gagal memuat dashboard inventory:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboard(false);
//     const handleUpdated = () => fetchDashboard(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchDashboard]);

//   const todayFormatted = new Date().toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   if (loading && !data) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-96" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   const d: InventoryDashData = data || {
//     totalStock: 0,
//     todayIn: 0,
//     todayOut: 0,
//     lowStockProducts: [],
//     chart7Labels: [],
//     chart7In: [],
//     chart7Out: [],
//     chart30Labels: [],
//     chart30Values: [],
//   };

//   const chart7Data = d.chart7Labels.map((label, idx) => ({
//     name: label,
//     "Gula Masuk": d.chart7In[idx] ?? 0,
//     "Gula Keluar": d.chart7Out[idx] ?? 0,
//   }));

//   const chart30Data =
//     d.chart30Labels.length > 0
//       ? d.chart30Labels.map((label, idx) => ({
//           name: label,
//           qty: d.chart30Values[idx] ?? 0,
//           color: PG_COLORS[idx % PG_COLORS.length],
//         }))
//       : [{ name: "Belum ada data", qty: 0, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Dashboard Inventory
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Pantau total stok gula, pergerakan harian, dan peringatan stok
//             menipis
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <Link
//             to="/inventory"
//             className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Archive className="w-4 h-4" /> Stok &amp; Opname
//           </Link>
//           <Link
//             to="/produk"
//             className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Package className="w-4 h-4" /> Master Produk
//           </Link>
//         </div>
//       </div>

//       {/* BANNER STOK MENIPIS */}
//       {d.lowStockProducts.length > 0 && (
//         <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
//           <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
//           <div>
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
//               Peringatan Stok Menipis! ({d.lowStockProducts.length} Produk)
//             </h3>
//             <p className="text-xs text-red-700 dark:text-red-400 mt-1">
//               Terdapat produk dengan stok akhir di bawah batas minimum atau
//               habis. Segera lakukan pengadaan / pembelian ulang.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* 4 KARTU KPI */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Total Stok Gula (All Gudang)
//           </p>
//           <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//             {d.totalStock.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             Akumulasi seluruh gudang aktif
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Gula Masuk Hari Ini
//           </p>
//           <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//             +{d.todayIn.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Gula Keluar Hari Ini
//           </p>
//           <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//             -{d.todayOut.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Produk Stok Menipis
//           </p>
//           <h3
//             className={`text-2xl font-black mt-1 ${
//               d.lowStockProducts.length > 0
//                 ? "text-red-600 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {d.lowStockProducts.length}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             Di bawah stok minimum / kosong
//           </p>
//         </div>
//       </div>

//       {/* GRAFIK 7 HARI & 30 HARI */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             Pergerakan Gula 7 Hari Terakhir
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             Perbandingan kuantitas Barang Masuk vs Barang Keluar
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chart7Data}>
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   dataKey="name"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Legend />
//                 <Bar
//                   dataKey="Gula Masuk"
//                   fill="#10b981"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//                 <Bar
//                   dataKey="Gula Keluar"
//                   fill="#f43f5e"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             Gula Keluar Terbanyak per PG (30 Hari)
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             Berdasarkan kategori / asal Pabrik Gula (PG) pada penjualan
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart
//                 data={chart30Data}
//                 layout="vertical"
//                 margin={{ left: 20 }}
//               >
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   horizontal={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   type="number"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   type="category"
//                   dataKey="name"
//                   width={120}
//                   tick={{ fill: "#94a3b8", fontSize: 11 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Bar
//                   dataKey="qty"
//                   name="Qty Keluar"
//                   radius={[0, 6, 6, 0]}
//                   animationDuration={250}
//                 >
//                   {chart30Data.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* TABEL STOK MENIPIS */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-200 dark:border-red-900/40 overflow-hidden">
//         <div className="p-4 border-b border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20 flex items-center justify-between">
//           <h3 className="font-bold text-red-800 dark:text-red-300 text-sm uppercase tracking-wide flex items-center gap-2">
//             <AlertCircle className="w-4 h-4" /> Tabel Stok Menipis (Stok Akhir
//             &lt; Stok Minimum)
//           </h3>
//           <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white">
//             {d.lowStockProducts.length} Item
//           </span>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">SKU</th>
//                 <th className="p-4 font-semibold">Nama Produk</th>
//                 <th className="p-4 font-semibold">Kategori / PG</th>
//                 <th className="p-4 font-semibold text-center">Stok Akhir</th>
//                 <th className="p-4 font-semibold text-center">Stok Minimum</th>
//                 <th className="p-4 font-semibold text-center">Status</th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {d.lowStockProducts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-emerald-600 dark:text-emerald-400 font-semibold text-sm"
//                   >
//                     <CheckCircle className="w-5 h-5 inline mr-1" /> Semua stok
//                     produk berada di atas batas minimum.
//                   </td>
//                 </tr>
//               ) : (
//                 d.lowStockProducts.map((p) => (
//                   <tr
//                     key={p.id}
//                     className="border-b border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono font-bold text-red-700 dark:text-red-400">
//                       {p.sku}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {p.name}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {p.category || "-"}
//                     </td>
//                     <td className="p-4 text-center font-black text-red-600 dark:text-red-400 text-base">
//                       {p.total_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
//                       {p.min_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/50">
//                         {p.total_stock <= 0 ? "Stok Habis" : "Stok Menipis"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <Link
//                         to={`/produk/${p.id}`}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                       >
//                         <Eye className="w-3.5 h-3.5" /> Kartu Stok
//                       </Link>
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

// // src/pages/InventoryDashboardPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   BarChart2,
//   Archive,
//   Package,
//   AlertTriangle,
//   AlertCircle,
//   Eye,
//   CheckCircle,
//   Search,
//   X,
//   RotateCcw,
// } from "lucide-react";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   Cell,
// } from "recharts";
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
// } from "../components/TableColumnTools";

// type LowStockProduct = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit: string;
//   min_stock: number;
//   total_stock: number;
// };

// type InventoryDashData = {
//   totalStock: number;
//   todayIn: number;
//   todayOut: number;
//   lowStockProducts: LowStockProduct[];
//   chart7Labels: string[];
//   chart7In: number[];
//   chart7Out: number[];
//   chart30Labels: string[];
//   chart30Values: number[];
// };

// type LowTextCol = "sku" | "name" | "category" | "status";
// type LowSortCol = LowTextCol | "total_stock" | "min_stock";

// const LOW_TEXT_COLS: readonly LowTextCol[] = [
//   "sku",
//   "name",
//   "category",
//   "status",
// ];

// const LOW_COL_LABELS: Record<LowSortCol, string> = {
//   sku: "SKU",
//   name: "Nama Produk",
//   category: "Kategori / PG",
//   total_stock: "Stok Akhir",
//   min_stock: "Stok Minimum",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_inventory_dashboard_v1";
// const PG_COLORS = [
//   "#3b82f6",
//   "#6366f1",
//   "#8b5cf6",
//   "#ec4899",
//   "#f59e0b",
//   "#14b8a6",
//   "#64748b",
// ];

// const getLowStockStatus = (p: LowStockProduct) =>
//   p.total_stock <= 0 ? "Stok Habis" : "Stok Menipis";

// export default function InventoryDashboardPage() {
//   const initialCacheRef = useRef<InventoryDashData | null>(
//     readSwrCache<InventoryDashData>(CACHE_KEY)
//   );

//   const [data, setData] = useState<InventoryDashData | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

//   // Real-time 0ms Search & Per-Column Filter/Sort untuk Tabel Stok Menipis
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
//   } = useTableColumnControls<LowTextCol, LowSortCol>(LOW_TEXT_COLS);

//   const fetchDashboard = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/dashboard", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const fresh: InventoryDashData | null = res.data?.data ?? null;
//       if (fresh) {
//         setData(fresh);
//         writeSwrCache(CACHE_KEY, fresh);
//       }
//     } catch (err) {
//       console.error("Gagal memuat dashboard inventory:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboard(false);
//     const handleUpdated = () => fetchDashboard(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchDashboard]);

//   const lowStockProducts = useMemo(
//     () => data?.lowStockProducts ?? [],
//     [data?.lowStockProducts]
//   );

//   const extractTextCol = useCallback(
//     (p: LowStockProduct, col: LowTextCol): string => {
//       switch (col) {
//         case "sku":
//           return p.sku || "";
//         case "name":
//           return p.name || "";
//         case "category":
//           return p.category || "";
//         case "status":
//           return getLowStockStatus(p);
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(lowStockProducts, LOW_TEXT_COLS, extractTextCol),
//     [lowStockProducts, extractTextCol]
//   );

//   const displayedLowStock = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = lowStockProducts.filter((p) => {
//       const statusText = getLowStockStatus(p);
//       if (q !== "") {
//         const haystack = [
//           p.sku,
//           p.name,
//           p.category || "",
//           p.unit || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(p.sku, columnFilters.sku)) return false;
//       if (!matchesTextColumnFilter(p.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(p.category, columnFilters.category))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "total_stock") {
//         cmp = Number(a.total_stock ?? 0) - Number(b.total_stock ?? 0);
//       } else if (key === "min_stock") {
//         cmp = Number(a.min_stock ?? 0) - Number(b.min_stock ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [lowStockProducts, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const todayFormatted = new Date().toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   if (loading && !data) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-96" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   const d: InventoryDashData = data || {
//     totalStock: 0,
//     todayIn: 0,
//     todayOut: 0,
//     lowStockProducts: [],
//     chart7Labels: [],
//     chart7In: [],
//     chart7Out: [],
//     chart30Labels: [],
//     chart30Values: [],
//   };

//   const chart7Data = d.chart7Labels.map((label, idx) => ({
//     name: label,
//     "Gula Masuk": d.chart7In[idx] ?? 0,
//     "Gula Keluar": d.chart7Out[idx] ?? 0,
//   }));

//   const chart30Data =
//     d.chart30Labels.length > 0
//       ? d.chart30Labels.map((label, idx) => ({
//           name: label,
//           qty: d.chart30Values[idx] ?? 0,
//           color: PG_COLORS[idx % PG_COLORS.length],
//         }))
//       : [{ name: "Belum ada data", qty: 0, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Dashboard Inventory
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Pantau total stok gula, pergerakan harian, dan peringatan stok
//             menipis
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <Link
//             to="/inventory"
//             className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Archive className="w-4 h-4" /> Stok &amp; Opname
//           </Link>
//           <Link
//             to="/produk"
//             className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Package className="w-4 h-4" /> Master Produk
//           </Link>
//         </div>
//       </div>

//       {/* BANNER STOK MENIPIS */}
//       {d.lowStockProducts.length > 0 && (
//         <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
//           <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
//           <div>
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
//               Peringatan Stok Menipis! ({d.lowStockProducts.length} Produk)
//             </h3>
//             <p className="text-xs text-red-700 dark:text-red-400 mt-1">
//               Terdapat produk dengan stok akhir di bawah batas minimum atau
//               habis. Segera lakukan pengadaan / pembelian ulang.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* 4 KARTU KPI */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Total Stok Gula (All Gudang)
//           </p>
//           <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//             {d.totalStock.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             Akumulasi seluruh gudang aktif
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Gula Masuk Hari Ini
//           </p>
//           <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//             +{d.todayIn.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Gula Keluar Hari Ini
//           </p>
//           <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//             -{d.todayOut.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             Produk Stok Menipis
//           </p>
//           <h3
//             className={`text-2xl font-black mt-1 ${
//               d.lowStockProducts.length > 0
//                 ? "text-red-600 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {d.lowStockProducts.length}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             Di bawah stok minimum / kosong
//           </p>
//         </div>
//       </div>

//       {/* GRAFIK 7 HARI & 30 HARI */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             Pergerakan Gula 7 Hari Terakhir
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             Perbandingan kuantitas Barang Masuk vs Barang Keluar
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chart7Data}>
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   dataKey="name"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Legend />
//                 <Bar
//                   dataKey="Gula Masuk"
//                   fill="#10b981"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//                 <Bar
//                   dataKey="Gula Keluar"
//                   fill="#f43f5e"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             Gula Keluar Terbanyak per PG (30 Hari)
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             Berdasarkan kategori / asal Pabrik Gula (PG) pada penjualan
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart
//                 data={chart30Data}
//                 layout="vertical"
//                 margin={{ left: 20 }}
//               >
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   horizontal={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   type="number"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   type="category"
//                   dataKey="name"
//                   width={120}
//                   tick={{ fill: "#94a3b8", fontSize: 11 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Bar
//                   dataKey="qty"
//                   name="Qty Keluar"
//                   radius={[0, 6, 6, 0]}
//                   animationDuration={250}
//                 >
//                   {chart30Data.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* TABEL STOK MENIPIS */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-200 dark:border-red-900/40 overflow-hidden">
//         <div className="p-4 border-b border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20 space-y-3">
//           <div className="flex items-center justify-between gap-2">
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm uppercase tracking-wide flex items-center gap-2">
//               <AlertCircle className="w-4 h-4" /> Tabel Stok Menipis (Stok Akhir
//               &lt; Stok Minimum)
//             </h3>
//             <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white">
//               {displayedLowStock.length} / {d.lowStockProducts.length} Item
//             </span>
//           </div>

//           {d.lowStockProducts.length > 0 && (
//             <div className="space-y-2">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder="Cari SKU, nama produk, kategori/PG, atau status stok (real-time)..."
//                     className="w-full pl-9 pr-9 py-2 border border-red-200 dark:border-red-900/50 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-red-500 text-xs font-medium"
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

//                 {hasAnyFilterOrSort && (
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

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5 text-xs">
//                   {LOW_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 font-semibold"
//                       >
//                         {LOW_COL_LABELS[col]}:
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
//                       Urut: {LOW_COL_LABELS[sortConfig.key]} (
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

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="SKU"
//                     colKey="sku"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.sku}
//                     isOpen={openFilterCol?.key === "sku"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Nama Produk"
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Kategori / PG"
//                     colKey="category"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.category}
//                     isOpen={openFilterCol?.key === "category"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <NumericColumnHeader
//                     label="Stok Akhir"
//                     colKey="total_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <NumericColumnHeader
//                     label="Stok Minimum"
//                     colKey="min_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label="Status"
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 font-semibold text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {d.lowStockProducts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-emerald-600 dark:text-emerald-400 font-semibold text-sm"
//                   >
//                     <CheckCircle className="w-5 h-5 inline mr-1" /> Semua stok
//                     produk berada di atas batas minimum.
//                   </td>
//                 </tr>
//               ) : displayedLowStock.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm"
//                   >
//                     Tidak ada produk stok menipis yang cocok dengan pencarian
//                     atau filter.
//                   </td>
//                 </tr>
//               ) : (
//                 displayedLowStock.map((p) => (
//                   <tr
//                     key={p.id}
//                     className="border-b border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono font-bold text-red-700 dark:text-red-400">
//                       {p.sku}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {p.name}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {p.category || "-"}
//                     </td>
//                     <td className="p-4 text-center font-black text-red-600 dark:text-red-400 text-base">
//                       {p.total_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
//                       {p.min_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/50">
//                         {getLowStockStatus(p)}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <Link
//                         to={`/produk/${p.id}`}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                       >
//                         <Eye className="w-3.5 h-3.5" /> Kartu Stok
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={LOW_COL_LABELS}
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

// // src/pages/InventoryDashboardPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   BarChart2,
//   Archive,
//   Package,
//   AlertTriangle,
//   AlertCircle,
//   Eye,
//   CheckCircle,
//   Search,
//   X,
//   RotateCcw,
// } from "lucide-react";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   Cell,
// } from "recharts";
// import api from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";
// import {
//   useTableColumnControls,
//   TextColumnHeader,
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type LowStockProduct = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit: string;
//   min_stock: number;
//   total_stock: number;
// };

// type InventoryDashData = {
//   totalStock: number;
//   todayIn: number;
//   todayOut: number;
//   lowStockProducts: LowStockProduct[];
//   chart7Labels: string[];
//   chart7In: number[];
//   chart7Out: number[];
//   chart30Labels: string[];
//   chart30Values: number[];
// };

// type LowTextCol = "sku" | "name" | "category" | "status";
// type LowSortCol = LowTextCol | "total_stock" | "min_stock";

// const LOW_TEXT_COLS: readonly LowTextCol[] = [
//   "sku",
//   "name",
//   "category",
//   "status",
// ];

// const CACHE_KEY = "bmp_inventory_dashboard_v1";
// const PG_COLORS = [
//   "#3b82f6",
//   "#6366f1",
//   "#8b5cf6",
//   "#ec4899",
//   "#f59e0b",
//   "#14b8a6",
//   "#64748b",
// ];

// export default function InventoryDashboardPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const colLabels = useMemo<Record<LowSortCol, string>>(
//     () => ({
//       sku: t("inv.colSku"),
//       name: t("invDash.colName"),
//       category: t("inv.colCategoryPg"),
//       total_stock: t("invDash.colFinalStock"),
//       min_stock: t("invDash.colMinStock"),
//       status: t("inv.colStatus"),
//     }),
//     [t]
//   );

//   const getLowStockStatus = useCallback(
//     (p: LowStockProduct) =>
//       p.total_stock <= 0 ? t("invDash.statusOut") : t("invDash.statusLow"),
//     [t]
//   );

//   const initialCacheRef = useRef<InventoryDashData | null>(
//     readSwrCache<InventoryDashData>(CACHE_KEY)
//   );

//   const [data, setData] = useState<InventoryDashData | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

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
//   } = useTableColumnControls<LowTextCol, LowSortCol>(LOW_TEXT_COLS);

//   const fetchDashboard = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/dashboard", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const fresh: InventoryDashData | null = res.data?.data ?? null;
//       if (fresh) {
//         setData(fresh);
//         writeSwrCache(CACHE_KEY, fresh);
//       }
//     } catch (err) {
//       console.error("Failed to load inventory dashboard:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboard(false);
//     const handleUpdated = () => fetchDashboard(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchDashboard]);

//   const lowStockProducts = useMemo(
//     () => data?.lowStockProducts ?? [],
//     [data?.lowStockProducts]
//   );

//   const extractTextCol = useCallback(
//     (p: LowStockProduct, col: LowTextCol): string => {
//       switch (col) {
//         case "sku":
//           return p.sku || "";
//         case "name":
//           return p.name || "";
//         case "category":
//           return p.category || "";
//         case "status":
//           return getLowStockStatus(p);
//       }
//     },
//     [getLowStockStatus]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(lowStockProducts, LOW_TEXT_COLS, extractTextCol),
//     [lowStockProducts, extractTextCol]
//   );

//   const displayedLowStock = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = lowStockProducts.filter((p) => {
//       const statusText = getLowStockStatus(p);
//       if (q !== "") {
//         const haystack = [
//           p.sku,
//           p.name,
//           p.category || "",
//           p.unit || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(p.sku, columnFilters.sku)) return false;
//       if (!matchesTextColumnFilter(p.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(p.category, columnFilters.category))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "total_stock") {
//         cmp = Number(a.total_stock ?? 0) - Number(b.total_stock ?? 0);
//       } else if (key === "min_stock") {
//         cmp = Number(a.min_stock ?? 0) - Number(b.min_stock ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     lowStockProducts,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     getLowStockStatus,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const todayFormatted = new Date().toLocaleDateString(dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   if (loading && !data) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-96" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   const d: InventoryDashData = data || {
//     totalStock: 0,
//     todayIn: 0,
//     todayOut: 0,
//     lowStockProducts: [],
//     chart7Labels: [],
//     chart7In: [],
//     chart7Out: [],
//     chart30Labels: [],
//     chart30Values: [],
//   };

//   const chart7Data = d.chart7Labels.map((label, idx) => ({
//     name: label,
//     inQty: d.chart7In[idx] ?? 0,
//     outQty: d.chart7Out[idx] ?? 0,
//   }));

//   const chart30Data =
//     d.chart30Labels.length > 0
//       ? d.chart30Labels.map((label, idx) => ({
//           name: label,
//           qty: d.chart30Values[idx] ?? 0,
//           color: PG_COLORS[idx % PG_COLORS.length],
//         }))
//       : [{ name: t("invDash.chartNoData"), qty: 0, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             {t("invDash.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("invDash.subtitle")}
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <Link
//             to="/inventory"
//             className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Archive className="w-4 h-4" /> {t("invDash.btnStockOpname")}
//           </Link>
//           <Link
//             to="/produk"
//             className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Package className="w-4 h-4" /> {t("invDash.btnMasterProduct")}
//           </Link>
//         </div>
//       </div>

//       {/* BANNER STOK MENIPIS */}
//       {d.lowStockProducts.length > 0 && (
//         <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
//           <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
//           <div>
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
//               {t("invDash.alertTitle", { count: d.lowStockProducts.length })}
//             </h3>
//             <p className="text-xs text-red-700 dark:text-red-400 mt-1">
//               {t("invDash.alertDesc")}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* 4 KARTU KPI */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiTotalStock")}
//           </p>
//           <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//             {d.totalStock.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             {t("invDash.kpiTotalStockSub")}
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiTodayIn")}
//           </p>
//           <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//             +{d.todayIn.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiTodayOut")}
//           </p>
//           <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//             -{d.todayOut.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiLowStock")}
//           </p>
//           <h3
//             className={`text-2xl font-black mt-1 ${
//               d.lowStockProducts.length > 0
//                 ? "text-red-600 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {d.lowStockProducts.length}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             {t("invDash.kpiLowStockSub")}
//           </p>
//         </div>
//       </div>

//       {/* GRAFIK 7 HARI & 30 HARI */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             {t("invDash.chart7Title")}
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             {t("invDash.chart7Sub")}
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chart7Data}>
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   dataKey="name"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Legend />
//                 <Bar
//                   dataKey="inQty"
//                   name={t("invDash.chartIn")}
//                   fill="#10b981"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//                 <Bar
//                   dataKey="outQty"
//                   name={t("invDash.chartOut")}
//                   fill="#f43f5e"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             {t("invDash.chart30Title")}
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             {t("invDash.chart30Sub")}
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart
//                 data={chart30Data}
//                 layout="vertical"
//                 margin={{ left: 20 }}
//               >
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   horizontal={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   type="number"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   type="category"
//                   dataKey="name"
//                   width={120}
//                   tick={{ fill: "#94a3b8", fontSize: 11 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Bar
//                   dataKey="qty"
//                   name={t("invDash.chartQtyOut")}
//                   radius={[0, 6, 6, 0]}
//                   animationDuration={250}
//                 >
//                   {chart30Data.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* TABEL STOK MENIPIS */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-200 dark:border-red-900/40 overflow-hidden">
//         <div className="p-4 border-b border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20 space-y-3">
//           <div className="flex items-center justify-between gap-2">
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm uppercase tracking-wide flex items-center gap-2">
//               <AlertCircle className="w-4 h-4" /> {t("invDash.lowTableTitle")}
//             </h3>
//             <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white">
//               {t("invDash.itemCount", {
//                 shown: displayedLowStock.length,
//                 total: d.lowStockProducts.length,
//               })}
//             </span>
//           </div>

//           {d.lowStockProducts.length > 0 && (
//             <div className="space-y-2">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder={t("invDash.searchPlaceholder")}
//                     className="w-full pl-9 pr-9 py-2 border border-red-200 dark:border-red-900/50 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-red-500 text-xs font-medium"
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

//                 {hasAnyFilterOrSort && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSearch("");
//                       resetAllColumnControls();
//                     }}
//                     className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> {t("inv.resetFilter")}
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5 text-xs">
//                   {LOW_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 font-semibold"
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("inv.startsWith")} "${f.firstLetter}"`}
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
//                       {t("inv.sortPrefix")} {colLabels[sortConfig.key]} (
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

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.sku}
//                     colKey="sku"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.sku}
//                     isOpen={openFilterCol?.key === "sku"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.name}
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.category}
//                     colKey="category"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.category}
//                     isOpen={openFilterCol?.key === "category"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <NumericColumnHeader
//                     label={colLabels.total_stock}
//                     colKey="total_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <NumericColumnHeader
//                     label={colLabels.min_stock}
//                     colKey="min_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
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
//                 <th className="p-4 font-semibold text-center">
//                   {t("inv.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {d.lowStockProducts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-emerald-600 dark:text-emerald-400 font-semibold text-sm"
//                   >
//                     <CheckCircle className="w-5 h-5 inline mr-1" />{" "}
//                     {t("invDash.allSafe")}
//                   </td>
//                 </tr>
//               ) : displayedLowStock.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm"
//                   >
//                     {t("invDash.emptyFiltered")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedLowStock.map((p) => (
//                   <tr
//                     key={p.id}
//                     className="border-b border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono font-bold text-red-700 dark:text-red-400">
//                       {p.sku}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                       {p.name}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                       {p.category || "-"}
//                     </td>
//                     <td className="p-4 text-center font-black text-red-600 dark:text-red-400 text-base">
//                       {p.total_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
//                       {p.min_stock.toLocaleString("id-ID")} {p.unit}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/50">
//                         {getLowStockStatus(p)}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <Link
//                         to={`/produk/${p.id}`}
//                         className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                       >
//                         <Eye className="w-3.5 h-3.5" />{" "}
//                         {t("invDash.stockCardLink")}
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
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

// // src/pages/InventoryDashboardPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import { Link } from "react-router-dom";
// import {
//   BarChart2,
//   Archive,
//   Package,
//   AlertTriangle,
//   AlertCircle,
//   Eye,
//   CheckCircle,
//   Search,
//   X,
//   RotateCcw,
// } from "lucide-react";
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   Cell,
// } from "recharts";
// import api from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";
// import {
//   useTableColumnControls,
//   TextColumnHeader,
//   NumericColumnHeader,
//   ColumnFilterPopover,
//   matchesTextColumnFilter,
//   collectFirstLetters,
//   compareStringsId,
// } from "../components/TableColumnTools";

// type LowStockProduct = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit: string;
//   min_stock: number;
//   total_stock: number;
// };

// type InventoryDashData = {
//   totalStock: number;
//   todayIn: number;
//   todayOut: number;
//   lowStockProducts: LowStockProduct[];
//   inStockProducts?: LowStockProduct[];
//   chart7Labels: string[];
//   chart7In: number[];
//   chart7Out: number[];
//   chart30Labels: string[];
//   chart30Values: number[];
// };

// type StockFilterMode = "alert" | "in_stock" | "out_of_stock";

// type LowTextCol = "sku" | "name" | "category" | "status";
// type LowSortCol = LowTextCol | "total_stock" | "min_stock";

// const LOW_TEXT_COLS: readonly LowTextCol[] = [
//   "sku",
//   "name",
//   "category",
//   "status",
// ];

// const CACHE_KEY = "bmp_inventory_dashboard_v2";
// const PG_COLORS = [
//   "#3b82f6",
//   "#6366f1",
//   "#8b5cf6",
//   "#ec4899",
//   "#f59e0b",
//   "#14b8a6",
//   "#64748b",
// ];

// export default function InventoryDashboardPage() {
//   const { t, locale } = useLanguage();
//   const isEn = locale === "en";
//   const dateLocale = isEn ? "en-US" : "id-ID";

//   const colLabels = useMemo<Record<LowSortCol, string>>(
//     () => ({
//       sku: t("inv.colSku"),
//       name: t("invDash.colName"),
//       category: t("inv.colCategoryPg"),
//       total_stock: t("invDash.colFinalStock"),
//       min_stock: t("invDash.colMinStock"),
//       status: t("inv.colStatus"),
//     }),
//     [t]
//   );

//   const getProductStatus = useCallback(
//     (p: LowStockProduct) => {
//       if (Number(p.total_stock ?? 0) <= 0) return t("invDash.statusOut");
//       if (Number(p.total_stock ?? 0) <= Number(p.min_stock ?? 0)) {
//         return t("invDash.statusLow");
//       }
//       return isEn ? "In Stock" : "Stok Aman";
//     },
//     [t, isEn]
//   );

//   const initialCacheRef = useRef<InventoryDashData | null>(
//     readSwrCache<InventoryDashData>(CACHE_KEY)
//   );

//   const [data, setData] = useState<InventoryDashData | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

//   const [stockFilter, setStockFilter] = useState<StockFilterMode>("alert");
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
//   } = useTableColumnControls<LowTextCol, LowSortCol>(LOW_TEXT_COLS);

//   const fetchDashboard = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/dashboard", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const fresh: InventoryDashData | null = res.data?.data ?? null;
//       if (fresh) {
//         setData(fresh);
//         writeSwrCache(CACHE_KEY, fresh);
//       }
//     } catch (err) {
//       console.error("Failed to load inventory dashboard:", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDashboard(false);
//     const handleUpdated = () => fetchDashboard(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchDashboard]);

//   const lowStockProducts = useMemo(
//     () => data?.lowStockProducts ?? [],
//     [data?.lowStockProducts]
//   );

//   // Jika backend mengirim inStockProducts (semua produk berstok > 0 termasuk stok aman), gunakan itu;
//   // jika belum, otomatis filter produk berstok > 0 dari lowStockProducts.
//   const inStockProducts = useMemo(() => {
//     if (Array.isArray(data?.inStockProducts)) {
//       return data.inStockProducts;
//     }
//     return lowStockProducts.filter((p) => Number(p.total_stock ?? 0) > 0);
//   }, [data?.inStockProducts, lowStockProducts]);

//   const outOfStockProducts = useMemo(
//     () => lowStockProducts.filter((p) => Number(p.total_stock ?? 0) <= 0),
//     [lowStockProducts]
//   );

//   const sourceProducts = useMemo(() => {
//     if (stockFilter === "in_stock") return inStockProducts;
//     if (stockFilter === "out_of_stock") return outOfStockProducts;
//     return lowStockProducts;
//   }, [stockFilter, inStockProducts, outOfStockProducts, lowStockProducts]);

//   const extractTextCol = useCallback(
//     (p: LowStockProduct, col: LowTextCol): string => {
//       switch (col) {
//         case "sku":
//           return p.sku || "";
//         case "name":
//           return p.name || "";
//         case "category":
//           return p.category || "";
//         case "status":
//           return getProductStatus(p);
//       }
//     },
//     [getProductStatus]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(sourceProducts, LOW_TEXT_COLS, extractTextCol),
//     [sourceProducts, extractTextCol]
//   );

//   const displayedProducts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = sourceProducts.filter((p) => {
//       const statusText = getProductStatus(p);
//       if (q !== "") {
//         const haystack = [
//           p.sku,
//           p.name,
//           p.category || "",
//           p.unit || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(p.sku, columnFilters.sku)) return false;
//       if (!matchesTextColumnFilter(p.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(p.category, columnFilters.category))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "total_stock") {
//         cmp = Number(a.total_stock ?? 0) - Number(b.total_stock ?? 0);
//       } else if (key === "min_stock") {
//         cmp = Number(a.min_stock ?? 0) - Number(b.min_stock ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     sourceProducts,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     getProductStatus,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const isInStockTab = stockFilter === "in_stock";

//   const todayFormatted = new Date().toLocaleDateString(dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });

//   if (loading && !data) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-96" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-56" />
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   const d: InventoryDashData = data || {
//     totalStock: 0,
//     todayIn: 0,
//     todayOut: 0,
//     lowStockProducts: [],
//     inStockProducts: [],
//     chart7Labels: [],
//     chart7In: [],
//     chart7Out: [],
//     chart30Labels: [],
//     chart30Values: [],
//   };

//   const chart7Data = d.chart7Labels.map((label, idx) => ({
//     name: label,
//     inQty: d.chart7In[idx] ?? 0,
//     outQty: d.chart7Out[idx] ?? 0,
//   }));

//   const chart30Data =
//     d.chart30Labels.length > 0
//       ? d.chart30Labels.map((label, idx) => ({
//           name: label,
//           qty: d.chart30Values[idx] ?? 0,
//           color: PG_COLORS[idx % PG_COLORS.length],
//         }))
//       : [{ name: t("invDash.chartNoData"), qty: 0, color: "#cbd5e1" }];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             {t("invDash.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("invDash.subtitle")}
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <Link
//             to="/inventory"
//             className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Archive className="w-4 h-4" /> {t("invDash.btnStockOpname")}
//           </Link>
//           <Link
//             to="/produk"
//             className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Package className="w-4 h-4" /> {t("invDash.btnMasterProduct")}
//           </Link>
//         </div>
//       </div>

//       {/* BANNER STOK MENIPIS */}
//       {d.lowStockProducts.length > 0 && (
//         <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
//           <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
//           <div>
//             <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
//               {t("invDash.alertTitle", { count: d.lowStockProducts.length })}
//             </h3>
//             <p className="text-xs text-red-700 dark:text-red-400 mt-1">
//               {t("invDash.alertDesc")}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* 4 KARTU KPI */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiTotalStock")}
//           </p>
//           <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//             {d.totalStock.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             {t("invDash.kpiTotalStockSub")}
//           </p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiTodayIn")}
//           </p>
//           <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//             +{d.todayIn.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiTodayOut")}
//           </p>
//           <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//             -{d.todayOut.toLocaleString("id-ID")}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
//           <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//             {t("invDash.kpiLowStock")}
//           </p>
//           <h3
//             className={`text-2xl font-black mt-1 ${
//               d.lowStockProducts.length > 0
//                 ? "text-red-600 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {d.lowStockProducts.length}
//           </h3>
//           <p className="text-[11px] text-slate-400 mt-1">
//             {t("invDash.kpiLowStockSub")}
//           </p>
//         </div>
//       </div>

//       {/* GRAFIK 7 HARI & 30 HARI */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             {t("invDash.chart7Title")}
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             {t("invDash.chart7Sub")}
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chart7Data}>
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   vertical={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   dataKey="name"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Legend />
//                 <Bar
//                   dataKey="inQty"
//                   name={t("invDash.chartIn")}
//                   fill="#10b981"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//                 <Bar
//                   dataKey="outQty"
//                   name={t("invDash.chartOut")}
//                   fill="#f43f5e"
//                   radius={[6, 6, 0, 0]}
//                   animationDuration={250}
//                 />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
//             {t("invDash.chart30Title")}
//           </h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
//             {t("invDash.chart30Sub")}
//           </p>
//           <div className="h-72 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart
//                 data={chart30Data}
//                 layout="vertical"
//                 margin={{ left: 20 }}
//               >
//                 <CartesianGrid
//                   strokeDasharray="3 3"
//                   horizontal={false}
//                   stroke="#94a3b8"
//                   opacity={0.25}
//                 />
//                 <XAxis
//                   type="number"
//                   tick={{ fill: "#94a3b8", fontSize: 12 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <YAxis
//                   type="category"
//                   dataKey="name"
//                   width={120}
//                   tick={{ fill: "#94a3b8", fontSize: 11 }}
//                   axisLine={false}
//                   tickLine={false}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: "#1e293b",
//                     borderColor: "#334155",
//                     borderRadius: "8px",
//                     color: "#f8fafc",
//                   }}
//                 />
//                 <Bar
//                   dataKey="qty"
//                   name={t("invDash.chartQtyOut")}
//                   radius={[0, 6, 6, 0]}
//                   animationDuration={250}
//                 >
//                   {chart30Data.map((entry, idx) => (
//                     <Cell key={idx} fill={entry.color} />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* TABEL MONITORING STOK (MENIPIS / MASIH ADA STOK / KOSONG) */}
//       <div
//         className={`bg-white dark:bg-slate-800 rounded-xl shadow-sm border overflow-hidden transition-colors ${
//           isInStockTab
//             ? "border-emerald-200 dark:border-emerald-900/40"
//             : "border-red-200 dark:border-red-900/40"
//         }`}
//       >
//         <div
//           className={`p-4 border-b space-y-3 transition-colors ${
//             isInStockTab
//               ? "border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/70 dark:bg-emerald-900/20"
//               : "border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20"
//           }`}
//         >
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
//             <h3
//               className={`font-bold text-sm uppercase tracking-wide flex items-center gap-2 ${
//                 isInStockTab
//                   ? "text-emerald-800 dark:text-emerald-300"
//                   : "text-red-800 dark:text-red-300"
//               }`}
//             >
//               {isInStockTab ? (
//                 <Package className="w-4 h-4" />
//               ) : (
//                 <AlertCircle className="w-4 h-4" />
//               )}
//               {isInStockTab
//                 ? isEn
//                   ? "Products with Available Stock (> 0)"
//                   : "Produk dengan Stok Masih Tersedia (> 0)"
//                 : stockFilter === "out_of_stock"
//                 ? isEn
//                   ? "Out of Stock Products (0)"
//                   : "Produk dengan Stok Kosong (0)"
//                 : t("invDash.lowTableTitle")}
//             </h3>

//             <span
//               className={`px-2.5 py-0.5 rounded-full text-xs font-bold text-white self-start sm:self-auto ${
//                 isInStockTab ? "bg-emerald-600" : "bg-red-600"
//               }`}
//             >
//               {t("invDash.itemCount", {
//                 shown: displayedProducts.length,
//                 total: sourceProducts.length,
//               })}
//             </span>
//           </div>

//           {/* FILTER PILIHAN STATUS STOK */}
//           <div className="flex flex-wrap items-center gap-2">
//             <button
//               type="button"
//               onClick={() => setStockFilter("alert")}
//               className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
//                 stockFilter === "alert"
//                   ? "bg-red-600 text-white border-red-600 shadow-sm"
//                   : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-red-50 dark:hover:bg-red-900/20"
//               }`}
//             >
//               {isEn ? "Low & Empty" : "Menipis & Kosong"} (
//               {lowStockProducts.length})
//             </button>

//             <button
//               type="button"
//               onClick={() => setStockFilter("in_stock")}
//               className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
//                 stockFilter === "in_stock"
//                   ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
//                   : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
//               }`}
//             >
//               {isEn ? "In Stock (> 0)" : "Stok Masih Ada (> 0)"} (
//               {inStockProducts.length})
//             </button>

//             <button
//               type="button"
//               onClick={() => setStockFilter("out_of_stock")}
//               className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
//                 stockFilter === "out_of_stock"
//                   ? "bg-rose-700 text-white border-rose-700 shadow-sm"
//                   : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
//               }`}
//             >
//               {isEn ? "Out of Stock (0)" : "Stok Kosong (0)"} (
//               {outOfStockProducts.length})
//             </button>
//           </div>

//           {(sourceProducts.length > 0 || hasAnyFilterOrSort) && (
//             <div className="space-y-2">
//               <div className="flex flex-col sm:flex-row items-center gap-2">
//                 <div className="relative flex-1 w-full">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//                   <input
//                     type="text"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder={t("invDash.searchPlaceholder")}
//                     className={`w-full pl-9 pr-9 py-2 border bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 text-xs font-medium ${
//                       isInStockTab
//                         ? "border-emerald-200 dark:border-emerald-900/50 focus:ring-emerald-500"
//                         : "border-red-200 dark:border-red-900/50 focus:ring-red-500"
//                     }`}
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

//                 {hasAnyFilterOrSort && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSearch("");
//                       resetAllColumnControls();
//                     }}
//                     className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
//                   >
//                     <RotateCcw className="w-3.5 h-3.5" /> {t("inv.resetFilter")}
//                   </button>
//                 )}
//               </div>

//               {hasAnyFilterOrSort && (
//                 <div className="flex flex-wrap items-center gap-1.5 text-xs">
//                   {LOW_TEXT_COLS.map((col) => {
//                     const f = columnFilters[col];
//                     if (!f.text.trim() && !f.firstLetter) return null;
//                     return (
//                       <span
//                         key={col}
//                         className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold ${
//                           isInStockTab
//                             ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
//                             : "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
//                         }`}
//                       >
//                         {colLabels[col]}:
//                         {f.firstLetter &&
//                           ` ${t("inv.startsWith")} "${f.firstLetter}"`}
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
//                       {t("inv.sortPrefix")} {colLabels[sortConfig.key]} (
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

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[750px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.sku}
//                     colKey="sku"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.sku}
//                     isOpen={openFilterCol?.key === "sku"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.name}
//                     colKey="name"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.name}
//                     isOpen={openFilterCol?.key === "name"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.category}
//                     colKey="category"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.category}
//                     isOpen={openFilterCol?.key === "category"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <NumericColumnHeader
//                     label={colLabels.total_stock}
//                     colKey="total_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <NumericColumnHeader
//                     label={colLabels.min_stock}
//                     colKey="min_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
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
//                 <th className="p-4 font-semibold text-center">
//                   {t("inv.colAction")}
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {sourceProducts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className={`p-8 text-center font-semibold text-sm ${
//                       isInStockTab
//                         ? "text-slate-500 dark:text-slate-400"
//                         : "text-emerald-600 dark:text-emerald-400"
//                     }`}
//                   >
//                     {isInStockTab ? (
//                       isEn ? (
//                         "No products with available stock (> 0)."
//                       ) : (
//                         "Belum ada produk dengan stok tersedia (> 0)."
//                       )
//                     ) : (
//                       <>
//                         <CheckCircle className="w-5 h-5 inline mr-1" />{" "}
//                         {stockFilter === "out_of_stock"
//                           ? isEn
//                             ? "No out-of-stock products."
//                             : "Tidak ada produk dengan stok kosong."
//                           : t("invDash.allSafe")}
//                       </>
//                     )}
//                   </td>
//                 </tr>
//               ) : displayedProducts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm"
//                   >
//                     {t("invDash.emptyFiltered")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedProducts.map((p) => {
//                   const isOut = Number(p.total_stock ?? 0) <= 0;
//                   const isLow =
//                     !isOut &&
//                     Number(p.total_stock ?? 0) <= Number(p.min_stock ?? 0);

//                   return (
//                     <tr
//                       key={p.id}
//                       className={`border-b transition-colors ${
//                         isOut
//                           ? "border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20"
//                           : isLow
//                           ? "border-amber-50 dark:border-slate-700 bg-amber-50/30 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20"
//                           : "border-slate-100 dark:border-slate-700 hover:bg-emerald-50/40 dark:hover:bg-emerald-900/15"
//                       }`}
//                     >
//                       <td
//                         className={`p-4 text-sm font-mono font-bold ${
//                           isOut
//                             ? "text-red-700 dark:text-red-400"
//                             : isLow
//                             ? "text-amber-700 dark:text-amber-400"
//                             : "text-teal-700 dark:text-teal-400"
//                         }`}
//                       >
//                         {p.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {p.name}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                         {p.category || "-"}
//                       </td>
//                       <td
//                         className={`p-4 text-center font-black text-base ${
//                           isOut
//                             ? "text-red-600 dark:text-red-400"
//                             : isLow
//                             ? "text-amber-600 dark:text-amber-400"
//                             : "text-emerald-600 dark:text-emerald-400"
//                         }`}
//                       >
//                         {p.total_stock.toLocaleString("id-ID")} {p.unit}
//                       </td>
//                       <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
//                         {p.min_stock.toLocaleString("id-ID")} {p.unit}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span
//                           className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
//                             isOut
//                               ? "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/50"
//                               : isLow
//                               ? "bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/50"
//                               : "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50"
//                           }`}
//                         >
//                           {getProductStatus(p)}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <Link
//                           to={`/produk/${p.id}`}
//                           className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
//                         >
//                           <Eye className="w-3.5 h-3.5" />{" "}
//                           {t("invDash.stockCardLink")}
//                         </Link>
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
//     </div>
//   );
// }

// src/pages/InventoryDashboardPage.tsx
import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  BarChart2,
  Archive,
  Package,
  AlertTriangle,
  AlertCircle,
  Eye,
  CheckCircle,
  Search,
  X,
  RotateCcw,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";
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
} from "../components/TableColumnTools";
import PaginationBar from "../components/PaginationBar";

type LowStockProduct = {
  id: number;
  sku: string;
  name: string;
  category?: string | null;
  unit: string;
  min_stock: number;
  total_stock: number;
};

type InventoryDashData = {
  totalStock: number;
  todayIn: number;
  todayOut: number;
  lowStockProducts: LowStockProduct[];
  inStockProducts?: LowStockProduct[];
  chart7Labels: string[];
  chart7In: number[];
  chart7Out: number[];
  chart30Labels: string[];
  chart30Values: number[];
};

type StockFilterMode = "alert" | "in_stock" | "out_of_stock";

type LowTextCol = "sku" | "name" | "category" | "status";
type LowSortCol = LowTextCol | "total_stock" | "min_stock";

const LOW_TEXT_COLS: readonly LowTextCol[] = [
  "sku",
  "name",
  "category",
  "status",
];

const CACHE_KEY = "bmp_inventory_dashboard_v2";
const PG_COLORS = [
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#14b8a6",
  "#64748b",
];

export default function InventoryDashboardPage() {
  const { t, locale } = useLanguage();
  const isEn = locale === "en";
  const dateLocale = isEn ? "en-US" : "id-ID";

  const colLabels = useMemo<Record<LowSortCol, string>>(
    () => ({
      sku: t("inv.colSku"),
      name: t("invDash.colName"),
      category: t("inv.colCategoryPg"),
      total_stock: t("invDash.colFinalStock"),
      min_stock: t("invDash.colMinStock"),
      status: t("inv.colStatus"),
    }),
    [t]
  );

  const getProductStatus = useCallback(
    (p: LowStockProduct) => {
      if (Number(p.total_stock ?? 0) <= 0) return t("invDash.statusOut");
      if (Number(p.total_stock ?? 0) <= Number(p.min_stock ?? 0)) {
        return t("invDash.statusLow");
      }
      return isEn ? "In Stock" : "Stok Aman";
    },
    [t, isEn]
  );

  const initialCacheRef = useRef<InventoryDashData | null>(
    readSwrCache<InventoryDashData>(CACHE_KEY)
  );

  const [data, setData] = useState<InventoryDashData | null>(
    () => initialCacheRef.current
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );

  const [stockFilter, setStockFilter] = useState<StockFilterMode>("alert");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const tableTopRef = useRef<HTMLDivElement | null>(null);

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
  } = useTableColumnControls<LowTextCol, LowSortCol>(LOW_TEXT_COLS);

  const fetchDashboard = useCallback(async (forceRefresh = false) => {
    try {
      const res = await api.get("/inventory/dashboard", {
        params: forceRefresh ? { refresh: 1 } : undefined,
      });
      const fresh: InventoryDashData | null = res.data?.data ?? null;
      if (fresh) {
        setData(fresh);
        writeSwrCache(CACHE_KEY, fresh);
      }
    } catch (err) {
      console.error("Failed to load inventory dashboard:", err);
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

  const lowStockProducts = useMemo(
    () => data?.lowStockProducts ?? [],
    [data?.lowStockProducts]
  );

  // Jika backend mengirim inStockProducts (semua produk berstok > 0 termasuk stok aman), gunakan itu;
  // jika belum, otomatis filter produk berstok > 0 dari lowStockProducts.
  const inStockProducts = useMemo(() => {
    if (Array.isArray(data?.inStockProducts)) {
      return data.inStockProducts;
    }
    return lowStockProducts.filter((p) => Number(p.total_stock ?? 0) > 0);
  }, [data?.inStockProducts, lowStockProducts]);

  const outOfStockProducts = useMemo(
    () => lowStockProducts.filter((p) => Number(p.total_stock ?? 0) <= 0),
    [lowStockProducts]
  );

  const sourceProducts = useMemo(() => {
    if (stockFilter === "in_stock") return inStockProducts;
    if (stockFilter === "out_of_stock") return outOfStockProducts;
    return lowStockProducts;
  }, [stockFilter, inStockProducts, outOfStockProducts, lowStockProducts]);

  const extractTextCol = useCallback(
    (p: LowStockProduct, col: LowTextCol): string => {
      switch (col) {
        case "sku":
          return p.sku || "";
        case "name":
          return p.name || "";
        case "category":
          return p.category || "";
        case "status":
          return getProductStatus(p);
      }
    },
    [getProductStatus]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(sourceProducts, LOW_TEXT_COLS, extractTextCol),
    [sourceProducts, extractTextCol]
  );

  const displayedProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = sourceProducts.filter((p) => {
      const statusText = getProductStatus(p);
      if (q !== "") {
        const haystack = [
          p.sku,
          p.name,
          p.category || "",
          p.unit || "",
          statusText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(p.sku, columnFilters.sku)) return false;
      if (!matchesTextColumnFilter(p.name, columnFilters.name)) return false;
      if (!matchesTextColumnFilter(p.category, columnFilters.category))
        return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
        return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "total_stock") {
        cmp = Number(a.total_stock ?? 0) - Number(b.total_stock ?? 0);
      } else if (key === "min_stock") {
        cmp = Number(a.min_stock ?? 0) - Number(b.min_stock ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    sourceProducts,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    getProductStatus,
  ]);

  const hasAnyFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  useEffect(() => {
    setCurrentPage(1);
  }, [stockFilter, search, columnFilters, sortConfig, pageSize]);

  const totalPages = Math.max(
    1,
    Math.ceil(displayedProducts.length / pageSize)
  );
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return displayedProducts.slice(start, start + pageSize);
  }, [displayedProducts, safePage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  const isInStockTab = stockFilter === "in_stock";

  const todayFormatted = new Date().toLocaleDateString(dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  if (loading && !data) {
    return (
      <div className="space-y-6 pb-10 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-64" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-96" />
          </div>
          <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded w-56" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
        <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
      </div>
    );
  }

  const d: InventoryDashData = data || {
    totalStock: 0,
    todayIn: 0,
    todayOut: 0,
    lowStockProducts: [],
    inStockProducts: [],
    chart7Labels: [],
    chart7In: [],
    chart7Out: [],
    chart30Labels: [],
    chart30Values: [],
  };

  const chart7Data = d.chart7Labels.map((label, idx) => ({
    name: label,
    inQty: d.chart7In[idx] ?? 0,
    outQty: d.chart7Out[idx] ?? 0,
  }));

  const chart30Data =
    d.chart30Labels.length > 0
      ? d.chart30Labels.map((label, idx) => ({
          name: label,
          qty: d.chart30Values[idx] ?? 0,
          color: PG_COLORS[idx % PG_COLORS.length],
        }))
      : [{ name: t("invDash.chartNoData"), qty: 0, color: "#cbd5e1" }];

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
            {t("invDash.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("invDash.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Link
            to="/inventory"
            className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Archive className="w-4 h-4" /> {t("invDash.btnStockOpname")}
          </Link>
          <Link
            to="/produk"
            className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Package className="w-4 h-4" /> {t("invDash.btnMasterProduct")}
          </Link>
        </div>
      </div>

      {/* BANNER STOK MENIPIS */}
      {d.lowStockProducts.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
              {t("invDash.alertTitle", { count: d.lowStockProducts.length })}
            </h3>
            <p className="text-xs text-red-700 dark:text-red-400 mt-1">
              {t("invDash.alertDesc")}
            </p>
          </div>
        </div>
      )}

      {/* 4 KARTU KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            {t("invDash.kpiTotalStock")}
          </p>
          <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
            {d.totalStock.toLocaleString("id-ID")}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {t("invDash.kpiTotalStockSub")}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            {t("invDash.kpiTodayIn")}
          </p>
          <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            +{d.todayIn.toLocaleString("id-ID")}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            {t("invDash.kpiTodayOut")}
          </p>
          <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
            -{d.todayOut.toLocaleString("id-ID")}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            {t("invDash.kpiLowStock")}
          </p>
          <h3
            className={`text-2xl font-black mt-1 ${
              d.lowStockProducts.length > 0
                ? "text-red-600 dark:text-red-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {d.lowStockProducts.length}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            {t("invDash.kpiLowStockSub")}
          </p>
        </div>
      </div>

      {/* GRAFIK 7 HARI & 30 HARI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
            {t("invDash.chart7Title")}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            {t("invDash.chart7Sub")}
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart7Data}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#94a3b8"
                  opacity={0.25}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="inQty"
                  name={t("invDash.chartIn")}
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                  animationDuration={250}
                />
                <Bar
                  dataKey="outQty"
                  name={t("invDash.chartOut")}
                  fill="#f43f5e"
                  radius={[6, 6, 0, 0]}
                  animationDuration={250}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
            {t("invDash.chart30Title")}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            {t("invDash.chart30Sub")}
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chart30Data}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#94a3b8"
                  opacity={0.25}
                />
                <XAxis
                  type="number"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#f8fafc",
                  }}
                />
                <Bar
                  dataKey="qty"
                  name={t("invDash.chartQtyOut")}
                  radius={[0, 6, 6, 0]}
                  animationDuration={250}
                >
                  {chart30Data.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* TABEL MONITORING STOK (MENIPIS / MASIH ADA STOK / KOSONG) */}
      <div
        ref={tableTopRef}
        className={`bg-white dark:bg-slate-800 rounded-xl shadow-sm border overflow-hidden transition-colors ${
          isInStockTab
            ? "border-emerald-200 dark:border-emerald-900/40"
            : "border-red-200 dark:border-red-900/40"
        }`}
      >
        <div
          className={`p-4 border-b space-y-3 transition-colors ${
            isInStockTab
              ? "border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/70 dark:bg-emerald-900/20"
              : "border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3
              className={`font-bold text-sm uppercase tracking-wide flex items-center gap-2 ${
                isInStockTab
                  ? "text-emerald-800 dark:text-emerald-300"
                  : "text-red-800 dark:text-red-300"
              }`}
            >
              {isInStockTab ? (
                <Package className="w-4 h-4" />
              ) : (
                <AlertCircle className="w-4 h-4" />
              )}
              {isInStockTab
                ? isEn
                  ? "Products with Available Stock (> 0)"
                  : "Produk dengan Stok Masih Tersedia (> 0)"
                : stockFilter === "out_of_stock"
                ? isEn
                  ? "Out of Stock Products (0)"
                  : "Produk dengan Stok Kosong (0)"
                : t("invDash.lowTableTitle")}
            </h3>

            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold text-white self-start sm:self-auto ${
                isInStockTab ? "bg-emerald-600" : "bg-red-600"
              }`}
            >
              {t("invDash.itemCount", {
                shown: displayedProducts.length,
                total: sourceProducts.length,
              })}
            </span>
          </div>

          {/* FILTER PILIHAN STATUS STOK */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStockFilter("alert")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                stockFilter === "alert"
                  ? "bg-red-600 text-white border-red-600 shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              }`}
            >
              {isEn ? "Low & Empty" : "Menipis & Kosong"} (
              {lowStockProducts.length})
            </button>

            <button
              type="button"
              onClick={() => setStockFilter("in_stock")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                stockFilter === "in_stock"
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
              }`}
            >
              {isEn ? "In Stock (> 0)" : "Stok Masih Ada (> 0)"} (
              {inStockProducts.length})
            </button>

            <button
              type="button"
              onClick={() => setStockFilter("out_of_stock")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                stockFilter === "out_of_stock"
                  ? "bg-rose-700 text-white border-rose-700 shadow-sm"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
              }`}
            >
              {isEn ? "Out of Stock (0)" : "Stok Kosong (0)"} (
              {outOfStockProducts.length})
            </button>
          </div>

          {(sourceProducts.length > 0 || hasAnyFilterOrSort) && (
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t("invDash.searchPlaceholder")}
                    className={`w-full pl-9 pr-9 py-2 border bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 text-xs font-medium ${
                      isInStockTab
                        ? "border-emerald-200 dark:border-emerald-900/50 focus:ring-emerald-500"
                        : "border-red-200 dark:border-red-900/50 focus:ring-red-500"
                    }`}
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

                {hasAnyFilterOrSort && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      resetAllColumnControls();
                    }}
                    className="bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-3 py-2 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {t("inv.resetFilter")}
                  </button>
                )}
              </div>

              {hasAnyFilterOrSort && (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {LOW_TEXT_COLS.map((col) => {
                    const f = columnFilters[col];
                    if (!f.text.trim() && !f.firstLetter) return null;
                    return (
                      <span
                        key={col}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold ${
                          isInStockTab
                            ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                            : "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
                        }`}
                      >
                        {colLabels[col]}:
                        {f.firstLetter &&
                          ` ${t("inv.startsWith")} "${f.firstLetter}"`}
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
                      {t("inv.sortPrefix")} {colLabels[sortConfig.key]} (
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.sku}
                    colKey="sku"
                    sortConfig={sortConfig}
                    filter={columnFilters.sku}
                    isOpen={openFilterCol?.key === "sku"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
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
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.category}
                    colKey="category"
                    sortConfig={sortConfig}
                    filter={columnFilters.category}
                    isOpen={openFilterCol?.key === "category"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center">
                  <NumericColumnHeader
                    label={colLabels.total_stock}
                    colKey="total_stock"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="center"
                  />
                </th>
                <th className="p-4 text-center">
                  <NumericColumnHeader
                    label={colLabels.min_stock}
                    colKey="min_stock"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="center"
                  />
                </th>
                <th className="p-4 text-center">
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
                <th className="p-4 font-semibold text-center">
                  {t("inv.colAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {sourceProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className={`p-8 text-center font-semibold text-sm ${
                      isInStockTab
                        ? "text-slate-500 dark:text-slate-400"
                        : "text-emerald-600 dark:text-emerald-400"
                    }`}
                  >
                    {isInStockTab ? (
                      isEn ? (
                        "No products with available stock (> 0)."
                      ) : (
                        "Belum ada produk dengan stok tersedia (> 0)."
                      )
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 inline mr-1" />{" "}
                        {stockFilter === "out_of_stock"
                          ? isEn
                            ? "No out-of-stock products."
                            : "Tidak ada produk dengan stok kosong."
                          : t("invDash.allSafe")}
                      </>
                    )}
                  </td>
                </tr>
              ) : displayedProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm"
                  >
                    {t("invDash.emptyFiltered")}
                  </td>
                </tr>
              ) : (
                paginatedProducts.map((p) => {
                  const isOut = Number(p.total_stock ?? 0) <= 0;
                  const isLow =
                    !isOut &&
                    Number(p.total_stock ?? 0) <= Number(p.min_stock ?? 0);

                  return (
                    <tr
                      key={p.id}
                      className={`border-b transition-colors ${
                        isOut
                          ? "border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20"
                          : isLow
                          ? "border-amber-50 dark:border-slate-700 bg-amber-50/30 dark:bg-amber-900/10 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                          : "border-slate-100 dark:border-slate-700 hover:bg-emerald-50/40 dark:hover:bg-emerald-900/15"
                      }`}
                    >
                      <td
                        className={`p-4 text-sm font-mono font-bold ${
                          isOut
                            ? "text-red-700 dark:text-red-400"
                            : isLow
                            ? "text-amber-700 dark:text-amber-400"
                            : "text-teal-700 dark:text-teal-400"
                        }`}
                      >
                        {p.sku}
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                        {p.name}
                      </td>
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                        {p.category || "-"}
                      </td>
                      <td
                        className={`p-4 text-center font-black text-base ${
                          isOut
                            ? "text-red-600 dark:text-red-400"
                            : isLow
                            ? "text-amber-600 dark:text-amber-400"
                            : "text-emerald-600 dark:text-emerald-400"
                        }`}
                      >
                        {p.total_stock.toLocaleString("id-ID")} {p.unit}
                      </td>
                      <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
                        {p.min_stock.toLocaleString("id-ID")} {p.unit}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                            isOut
                              ? "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/50"
                              : isLow
                              ? "bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/50"
                              : "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50"
                          }`}
                        >
                          {getProductStatus(p)}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <Link
                          to={`/produk/${p.id}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <Eye className="w-3.5 h-3.5" />{" "}
                          {t("invDash.stockCardLink")}
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <PaginationBar
          currentPage={safePage}
          totalItems={displayedProducts.length}
          pageSize={pageSize}
          itemUnit={isEn ? "products" : "produk"}
          accent={isInStockTab ? "emerald" : "rose"}
          isEn={isEn}
          onPageChange={handlePageChange}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />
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