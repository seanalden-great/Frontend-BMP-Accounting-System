// // src/pages/inventory/StockOutPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ArrowUpCircle,
//   PlusCircle,
//   Check,
//   X,
//   Save,
//   AlertTriangle,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };

// type StockOutRow = {
//   id: number;
//   date: string;
//   product_sku: string;
//   quantity: number;
//   purpose?: string | null;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function StockOutPage() {
//   const { user } = useAuth();
//   const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
//     user?.role || ""
//   );

//   const [stockOuts, setStockOuts] = useState<StockOutRow[]>([]);
//   const [products, setProducts] = useState<ProductOpt[]>([]);
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>([]);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Form
//   const [showModal, setShowModal] = useState(false);
//   const [date, setDate] = useState(todayStr());
//   const [purpose, setPurpose] = useState<"Produksi" | "Penjualan" | "Rusak">(
//     "Produksi"
//   );
//   const [warehouseId, setWarehouseId] = useState("");
//   const [productSku, setProductSku] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [reason, setReason] = useState("");
//   const [availInfo, setAvailInfo] = useState({
//     stock: 0,
//     unit: "Unit",
//     hpp: 0,
//   });

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/inventory/stock-out");
//       const d = res.data?.data;
//       setStockOuts(d?.stockOuts ?? []);
//       setProducts(d?.products ?? []);
//       setWarehouses(d?.warehouses ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data barang keluar."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // Tarik sisa stok & HPP gudang terpilih
//   useEffect(() => {
//     if (!warehouseId || !productSku) {
//       setAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
//       return;
//     }
//     api
//       .get("/inventory/current-stock", {
//         params: { warehouse_id: warehouseId, product_sku: productSku },
//       })
//       .then((res) =>
//         setAvailInfo({
//           stock: Number(res.data?.stock ?? 0),
//           unit: res.data?.unit || "Unit",
//           hpp: Number(res.data?.hpp ?? 0),
//         })
//       )
//       .catch(() => setAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }));
//   }, [warehouseId, productSku]);

//   const openModal = () => {
//     setDate(todayStr());
//     setPurpose("Produksi");
//     setWarehouseId("");
//     setProductSku("");
//     setQuantity(1);
//     setReason("");
//     setAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
//     setShowModal(true);
//   };

//   const estimatedValue = quantity * availInfo.hpp;
//   const needsApproval = estimatedValue > 1000000;

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setFeedback(null);

//     try {
//       const res = await api.post("/inventory/stock-out", {
//         date,
//         warehouse_id: Number(warehouseId),
//         product_sku: productSku,
//         quantity,
//         purpose,
//         reason: reason.trim(),
//       });
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang keluar berhasil dicatat.",
//       });
//       setShowModal(false);
//       await fetchData();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal mencatat barang keluar."),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleApprove = async (id: number) => {
//     if (!window.confirm("Setujui barang keluar ini dan potong stok sekarang?"))
//       return;
//     try {
//       const res = await api.post(`/inventory/${id}/approve`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Transaksi berhasil disetujui.",
//       });
//       await fetchData();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyetujui transaksi."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200">
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border text-sm font-medium flex justify-between items-center ${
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
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <ArrowUpCircle className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             Barang Keluar
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Catat pengeluaran barang untuk Produksi, Penjualan, atau Susut /
//             Rusak (Approval otomatis di atas Rp 1 Juta)
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openModal}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Tambah Barang Keluar
//         </button>
//       </div>

//       {/* TABEL RIWAYAT BARANG KELUAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">Gudang Asal</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 text-center w-32 font-semibold">
//                   Qty Keluar
//                 </th>
//                 <th className="p-4 text-right w-40 font-semibold">
//                   Nilai Barang
//                 </th>
//                 <th className="p-4 font-semibold">Keterangan / Tujuan</th>
//                 <th className="p-4 text-center w-36 font-semibold">
//                   Status / Approval
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 5 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : stockOuts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada riwayat barang keluar.
//                   </td>
//                 </tr>
//               ) : (
//                 stockOuts.map((adj) => (
//                   <tr
//                     key={adj.id}
//                     className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono text-slate-500 dark:text-slate-400">
//                       {formatDate(adj.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-700 dark:text-indigo-400">
//                       {adj.warehouse?.name || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-700 dark:text-slate-200">
//                       [{adj.product_sku}] {adj.product?.name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="inline-flex items-center gap-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 px-2.5 py-1 rounded text-xs font-bold">
//                         -{adj.quantity.toLocaleString("id-ID")}{" "}
//                         {adj.product?.unit || ""}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm font-bold text-right">
//                       {formatRp(adj.total_value)}
//                     </td>
//                     <td className="p-4 text-sm text-slate-500 dark:text-slate-400 italic">
//                       {adj.reason || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       {adj.status === "Menunggu Approval" ? (
//                         canApprove ? (
//                           <button
//                             type="button"
//                             onClick={() => handleApprove(adj.id)}
//                             className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-sm"
//                           >
//                             <Check className="w-3.5 h-3.5" /> Approve
//                           </button>
//                         ) : (
//                           <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
//                             Menunggu Bos
//                           </span>
//                         )
//                       ) : (
//                         <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                           {adj.status || "Approved"}
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM BARANG KELUAR */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <ArrowUpCircle className="w-5 h-5" /> Catat Barang Keluar
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={date}
//                     onChange={(e) => setDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tujuan Pengeluaran
//                   </label>
//                   <select
//                     value={purpose}
//                     onChange={(e) =>
//                       setPurpose(
//                         e.target.value as "Produksi" | "Penjualan" | "Rusak"
//                       )
//                     }
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="Produksi">Produksi</option>
//                     <option value="Penjualan">Penjualan</option>
//                     <option value="Rusak">Rusak / Susut</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Asal
//                   </label>
//                   <select
//                     required
//                     value={warehouseId}
//                     onChange={(e) => setWarehouseId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang --
//                     </option>
//                     {warehouses.map((wh) => (
//                       <option key={wh.id} value={wh.id}>
//                         {wh.code ? `[${wh.code}] ` : ""}
//                         {wh.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Pilih Barang
//                   </label>
//                   <select
//                     required
//                     value={productSku}
//                     onChange={(e) => setProductSku(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Produk --
//                     </option>
//                     {products.map((p) => (
//                       <option key={p.sku} value={p.sku}>
//                         [{p.sku}] {p.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Keluar
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={1}
//                     value={quantity}
//                     onChange={(e) => setQuantity(Number(e.target.value) || 1)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
//                   />
//                 </div>
//                 <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 text-xs space-y-1">
//                   <div>
//                     <span className="text-slate-500">Sisa Stok Gudang:</span>{" "}
//                     <b className="text-sm text-slate-800 dark:text-white">
//                       {availInfo.stock.toLocaleString("id-ID")} {availInfo.unit}
//                     </b>
//                   </div>
//                   <div>
//                     <span className="text-slate-500">Estimasi Nilai HPP:</span>{" "}
//                     <b className="text-slate-700 dark:text-slate-200">
//                       {formatRp(estimatedValue)}
//                     </b>
//                   </div>
//                 </div>
//               </div>

//               {needsApproval && (
//                 <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold flex items-start gap-2">
//                   <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
//                   <span>
//                     Nilai transaksi melebihi Rp 1.000.000. Pengajuan akan masuk
//                     status &quot;Menunggu Approval Bos&quot; sebelum stok
//                     dipotong.
//                   </span>
//                 </div>
//               )}

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Keterangan
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={reason}
//                   onChange={(e) => setReason(e.target.value)}
//                   placeholder="Catatan detail pengeluaran barang..."
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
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
//                   className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Barang Keluar"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/StockOutPage.tsx
import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
import {
  ArrowUpCircle,
  PlusCircle,
  Check,
  X,
  Save,
  AlertTriangle,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

type ProductOpt = { sku: string; name: string; unit?: string };
type WarehouseOpt = { id: number; code?: string; name: string };

type StockOutRow = {
  id: number;
  date: string;
  product_sku: string;
  quantity: number;
  purpose?: string | null;
  total_value: number;
  reason?: string;
  status?: string;
  warehouse?: { name: string };
  product?: { name: string; unit?: string };
};

type StockOutCache = {
  stockOuts: StockOutRow[];
  products: ProductOpt[];
  warehouses: WarehouseOpt[];
};

const CACHE_KEY = "bmp_inventory_stock_out_v1";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const formatDate = (s?: string) =>
  s ? new Date(s).toLocaleDateString("id-ID") : "-";
const todayStr = () => new Date().toISOString().split("T")[0];

export default function StockOutPage() {
  const { user } = useAuth();
  const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
    user?.role || ""
  );

  const initialCacheRef = useRef<StockOutCache | null>(
    readSwrCache<StockOutCache>(CACHE_KEY)
  );

  const [stockOuts, setStockOuts] = useState<StockOutRow[]>(
    () => initialCacheRef.current?.stockOuts ?? []
  );
  const [products, setProducts] = useState<ProductOpt[]>(
    () => initialCacheRef.current?.products ?? []
  );
  const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
    () => initialCacheRef.current?.warehouses ?? []
  );

  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  // Modal Form
  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState(todayStr());
  const [purpose, setPurpose] = useState<"Produksi" | "Penjualan" | "Rusak">(
    "Produksi"
  );
  const [warehouseId, setWarehouseId] = useState("");
  const [productSku, setProductSku] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState("");
  const [availInfo, setAvailInfo] = useState({
    stock: 0,
    unit: "Unit",
    hpp: 0,
  });

  const fetchData = useCallback(async (forceRefresh = false) => {
    try {
      const res = await api.get("/inventory/stock-out", {
        params: forceRefresh ? { refresh: 1 } : undefined,
      });
      const d = res.data?.data;
      const fresh: StockOutCache = {
        stockOuts: d?.stockOuts ?? [],
        products: d?.products ?? [],
        warehouses: d?.warehouses ?? [],
      };
      setStockOuts(fresh.stockOuts);
      setProducts(fresh.products);
      setWarehouses(fresh.warehouses);
      writeSwrCache(CACHE_KEY, fresh);
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, "Gagal memuat data barang keluar."),
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(false);
    const handleUpdated = () => fetchData(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchData]);

  // Tarik sisa stok & HPP gudang terpilih
  useEffect(() => {
    if (!warehouseId || !productSku) {
      setAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
      return;
    }
    api
      .get("/inventory/current-stock", {
        params: { warehouse_id: warehouseId, product_sku: productSku },
      })
      .then((res) =>
        setAvailInfo({
          stock: Number(res.data?.stock ?? 0),
          unit: res.data?.unit || "Unit",
          hpp: Number(res.data?.hpp ?? 0),
        })
      )
      .catch(() => setAvailInfo({ stock: 0, unit: "Unit", hpp: 0 }));
  }, [warehouseId, productSku]);

  const openModal = () => {
    setDate(todayStr());
    setPurpose("Produksi");
    setWarehouseId("");
    setProductSku("");
    setQuantity(1);
    setReason("");
    setAvailInfo({ stock: 0, unit: "Unit", hpp: 0 });
    setShowModal(true);
  };

  const estimatedValue = quantity * availInfo.hpp;
  const needsApproval = estimatedValue > 1000000;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await api.post("/inventory/stock-out", {
        date,
        warehouse_id: Number(warehouseId),
        product_sku: productSku,
        quantity,
        purpose,
        reason: reason.trim(),
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || "Barang keluar berhasil dicatat.",
      });
      setShowModal(false);
      clearSwrCacheByPrefix("bmp_inventory_");
      clearSwrCacheByPrefix("bmp_products_");
      clearSwrCacheByPrefix("bmp_product_detail_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, "Gagal mencatat barang keluar."),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (id: number) => {
    if (!window.confirm("Setujui barang keluar ini dan potong stok sekarang?"))
      return;
    try {
      const res = await api.post(`/inventory/${id}/approve`);
      setFeedback({
        type: "success",
        msg: res.data?.message || "Transaksi berhasil disetujui.",
      });
      clearSwrCacheByPrefix("bmp_inventory_");
      clearSwrCacheByPrefix("bmp_products_");
      clearSwrCacheByPrefix("bmp_product_detail_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, "Gagal menyetujui transaksi."),
      });
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <ArrowUpCircle className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
            Barang Keluar
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Catat pengeluaran barang untuk Produksi, Penjualan, atau Susut /
            Rusak (Approval otomatis di atas Rp 1 Juta)
          </p>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
        >
          <PlusCircle className="w-4 h-4" /> Tambah Barang Keluar
        </button>
      </div>

      {/* TABEL RIWAYAT BARANG KELUAR */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-28 font-semibold">Tanggal</th>
                <th className="p-4 font-semibold">Gudang Asal</th>
                <th className="p-4 font-semibold">Produk</th>
                <th className="p-4 text-center w-32 font-semibold">
                  Qty Keluar
                </th>
                <th className="p-4 text-right w-40 font-semibold">
                  Nilai Barang
                </th>
                <th className="p-4 font-semibold">Keterangan / Tujuan</th>
                <th className="p-4 text-center w-36 font-semibold">
                  Status / Approval
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-28" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-44" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-20 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : stockOuts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    Belum ada riwayat barang keluar.
                  </td>
                </tr>
              ) : (
                stockOuts.map((adj) => (
                  <tr
                    key={adj.id}
                    className="border-b border-slate-50 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="p-4 text-sm font-mono text-slate-500 dark:text-slate-400">
                      {formatDate(adj.date)}
                    </td>
                    <td className="p-4 text-sm font-bold text-indigo-700 dark:text-indigo-400">
                      {adj.warehouse?.name || "-"}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-700 dark:text-slate-200">
                      [{adj.product_sku}] {adj.product?.name || "-"}
                    </td>
                    <td className="p-4 text-center">
                      <span className="inline-flex items-center gap-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 px-2.5 py-1 rounded text-xs font-bold">
                        -{adj.quantity.toLocaleString("id-ID")}{" "}
                        {adj.product?.unit || ""}
                      </span>
                    </td>
                    <td className="p-4 text-sm font-bold text-right text-slate-800 dark:text-white">
                      {formatRp(adj.total_value)}
                    </td>
                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 italic">
                      {adj.reason || "-"}
                    </td>
                    <td className="p-4 text-center">
                      {adj.status === "Menunggu Approval" ? (
                        canApprove ? (
                          <button
                            type="button"
                            onClick={() => handleApprove(adj.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-sm"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
                            Menunggu Bos
                          </span>
                        )
                      ) : (
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
                          {adj.status || "Approved"}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FORM BARANG KELUAR */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
              <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
                <ArrowUpCircle className="w-5 h-5" /> Catat Barang Keluar
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Tujuan Pengeluaran
                  </label>
                  <select
                    value={purpose}
                    onChange={(e) =>
                      setPurpose(
                        e.target.value as "Produksi" | "Penjualan" | "Rusak"
                      )
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold"
                  >
                    <option value="Produksi">Produksi</option>
                    <option value="Penjualan">Penjualan</option>
                    <option value="Rusak">Rusak / Susut</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Gudang Asal
                  </label>
                  <select
                    required
                    value={warehouseId}
                    onChange={(e) => setWarehouseId(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      -- Pilih Gudang --
                    </option>
                    {warehouses.map((wh) => (
                      <option key={wh.id} value={wh.id}>
                        {wh.code ? `[${wh.code}] ` : ""}
                        {wh.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Pilih Barang
                  </label>
                  <select
                    required
                    value={productSku}
                    onChange={(e) => setProductSku(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      -- Pilih Produk --
                    </option>
                    {products.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        [{p.sku}] {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Qty Keluar
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
                  />
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div>
                    <span className="text-slate-500">Sisa Stok Gudang:</span>{" "}
                    <b className="text-sm text-slate-800 dark:text-white">
                      {availInfo.stock.toLocaleString("id-ID")} {availInfo.unit}
                    </b>
                  </div>
                  <div>
                    <span className="text-slate-500">Estimasi Nilai HPP:</span>{" "}
                    <b className="text-slate-700 dark:text-slate-200">
                      {formatRp(estimatedValue)}
                    </b>
                  </div>
                </div>
              </div>

              {needsApproval && (
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Nilai transaksi melebihi Rp 1.000.000. Pengajuan akan masuk
                    status &quot;Menunggu Approval Bos&quot; sebelum stok
                    dipotong.
                  </span>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Keterangan
                </label>
                <textarea
                  required
                  rows={2}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Catatan detail pengeluaran barang..."
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? "Menyimpan..." : "Simpan Barang Keluar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}