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
import { useEffect, useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  BarChart2,
  Archive,
  Package,
  AlertTriangle,
  AlertCircle,
  Eye,
  CheckCircle,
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
import { readSwrCache, writeSwrCache } from "../lib/swrCache";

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
  chart7Labels: string[];
  chart7In: number[];
  chart7Out: number[];
  chart30Labels: string[];
  chart30Values: number[];
};

const CACHE_KEY = "bmp_inventory_dashboard_v1";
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
  const initialCacheRef = useRef<InventoryDashData | null>(
    readSwrCache<InventoryDashData>(CACHE_KEY)
  );

  const [data, setData] = useState<InventoryDashData | null>(
    () => initialCacheRef.current
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );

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
      console.error("Gagal memuat dashboard inventory:", err);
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

  const todayFormatted = new Date().toLocaleDateString("id-ID", {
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
    chart7Labels: [],
    chart7In: [],
    chart7Out: [],
    chart30Labels: [],
    chart30Values: [],
  };

  const chart7Data = d.chart7Labels.map((label, idx) => ({
    name: label,
    "Gula Masuk": d.chart7In[idx] ?? 0,
    "Gula Keluar": d.chart7Out[idx] ?? 0,
  }));

  const chart30Data =
    d.chart30Labels.length > 0
      ? d.chart30Labels.map((label, idx) => ({
          name: label,
          qty: d.chart30Values[idx] ?? 0,
          color: PG_COLORS[idx % PG_COLORS.length],
        }))
      : [{ name: "Belum ada data", qty: 0, color: "#cbd5e1" }];

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <BarChart2 className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
            Dashboard Inventory
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Pantau total stok gula, pergerakan harian, dan peringatan stok
            menipis
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Link
            to="/inventory"
            className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Archive className="w-4 h-4" /> Stok &amp; Opname
          </Link>
          <Link
            to="/produk"
            className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Package className="w-4 h-4" /> Master Produk
          </Link>
        </div>
      </div>

      {/* BANNER STOK MENIPIS */}
      {d.lowStockProducts.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 p-4 rounded-xl shadow-sm flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
              Peringatan Stok Menipis! ({d.lowStockProducts.length} Produk)
            </h3>
            <p className="text-xs text-red-700 dark:text-red-400 mt-1">
              Terdapat produk dengan stok akhir di bawah batas minimum atau
              habis. Segera lakukan pengadaan / pembelian ulang.
            </p>
          </div>
        </div>
      )}

      {/* 4 KARTU KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            Total Stok Gula (All Gudang)
          </p>
          <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
            {d.totalStock.toLocaleString("id-ID")}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Akumulasi seluruh gudang aktif
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            Gula Masuk Hari Ini
          </p>
          <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            +{d.todayIn.toLocaleString("id-ID")}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            Gula Keluar Hari Ini
          </p>
          <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
            -{d.todayOut.toLocaleString("id-ID")}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">{todayFormatted}</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-amber-500">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            Produk Stok Menipis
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
            Di bawah stok minimum / kosong
          </p>
        </div>
      </div>

      {/* GRAFIK 7 HARI & 30 HARI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">
            Pergerakan Gula 7 Hari Terakhir
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Perbandingan kuantitas Barang Masuk vs Barang Keluar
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
                  dataKey="Gula Masuk"
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                  animationDuration={250}
                />
                <Bar
                  dataKey="Gula Keluar"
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
            Gula Keluar Terbanyak per PG (30 Hari)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Berdasarkan kategori / asal Pabrik Gula (PG) pada penjualan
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
                  name="Qty Keluar"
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

      {/* TABEL STOK MENIPIS */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-red-200 dark:border-red-900/40 overflow-hidden">
        <div className="p-4 border-b border-red-100 dark:border-red-900/30 bg-red-50/70 dark:bg-red-900/20 flex items-center justify-between">
          <h3 className="font-bold text-red-800 dark:text-red-300 text-sm uppercase tracking-wide flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> Tabel Stok Menipis (Stok Akhir
            &lt; Stok Minimum)
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600 text-white">
            {d.lowStockProducts.length} Item
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 font-semibold">SKU</th>
                <th className="p-4 font-semibold">Nama Produk</th>
                <th className="p-4 font-semibold">Kategori / PG</th>
                <th className="p-4 font-semibold text-center">Stok Akhir</th>
                <th className="p-4 font-semibold text-center">Stok Minimum</th>
                <th className="p-4 font-semibold text-center">Status</th>
                <th className="p-4 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {d.lowStockProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-8 text-center text-emerald-600 dark:text-emerald-400 font-semibold text-sm"
                  >
                    <CheckCircle className="w-5 h-5 inline mr-1" /> Semua stok
                    produk berada di atas batas minimum.
                  </td>
                </tr>
              ) : (
                d.lowStockProducts.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-red-50 dark:border-slate-700 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <td className="p-4 text-sm font-mono font-bold text-red-700 dark:text-red-400">
                      {p.sku}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                      {p.name}
                    </td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                      {p.category || "-"}
                    </td>
                    <td className="p-4 text-center font-black text-red-600 dark:text-red-400 text-base">
                      {p.total_stock.toLocaleString("id-ID")} {p.unit}
                    </td>
                    <td className="p-4 text-center font-bold text-slate-600 dark:text-slate-300 text-sm">
                      {p.min_stock.toLocaleString("id-ID")} {p.unit}
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/50">
                        {p.total_stock <= 0 ? "Stok Habis" : "Stok Menipis"}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <Link
                        to={`/produk/${p.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <Eye className="w-3.5 h-3.5" /> Kartu Stok
                      </Link>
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