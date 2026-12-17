// // src/pages/inventory/StockInPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   ArrowDownCircle,
//   PlusCircle,
//   FileText,
//   X,
//   Save,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type StockInRow = {
//   id: number;
//   date: string;
//   product_sku: string;
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function StockInPage() {
//   const [stockIns, setStockIns] = useState<StockInRow[]>([]);
//   const [products, setProducts] = useState<ProductOpt[]>([]);
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>([]);
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>([]);

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     msg: string;
//   } | null>(null);

//   // Modal Form
//   const [showModal, setShowModal] = useState(false);
//   const [date, setDate] = useState(todayStr());
//   const [contactId, setContactId] = useState("");
//   const [warehouseId, setWarehouseId] = useState("");
//   const [productSku, setProductSku] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [price, setPrice] = useState(0);
//   const [taxMode, setTaxMode] = useState<"include" | "exclude">("include");
//   const [suratJalan, setSuratJalan] = useState<File | null>(null);
//   const [notes, setNotes] = useState("");

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/inventory/stock-in");
//       const d = res.data?.data;
//       setStockIns(d?.stockIns ?? []);
//       setProducts(d?.products ?? []);
//       setWarehouses(d?.warehouses ?? []);
//       setSuppliers(d?.suppliers ?? []);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data barang masuk."),
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const openModal = () => {
//     setDate(todayStr());
//     setContactId("");
//     setWarehouseId("");
//     setProductSku("");
//     setQuantity(1);
//     setPrice(0);
//     setTaxMode("include");
//     setSuratJalan(null);
//     setNotes("");
//     setShowModal(true);
//   };

//   // Preview Pajak PPN 11%
//   const preview = (() => {
//     if (taxMode === "include") {
//       const total = price * quantity;
//       const dpp = (price / 1.11) * quantity;
//       return { dpp, ppn: total - dpp, total };
//     }
//     const dpp = price * quantity;
//     const ppn = dpp * 0.11;
//     return { dpp, ppn, total: dpp + ppn };
//   })();

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!suratJalan) {
//       setFeedback({ type: "error", msg: "File Surat Jalan wajib diunggah." });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", date);
//       fd.append("contact_id", contactId);
//       fd.append("warehouse_id", warehouseId);
//       fd.append("product_sku", productSku);
//       fd.append("quantity", String(quantity));
//       fd.append("price", String(price));
//       fd.append("tax_mode", taxMode);
//       fd.append("surat_jalan", suratJalan);
//       if (notes.trim()) fd.append("notes", notes.trim());

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang masuk berhasil dicatat.",
//       });
//       setShowModal(false);
//       await fetchData();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal menyimpan transaksi barang masuk."),
//       });
//     } finally {
//       setSubmitting(false);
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
//             <ArrowDownCircle className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             Barang Masuk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Catat penerimaan barang dari Supplier / PG lengkap dengan kalkulasi
//             DPP/PPN dan Surat Jalan
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openModal}
//           className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Tambah Barang Masuk
//         </button>
//       </div>

//       {/* TABEL RIWAYAT BARANG MASUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">Gudang Tujuan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 text-center w-32 font-semibold">
//                   Qty Masuk
//                 </th>
//                 <th className="p-4 text-right w-40 font-semibold">
//                   Total Nilai
//                 </th>
//                 <th className="p-4 font-semibold">Keterangan / Pajak</th>
//                 <th className="p-4 text-center w-36 font-semibold">
//                   Surat Jalan &amp; Status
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
//               ) : stockIns.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada riwayat barang masuk.
//                   </td>
//                 </tr>
//               ) : (
//                 stockIns.map((adj) => (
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
//                       <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded text-xs font-bold">
//                         +{adj.quantity.toLocaleString("id-ID")}{" "}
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
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg"
//                             title="Lihat Surat Jalan"
//                           >
//                             <FileText className="w-4 h-4" />
//                           </a>
//                         )}
//                         <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                           {adj.status || "Approved"}
//                         </span>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM BARANG MASUK */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" /> Catat Barang Masuk
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="p-6 space-y-4 overflow-y-auto"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal Masuk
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
//                     Supplier / Nama PG
//                   </label>
//                   <select
//                     required
//                     value={contactId}
//                     onChange={(e) => setContactId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Supplier / PG --
//                     </option>
//                     {suppliers.map((sup) => (
//                       <option key={sup.id} value={sup.id}>
//                         {sup.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Tujuan
//                   </label>
//                   <select
//                     required
//                     value={warehouseId}
//                     onChange={(e) => setWarehouseId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Tujuan --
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
//                         [{p.sku}] {p.name} ({p.unit || "Unit"})
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Masuk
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
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Harga Beli / Unit (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={price || ""}
//                     onChange={(e) => setPrice(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tipe Pajak (PPN 11%)
//                   </label>
//                   <select
//                     value={taxMode}
//                     onChange={(e) =>
//                       setTaxMode(e.target.value as "include" | "exclude")
//                     }
//                     className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="include">Include PPN</option>
//                     <option value="exclude">Exclude PPN</option>
//                   </select>
//                 </div>
//               </div>

//               {/* PREVIEW DPP & PPN */}
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total DPP
//                   </p>
//                   <p className="text-sm font-black mt-0.5">
//                     {formatRp(preview.dpp)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total PPN (11%)
//                   </p>
//                   <p className="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5">
//                     {formatRp(preview.ppn)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Grand Total
//                   </p>
//                   <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
//                     {formatRp(preview.total)}
//                   </p>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Upload Surat Jalan (JPG / PNG / PDF, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   required
//                   accept=".jpg,.jpeg,.png,.pdf"
//                   onChange={(e) => setSuratJalan(e.target.files?.[0] ?? null)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan / No. Surat Jalan (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   placeholder="Cth: SJ-001/PG-Krebet, driver Ahmad..."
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
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Barang Masuk"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/StockInPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { ArrowDownCircle, PlusCircle, FileText, X, Save } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type StockInRow = {
//   id: number;
//   date: string;
//   product_sku: string;
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// type StockInCache = {
//   stockIns: StockInRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
//   suppliers: SupplierOpt[];
// };

// const CACHE_KEY = "bmp_inventory_stock_in_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function StockInPage() {
//   const initialCacheRef = useRef<StockInCache | null>(
//     readSwrCache<StockInCache>(CACHE_KEY)
//   );

//   const [stockIns, setStockIns] = useState<StockInRow[]>(
//     () => initialCacheRef.current?.stockIns ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
//     () => initialCacheRef.current?.suppliers ?? []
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
//   const [contactId, setContactId] = useState("");
//   const [warehouseId, setWarehouseId] = useState("");
//   const [productSku, setProductSku] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [price, setPrice] = useState(0);
//   const [taxMode, setTaxMode] = useState<"include" | "exclude">("include");
//   const [suratJalan, setSuratJalan] = useState<File | null>(null);
//   const [notes, setNotes] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/stock-in", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: StockInCache = {
//         stockIns: d?.stockIns ?? [],
//         products: d?.products ?? [],
//         warehouses: d?.warehouses ?? [],
//         suppliers: d?.suppliers ?? [],
//       };
//       setStockIns(fresh.stockIns);
//       setProducts(fresh.products);
//       setWarehouses(fresh.warehouses);
//       setSuppliers(fresh.suppliers);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data barang masuk."),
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

//   const openModal = () => {
//     setDate(todayStr());
//     setContactId("");
//     setWarehouseId("");
//     setProductSku("");
//     setQuantity(1);
//     setPrice(0);
//     setTaxMode("include");
//     setSuratJalan(null);
//     setNotes("");
//     setShowModal(true);
//   };

//   // Preview Pajak PPN 11%
//   const preview = (() => {
//     if (taxMode === "include") {
//       const total = price * quantity;
//       const dpp = (price / 1.11) * quantity;
//       return { dpp, ppn: total - dpp, total };
//     }
//     const dpp = price * quantity;
//     const ppn = dpp * 0.11;
//     return { dpp, ppn, total: dpp + ppn };
//   })();

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!suratJalan) {
//       setFeedback({ type: "error", msg: "File Surat Jalan wajib diunggah." });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", date);
//       fd.append("contact_id", contactId);
//       fd.append("warehouse_id", warehouseId);
//       fd.append("product_sku", productSku);
//       fd.append("quantity", String(quantity));
//       fd.append("price", String(price));
//       fd.append("tax_mode", taxMode);
//       fd.append("surat_jalan", suratJalan);
//       if (notes.trim()) fd.append("notes", notes.trim());

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang masuk berhasil dicatat.",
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
//         msg: extractApiError(err, "Gagal menyimpan transaksi barang masuk."),
//       });
//     } finally {
//       setSubmitting(false);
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
//             <ArrowDownCircle className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             Barang Masuk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Catat penerimaan barang dari Supplier / PG lengkap dengan kalkulasi
//             DPP/PPN dan Surat Jalan
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openModal}
//           className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Tambah Barang Masuk
//         </button>
//       </div>

//       {/* TABEL RIWAYAT BARANG MASUK */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 w-28 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">Gudang Tujuan</th>
//                 <th className="p-4 font-semibold">Produk</th>
//                 <th className="p-4 text-center w-32 font-semibold">
//                   Qty Masuk
//                 </th>
//                 <th className="p-4 text-right w-40 font-semibold">
//                   Total Nilai
//                 </th>
//                 <th className="p-4 font-semibold">Keterangan / Pajak</th>
//                 <th className="p-4 text-center w-36 font-semibold">
//                   Surat Jalan &amp; Status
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
//               ) : stockIns.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Belum ada riwayat barang masuk.
//                   </td>
//                 </tr>
//               ) : (
//                 stockIns.map((adj) => (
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
//                       <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded text-xs font-bold">
//                         +{adj.quantity.toLocaleString("id-ID")}{" "}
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
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg"
//                             title="Lihat Surat Jalan"
//                           >
//                             <FileText className="w-4 h-4" />
//                           </a>
//                         )}
//                         <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                           {adj.status || "Approved"}
//                         </span>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM BARANG MASUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" /> Catat Barang Masuk
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="p-6 space-y-4 overflow-y-auto"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal Masuk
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
//                     Supplier / Nama PG
//                   </label>
//                   <select
//                     required
//                     value={contactId}
//                     onChange={(e) => setContactId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Supplier / PG --
//                     </option>
//                     {suppliers.map((sup) => (
//                       <option key={sup.id} value={sup.id}>
//                         {sup.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Tujuan
//                   </label>
//                   <select
//                     required
//                     value={warehouseId}
//                     onChange={(e) => setWarehouseId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Tujuan --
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
//                         [{p.sku}] {p.name} ({p.unit || "Unit"})
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Masuk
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
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Harga Beli / Unit (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={price || ""}
//                     onChange={(e) => setPrice(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tipe Pajak (PPN 11%)
//                   </label>
//                   <select
//                     value={taxMode}
//                     onChange={(e) =>
//                       setTaxMode(e.target.value as "include" | "exclude")
//                     }
//                     className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="include">Include PPN</option>
//                     <option value="exclude">Exclude PPN</option>
//                   </select>
//                 </div>
//               </div>

//               {/* PREVIEW DPP & PPN */}
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total DPP
//                   </p>
//                   <p className="text-sm font-black mt-0.5">
//                     {formatRp(preview.dpp)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total PPN (11%)
//                   </p>
//                   <p className="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5">
//                     {formatRp(preview.ppn)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Grand Total
//                   </p>
//                   <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
//                     {formatRp(preview.total)}
//                   </p>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Upload Surat Jalan (JPG / PNG / PDF, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   required
//                   accept=".jpg,.jpeg,.png,.pdf"
//                   onChange={(e) => setSuratJalan(e.target.files?.[0] ?? null)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan / No. Surat Jalan (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   placeholder="Cth: SJ-001/PG-Krebet, driver Ahmad..."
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
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Barang Masuk"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/StockInPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ArrowDownCircle,
//   PlusCircle,
//   FileText,
//   X,
//   Save,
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
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type StockInRow = {
//   id: number;
//   date: string;
//   product_sku: string;
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// type StockInCache = {
//   stockIns: StockInRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
//   suppliers: SupplierOpt[];
// };

// type InTextCol = "warehouse" | "product" | "reason" | "status";
// type InSortCol = InTextCol | "date" | "quantity" | "total_value";

// const IN_TEXT_COLS: readonly InTextCol[] = [
//   "warehouse",
//   "product",
//   "reason",
//   "status",
// ];

// const IN_COL_LABELS: Record<InSortCol, string> = {
//   date: "Tanggal",
//   warehouse: "Gudang Tujuan",
//   product: "Produk",
//   quantity: "Qty Masuk",
//   total_value: "Total Nilai",
//   reason: "Keterangan / Pajak",
//   status: "Status",
// };

// const CACHE_KEY = "bmp_inventory_stock_in_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const formatDate = (s?: string) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function StockInPage() {
//   const initialCacheRef = useRef<StockInCache | null>(
//     readSwrCache<StockInCache>(CACHE_KEY)
//   );

//   const [stockIns, setStockIns] = useState<StockInRow[]>(
//     () => initialCacheRef.current?.stockIns ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
//     () => initialCacheRef.current?.suppliers ?? []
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
//   } = useTableColumnControls<InTextCol, InSortCol>(IN_TEXT_COLS);

//   // Modal Form
//   const [showModal, setShowModal] = useState(false);
//   const [date, setDate] = useState(todayStr());
//   const [contactId, setContactId] = useState("");
//   const [warehouseId, setWarehouseId] = useState("");
//   const [productSku, setProductSku] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [price, setPrice] = useState(0);
//   const [taxMode, setTaxMode] = useState<"include" | "exclude">("include");
//   const [suratJalan, setSuratJalan] = useState<File | null>(null);
//   const [notes, setNotes] = useState("");

//   const fetchData = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/inventory/stock-in", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: StockInCache = {
//         stockIns: d?.stockIns ?? [],
//         products: d?.products ?? [],
//         warehouses: d?.warehouses ?? [],
//         suppliers: d?.suppliers ?? [],
//       };
//       setStockIns(fresh.stockIns);
//       setProducts(fresh.products);
//       setWarehouses(fresh.warehouses);
//       setSuppliers(fresh.suppliers);
//       writeSwrCache(CACHE_KEY, fresh);
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         msg: extractApiError(err, "Gagal memuat data barang masuk."),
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

//   const extractTextCol = useCallback(
//     (adj: StockInRow, col: InTextCol): string => {
//       switch (col) {
//         case "warehouse":
//           return adj.warehouse?.name || "";
//         case "product":
//           return adj.product?.name || adj.product_sku || "";
//         case "reason":
//           return adj.reason || "";
//         case "status":
//           return adj.status || "Approved";
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(stockIns, IN_TEXT_COLS, extractTextCol),
//     [stockIns, extractTextCol]
//   );

//   const displayedStockIns = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = stockIns.filter((adj) => {
//       const statusText = adj.status || "Approved";
//       const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

//       if (q !== "") {
//         const haystack = [
//           formatDate(adj.date),
//           adj.warehouse?.name || "",
//           prodDisplay,
//           adj.reason || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
//         return false;
//       if (!matchesTextColumnFilter(adj.reason, columnFilters.reason))
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       // Kolom Produk: teks cocokkan SKU + nama, huruf pertama berdasarkan nama produk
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
//   }, [stockIns, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const openModal = () => {
//     setDate(todayStr());
//     setContactId("");
//     setWarehouseId("");
//     setProductSku("");
//     setQuantity(1);
//     setPrice(0);
//     setTaxMode("include");
//     setSuratJalan(null);
//     setNotes("");
//     setShowModal(true);
//   };

//   // Preview Pajak PPN 11%
//   const preview = (() => {
//     if (taxMode === "include") {
//       const total = price * quantity;
//       const dpp = (price / 1.11) * quantity;
//       return { dpp, ppn: total - dpp, total };
//     }
//     const dpp = price * quantity;
//     const ppn = dpp * 0.11;
//     return { dpp, ppn, total: dpp + ppn };
//   })();

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!suratJalan) {
//       setFeedback({ type: "error", msg: "File Surat Jalan wajib diunggah." });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", date);
//       fd.append("contact_id", contactId);
//       fd.append("warehouse_id", warehouseId);
//       fd.append("product_sku", productSku);
//       fd.append("quantity", String(quantity));
//       fd.append("price", String(price));
//       fd.append("tax_mode", taxMode);
//       fd.append("surat_jalan", suratJalan);
//       if (notes.trim()) fd.append("notes", notes.trim());

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || "Barang masuk berhasil dicatat.",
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
//         msg: extractApiError(err, "Gagal menyimpan transaksi barang masuk."),
//       });
//     } finally {
//       setSubmitting(false);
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
//             <ArrowDownCircle className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             Barang Masuk
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Catat penerimaan barang dari Supplier / PG lengkap dengan kalkulasi
//             DPP/PPN dan Surat Jalan
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openModal}
//           className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> Tambah Barang Masuk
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
//               placeholder="Cari gudang tujuan, SKU/nama produk, keterangan surat jalan, atau status (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
//                 {displayedStockIns.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {stockIns.length}
//               </b>{" "}
//               riwayat barang masuk
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {IN_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
//                     >
//                       {IN_COL_LABELS[col]}:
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
//                     Urut: {IN_COL_LABELS[sortConfig.key]} (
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

//       {/* TABEL RIWAYAT BARANG MASUK */}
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
//                     label="Gudang Tujuan"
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
//                     label="Qty Masuk"
//                     colKey="quantity"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right w-40">
//                   <NumericColumnHeader
//                     label="Total Nilai"
//                     colKey="total_value"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Keterangan / Pajak"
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
//                     label="Surat Jalan & Status"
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
//               ) : displayedStockIns.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada riwayat barang masuk yang cocok dengan pencarian atau filter."
//                       : "Belum ada riwayat barang masuk."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedStockIns.map((adj) => (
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
//                       <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded text-xs font-bold">
//                         +{adj.quantity.toLocaleString("id-ID")}{" "}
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
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg"
//                             title="Lihat Surat Jalan"
//                           >
//                             <FileText className="w-4 h-4" />
//                           </a>
//                         )}
//                         <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                           {adj.status || "Approved"}
//                         </span>
//                       </div>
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
//         columnLabels={IN_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* MODAL FORM BARANG MASUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" /> Catat Barang Masuk
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="p-6 space-y-4 overflow-y-auto"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tanggal Masuk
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
//                     Supplier / Nama PG
//                   </label>
//                   <select
//                     required
//                     value={contactId}
//                     onChange={(e) => setContactId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Supplier / PG --
//                     </option>
//                     {suppliers.map((sup) => (
//                       <option key={sup.id} value={sup.id}>
//                         {sup.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Gudang Tujuan
//                   </label>
//                   <select
//                     required
//                     value={warehouseId}
//                     onChange={(e) => setWarehouseId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Gudang Tujuan --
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
//                         [{p.sku}] {p.name} ({p.unit || "Unit"})
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Qty Masuk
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
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Harga Beli / Unit (Rp)
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={price || ""}
//                     onChange={(e) => setPrice(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     Tipe Pajak (PPN 11%)
//                   </label>
//                   <select
//                     value={taxMode}
//                     onChange={(e) =>
//                       setTaxMode(e.target.value as "include" | "exclude")
//                     }
//                     className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="include">Include PPN</option>
//                     <option value="exclude">Exclude PPN</option>
//                   </select>
//                 </div>
//               </div>

//               {/* PREVIEW DPP & PPN */}
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total DPP
//                   </p>
//                   <p className="text-sm font-black mt-0.5">
//                     {formatRp(preview.dpp)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Total PPN (11%)
//                   </p>
//                   <p className="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5">
//                     {formatRp(preview.ppn)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     Grand Total
//                   </p>
//                   <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
//                     {formatRp(preview.total)}
//                   </p>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Upload Surat Jalan (JPG / PNG / PDF, Max 2MB)
//                 </label>
//                 <input
//                   type="file"
//                   required
//                   accept=".jpg,.jpeg,.png,.pdf"
//                   onChange={(e) => setSuratJalan(e.target.files?.[0] ?? null)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   Catatan / No. Surat Jalan (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   placeholder="Cth: SJ-001/PG-Krebet, driver Ahmad..."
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
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? "Menyimpan..." : "Simpan Barang Masuk"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/StockInPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   ArrowDownCircle,
//   PlusCircle,
//   FileText,
//   X,
//   Save,
//   Search,
//   RotateCcw,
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

// type ProductOpt = { sku: string; name: string; unit?: string };
// type WarehouseOpt = { id: number; code?: string; name: string };
// type SupplierOpt = { id: number; name: string };

// type StockInRow = {
//   id: number;
//   date: string;
//   product_sku: string;
//   quantity: number;
//   total_value: number;
//   reason?: string;
//   status?: string;
//   evidence_photo_url?: string | null;
//   warehouse?: { name: string };
//   product?: { name: string; unit?: string };
// };

// type StockInCache = {
//   stockIns: StockInRow[];
//   products: ProductOpt[];
//   warehouses: WarehouseOpt[];
//   suppliers: SupplierOpt[];
// };

// type InTextCol = "warehouse" | "product" | "reason" | "status";
// type InSortCol = InTextCol | "date" | "quantity" | "total_value";

// const IN_TEXT_COLS: readonly InTextCol[] = [
//   "warehouse",
//   "product",
//   "reason",
//   "status",
// ];

// const CACHE_KEY = "bmp_inventory_stock_in_v1";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function StockInPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const formatDate = useCallback(
//     (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
//     [dateLocale]
//   );

//   const colLabels = useMemo<Record<InSortCol, string>>(
//     () => ({
//       date: t("inv.colDate"),
//       warehouse: t("stockIn.colDestWh"),
//       product: t("inv.colProduct"),
//       quantity: t("stockIn.colQtyIn"),
//       total_value: t("stockIn.colTotalVal"),
//       reason: t("stockIn.colNotesTax"),
//       status: t("inv.colStatus"),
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

//   const initialCacheRef = useRef<StockInCache | null>(
//     readSwrCache<StockInCache>(CACHE_KEY)
//   );

//   const [stockIns, setStockIns] = useState<StockInRow[]>(
//     () => initialCacheRef.current?.stockIns ?? []
//   );
//   const [products, setProducts] = useState<ProductOpt[]>(
//     () => initialCacheRef.current?.products ?? []
//   );
//   const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
//     () => initialCacheRef.current?.warehouses ?? []
//   );
//   const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
//     () => initialCacheRef.current?.suppliers ?? []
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
//   } = useTableColumnControls<InTextCol, InSortCol>(IN_TEXT_COLS);

//   const [showModal, setShowModal] = useState(false);
//   const [date, setDate] = useState(todayStr());
//   const [contactId, setContactId] = useState("");
//   const [warehouseId, setWarehouseId] = useState("");
//   const [productSku, setProductSku] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [price, setPrice] = useState(0);
//   const [taxMode, setTaxMode] = useState<"include" | "exclude">("include");
//   const [suratJalan, setSuratJalan] = useState<File | null>(null);
//   const [notes, setNotes] = useState("");

//   const fetchData = useCallback(
//     async (forceRefresh = false) => {
//       try {
//         const res = await api.get("/inventory/stock-in", {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const d = res.data?.data;
//         const fresh: StockInCache = {
//           stockIns: d?.stockIns ?? [],
//           products: d?.products ?? [],
//           warehouses: d?.warehouses ?? [],
//           suppliers: d?.suppliers ?? [],
//         };
//         setStockIns(fresh.stockIns);
//         setProducts(fresh.products);
//         setWarehouses(fresh.warehouses);
//         setSuppliers(fresh.suppliers);
//         writeSwrCache(CACHE_KEY, fresh);
//       } catch (err) {
//         setFeedback({
//           type: "error",
//           msg: extractApiError(err, t("stockIn.errLoad")),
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

//   const extractTextCol = useCallback(
//     (adj: StockInRow, col: InTextCol): string => {
//       switch (col) {
//         case "warehouse":
//           return adj.warehouse?.name || "";
//         case "product":
//           return adj.product?.name || adj.product_sku || "";
//         case "reason":
//           return adj.reason || "";
//         case "status":
//           return getStatusLabel(adj.status);
//       }
//     },
//     [getStatusLabel]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(stockIns, IN_TEXT_COLS, extractTextCol),
//     [stockIns, extractTextCol]
//   );

//   const displayedStockIns = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = stockIns.filter((adj) => {
//       const statusText = getStatusLabel(adj.status);
//       const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

//       if (q !== "") {
//         const haystack = [
//           formatDate(adj.date),
//           adj.warehouse?.name || "",
//           prodDisplay,
//           adj.reason || "",
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
//         return false;
//       if (!matchesTextColumnFilter(adj.reason, columnFilters.reason))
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
//     stockIns,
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
//     setContactId("");
//     setWarehouseId("");
//     setProductSku("");
//     setQuantity(1);
//     setPrice(0);
//     setTaxMode("include");
//     setSuratJalan(null);
//     setNotes("");
//     setShowModal(true);
//   };

//   const preview = (() => {
//     if (taxMode === "include") {
//       const total = price * quantity;
//       const dpp = (price / 1.11) * quantity;
//       return { dpp, ppn: total - dpp, total };
//     }
//     const dpp = price * quantity;
//     const ppn = dpp * 0.11;
//     return { dpp, ppn, total: dpp + ppn };
//   })();

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!suratJalan) {
//       setFeedback({ type: "error", msg: t("inv.errSjRequired") });
//       return;
//     }

//     setSubmitting(true);
//     setFeedback(null);
//     try {
//       const fd = new FormData();
//       fd.append("date", date);
//       fd.append("contact_id", contactId);
//       fd.append("warehouse_id", warehouseId);
//       fd.append("product_sku", productSku);
//       fd.append("quantity", String(quantity));
//       fd.append("price", String(price));
//       fd.append("tax_mode", taxMode);
//       fd.append("surat_jalan", suratJalan);
//       if (notes.trim()) fd.append("notes", notes.trim());

//       const res = await api.post("/inventory/stock-in", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setFeedback({
//         type: "success",
//         msg: res.data?.message || t("stockIn.saveSuccess"),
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
//         msg: extractApiError(err, t("stockIn.errSave")),
//       });
//     } finally {
//       setSubmitting(false);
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
//             <ArrowDownCircle className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
//             {t("stockIn.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             {t("stockIn.subtitle")}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={openModal}
//           className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
//         >
//           <PlusCircle className="w-4 h-4" /> {t("stockIn.addBtn")}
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
//               placeholder={t("stockIn.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
//               {t("stockIn.showingCount", {
//                 shown: displayedStockIns.length,
//                 total: stockIns.length,
//               })}
//             </span>

//             {hasAnyFilterOrSort && (
//               <div className="flex flex-wrap items-center gap-1.5">
//                 {IN_TEXT_COLS.map((col) => {
//                   const f = columnFilters[col];
//                   if (!f.text.trim() && !f.firstLetter) return null;
//                   return (
//                     <span
//                       key={col}
//                       className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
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

//       {/* TABEL RIWAYAT BARANG MASUK */}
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
//                     label={t("stockIn.colSjStatus")}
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
//               ) : displayedStockIns.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("stockIn.emptyFiltered")
//                       : t("stockIn.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedStockIns.map((adj) => (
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
//                       <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded text-xs font-bold">
//                         +{adj.quantity.toLocaleString("id-ID")}{" "}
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
//                       <div className="flex items-center justify-center gap-2">
//                         {adj.evidence_photo_url && (
//                           <a
//                             href={adj.evidence_photo_url}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg"
//                             title={t("stockIn.viewSj")}
//                           >
//                             <FileText className="w-4 h-4" />
//                           </a>
//                         )}
//                         <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
//                           {getStatusLabel(adj.status)}
//                         </span>
//                       </div>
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

//       {/* MODAL FORM BARANG MASUK */}
//       {showModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowModal(false)}
//         >
//           <div
//             className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
//               <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
//                 <ArrowDownCircle className="w-5 h-5" />{" "}
//                 {t("stockIn.modalTitle")}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowModal(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleSubmit}
//               className="p-6 space-y-4 overflow-y-auto"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockIn.labelDate")}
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
//                     {t("stockIn.labelSupplier")}
//                   </label>
//                   <select
//                     required
//                     value={contactId}
//                     onChange={(e) => setContactId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       {t("inv.selectSupplierPg")}
//                     </option>
//                     {suppliers.map((sup) => (
//                       <option key={sup.id} value={sup.id}>
//                         {sup.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockIn.labelDestWh")}
//                   </label>
//                   <select
//                     required
//                     value={warehouseId}
//                     onChange={(e) => setWarehouseId(e.target.value)}
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
//                   >
//                     <option value="" disabled>
//                       {t("stockIn.destWhPh")}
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
//                     {t("stockIn.labelItem")}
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
//                         [{p.sku}] {p.name} ({p.unit || "Unit"})
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockIn.labelQty")}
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
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockIn.labelPrice")}
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     min={0}
//                     value={price || ""}
//                     onChange={(e) => setPrice(Number(e.target.value) || 0)}
//                     placeholder="0"
//                     className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5 font-bold text-right"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold mb-1">
//                     {t("stockIn.labelTaxType")}
//                   </label>
//                   <select
//                     value={taxMode}
//                     onChange={(e) =>
//                       setTaxMode(e.target.value as "include" | "exclude")
//                     }
//                     className="w-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg p-2.5 font-bold"
//                   >
//                     <option value="include">{t("inv.taxInclude")}</option>
//                     <option value="exclude">{t("inv.taxExclude")}</option>
//                   </select>
//                 </div>
//               </div>

//               {/* PREVIEW DPP & PPN */}
//               <div className="grid grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center">
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     {t("inv.totalDpp")}
//                   </p>
//                   <p className="text-sm font-black mt-0.5">
//                     {formatRp(preview.dpp)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     {t("inv.totalPpn11")}
//                   </p>
//                   <p className="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5">
//                     {formatRp(preview.ppn)}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold uppercase text-slate-400">
//                     {t("inv.grandTotal")}
//                   </p>
//                   <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
//                     {formatRp(preview.total)}
//                   </p>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   {t("stockIn.labelUploadSj")}
//                 </label>
//                 <input
//                   type="file"
//                   required
//                   accept=".jpg,.jpeg,.png,.pdf"
//                   onChange={(e) => setSuratJalan(e.target.files?.[0] ?? null)}
//                   className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-1">
//                   {t("stockIn.labelNotes")}
//                 </label>
//                 <textarea
//                   rows={2}
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   placeholder={t("stockIn.notesPh")}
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
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {submitting ? t("inv.saving") : t("stockIn.saveBtn")}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/StockInPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  ArrowDownCircle,
  PlusCircle,
  FileText,
  X,
  Save,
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
  compareDateStrings,
} from "../components/TableColumnTools";

type ProductOpt = { sku: string; name: string; unit?: string };
type WarehouseOpt = { id: number; code?: string; name: string };
type SupplierOpt = { id: number; name: string };

type StockInRow = {
  id: number;
  date: string;
  product_sku: string;
  quantity: number;
  total_value: number;
  reason?: string;
  status?: string;
  evidence_photo_url?: string | null;
  warehouse?: { name: string };
  product?: { name: string; unit?: string };
};

type StockInCache = {
  stockIns: StockInRow[];
  products: ProductOpt[];
  warehouses: WarehouseOpt[];
  suppliers: SupplierOpt[];
};

type InTextCol = "warehouse" | "product" | "reason" | "status";
type InSortCol = InTextCol | "date" | "quantity" | "total_value";

const IN_TEXT_COLS: readonly InTextCol[] = [
  "warehouse",
  "product",
  "reason",
  "status",
];

const CACHE_KEY = "bmp_inventory_stock_in_v1";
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

export default function StockInPage() {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string) => (s ? new Date(s).toLocaleDateString(dateLocale) : "-"),
    [dateLocale]
  );

  const colLabels = useMemo<Record<InSortCol, string>>(
    () => ({
      date: t("inv.colDate"),
      warehouse: t("stockIn.colDestWh"),
      product: t("inv.colProduct"),
      quantity: t("stockIn.colQtyIn"),
      total_value: t("stockIn.colTotalVal"),
      reason: t("stockIn.colNotesTax"),
      status: t("inv.colStatus"),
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

  const initialCacheRef = useRef<StockInCache | null>(
    readSwrCache<StockInCache>(CACHE_KEY)
  );

  const [stockIns, setStockIns] = useState<StockInRow[]>(
    () => initialCacheRef.current?.stockIns ?? []
  );
  const [products, setProducts] = useState<ProductOpt[]>(
    () => initialCacheRef.current?.products ?? []
  );
  const [warehouses, setWarehouses] = useState<WarehouseOpt[]>(
    () => initialCacheRef.current?.warehouses ?? []
  );
  const [suppliers, setSuppliers] = useState<SupplierOpt[]>(
    () => initialCacheRef.current?.suppliers ?? []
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
  } = useTableColumnControls<InTextCol, InSortCol>(IN_TEXT_COLS);

  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState(todayStr());
  const [contactId, setContactId] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [productSku, setProductSku] = useState("");
  const [sakQty, setSakQty] = useState(1);
  const [driverName, setDriverName] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [suratJalan, setSuratJalan] = useState<File | null>(null);
  const [notes, setNotes] = useState("");

  const convertedKg = Math.max(0, sakQty) * KG_PER_SAK;

  const fetchData = useCallback(
    async (forceRefresh = false) => {
      try {
        const res = await api.get("/inventory/stock-in", {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const d = res.data?.data;
        const fresh: StockInCache = {
          stockIns: d?.stockIns ?? [],
          products: d?.products ?? [],
          warehouses: d?.warehouses ?? [],
          suppliers: d?.suppliers ?? [],
        };
        setStockIns(fresh.stockIns);
        setProducts(fresh.products);
        setWarehouses(fresh.warehouses);
        setSuppliers(fresh.suppliers);
        writeSwrCache(CACHE_KEY, fresh);
      } catch (err) {
        setFeedback({
          type: "error",
          msg: extractApiError(err, t("stockIn.errLoad")),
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

  const extractTextCol = useCallback(
    (adj: StockInRow, col: InTextCol): string => {
      switch (col) {
        case "warehouse":
          return adj.warehouse?.name || "";
        case "product":
          return adj.product?.name || adj.product_sku || "";
        case "reason":
          return adj.reason || "";
        case "status":
          return getStatusLabel(adj.status);
      }
    },
    [getStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(stockIns, IN_TEXT_COLS, extractTextCol),
    [stockIns, extractTextCol]
  );

  const displayedStockIns = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = stockIns.filter((adj) => {
      const statusText = getStatusLabel(adj.status);
      const prodDisplay = `${adj.product_sku} ${adj.product?.name || ""}`;

      if (q !== "") {
        const haystack = [
          formatDate(adj.date),
          adj.warehouse?.name || "",
          prodDisplay,
          adj.reason || "",
          statusText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(adj.warehouse?.name, columnFilters.warehouse))
        return false;
      if (!matchesTextColumnFilter(adj.reason, columnFilters.reason))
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
    stockIns,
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
    setContactId("");
    setWarehouseId("");
    setProductSku("");
    setSakQty(1);
    setDriverName("");
    setVehiclePlate("");
    setSuratJalan(null);
    setNotes("");
    setShowModal(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!suratJalan) {
      setFeedback({ type: "error", msg: t("inv.errSjRequired") });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("date", date);
      fd.append("contact_id", contactId);
      fd.append("warehouse_id", warehouseId);
      fd.append("product_sku", productSku);
      fd.append("sak_qty", String(sakQty));
      fd.append("quantity", String(convertedKg));
      fd.append("driver_name", driverName.trim());
      fd.append("vehicle_plate", vehiclePlate);
      fd.append("surat_jalan", suratJalan);
      if (notes.trim()) fd.append("notes", notes.trim());

      const res = await api.post("/inventory/stock-in", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFeedback({
        type: "success",
        msg: res.data?.message || t("stockIn.saveSuccess"),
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
        msg: extractApiError(err, t("stockIn.errSave")),
      });
    } finally {
      setSubmitting(false);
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
            <ArrowDownCircle className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />{" "}
            {t("stockIn.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("stockIn.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm flex items-center justify-center gap-2 text-sm transition-colors"
        >
          <PlusCircle className="w-4 h-4" /> {t("stockIn.addBtn")}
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
              placeholder={t("stockIn.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm"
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
              {t("stockIn.showingCount", {
                shown: displayedStockIns.length,
                total: stockIns.length,
              })}
            </span>

            {hasAnyFilterOrSort && (
              <div className="flex flex-wrap items-center gap-1.5">
                {IN_TEXT_COLS.map((col) => {
                  const f = columnFilters[col];
                  if (!f.text.trim() && !f.firstLetter) return null;
                  return (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold"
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

      {/* TABEL RIWAYAT BARANG MASUK */}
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
                    label={t("stockIn.colSjStatus")}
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
              ) : displayedStockIns.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyFilterOrSort
                      ? t("stockIn.emptyFiltered")
                      : t("stockIn.empty")}
                  </td>
                </tr>
              ) : (
                displayedStockIns.map((adj) => (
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
                      <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded text-xs font-bold">
                        +{adj.quantity.toLocaleString("id-ID")}{" "}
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
                      <div className="flex items-center justify-center gap-2">
                        {adj.evidence_photo_url && (
                          <a
                            href={adj.evidence_photo_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 p-2 rounded-lg"
                            title={t("stockIn.viewSj")}
                          >
                            <FileText className="w-4 h-4" />
                          </a>
                        )}
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-[11px] font-bold">
                          {getStatusLabel(adj.status)}
                        </span>
                      </div>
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

      {/* MODAL FORM BARANG MASUK */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border-t-4 border-emerald-600"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-900/20">
              <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                <ArrowDownCircle className="w-5 h-5" />{" "}
                {t("stockIn.modalTitle")}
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
                    {t("stockIn.labelDate")}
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
                    {t("stockIn.labelSupplier")}
                  </label>
                  <select
                    required
                    value={contactId}
                    onChange={(e) => setContactId(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("inv.selectSupplierPg")}
                    </option>
                    {suppliers.map((sup) => (
                      <option key={sup.id} value={sup.id}>
                        {sup.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    {t("stockIn.labelDestWh")}
                  </label>
                  <select
                    required
                    value={warehouseId}
                    onChange={(e) => setWarehouseId(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2.5"
                  >
                    <option value="" disabled>
                      {t("stockIn.destWhPh")}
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
                    {t("stockIn.labelItem")}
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
                        [{p.sku}] {p.name} ({p.unit || "Kg"})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* INPUT JUMLAH (SAK) -> KONVERSI OTOMATIS KG (1 SAK = 50 KG) */}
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

                <div className="p-3.5 bg-emerald-50/70 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800/50 text-center">
                  <p className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                    {t("inv.convertedKgLabel")}
                  </p>
                  <p className="text-xl font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {convertedKg.toLocaleString("id-ID")} Kg
                  </p>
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

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("stockIn.labelUploadSj")}
                </label>
                <input
                  type="file"
                  required
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => setSuratJalan(e.target.files?.[0] ?? null)}
                  className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  {t("stockIn.labelNotes")}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t("stockIn.notesPh")}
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
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md"
                >
                  <Save className="w-4 h-4" />{" "}
                  {submitting ? t("inv.saving") : t("stockIn.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}