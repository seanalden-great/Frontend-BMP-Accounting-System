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

// // src/pages/StockOutPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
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
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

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

// type StockOutCache = {
//   stockOuts: StockOutRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
// };

// const CACHE_KEY = "bmp_inventory_stock_out_v1";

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

//   const initialCacheRef = useRef<StockOutCache | null>(
//     readSwrCache<StockOutCache>(CACHE_KEY)
//   );

//   const [stockOuts, setStockOuts] = useState<StockOutRow[]>(
//     () => initialCacheRef.current?.stockOuts ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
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

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/stock-out", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: StockOutCache = {
//         stockOuts: d?.stockOuts ?? [],
//         products: d?.products ?? [],
//         warehouses: d?.warehouses ?? [],
//       };
//       setStockOuts(fresh.stockOuts);
//       setProducts(fresh.products);
//       setWarehouses(fresh.warehouses);
//       writeSwrCache(CACHE_KEY, fresh);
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
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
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
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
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
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyetujui transaksi."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Tambah Barang Keluar
//         </button>
//       </div>

//       {/* TABEL RIWAYAT BARANG KELUAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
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
//                     <td className="p-4 text-sm font-bold text-right text-slate-800 dark:text-white">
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
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
//             onClick={(e) => e.stopPropagation()}
//           >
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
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

// // src/pages/StockOutPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ArrowUpCircle,
//   PlusCircle,
//   Check,
//   X,
//   Save,
//   AlertTriangle,
//   Search,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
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

// type StockOutCache = {
//   stockOuts: StockOutRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
// };

// type OutTextCol = "warehouse" | "product" | "reason" | "status";
// type OutSortCol = OutTextCol | "date" | "quantity" | "total_value";

// const OUT_TEXT_COLS: readonly OutTextCol[] = [
//   "warehouse",
//   "product",
//   "reason",
//   "status",
// ];

// const OUT_COL_LABELS: Record<OutSortCol, string> = {
//   date: "Tanggal",
//   warehouse: "Gudang Asal",
//   product: "Produk",
//   quantity: "Qty Keluar",
//   total_value: "Nilai Barang",
//   reason: "Keterangan / Tujuan",
//   status: "Status / Approval",
// };

// const CACHE_KEY = "bmp_inventory_stock_out_v1";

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

//   const initialCacheRef = useRef<StockOutCache | null>(
//     readSwrCache<StockOutCache>(CACHE_KEY)
//   );

//   const [stockOuts, setStockOuts] = useState<StockOutRow[]>(
//     () => initialCacheRef.current?.stockOuts ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<OutTextCol, OutSortCol>(OUT_TEXT_COLS);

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

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/stock-out", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: StockOutCache = {
//         stockOuts: d?.stockOuts ?? [],
//         products: d?.products ?? [],
//         warehouses: d?.warehouses ?? [],
//       };
//       setStockOuts(fresh.stockOuts);
//       setProducts(fresh.products);
//       setWarehouses(fresh.warehouses);
//       writeSwrCache(CACHE_KEY, fresh);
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
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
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

//   const extractTextCol = useCallback(
//     (adj: StockOutRow, col: OutTextCol): string => {
//       switch (col) {
//         case "warehouse":
//           return adj.warehouse?.name || "";
//         case "product":
//           return adj.product?.name || adj.product_sku || "";
//         case "reason":
//           return adj.reason || adj.purpose || "";
//         case "status":
//           return adj.status || "Approved";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(stockOuts, OUT_TEXT_COLS, extractTextCol),
//     [stockOuts, extractTextCol]
//   );

//   const displayedStockOuts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = stockOuts.filter((adj) => {
//       const statusText = adj.status || "Approved";
//       const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

//       if (q !== "") {
//         const haystack = [
//           formatDate(adj.date),
//           adj.warehouse?.name || "",
//           prodDisplay,
//           adj.purpose || "",
//           adj.reason || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           adj.reason || adj.purpose,
//           columnFilters.reason
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       const pf = columnFilters.product;
//       if (pf.text.trim() || pf.firstLetter) {
//         if (
//           pf.text.trim() &&
//           !prodDisplay.toLowerCase().includes(pf.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           pf.firstLetter &&
//           !matchesTextColumnFilter(adj.product?.name || adj.product_sku, {
//             text: "",
//             firstLetter: pf.firstLetter,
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
//       } else if (key === "quantity") {
//         cmp = Number(a.quantity ?? 0) - Number(b.quantity ?? 0);
//       } else if (key === "total_value") {
//         cmp = Number(a.total_value ?? 0) - Number(b.total_value ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [stockOuts, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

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
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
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
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyetujui transaksi."),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Tambah Barang Keluar
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Cari gudang asal, SKU/nama produk, tujuan/keterangan, atau status (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={() => {
//                 setSearch("");
//                 resetAllColumnControls();
//               }}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> Reset Filter
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedStockOuts.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {stockOuts.length}
//               </b>{" "}
//               riwayat barang keluar
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {OUT_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {OUT_COL_LABELS[col]}:
//                       {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                       {f.firstLetter && f.text.trim() && " +"}
//                       {f.text.trim() && ` "${f.text.trim()}"`}
//                       <button
//                         type="button"
//                         onClick={() => resetColumnFilter(col)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   );
//                 })}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     Urut: {OUT_COL_LABELS[sortConfig.key]} (
//                     {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                     <button
//                       type="button"
//                       onClick={() => setSortConfig(null)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* TABEL RIWAYAT BARANG KELUAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Gudang Asal"
//                     colKey="warehouse"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.warehouse}
//                     isOpen={openFilterCol?.key === "warehouse"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Produk"
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-36">
//                   <NumericColumnHeader
//                     label="Qty Keluar"
//                     colKey="quantity"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-40">
//                   <NumericColumnHeader
//                     label="Nilai Barang"
//                     colKey="total_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Keterangan / Tujuan"
//                     colKey="reason"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reason}
//                     isOpen={openFilterCol?.key === "reason"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-40">
//                   <TextColumnHeader
//                     label="Status / Approval"
//                     colKey="status"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.status}
//                     isOpen={openFilterCol?.key === "status"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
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
//               ) : displayedStockOuts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada riwayat barang keluar yang cocok dengan pencarian atau filter."
//                       : "Belum ada riwayat barang keluar."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedStockOuts.map((adj) => (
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
//                     <td className="p-4 text-sm font-bold text-right text-slate-800 dark:text-white">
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

//       {/* POPOVER FILTER KOLOM */}
//       <ColumnFilterPopover
//         openFilterCol={openFilterCol}
//         columnLabels={OUT_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL FORM BARANG KELUAR */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
//             onClick={(e) => e.stopPropagation()}
//           >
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
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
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
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ArrowUpCircle,
//   PlusCircle,
//   Check,
//   X,
//   Save,
//   AlertTriangle,
//   Search,
//   RotateCcw,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useAuth } from "../../contexts/AuthContext";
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

// type StockOutCache = {
//   stockOuts: StockOutRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
// };

// type OutTextCol = "warehouse" | "product" | "reason" | "status";
// type OutSortCol = OutTextCol | "date" | "quantity" | "total_value";

// const OUT_TEXT_COLS: readonly OutTextCol[] = [
//   "warehouse",
//   "product",
//   "reason",
//   "status",
// ];

// const CACHE_KEY = "bmp_inventory_stock_out_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function StockOutPage() {
//   const { user } = useAuth();
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";
//   const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
//     user?.role || ""
//   );

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<OutSortCol, string>>(
//     () => ({
//       date: t("inv.colDate"),
//       warehouse: t("stockOut.colOriginWh"),
//       product: t("inv.colProduct"),
//       quantity: t("stockOut.colQtyOut"),
//       total_value: t("stockOut.colValue"),
//       reason: t("stockOut.colNotesPurpose"),
//       status: t("stockOut.colStatusApproval"),
//     }),
//     [t]
//   );

//   const getStatusLabel = useCallback(
//     (status?: string) =>
//       status === "Menunggu Approval"
//         ? t("inv.statusWaitingBoss")
//         : t("inv.statusApproved"),
//     [t]
//   );

//   const initialCacheRef = useRef<StockOutCache | null>(
//     readSwrCache<StockOutCache>(CACHE_KEY)
//   );

//   const [stockOuts, setStockOuts] = useState<StockOutRow[]>(
//     () => initialCacheRef.current?.stockOuts ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );

//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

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
//   } = useTableColumnControls<OutTextCol, OutSortCol>(OUT_TEXT_COLS);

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

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/inventory/stock-out", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: StockOutCache = {
//           stockOuts: d?.stockOuts ?? [],
//           products: d?.products ?? [],
//           warehouses: d?.warehouses ?? [],
//         };
//         setStockOuts(fresh.stockOuts);
//         setProducts(fresh.products);
//         setWarehouses(fresh.warehouses);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("stockOut.errLoad")),
//         });
//       } finally {
//         setLoading(false);
//       }
//     },
//     [t]
//   );

//   useEffect(() => {
//     fetchData(false);
//     const handleUpdated = () => fetchData(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchData]);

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

//   const extractTextCol = useCallback(
//     (adj: StockOutRow, col: OutTextCol): string => {
//       switch (col) {
//         case "warehouse":
//           return adj.warehouse?.name || "";
//         case "product":
//           return adj.product?.name || adj.product_sku || "";
//         case "reason":
//           return adj.reason || adj.purpose || "";
//         case "status":
//           return getStatusLabel(adj.status);
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(stockOuts, OUT_TEXT_COLS, extractTextCol),
//     [stockOuts, extractTextCol]
//   );

//   const displayedStockOuts = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = stockOuts.filter((adj) => {
//       const statusText = getStatusLabel(adj.status);
//       const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

//       if (q !== "") {
//         const haystack = [
//           formatDate(adj.date),
//           adj.warehouse?.name || "",
//           prodDisplay,
//           adj.purpose || "",
//           adj.reason || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
//         return false;
//       if (
//         !matchesTextColumnFilter(
//           adj.reason || adj.purpose,
//           columnFilters.reason
//         )
//       )
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       const pf = columnFilters.product;
//       if (pf.text.trim() || pf.firstLetter) {
//         if (
//           pf.text.trim() &&
//           !prodDisplay.toLowerCase().includes(pf.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           pf.firstLetter &&
//           !matchesTextColumnFilter(adj.product?.name || adj.product_sku, {
//             text: "",
//             firstLetter: pf.firstLetter,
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
//       } else if (key === "quantity") {
//         cmp = Number(a.quantity ?? 0) - Number(b.quantity ?? 0);
//       } else if (key === "total_value") {
//         cmp = Number(a.total_value ?? 0) - Number(b.total_value ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     stockOuts,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     formatDate,
//     getStatusLabel,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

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
//         msg: res.data?.message || t("stockOut.saveSuccess"),
//       });
//       setShowModal(false);
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("stockOut.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleApprove = async (id: number) => {
//     if (!window.confirm(t("inv.confirmApprove"))) return;
//     try {
//       const res = await api.post(`/inventory/${id}/approve`);
//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("inv.approveSuccess"),
//       });
//       clearSwrCacheByPrefix("bmp_inventory_");
//       clearSwrCacheByPrefix("bmp_products_");
//       clearSwrCacheByPrefix("bmp_product_detail_");
//       await fetchData(true);
//       window.dispatchEvent(new CustomEvent("finance-updated"));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, t("inv.errApprove")),
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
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
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <ArrowUpCircle className="text-rose-600 dark:text-rose-400 w-7 h-7" />{" "}
//             {t("stockOut.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("stockOut.subtitle")}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openModal}
//           className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("stockOut.addBtn")}
//         </button>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("stockOut.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
//             />
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>

//           {hasAnyFilterOrSort && (
//             <button
//               type="button"
//               onClick={() => {
//                 setSearch("");
//                 resetAllColumnControls();
//               }}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> {t("inv.resetFilter")}
//             </button>
//           )}
//         </div>

//         {!loading && (
//           <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//             <span>
//               {t("stockOut.showingCount", {
//                 shown: displayedStockOuts.length,
//                 total: stockOuts.length,
//               })}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {OUT_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
//                     >
//                       {colLabels[col]}:
//                       {f.firstLetter &&
//                         ` ${t("inv.startsWith")} "${f.firstLetter}"`}
//                       {f.firstLetter && f.text.trim() && " +"}
//                       {f.text.trim() && ` "${f.text.trim()}"`}
//                       <button
//                         type="button"
//                         onClick={() => resetColumnFilter(col)}
//                         className="hover:text-red-500"
//                       >
//                         <X className="w-3 h-3" />
//                       </button>
//                     </span>
//                   );
//                 })}
//                 {sortConfig && (
//                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                     {t("inv.sortPrefix")} {colLabels[sortConfig.key]} (
//                     {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                     <button
//                       type="button"
//                       onClick={() => setSortConfig(null)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* TABEL RIWAYAT BARANG KELUAR */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-32">
//                   <NumericColumnHeader
//                     label={colLabels.date}
//                     colKey="date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.warehouse}
//                     colKey="warehouse"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.warehouse}
//                     isOpen={openFilterCol?.key === "warehouse"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.product}
//                     colKey="product"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.product}
//                     isOpen={openFilterCol?.key === "product"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-36">
//                   <NumericColumnHeader
//                     label={colLabels.quantity}
//                     colKey="quantity"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-40">
//                   <NumericColumnHeader
//                     label={colLabels.total_value}
//                     colKey="total_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reason}
//                     colKey="reason"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reason}
//                     isOpen={openFilterCol?.key === "reason"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4 text-center w-40">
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
//               ) : displayedStockOuts.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("stockOut.emptyFiltered")
//                       : t("stockOut.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedStockOuts.map((adj) => (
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
//                     <td className="p-4 text-sm font-bold text-right text-slate-800 dark:text-white">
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
//                             <Check className="w-3.5 h-3.5" />{" "}
//                             {t("inv.approveBtn")}
//                           </button>
//                         ) : (
//                           <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
//                             {t("inv.statusWaitingBoss")}
//                           </span>
//                         )
//                       ) : (
//                         <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                           {getStatusLabel(adj.status)}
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

//       {/* MODAL FORM BARANG KELUAR */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
//               <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
//                 <ArrowUpCircle className="w-5 h-5" /> {t("stockOut.modalTitle")}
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
//                     {t("inv.colDate")}
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={date}
//                     onChange={(e) => setDate(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 dark:[color-scheme:dark]"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockOut.labelPurpose")}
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
//                     <option value="Produksi">
//                       {t("inv.purposeProduction")}
//                     </option>
//                     <option value="Penjualan">{t("inv.purposeSales")}</option>
//                     <option value="Rusak">{t("inv.purposeDamaged")}</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockOut.labelOriginWh")}
//                   </label>
//                   <select
//                     required
//                     value={warehouseId}
//                     onChange={(e) => setWarehouseId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       {t("inv.selectWarehouse")}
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
//                     {t("stockOut.labelItem")}
//                   </label>
//                   <select
//                     required
//                     value={productSku}
//                     onChange={(e) => setProductSku(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       {t("inv.selectProduct")}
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
//                     {t("stockOut.labelQty")}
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
//                     <span className="text-slate-500">
//                       {t("stockOut.remainingStock")}
//                     </span>{" "}
//                     <b className="text-sm text-slate-800 dark:text-white">
//                       {availInfo.stock.toLocaleString("id-ID")} {availInfo.unit}
//                     </b>
//                   </div>
//                   <div>
//                     <span className="text-slate-500">
//                       {t("stockOut.estimatedHpp")}
//                     </span>{" "}
//                     <b className="text-slate-700 dark:text-slate-200">
//                       {formatRp(estimatedValue)}
//                     </b>
//                   </div>
//                 </div>
//               </div>

//               {needsApproval && (
//                 <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold flex items-start gap-2">
//                   <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
//                   <span>{t("inv.approvalWarning")}</span>
//                 </div>
//               )}

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   {t("stockOut.labelReason")}
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   value={reason}
//                   onChange={(e) => setReason(e.target.value)}
//                   placeholder={t("stockOut.reasonPh")}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                   className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold"
//                 >
//                   {t("inv.cancel")}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("inv.saving") : t("stockOut.saveBtn")}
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
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  ArrowUpCircle,
  PlusCircle,
  Check,
  X,
  Save,
  AlertTriangle,
  Search,
  RotateCcw,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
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

type OutTextCol = "warehouse" | "product" | "reason" | "status";
type OutSortCol = OutTextCol | "date" | "quantity" | "total_value";

const OUT_TEXT_COLS: readonly OutTextCol[] = [
  "warehouse",
  "product",
  "reason",
  "status",
];

const CACHE_KEY = "bmp_inventory_stock_out_v1";
const KG_PER_SAK = 50;

// Daftar Nomor Polisi / Plat Armada (ubah atau tambahkan langsung di sini)
const VEHICLE_PLATES: readonly string[] = [
  "L 8123 AB",
  "L 8456 CD",
  "L 9012 EF",
  "W 8234 GH",
  "W 8567 IJ",
  "N 8890 KL",
];

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;
const todayStr = () => new Date().toISOString().split("T")[0];

export default function StockOutPage() {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";
  const canApprove = ["Direktur", "Developer", "HEAD/SPV"].includes(
    user?.role || ""
  );

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const colLabels = useMemo<Record<OutSortCol, string>>(
    () => ({
      date: t("inv.colDate"),
      warehouse: t("stockOut.colOriginWh"),
      product: t("inv.colProduct"),
      quantity: t("stockOut.colQtyOut"),
      total_value: t("stockOut.colValue"),
      reason: t("stockOut.colNotesPurpose"),
      status: t("stockOut.colStatusApproval"),
    }),
    [t]
  );

  const getStatusLabel = useCallback(
    (status?: string) =>
      status === "Menunggu Approval"
        ? t("inv.statusWaitingBoss")
        : t("inv.statusApproved"),
    [t]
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
  } = useTableColumnControls<OutTextCol, OutSortCol>(OUT_TEXT_COLS);

  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState(todayStr());
  const [purpose, setPurpose] = useState<"Produksi" | "Penjualan" | "Rusak">(
    "Produksi"
  );
  const [warehouseId, setWarehouseId] = useState("");
  const [productSku, setProductSku] = useState("");
  const [sakQty, setSakQty] = useState(1);
  const [driverName, setDriverName] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [reason, setReason] = useState("");
  const [availInfo, setAvailInfo] = useState({
    stock: 0,
    unit: "Kg",
    hpp: 0,
  });

  const convertedKg = Math.max(0, sakQty) * KG_PER_SAK;

  const fetchData = useCallback(
    async (forceRefresh = false) => {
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
          msg: extractApiError(err, t("stockOut.errLoad")),
        });
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchData(false);
    const handleUpdated = () => fetchData(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchData]);

  useEffect(() => {
    if (!warehouseId || !productSku) {
      setAvailInfo({ stock: 0, unit: "Kg", hpp: 0 });
      return;
    }
    api
      .get("/inventory/current-stock", {
        params: { warehouse_id: warehouseId, product_sku: productSku },
      })
      .then((res) =>
        setAvailInfo({
          stock: Number(res.data?.stock ?? 0),
          unit: res.data?.unit || "Kg",
          hpp: Number(res.data?.hpp ?? 0),
        })
      )
      .catch(() => setAvailInfo({ stock: 0, unit: "Kg", hpp: 0 }));
  }, [warehouseId, productSku]);

  const extractTextCol = useCallback(
    (adj: StockOutRow, col: OutTextCol): string => {
      switch (col) {
        case "warehouse":
          return adj.warehouse?.name || "";
        case "product":
          return adj.product?.name || adj.product_sku || "";
        case "reason":
          return adj.reason || adj.purpose || "";
        case "status":
          return getStatusLabel(adj.status);
      }
    },
    [getStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(stockOuts, OUT_TEXT_COLS, extractTextCol),
    [stockOuts, extractTextCol]
  );

  const displayedStockOuts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = stockOuts.filter((adj) => {
      const statusText = getStatusLabel(adj.status);
      const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

      if (q !== "") {
        const haystack = [
          formatDate(adj.date),
          adj.warehouse?.name || "",
          prodDisplay,
          adj.purpose || "",
          adj.reason || "",
          statusText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
        return false;
      if (
        !matchesTextColumnFilter(
          adj.reason || adj.purpose,
          columnFilters.reason
        )
      )
        return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
        return false;

      const pf = columnFilters.product;
      if (pf.text.trim() || pf.firstLetter) {
        if (
          pf.text.trim() &&
          !prodDisplay.toLowerCase().includes(pf.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          pf.firstLetter &&
          !matchesTextColumnFilter(adj.product?.name || adj.product_sku, {
            text: "",
            firstLetter: pf.firstLetter,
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
      } else if (key === "quantity") {
        cmp = Number(a.quantity ?? 0) - Number(b.quantity ?? 0);
      } else if (key === "total_value") {
        cmp = Number(a.total_value ?? 0) - Number(b.total_value ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    stockOuts,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    getStatusLabel,
  ]);

  const hasAnyFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const openModal = () => {
    setDate(todayStr());
    setPurpose("Produksi");
    setWarehouseId("");
    setProductSku("");
    setSakQty(1);
    setDriverName("");
    setVehiclePlate("");
    setReason("");
    setAvailInfo({ stock: 0, unit: "Kg", hpp: 0 });
    setShowModal(true);
  };

  const needsApproval = convertedKg * availInfo.hpp > 1000000;
  const availSakApprox = Math.floor(availInfo.stock / KG_PER_SAK);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await api.post("/inventory/stock-out", {
        date,
        warehouse_id: Number(warehouseId),
        product_sku: productSku,
        sak_qty: sakQty,
        quantity: convertedKg,
        purpose,
        driver_name: driverName.trim(),
        vehicle_plate: vehiclePlate,
        reason: reason.trim(),
      });
      setFeedback({
        type: "success",
        msg: res.data?.message || t("stockOut.saveSuccess"),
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
        msg: extractApiError(err, t("stockOut.errSave")),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (id: number) => {
    if (!window.confirm(t("inv.confirmApprove"))) return;
    try {
      const res = await api.post(`/inventory/${id}/approve`);
      setFeedback({
        type: "success",
        msg: res.data?.message || t("inv.approveSuccess"),
      });
      clearSwrCacheByPrefix("bmp_inventory_");
      clearSwrCacheByPrefix("bmp_products_");
      clearSwrCacheByPrefix("bmp_product_detail_");
      await fetchData(true);
      window.dispatchEvent(new CustomEvent("finance-updated"));
    } catch (err) {
      setFeedback({
        type: "error",
        msg: extractApiError(err, t("inv.errApprove")),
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
            {t("stockOut.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("stockOut.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
        >
          <PlusCircle className="w-4 h-4" /> {t("stockOut.addBtn")}
        </button>
      </div>

      {/* LIVE SEARCH 0ms + CHIP FILTER */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("stockOut.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-rose-500 font-medium text-sm"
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

          {hasAnyFilterOrSort && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                resetAllColumnControls();
              }}
              className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t("inv.resetFilter")}
            </button>
          )}
        </div>

        {!loading && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {t("stockOut.showingCount", {
                shown: displayedStockOuts.length,
                total: stockOuts.length,
              })}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {OUT_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold"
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

      {/* TABEL RIWAYAT BARANG KELUAR */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 w-32">
                  <NumericColumnHeader
                    label={colLabels.date}
                    colKey="date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.warehouse}
                    colKey="warehouse"
                    sortConfig={sortConfig}
                    filter={columnFilters.warehouse}
                    isOpen={openFilterCol?.key === "warehouse"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.product}
                    colKey="product"
                    sortConfig={sortConfig}
                    filter={columnFilters.product}
                    isOpen={openFilterCol?.key === "product"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-36">
                  <NumericColumnHeader
                    label={colLabels.quantity}
                    colKey="quantity"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="center"
                  />
                </th>
                <th className="p-4 text-right w-40">
                  <NumericColumnHeader
                    label={colLabels.total_value}
                    colKey="total_value"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.reason}
                    colKey="reason"
                    sortConfig={sortConfig}
                    filter={columnFilters.reason}
                    isOpen={openFilterCol?.key === "reason"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4 text-center w-40">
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
              ) : displayedStockOuts.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("stockOut.emptyFiltered")
                      : t("stockOut.empty")}
                  </td>
                </tr>
              ) : (
                displayedStockOuts.map((adj) => (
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
                        {adj.product?.unit || "Kg"}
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
                            <Check className="w-3.5 h-3.5" />{" "}
                            {t("inv.approveBtn")}
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-[11px] font-bold">
                            {t("inv.statusWaitingBoss")}
                          </span>
                        )
                      ) : (
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
                          {getStatusLabel(adj.status)}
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

      {/* MODAL FORM BARANG KELUAR */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-rose-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-rose-50 dark:bg-rose-900/20">
              <h3 className="text-xl font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
                <ArrowUpCircle className="w-5 h-5" /> {t("stockOut.modalTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4 overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("inv.colDate")}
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
                    {t("stockOut.labelPurpose")}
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
                    <option value="Produksi">
                      {t("inv.purposeProduction")}
                    </option>
                    <option value="Penjualan">{t("inv.purposeSales")}</option>
                    <option value="Rusak">{t("inv.purposeDamaged")}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockOut.labelOriginWh")}
                  </label>
                  <select
                    required
                    value={warehouseId}
                    onChange={(e) => setWarehouseId(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectWarehouse")}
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
                    {t("stockOut.labelItem")}
                  </label>
                  <select
                    required
                    value={productSku}
                    onChange={(e) => setProductSku(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectProduct")}
                    </option>
                    {products.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        [{p.sku}] {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* INPUT JUMLAH (SAK) -> KONVERSI OTOMATIS KG (1 SAK = 50 KG) & SISA STOK */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("inv.labelQtySak")}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={sakQty}
                    onChange={(e) =>
                      setSakQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-center"
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {t("inv.sakRateHint")}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 dark:text-slate-400">
                      {t("inv.convertedKgLabel")}:
                    </span>
                    <b className="text-sm font-black text-rose-600 dark:text-rose-400">
                      {convertedKg.toLocaleString("id-ID")} Kg
                    </b>
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 dark:text-slate-400">
                      {t("stockOut.remainingStock")}
                    </span>
                    <b className="text-sm text-slate-800 dark:text-white">
                      {availInfo.stock.toLocaleString("id-ID")} {availInfo.unit}{" "}
                      <span className="text-[11px] font-semibold text-slate-500">
                        ({availSakApprox.toLocaleString("id-ID")} Sak)
                      </span>
                    </b>
                  </div>
                </div>
              </div>

              {/* NAMA SUPIR & DROPDOWN PLAT NOMOR */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("inv.labelDriverName")}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)}
                    placeholder={t("inv.driverNamePh")}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("inv.labelVehiclePlate")}
                  </label>
                  <select
                    required
                    value={vehiclePlate}
                    onChange={(e) => setVehiclePlate(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-mono font-bold"
                  >
                    <option value="" disabled>
                      {t("inv.selectPlatePh")}
                    </option>
                    {VEHICLE_PLATES.map((plate) => (
                      <option key={plate} value={plate}>
                        {plate}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {needsApproval && (
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-lg text-xs text-amber-800 dark:text-amber-300 font-bold flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{t("inv.approvalWarning")}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("stockOut.labelReason")}
                </label>
                <textarea
                  required
                  rows={2}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={t("stockOut.reasonPh")}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg font-bold"
                >
                  {t("inv.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("stockOut.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}