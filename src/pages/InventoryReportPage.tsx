// // src/pages/inventory/InventoryReportPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   FileText,
//   Download,
//   Printer,
//   RotateCcw,
//   AlertTriangle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type WarehouseOpt = { id: number; name: string };

// type ReportRow = {
//   last_date?: string | null;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   min_stock: number;
//   qty_in: number;
//   qty_out: number;
//   in_ton: number;
//   out_ton: number;
//   current_stock: number;
//   hpp: number;
// };

// type ReportPayload = {
//   rows: ReportRow[];
//   warehouses: WarehouseOpt[];
//   categories: string[];
//   selectedWarehouse?: WarehouseOpt | null;
//   startDate: string;
//   endDate: string;
//   warehouseId?: string | number | null;
//   category?: string | null;
//   totalInQty: number;
//   totalOutQty: number;
//   totalInTon: number;
//   totalOutTon: number;
//   totalCurrentStock: number;
// };

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const formatTon = (n: number) =>
//   n.toLocaleString("id-ID", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function InventoryReportPage() {
//   const [startDate, setStartDate] = useState(firstDayOfMonth());
//   const [endDate, setEndDate] = useState(todayStr());
//   const [warehouseId, setWarehouseId] = useState("");
//   const [category, setCategory] = useState("");
//   const [onlyLowStock, setOnlyLowStock] = useState(false);

//   const [report, setReport] = useState<ReportPayload | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);
//   const [showPrintPreview, setShowPrintPreview] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const fetchReport = useCallback(
//     async (
//       params = {
//         start_date: startDate,
//         end_date: endDate,
//         warehouse_id: warehouseId,
//         category,
//       }
//     ) => {
//       setLoading(true);
//       setErrorMsg("");
//       try {
//         const cleanParams: Record<string, string> = {
//           start_date: params.start_date,
//           end_date: params.end_date,
//         };
//         if (params.warehouse_id) cleanParams.warehouse_id = params.warehouse_id;
//         if (params.category) cleanParams.category = params.category;

//         const res = await api.get("/inventory/report", { params: cleanParams });
//         setReport(res.data?.data ?? null);
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan stok."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     [startDate, endDate, warehouseId, category]
//   );

//   useEffect(() => {
//     fetchReport({
//       start_date: firstDayOfMonth(),
//       end_date: todayStr(),
//       warehouse_id: "",
//       category: "",
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleFilter = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport({
//       start_date: startDate,
//       end_date: endDate,
//       warehouse_id: warehouseId,
//       category,
//     });
//   };

//   const handleReset = () => {
//     const defStart = firstDayOfMonth();
//     const defEnd = todayStr();
//     setStartDate(defStart);
//     setEndDate(defEnd);
//     setWarehouseId("");
//     setCategory("");
//     setOnlyLowStock(false);
//     fetchReport({
//       start_date: defStart,
//       end_date: defEnd,
//       warehouse_id: "",
//       category: "",
//     });
//   };

//   const handleExportExcel = async () => {
//     setExporting(true);
//     try {
//       const params: Record<string, string> = {
//         format: "excel",
//         start_date: startDate,
//         end_date: endDate,
//       };
//       if (warehouseId) params.warehouse_id = warehouseId;
//       if (category) params.category = category;

//       const res = await api.get("/inventory/report/export", {
//         params,
//         responseType: "blob",
//       });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `Laporan_Stok_${startDate}_sd_${endDate}.xls`;
//       a.click();
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor Excel."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const rows = report?.rows ?? [];
//   const isRowLow = (r: ReportRow) =>
//     r.current_stock <= 0 || (r.min_stock > 0 && r.current_stock < r.min_stock);

//   const lowStockCount = rows.filter(isRowLow).length;
//   const displayedRows = onlyLowStock ? rows.filter(isRowLow) : rows;
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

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
//             <FileText className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Laporan Stok &amp; Gula Harian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekap stok harian/bulanan, mutasi masuk-keluar, dan konversi tonase
//             gula
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={exporting || loading}
//             onClick={handleExportExcel}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
//           >
//             <Download className="w-4 h-4" /> Export Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading || !report}
//             onClick={() => setShowPrintPreview(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF (1 Hal)
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
//         <form
//           onSubmit={handleFilter}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
//         >
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Dari Tanggal
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Gudang
//             </label>
//             <select
//               value={warehouseId}
//               onChange={(e) => setWarehouseId(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Gudang</option>
//               {(report?.warehouses ?? []).map((wh) => (
//                 <option key={wh.id} value={wh.id}>
//                   {wh.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Kategori / PG
//             </label>
//             <select
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Kategori / PG</option>
//               {(report?.categories ?? []).map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="flex gap-2">
//             <button
//               type="submit"
//               className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm"
//             >
//               Tampilkan
//             </button>
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
//               title="Reset Filter"
//             >
//               <RotateCcw className="w-4 h-4" />
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* 4 KARTU RINGKASAN */}
//       {loading ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse print:hidden">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Masuk (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//               {formatTon(report?.totalInTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalInQty ?? 0).toLocaleString("id-ID")} total unit
//               masuk
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Keluar (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//               {formatTon(report?.totalOutTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalOutQty ?? 0).toLocaleString("id-ID")} total unit
//               keluar
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Stok Akhir Saat Ini
//             </p>
//             <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//               {(report?.totalCurrentStock ?? 0).toLocaleString("id-ID")}
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {report?.selectedWarehouse?.name || "Seluruh Gudang"}
//             </p>
//           </div>

//           <div
//             className={`bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${
//               lowStockCount > 0 ? "border-l-red-600" : "border-l-emerald-500"
//             }`}
//           >
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Stok Menipis / Habis
//             </p>
//             <h3
//               className={`text-2xl font-black mt-1 ${
//                 lowStockCount > 0
//                   ? "text-red-600 dark:text-red-400"
//                   : "text-emerald-600 dark:text-emerald-400"
//               }`}
//             >
//               {lowStockCount} Produk
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               Stok akhir di bawah minimum atau kosong
//             </p>
//           </div>
//         </div>
//       )}

//       {/* FILTER CEPAT: SEMUA VS HANYA STOK MENIPIS */}
//       <div className="flex flex-wrap items-center gap-2 print:hidden">
//         <button
//           type="button"
//           onClick={() => setOnlyLowStock(false)}
//           className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
//             !onlyLowStock
//               ? "bg-teal-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
//           }`}
//         >
//           Semua Produk ({rows.length})
//         </button>
//         <button
//           type="button"
//           onClick={() => setOnlyLowStock(true)}
//           className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
//             onlyLowStock
//               ? "bg-red-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 hover:bg-red-50 dark:hover:bg-red-900/20"
//           }`}
//         >
//           <AlertTriangle className="w-3.5 h-3.5" /> Hanya Stok Menipis (
//           {lowStockCount})
//         </button>
//       </div>

//       {/* TABEL LAPORAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">SKU</th>
//                 <th className="p-4 font-semibold">Nama Barang</th>
//                 <th className="p-4 font-semibold">Kategori / PG</th>
//                 <th className="p-4 font-semibold text-center">Satuan</th>
//                 <th className="p-4 font-semibold text-right">Masuk (Qty)</th>
//                 <th className="p-4 font-semibold text-right">Masuk (Ton)</th>
//                 <th className="p-4 font-semibold text-right">Keluar (Qty)</th>
//                 <th className="p-4 font-semibold text-right">Stok Akhir</th>
//                 <th className="p-4 font-semibold text-center">Status Stok</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={10}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Tidak ada data stok untuk filter yang dipilih.
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((r) => {
//                   const isEmpty = r.current_stock <= 0;
//                   const low = isRowLow(r);

//                   return (
//                     <tr
//                       key={r.sku}
//                       className={`border-b border-slate-50 dark:border-slate-700 transition-colors ${
//                         low
//                           ? "bg-red-50/50 dark:bg-red-900/15 hover:bg-red-50 dark:hover:bg-red-900/25"
//                           : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       }`}
//                     >
//                       <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDate(r.last_date)}
//                       </td>
//                       <td
//                         className={`p-4 text-sm font-mono font-bold ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-600 dark:text-blue-400"
//                         }`}
//                       >
//                         {r.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {r.name}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                         {r.category}
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400">
//                         {r.unit}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-emerald-600 dark:text-emerald-400">
//                         +{r.qty_in.toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold">
//                         {formatTon(r.in_ton)}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-rose-600 dark:text-rose-400">
//                         -{r.qty_out.toLocaleString("id-ID")}
//                       </td>
//                       <td
//                         className={`p-4 text-sm text-right font-black ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-slate-800 dark:text-white"
//                         }`}
//                       >
//                         {r.current_stock.toLocaleString("id-ID")}
//                         {r.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] font-medium ${
//                               low ? "text-red-500" : "text-slate-400"
//                             }`}
//                           >
//                             Min: {r.min_stock.toLocaleString("id-ID")}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         {isEmpty ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
//                             Habis
//                           </span>
//                         ) : low ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                             Menipis
//                           </span>
//                         ) : (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
//                             Aman
//                           </span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* PRINT PREVIEW A4 LANDSCAPE (PENGGANTI report_print.blade.php) */}
//       {showPrintPreview && report && (
//         <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0">
//           <style>{`@media print { @page { size: A4 landscape; margin: 10mm; } }`}</style>
//           <div className="bg-white w-full max-w-6xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-teal-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak A4 Landscape — Laporan Stok &amp; Gula Harian
//               </span>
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
//                   onClick={() => setShowPrintPreview(false)}
//                   className="bg-teal-700 hover:bg-teal-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Kertas A4 Landscape */}
//             <div className="p-6 text-slate-800 text-[10px] font-sans overflow-x-auto">
//               <div className="flex justify-between items-end border-b-2 border-teal-700 pb-2 mb-3">
//                 <div>
//                   <div className="text-base font-bold text-teal-700">
//                     PT. BERLIAN MANDIRI PERKASA
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Sistem Informasi Inventori &amp; Distribusi Gula
//                   </div>
//                 </div>
//                 <div className="text-[13px] font-bold text-right">
//                   LAPORAN STOK &amp; MUTASI GULA HARIAN
//                 </div>
//               </div>

//               <div className="flex justify-between text-[10px] text-slate-600 mb-3">
//                 <div>
//                   <b>Periode:</b> {formatDate(report.startDate)} s/d{" "}
//                   {formatDate(report.endDate)} &nbsp;|&nbsp;
//                   <b>Gudang:</b>{" "}
//                   {report.selectedWarehouse?.name || "Semua Gudang"}{" "}
//                   &nbsp;|&nbsp;
//                   <b>Kategori/PG:</b> {report.category || "Semua"}
//                 </div>
//                 <div>
//                   <b>Dicetak:</b> {printedAt}
//                 </div>
//               </div>

//               <table className="w-full border-collapse">
//                 <thead>
//                   <tr className="bg-teal-700 text-white uppercase text-[9px]">
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[4%]">
//                       No
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       SKU
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[19%]">
//                       Nama Barang
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[11%]">
//                       Kategori / PG
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[7%]">
//                       Satuan
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Masuk (Qty)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Masuk (Ton)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[8%]">
//                       Keluar (Qty)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[8%]">
//                       Stok Akhir
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[7%]">
//                       Status
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={11}
//                         className="border border-slate-300 p-4 text-center"
//                       >
//                         Tidak ada data.
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedRows.map((r, i) => {
//                       const isEmpty = r.current_stock <= 0;
//                       const low = isRowLow(r);
//                       return (
//                         <tr
//                           key={r.sku}
//                           className={low ? "bg-red-50" : "bg-white"}
//                         >
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {formatDate(r.last_date)}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {i + 1}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center font-bold">
//                             {r.sku}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 font-bold">
//                             {r.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {r.category}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {r.unit}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right text-emerald-700">
//                             {r.qty_in.toLocaleString("id-ID")}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right font-bold">
//                             {formatTon(r.in_ton)}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right text-red-600">
//                             {r.qty_out.toLocaleString("id-ID")}
//                           </td>
//                           <td
//                             className={`border border-slate-300 p-1.5 text-right font-bold ${
//                               low ? "text-red-600" : ""
//                             }`}
//                           >
//                             {r.current_stock.toLocaleString("id-ID")}
//                           </td>
//                           <td
//                             className={`border border-slate-300 p-1.5 text-center font-bold ${
//                               isEmpty
//                                 ? "text-red-600"
//                                 : low
//                                 ? "text-amber-600"
//                                 : "text-emerald-700"
//                             }`}
//                           >
//                             {isEmpty ? "HABIS" : low ? "MENIPIS" : "AMAN"}
//                           </td>
//                         </tr>
//                       );
//                     })
//                   )}
//                   <tr className="bg-slate-100 font-bold">
//                     <td
//                       colSpan={6}
//                       className="border border-slate-300 p-1.5 text-right"
//                     >
//                       TOTAL KESELURUHAN
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalInQty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {formatTon(report.totalInTon)} Ton
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalOutQty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalCurrentStock.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-center">
//                       -
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 flex justify-between text-center text-[10px]">
//                 <div className="w-[28%]">
//                   Dibuat Oleh,
//                   <div className="h-12" />( Admin Gudang / Operasional )
//                 </div>
//                 <div className="w-[28%]">
//                   Diperiksa Oleh,
//                   <div className="h-12" />( HEAD / SPV )
//                 </div>
//                 <div className="w-[28%]">
//                   Disetujui Oleh,
//                   <div className="h-12" />( Direktur )
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/InventoryReportPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import {
//   FileText,
//   Download,
//   Printer,
//   RotateCcw,
//   AlertTriangle,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import {
//   readSwrCache,
//   writeSwrCache,
//   clearSwrCacheByPrefix,
// } from "../lib/swrCache";

// type WarehouseOpt = { id: number; name: string };

// type ReportRow = {
//   last_date?: string | null;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   min_stock: number;
//   qty_in: number;
//   qty_out: number;
//   in_ton: number;
//   out_ton: number;
//   current_stock: number;
//   hpp: number;
// };

// type ReportPayload = {
//   rows: ReportRow[];
//   warehouses: WarehouseOpt[];
//   categories: string[];
//   selectedWarehouse?: WarehouseOpt | null;
//   startDate: string;
//   endDate: string;
//   warehouseId?: string | number | null;
//   category?: string | null;
//   totalInQty: number;
//   totalOutQty: number;
//   totalInTon: number;
//   totalOutTon: number;
//   totalCurrentStock: number;
// };

// const CACHE_PREFIX = "bmp_inventory_report_v1_";
// const buildReportKey = (s: string, e: string, wh: string, cat: string) =>
//   `${CACHE_PREFIX}${s}_${e}_${wh || "all"}_${cat.trim().toLowerCase() || "all"}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const formatTon = (n: number) =>
//   n.toLocaleString("id-ID", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const todayStr = () => new Date().toISOString().split("T")[0];

// export default function InventoryReportPage() {
//   const defStart = firstDayOfMonth();
//   const defEnd = todayStr();

//   const initialCacheRef = useRef<ReportPayload | null>(
//     readSwrCache<ReportPayload>(buildReportKey(defStart, defEnd, "", ""))
//   );

//   const [startDate, setStartDate] = useState(defStart);
//   const [endDate, setEndDate] = useState(defEnd);
//   const [warehouseId, setWarehouseId] = useState("");
//   const [category, setCategory] = useState("");
//   const [onlyLowStock, setOnlyLowStock] = useState(false);

//   const [report, setReport] = useState<ReportPayload | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [exporting, setExporting] = useState(false);
//   const [showPrintPreview, setShowPrintPreview] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const fetchReport = useCallback(
//     async (
//       params: {
//         start_date: string;
//         end_date: string;
//         warehouse_id: string;
//         category: string;
//       },
//       forceRefresh = false
//     ) => {
//       const key = buildReportKey(
//         params.start_date,
//         params.end_date,
//         params.warehouse_id,
//         params.category
//       );
//       const cached = !forceRefresh ? readSwrCache<ReportPayload>(key) : null;

//       if (cached) {
//         setReport(cached);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const cleanParams: Record<string, string | number> = {
//           start_date: params.start_date,
//           end_date: params.end_date,
//         };
//         if (params.warehouse_id) cleanParams.warehouse_id = params.warehouse_id;
//         if (params.category) cleanParams.category = params.category;
//         if (forceRefresh) cleanParams.refresh = 1;

//         const res = await api.get("/inventory/report", { params: cleanParams });
//         const fresh: ReportPayload | null = res.data?.data ?? null;
//         if (fresh) {
//           setReport(fresh);
//           writeSwrCache(key, fresh);
//         }
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan stok."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchReport(
//       {
//         start_date: defStart,
//         end_date: defEnd,
//         warehouse_id: "",
//         category: "",
//       },
//       false
//     );
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(
//         {
//           start_date: startDate,
//           end_date: endDate,
//           warehouse_id: warehouseId,
//           category,
//         },
//         true
//       );
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [startDate, endDate, warehouseId, category, fetchReport]);

//   const handleFilter = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(
//       {
//         start_date: startDate,
//         end_date: endDate,
//         warehouse_id: warehouseId,
//         category,
//       },
//       false
//     );
//   };

//   const handleReset = () => {
//     const s = firstDayOfMonth();
//     const e = todayStr();
//     setStartDate(s);
//     setEndDate(e);
//     setWarehouseId("");
//     setCategory("");
//     setOnlyLowStock(false);
//     fetchReport(
//       {
//         start_date: s,
//         end_date: e,
//         warehouse_id: "",
//         category: "",
//       },
//       false
//     );
//   };

//   const handleExportExcel = async () => {
//     setExporting(true);
//     try {
//       const params: Record<string, string> = {
//         format: "excel",
//         start_date: startDate,
//         end_date: endDate,
//       };
//       if (warehouseId) params.warehouse_id = warehouseId;
//       if (category) params.category = category;

//       const res = await api.get("/inventory/report/export", {
//         params,
//         responseType: "blob",
//       });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `Laporan_Stok_${startDate}_sd_${endDate}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor Excel."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const rows = report?.rows ?? [];
//   const isRowLow = (r: ReportRow) =>
//     r.current_stock <= 0 || (r.min_stock > 0 && r.current_stock < r.min_stock);

//   const lowStockCount = rows.filter(isRowLow).length;
//   const displayedRows = onlyLowStock ? rows.filter(isRowLow) : rows;
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between print:hidden">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <FileText className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Laporan Stok &amp; Gula Harian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekap stok harian/bulanan, mutasi masuk-keluar, dan konversi tonase
//             gula
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={exporting || loading}
//             onClick={handleExportExcel}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> Export Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading || !report}
//             onClick={() => setShowPrintPreview(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF (1 Hal)
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
//         <form
//           onSubmit={handleFilter}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
//         >
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Dari Tanggal
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Gudang
//             </label>
//             <select
//               value={warehouseId}
//               onChange={(e) => setWarehouseId(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Gudang</option>
//               {(report?.warehouses ?? []).map((wh) => (
//                 <option key={wh.id} value={wh.id}>
//                   {wh.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Kategori / PG
//             </label>
//             <select
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Kategori / PG</option>
//               {(report?.categories ?? []).map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="flex gap-2">
//             <button
//               type="submit"
//               className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Tampilkan
//             </button>
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//               title="Reset Filter"
//             >
//               <RotateCcw className="w-4 h-4" />
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* 4 KARTU RINGKASAN */}
//       {loading ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse print:hidden">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Masuk (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//               {formatTon(report?.totalInTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalInQty ?? 0).toLocaleString("id-ID")} total unit
//               masuk
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Keluar (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//               {formatTon(report?.totalOutTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalOutQty ?? 0).toLocaleString("id-ID")} total unit
//               keluar
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Stok Akhir Saat Ini
//             </p>
//             <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//               {(report?.totalCurrentStock ?? 0).toLocaleString("id-ID")}
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {report?.selectedWarehouse?.name || "Seluruh Gudang"}
//             </p>
//           </div>

//           <div
//             className={`bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${
//               lowStockCount > 0 ? "border-l-red-600" : "border-l-emerald-500"
//             }`}
//           >
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Stok Menipis / Habis
//             </p>
//             <h3
//               className={`text-2xl font-black mt-1 ${
//                 lowStockCount > 0
//                   ? "text-red-600 dark:text-red-400"
//                   : "text-emerald-600 dark:text-emerald-400"
//               }`}
//             >
//               {lowStockCount} Produk
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               Stok akhir di bawah minimum atau kosong
//             </p>
//           </div>
//         </div>
//       )}

//       {/* FILTER CEPAT: SEMUA VS HANYA STOK MENIPIS */}
//       <div className="flex flex-wrap items-center gap-2 print:hidden">
//         <button
//           type="button"
//           onClick={() => setOnlyLowStock(false)}
//           className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
//             !onlyLowStock
//               ? "bg-teal-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
//           }`}
//         >
//           Semua Produk ({rows.length})
//         </button>
//         <button
//           type="button"
//           onClick={() => setOnlyLowStock(true)}
//           className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
//             onlyLowStock
//               ? "bg-red-600 text-white shadow-sm"
//               : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 hover:bg-red-50 dark:hover:bg-red-900/20"
//           }`}
//         >
//           <AlertTriangle className="w-3.5 h-3.5" /> Hanya Stok Menipis (
//           {lowStockCount})
//         </button>
//       </div>

//       {/* TABEL LAPORAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4 font-semibold">Tanggal</th>
//                 <th className="p-4 font-semibold">SKU</th>
//                 <th className="p-4 font-semibold">Nama Barang</th>
//                 <th className="p-4 font-semibold">Kategori / PG</th>
//                 <th className="p-4 font-semibold text-center">Satuan</th>
//                 <th className="p-4 font-semibold text-right">Masuk (Qty)</th>
//                 <th className="p-4 font-semibold text-right">Masuk (Ton)</th>
//                 <th className="p-4 font-semibold text-right">Keluar (Qty)</th>
//                 <th className="p-4 font-semibold text-right">Stok Akhir</th>
//                 <th className="p-4 font-semibold text-center">Status Stok</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={10}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     Tidak ada data stok untuk filter yang dipilih.
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((r) => {
//                   const isEmpty = r.current_stock <= 0;
//                   const low = isRowLow(r);

//                   return (
//                     <tr
//                       key={r.sku}
//                       className={`border-b border-slate-50 dark:border-slate-700 transition-colors ${
//                         low
//                           ? "bg-red-50/50 dark:bg-red-900/15 hover:bg-red-50 dark:hover:bg-red-900/25"
//                           : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       }`}
//                     >
//                       <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDate(r.last_date)}
//                       </td>
//                       <td
//                         className={`p-4 text-sm font-mono font-bold ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-600 dark:text-blue-400"
//                         }`}
//                       >
//                         {r.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {r.name}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                         {r.category}
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400">
//                         {r.unit}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-emerald-600 dark:text-emerald-400">
//                         +{r.qty_in.toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold">
//                         {formatTon(r.in_ton)}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-rose-600 dark:text-rose-400">
//                         -{r.qty_out.toLocaleString("id-ID")}
//                       </td>
//                       <td
//                         className={`p-4 text-sm text-right font-black ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-slate-800 dark:text-white"
//                         }`}
//                       >
//                         {r.current_stock.toLocaleString("id-ID")}
//                         {r.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] font-medium ${
//                               low ? "text-red-500" : "text-slate-400"
//                             }`}
//                           >
//                             Min: {r.min_stock.toLocaleString("id-ID")}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         {isEmpty ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
//                             Habis
//                           </span>
//                         ) : low ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                             Menipis
//                           </span>
//                         ) : (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
//                             Aman
//                           </span>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* PRINT PREVIEW A4 LANDSCAPE */}
//       {showPrintPreview && report && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setShowPrintPreview(false)}
//         >
//           <style>{`@media print { @page { size: A4 landscape; margin: 10mm; } }`}</style>
//           <div
//             className="bg-white w-full max-w-6xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-teal-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak A4 Landscape — Laporan Stok &amp; Gula Harian
//               </span>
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
//                   onClick={() => setShowPrintPreview(false)}
//                   className="bg-teal-700 hover:bg-teal-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Kertas A4 Landscape */}
//             <div className="p-6 text-slate-800 text-[10px] font-sans overflow-x-auto">
//               <div className="flex justify-between items-end border-b-2 border-teal-700 pb-2 mb-3">
//                 <div>
//                   <div className="text-base font-bold text-teal-700">
//                     PT. BERLIAN MANDIRI PERKASA
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Sistem Informasi Inventori &amp; Distribusi Gula
//                   </div>
//                 </div>
//                 <div className="text-[13px] font-bold text-right">
//                   LAPORAN STOK &amp; MUTASI GULA HARIAN
//                 </div>
//               </div>

//               <div className="flex justify-between text-[10px] text-slate-600 mb-3">
//                 <div>
//                   <b>Periode:</b> {formatDate(report.startDate)} s/d{" "}
//                   {formatDate(report.endDate)} &nbsp;|&nbsp;
//                   <b>Gudang:</b>{" "}
//                   {report.selectedWarehouse?.name || "Semua Gudang"}{" "}
//                   &nbsp;|&nbsp;
//                   <b>Kategori/PG:</b> {report.category || "Semua"}
//                 </div>
//                 <div>
//                   <b>Dicetak:</b> {printedAt}
//                 </div>
//               </div>

//               <table className="w-full border-collapse">
//                 <thead>
//                   <tr className="bg-teal-700 text-white uppercase text-[9px]">
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[4%]">
//                       No
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       SKU
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[19%]">
//                       Nama Barang
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[11%]">
//                       Kategori / PG
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[7%]">
//                       Satuan
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Masuk (Qty)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Masuk (Ton)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[8%]">
//                       Keluar (Qty)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[8%]">
//                       Stok Akhir
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[7%]">
//                       Status
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={11}
//                         className="border border-slate-300 p-4 text-center"
//                       >
//                         Tidak ada data.
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedRows.map((r, i) => {
//                       const isEmpty = r.current_stock <= 0;
//                       const low = isRowLow(r);
//                       return (
//                         <tr
//                           key={r.sku}
//                           className={low ? "bg-red-50" : "bg-white"}
//                         >
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {formatDate(r.last_date)}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {i + 1}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center font-bold">
//                             {r.sku}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 font-bold">
//                             {r.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {r.category}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {r.unit}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right text-emerald-700">
//                             {r.qty_in.toLocaleString("id-ID")}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right font-bold">
//                             {formatTon(r.in_ton)}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right text-red-600">
//                             {r.qty_out.toLocaleString("id-ID")}
//                           </td>
//                           <td
//                             className={`border border-slate-300 p-1.5 text-right font-bold ${
//                               low ? "text-red-600" : ""
//                             }`}
//                           >
//                             {r.current_stock.toLocaleString("id-ID")}
//                           </td>
//                           <td
//                             className={`border border-slate-300 p-1.5 text-center font-bold ${
//                               isEmpty
//                                 ? "text-red-600"
//                                 : low
//                                 ? "text-amber-600"
//                                 : "text-emerald-700"
//                             }`}
//                           >
//                             {isEmpty ? "HABIS" : low ? "MENIPIS" : "AMAN"}
//                           </td>
//                         </tr>
//                       );
//                     })
//                   )}
//                   <tr className="bg-slate-100 font-bold">
//                     <td
//                       colSpan={6}
//                       className="border border-slate-300 p-1.5 text-right"
//                     >
//                       TOTAL KESELURUHAN
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalInQty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {formatTon(report.totalInTon)} Ton
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalOutQty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalCurrentStock.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-center">
//                       -
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 flex justify-between text-center text-[10px]">
//                 <div className="w-[28%]">
//                   Dibuat Oleh,
//                   <div className="h-12" />( Admin Gudang / Operasional )
//                 </div>
//                 <div className="w-[28%]">
//                   Diperiksa Oleh,
//                   <div className="h-12" />( HEAD / SPV )
//                 </div>
//                 <div className="w-[28%]">
//                   Disetujui Oleh,
//                   <div className="h-12" />( Direktur )
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/InventoryReportPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Download,
//   Printer,
//   RotateCcw,
//   AlertTriangle,
//   X,
//   Search,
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

// type WarehouseOpt = { id: number; name: string };

// type ReportRow = {
//   last_date?: string | null;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   min_stock: number;
//   qty_in: number;
//   qty_out: number;
//   in_ton: number;
//   out_ton: number;
//   current_stock: number;
//   hpp: number;
// };

// type ReportPayload = {
//   rows: ReportRow[];
//   warehouses: WarehouseOpt[];
//   categories: string[];
//   selectedWarehouse?: WarehouseOpt | null;
//   startDate: string;
//   endDate: string;
//   warehouseId?: string | number | null;
//   category?: string | null;
//   totalInQty: number;
//   totalOutQty: number;
//   totalInTon: number;
//   totalOutTon: number;
//   totalCurrentStock: number;
// };

// type RepTextCol = "sku" | "name" | "category" | "unit" | "status";
// type RepSortCol =
//   | RepTextCol
//   | "last_date"
//   | "qty_in"
//   | "in_ton"
//   | "qty_out"
//   | "current_stock";

// const REP_TEXT_COLS: readonly RepTextCol[] = [
//   "sku",
//   "name",
//   "category",
//   "unit",
//   "status",
// ];

// const REP_COL_LABELS: Record<RepSortCol, string> = {
//   last_date: "Tanggal",
//   sku: "SKU",
//   name: "Nama Barang",
//   category: "Kategori / PG",
//   unit: "Satuan",
//   qty_in: "Masuk (Qty)",
//   in_ton: "Masuk (Ton)",
//   qty_out: "Keluar (Qty)",
//   current_stock: "Stok Akhir",
//   status: "Status Stok",
// };

// const CACHE_PREFIX = "bmp_inventory_report_v1_";
// const buildReportKey = (s: string, e: string, wh: string, cat: string) =>
//   `${CACHE_PREFIX}${s}_${e}_${wh || "all"}_${cat.trim().toLowerCase() || "all"}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const formatTon = (n: number) =>
//   n.toLocaleString("id-ID", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const todayStr = () => new Date().toISOString().split("T")[0];

// const isRowLow = (r: ReportRow) =>
//   r.current_stock <= 0 || (r.min_stock > 0 && r.current_stock < r.min_stock);

// const getRowStatusLabel = (r: ReportRow) =>
//   r.current_stock <= 0 ? "Habis" : isRowLow(r) ? "Menipis" : "Aman";

// export default function InventoryReportPage() {
//   const defStart = firstDayOfMonth();
//   const defEnd = todayStr();

//   const initialCacheRef = useRef<ReportPayload | null>(
//     readSwrCache<ReportPayload>(buildReportKey(defStart, defEnd, "", ""))
//   );

//   const [startDate, setStartDate] = useState(defStart);
//   const [endDate, setEndDate] = useState(defEnd);
//   const [warehouseId, setWarehouseId] = useState("");
//   const [category, setCategory] = useState("");
//   const [onlyLowStock, setOnlyLowStock] = useState(false);

//   const [report, setReport] = useState<ReportPayload | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [exporting, setExporting] = useState(false);
//   const [showPrintPreview, setShowPrintPreview] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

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
//   } = useTableColumnControls<RepTextCol, RepSortCol>(REP_TEXT_COLS);

//   const fetchReport = useCallback(
//     async (
//       params: {
//         start_date: string;
//         end_date: string;
//         warehouse_id: string;
//         category: string;
//       },
//       forceRefresh = false
//     ) => {
//       const key = buildReportKey(
//         params.start_date,
//         params.end_date,
//         params.warehouse_id,
//         params.category
//       );
//       const cached = !forceRefresh ? readSwrCache<ReportPayload>(key) : null;

//       if (cached) {
//         setReport(cached);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const cleanParams: Record<string, string | number> = {
//           start_date: params.start_date,
//           end_date: params.end_date,
//         };
//         if (params.warehouse_id) cleanParams.warehouse_id = params.warehouse_id;
//         if (params.category) cleanParams.category = params.category;
//         if (forceRefresh) cleanParams.refresh = 1;

//         const res = await api.get("/inventory/report", { params: cleanParams });
//         const fresh: ReportPayload | null = res.data?.data ?? null;
//         if (fresh) {
//           setReport(fresh);
//           writeSwrCache(key, fresh);
//         }
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan stok."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchReport(
//       {
//         start_date: defStart,
//         end_date: defEnd,
//         warehouse_id: "",
//         category: "",
//       },
//       false
//     );
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(
//         {
//           start_date: startDate,
//           end_date: endDate,
//           warehouse_id: warehouseId,
//           category,
//         },
//         true
//       );
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [startDate, endDate, warehouseId, category, fetchReport]);

//   const rows = useMemo(() => report?.rows ?? [], [report?.rows]);

//   const lowStockCount = useMemo(
//     () => rows.filter(isRowLow).length,
//     [rows]
//   );

//   const baseRows = useMemo(
//     () => (onlyLowStock ? rows.filter(isRowLow) : rows),
//     [rows, onlyLowStock]
//   );

//   const extractTextCol = useCallback(
//     (r: ReportRow, col: RepTextCol): string => {
//       switch (col) {
//         case "sku":
//           return r.sku || "";
//         case "name":
//           return r.name || "";
//         case "category":
//           return r.category || "";
//         case "unit":
//           return r.unit || "";
//         case "status":
//           return getRowStatusLabel(r);
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(baseRows, REP_TEXT_COLS, extractTextCol),
//     [baseRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = baseRows.filter((r) => {
//       const statusText = getRowStatusLabel(r);

//       if (q !== "") {
//         const haystack = [
//           formatDate(r.last_date),
//           r.sku,
//           r.name,
//           r.category,
//           r.unit,
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(r.sku, columnFilters.sku)) return false;
//       if (!matchesTextColumnFilter(r.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(r.category, columnFilters.category))
//         return false;
//       if (!matchesTextColumnFilter(r.unit, columnFilters.unit)) return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "last_date") {
//         cmp = compareDateStrings(a.last_date, b.last_date);
//       } else if (
//         key === "qty_in" ||
//         key === "in_ton" ||
//         key === "qty_out" ||
//         key === "current_stock"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [baseRows, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const handleFilter = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(
//       {
//         start_date: startDate,
//         end_date: endDate,
//         warehouse_id: warehouseId,
//         category,
//       },
//       false
//     );
//   };

//   const handleReset = () => {
//     const s = firstDayOfMonth();
//     const e = todayStr();
//     setStartDate(s);
//     setEndDate(e);
//     setWarehouseId("");
//     setCategory("");
//     setOnlyLowStock(false);
//     setSearch("");
//     resetAllColumnControls();
//     fetchReport(
//       {
//         start_date: s,
//         end_date: e,
//         warehouse_id: "",
//         category: "",
//       },
//       false
//     );
//   };

//   const handleExportExcel = async () => {
//     setExporting(true);
//     try {
//       const params: Record<string, string> = {
//         format: "excel",
//         start_date: startDate,
//         end_date: endDate,
//       };
//       if (warehouseId) params.warehouse_id = warehouseId;
//       if (category) params.category = category;

//       const res = await api.get("/inventory/report/export", {
//         params,
//         responseType: "blob",
//       });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `Laporan_Stok_${startDate}_sd_${endDate}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor Excel."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between print:hidden">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <FileText className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Laporan Stok &amp; Gula Harian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekap stok harian/bulanan, mutasi masuk-keluar, dan konversi tonase
//             gula
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={exporting || loading}
//             onClick={handleExportExcel}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> Export Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading || !report}
//             onClick={() => setShowPrintPreview(true)}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF (1 Hal)
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
//         <form
//           onSubmit={handleFilter}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
//         >
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Dari Tanggal
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Gudang
//             </label>
//             <select
//               value={warehouseId}
//               onChange={(e) => setWarehouseId(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Gudang</option>
//               {(report?.warehouses ?? []).map((wh) => (
//                 <option key={wh.id} value={wh.id}>
//                   {wh.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Kategori / PG
//             </label>
//             <select
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Kategori / PG</option>
//               {(report?.categories ?? []).map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="flex gap-2">
//             <button
//               type="submit"
//               className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Tampilkan
//             </button>
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//               title="Reset Filter"
//             >
//               <RotateCcw className="w-4 h-4" />
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* 4 KARTU RINGKASAN */}
//       {loading ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse print:hidden">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Masuk (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//               {formatTon(report?.totalInTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalInQty ?? 0).toLocaleString("id-ID")} total unit
//               masuk
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Keluar (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//               {formatTon(report?.totalOutTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalOutQty ?? 0).toLocaleString("id-ID")} total unit
//               keluar
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Stok Akhir Saat Ini
//             </p>
//             <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//               {(report?.totalCurrentStock ?? 0).toLocaleString("id-ID")}
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {report?.selectedWarehouse?.name || "Seluruh Gudang"}
//             </p>
//           </div>

//           <div
//             className={`bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${
//               lowStockCount > 0 ? "border-l-red-600" : "border-l-emerald-500"
//             }`}
//           >
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Stok Menipis / Habis
//             </p>
//             <h3
//               className={`text-2xl font-black mt-1 ${
//                 lowStockCount > 0
//                   ? "text-red-600 dark:text-red-400"
//                   : "text-emerald-600 dark:text-emerald-400"
//               }`}
//             >
//               {lowStockCount} Produk
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               Stok akhir di bawah minimum atau kosong
//             </p>
//           </div>
//         </div>
//       )}

//       {/* FILTER CEPAT + LIVE SEARCH 0ms */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 print:hidden transition-colors">
//         <div className="flex flex-wrap items-center justify-between gap-2">
//           <div className="flex flex-wrap items-center gap-2">
//             <button
//               type="button"
//               onClick={() => setOnlyLowStock(false)}
//               className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
//                 !onlyLowStock
//                   ? "bg-teal-600 text-white shadow-sm"
//                   : "bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
//               }`}
//             >
//               Semua Produk ({rows.length})
//             </button>
//             <button
//               type="button"
//               onClick={() => setOnlyLowStock(true)}
//               className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
//                 onlyLowStock
//                   ? "bg-red-600 text-white shadow-sm"
//                   : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 hover:bg-red-50 dark:hover:bg-red-900/20"
//               }`}
//             >
//               <AlertTriangle className="w-3.5 h-3.5" /> Hanya Stok Menipis (
//               {lowStockCount})
//             </button>
//           </div>

//           {!loading && (
//             <span className="text-xs text-slate-500 dark:text-slate-400">
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedRows.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {baseRows.length}
//               </b>{" "}
//               item
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Cari SKU, nama barang, kategori/PG, satuan, atau status stok (real-time)..."
//               className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-sm font-medium"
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

//           {hasAnyTableFilterOrSort && (
//             <button
//               type="button"
//               onClick={() => {
//                 setSearch("");
//                 resetAllColumnControls();
//               }}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> Reset Filter Tabel
//             </button>
//           )}
//         </div>

//         {hasAnyTableFilterOrSort && (
//           <div className="flex flex-wrap items-center gap-1.5 text-xs">
//             {REP_TEXT_COLS.map((col) => {
//               const f = columnFilters[col];
//               if (!f.text.trim() && !f.firstLetter) return null;
//               return (
//                 <span
//                   key={col}
//                   className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
//                 >
//                   {REP_COL_LABELS[col]}:
//                   {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                   {f.firstLetter && f.text.trim() && " +"}
//                   {f.text.trim() && ` "${f.text.trim()}"`}
//                   <button
//                     type="button"
//                     onClick={() => resetColumnFilter(col)}
//                     className="hover:text-red-500"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               );
//             })}
//             {sortConfig && (
//               <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                 Urut: {REP_COL_LABELS[sortConfig.key]} (
//                 {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                 <button
//                   type="button"
//                   onClick={() => setSortConfig(null)}
//                   className="hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               </span>
//             )}
//           </div>
//         )}
//       </div>

//       {/* TABEL LAPORAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="last_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                     label="Nama Barang"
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
//                   <TextColumnHeader
//                     label="Satuan"
//                     colKey="unit"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.unit}
//                     isOpen={openFilterCol?.key === "unit"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Masuk (Qty)"
//                     colKey="qty_in"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Masuk (Ton)"
//                     colKey="in_ton"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Keluar (Qty)"
//                     colKey="qty_out"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Stok Akhir"
//                     colKey="current_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label="Status Stok"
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
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={10}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? "Tidak ada data stok yang cocok dengan pencarian atau filter."
//                       : "Tidak ada data stok untuk filter yang dipilih."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((r) => {
//                   const isEmpty = r.current_stock <= 0;
//                   const low = isRowLow(r);

//                   return (
//                     <tr
//                       key={r.sku}
//                       className={`border-b border-slate-50 dark:border-slate-700 transition-colors ${
//                         low
//                           ? "bg-red-50/50 dark:bg-red-900/15 hover:bg-red-50 dark:hover:bg-red-900/25"
//                           : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       }`}
//                     >
//                       <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDate(r.last_date)}
//                       </td>
//                       <td
//                         className={`p-4 text-sm font-mono font-bold ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-600 dark:text-blue-400"
//                         }`}
//                       >
//                         {r.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {r.name}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                         {r.category}
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400">
//                         {r.unit}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-emerald-600 dark:text-emerald-400">
//                         +{r.qty_in.toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold">
//                         {formatTon(r.in_ton)}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-rose-600 dark:text-rose-400">
//                         -{r.qty_out.toLocaleString("id-ID")}
//                       </td>
//                       <td
//                         className={`p-4 text-sm text-right font-black ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-slate-800 dark:text-white"
//                         }`}
//                       >
//                         {r.current_stock.toLocaleString("id-ID")}
//                         {r.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] font-medium ${
//                               low ? "text-red-500" : "text-slate-400"
//                             }`}
//                           >
//                             Min: {r.min_stock.toLocaleString("id-ID")}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         {isEmpty ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
//                             Habis
//                           </span>
//                         ) : low ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                             Menipis
//                           </span>
//                         ) : (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
//                             Aman
//                           </span>
//                         )}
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
//         columnLabels={REP_COL_LABELS}
//         columnFilters={columnFilters}
//         availableLetters={availableLetters}
//         sortConfig={sortConfig}
//         onClose={() => setOpenFilterCol(null)}
//         onExplicitSort={setExplicitSort}
//         onUpdateFilter={updateColumnFilter}
//         onResetColumn={resetColumnFilter}
//       />

//       {/* PRINT PREVIEW A4 LANDSCAPE */}
//       {showPrintPreview && report && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setShowPrintPreview(false)}
//         >
//           <style>{`@media print { @page { size: A4 landscape; margin: 10mm; } }`}</style>
//           <div
//             className="bg-white w-full max-w-6xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Toolbar Non-Print */}
//             <div className="flex justify-between items-center px-6 py-4 bg-teal-800 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 Pratinjau Cetak A4 Landscape — Laporan Stok &amp; Gula Harian
//               </span>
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
//                   onClick={() => setShowPrintPreview(false)}
//                   className="bg-teal-700 hover:bg-teal-600 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             {/* Konten Kertas A4 Landscape */}
//             <div className="p-6 text-slate-800 text-[10px] font-sans overflow-x-auto">
//               <div className="flex justify-between items-end border-b-2 border-teal-700 pb-2 mb-3">
//                 <div>
//                   <div className="text-base font-bold text-teal-700">
//                     PT. BERLIAN MANDIRI PERKASA
//                   </div>
//                   <div className="text-[10px] text-slate-500">
//                     Sistem Informasi Inventori &amp; Distribusi Gula
//                   </div>
//                 </div>
//                 <div className="text-[13px] font-bold text-right">
//                   LAPORAN STOK &amp; MUTASI GULA HARIAN
//                 </div>
//               </div>

//               <div className="flex justify-between text-[10px] text-slate-600 mb-3">
//                 <div>
//                   <b>Periode:</b> {formatDate(report.startDate)} s/d{" "}
//                   {formatDate(report.endDate)} &nbsp;|&nbsp;
//                   <b>Gudang:</b>{" "}
//                   {report.selectedWarehouse?.name || "Semua Gudang"}{" "}
//                   &nbsp;|&nbsp;
//                   <b>Kategori/PG:</b> {report.category || "Semua"}
//                 </div>
//                 <div>
//                   <b>Dicetak:</b> {printedAt}
//                 </div>
//               </div>

//               <table className="w-full border-collapse">
//                 <thead>
//                   <tr className="bg-teal-700 text-white uppercase text-[9px]">
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[4%]">
//                       No
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       SKU
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[19%]">
//                       Nama Barang
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[11%]">
//                       Kategori / PG
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[7%]">
//                       Satuan
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Masuk (Qty)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[9%]">
//                       Masuk (Ton)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[8%]">
//                       Keluar (Qty)
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[8%]">
//                       Stok Akhir
//                     </th>
//                     <th className="border border-slate-300 p-1.5 text-center w-[7%]">
//                       Status
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {displayedRows.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={11}
//                         className="border border-slate-300 p-4 text-center"
//                       >
//                         Tidak ada data.
//                       </td>
//                     </tr>
//                   ) : (
//                     displayedRows.map((r, i) => {
//                       const isEmpty = r.current_stock <= 0;
//                       const low = isRowLow(r);
//                       return (
//                         <tr
//                           key={r.sku}
//                           className={low ? "bg-red-50" : "bg-white"}
//                         >
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {formatDate(r.last_date)}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {i + 1}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center font-bold">
//                             {r.sku}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 font-bold">
//                             {r.name}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {r.category}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-center">
//                             {r.unit}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right text-emerald-700">
//                             {r.qty_in.toLocaleString("id-ID")}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right font-bold">
//                             {formatTon(r.in_ton)}
//                           </td>
//                           <td className="border border-slate-300 p-1.5 text-right text-red-600">
//                             {r.qty_out.toLocaleString("id-ID")}
//                           </td>
//                           <td
//                             className={`border border-slate-300 p-1.5 text-right font-bold ${
//                               low ? "text-red-600" : ""
//                             }`}
//                           >
//                             {r.current_stock.toLocaleString("id-ID")}
//                           </td>
//                           <td
//                             className={`border border-slate-300 p-1.5 text-center font-bold ${
//                               isEmpty
//                                 ? "text-red-600"
//                                 : low
//                                 ? "text-amber-600"
//                                 : "text-emerald-700"
//                             }`}
//                           >
//                             {isEmpty ? "HABIS" : low ? "MENIPIS" : "AMAN"}
//                           </td>
//                         </tr>
//                       );
//                     })
//                   )}
//                   <tr className="bg-slate-100 font-bold">
//                     <td
//                       colSpan={6}
//                       className="border border-slate-300 p-1.5 text-right"
//                     >
//                       TOTAL KESELURUHAN
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalInQty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {formatTon(report.totalInTon)} Ton
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalOutQty.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-right">
//                       {report.totalCurrentStock.toLocaleString("id-ID")}
//                     </td>
//                     <td className="border border-slate-300 p-1.5 text-center">
//                       -
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>

//               <div className="mt-6 flex justify-between text-center text-[10px]">
//                 <div className="w-[28%]">
//                   Dibuat Oleh,
//                   <div className="h-12" />( Admin Gudang / Operasional )
//                 </div>
//                 <div className="w-[28%]">
//                   Diperiksa Oleh,
//                   <div className="h-12" />( HEAD / SPV )
//                 </div>
//                 <div className="w-[28%]">
//                   Disetujui Oleh,
//                   <div className="h-12" />( Direktur )
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/InventoryReportPage.tsx
// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   FileText,
//   Download,
//   Printer,
//   RotateCcw,
//   AlertTriangle,
//   X,
//   Search,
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

// type WarehouseOpt = { id: number; name: string };

// type ReportRow = {
//   last_date?: string | null;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   min_stock: number;
//   qty_in: number;
//   qty_out: number;
//   in_ton: number;
//   out_ton: number;
//   current_stock: number;
//   hpp: number;
// };

// type ReportPayload = {
//   rows: ReportRow[];
//   warehouses: WarehouseOpt[];
//   categories: string[];
//   selectedWarehouse?: WarehouseOpt | null;
//   startDate: string;
//   endDate: string;
//   warehouseId?: string | number | null;
//   category?: string | null;
//   totalInQty: number;
//   totalOutQty: number;
//   totalInTon: number;
//   totalOutTon: number;
//   totalCurrentStock: number;
// };

// type RepTextCol = "sku" | "name" | "category" | "unit" | "status";
// type RepSortCol =
//   | RepTextCol
//   | "last_date"
//   | "qty_in"
//   | "in_ton"
//   | "qty_out"
//   | "current_stock";

// const REP_TEXT_COLS: readonly RepTextCol[] = [
//   "sku",
//   "name",
//   "category",
//   "unit",
//   "status",
// ];

// const REP_COL_LABELS: Record<RepSortCol, string> = {
//   last_date: "Tanggal",
//   sku: "SKU",
//   name: "Nama Barang",
//   category: "Kategori / PG",
//   unit: "Satuan",
//   qty_in: "Masuk (Qty)",
//   in_ton: "Masuk (Ton)",
//   qty_out: "Keluar (Qty)",
//   current_stock: "Stok Akhir",
//   status: "Status Stok",
// };

// const CACHE_PREFIX = "bmp_inventory_report_v1_";
// const buildReportKey = (s: string, e: string, wh: string, cat: string) =>
//   `${CACHE_PREFIX}${s}_${e}_${wh || "all"}_${cat.trim().toLowerCase() || "all"}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const formatTon = (n: number) =>
//   n.toLocaleString("id-ID", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   });

// const firstDayOfMonth = () => {
//   const now = new Date();
//   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
//     2,
//     "0"
//   )}-01`;
// };
// const todayStr = () => new Date().toISOString().split("T")[0];

// const isRowLow = (r: ReportRow) =>
//   r.current_stock <= 0 || (r.min_stock > 0 && r.current_stock < r.min_stock);

// const getRowStatusLabel = (r: ReportRow) =>
//   r.current_stock <= 0 ? "Habis" : isRowLow(r) ? "Menipis" : "Aman";

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildInventoryReportHtml = (
//   report: ReportPayload,
//   rowsToPrint: ReportRow[],
//   isClientFiltered: boolean
// ): string => {
//   const printedAt = new Date().toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const totalInQty = isClientFiltered
//     ? rowsToPrint.reduce((s, r) => s + Number(r.qty_in ?? 0), 0)
//     : Number(report.totalInQty ?? 0);
//   const totalInTon = isClientFiltered
//     ? rowsToPrint.reduce((s, r) => s + Number(r.in_ton ?? 0), 0)
//     : Number(report.totalInTon ?? 0);
//   const totalOutQty = isClientFiltered
//     ? rowsToPrint.reduce((s, r) => s + Number(r.qty_out ?? 0), 0)
//     : Number(report.totalOutQty ?? 0);
//   const totalCurrentStock = isClientFiltered
//     ? rowsToPrint.reduce((s, r) => s + Number(r.current_stock ?? 0), 0)
//     : Number(report.totalCurrentStock ?? 0);

//   const rowsHtml =
//     rowsToPrint.length === 0
//       ? `<tr><td colspan="11" class="center" style="padding: 16px;">Tidak ada data.</td></tr>`
//       : rowsToPrint
//           .map((r, i) => {
//             const isEmpty = r.current_stock <= 0;
//             const low = isRowLow(r);
//             const statusText = isEmpty ? "HABIS" : low ? "MENIPIS" : "AMAN";
//             const statusColor = isEmpty
//               ? "#dc2626"
//               : low
//               ? "#d97706"
//               : "#047857";

//             return `
//               <tr class="${low ? "row-low" : ""}">
//                 <td class="center">${escapeHtml(formatDate(r.last_date))}</td>
//                 <td class="center">${i + 1}</td>
//                 <td class="center bold font-mono">${escapeHtml(r.sku)}</td>
//                 <td class="bold">${escapeHtml(r.name)}</td>
//                 <td class="center">${escapeHtml(r.category)}</td>
//                 <td class="center">${escapeHtml(r.unit)}</td>
//                 <td class="right text-emerald">${Number(
//                   r.qty_in ?? 0
//                 ).toLocaleString("id-ID")}</td>
//                 <td class="right bold">${formatTon(Number(r.in_ton ?? 0))}</td>
//                 <td class="right text-red">${Number(
//                   r.qty_out ?? 0
//                 ).toLocaleString("id-ID")}</td>
//                 <td class="right bold" style="${
//                   low ? "color:#dc2626;" : ""
//                 }">${Number(r.current_stock ?? 0).toLocaleString("id-ID")}</td>
//                 <td class="center bold" style="color:${statusColor};">${statusText}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Laporan Stok &amp; Mutasi Gula Harian (${escapeHtml(
//     report.startDate
//   )} - ${escapeHtml(report.endDate)})</title>
//   <style>
//     @page { size: A4 landscape; margin: 10mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10px; color: #1e293b; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #0f766e; padding-bottom: 8px; margin-bottom: 10px; }
//     .company-name { font-size: 15px; font-weight: bold; color: #0f766e; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .doc-title { font-size: 13px; font-weight: bold; text-align: right; color: #0f172a; }
//     .meta-bar { display: flex; justify-content: space-between; font-size: 10px; color: #475569; margin-bottom: 10px; gap: 12px; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 5px 6px; }
//     th { background-color: #0f766e; color: #ffffff; text-transform: uppercase; font-size: 9px; font-weight: bold; text-align: center; }
//     .row-low { background-color: #fef2f2; }
//     .total-row { background-color: #f1f5f9; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 9.5px; }
//     .text-emerald { color: #047857; }
//     .text-red { color: #dc2626; }
//     .signatures { display: flex; justify-content: space-between; margin-top: 24px; text-align: center; font-size: 10px; page-break-inside: avoid; }
//     .sign-box { width: 28%; }
//     .sign-space { height: 48px; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">Sistem Informasi Inventori &amp; Distribusi Gula</div>
//     </div>
//     <div class="doc-title">LAPORAN STOK &amp; MUTASI GULA HARIAN</div>
//   </div>

//   <div class="meta-bar">
//     <div>
//       <b>Periode:</b> ${escapeHtml(formatDate(report.startDate))} s/d ${escapeHtml(
//     formatDate(report.endDate)
//   )} &nbsp;|&nbsp;
//       <b>Gudang:</b> ${escapeHtml(
//         report.selectedWarehouse?.name || "Semua Gudang"
//       )} &nbsp;|&nbsp;
//       <b>Kategori/PG:</b> ${escapeHtml(report.category || "Semua")}
//     </div>
//     <div><b>Dicetak:</b> ${escapeHtml(printedAt)}</div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th style="width: 9%;">Tanggal</th>
//         <th style="width: 4%;">No</th>
//         <th style="width: 9%;">SKU</th>
//         <th style="width: 19%;">Nama Barang</th>
//         <th style="width: 11%;">Kategori / PG</th>
//         <th style="width: 7%;">Satuan</th>
//         <th style="width: 9%;">Masuk (Qty)</th>
//         <th style="width: 9%;">Masuk (Ton)</th>
//         <th style="width: 8%;">Keluar (Qty)</th>
//         <th style="width: 8%;">Stok Akhir</th>
//         <th style="width: 7%;">Status</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//       <tr class="total-row">
//         <td colspan="6" class="right">TOTAL KESELURUHAN</td>
//         <td class="right">${totalInQty.toLocaleString("id-ID")}</td>
//         <td class="right">${formatTon(totalInTon)} Ton</td>
//         <td class="right">${totalOutQty.toLocaleString("id-ID")}</td>
//         <td class="right">${totalCurrentStock.toLocaleString("id-ID")}</td>
//         <td class="center">-</td>
//       </tr>
//     </tbody>
//   </table>

//   <div class="signatures">
//     <div class="sign-box">
//       Dibuat Oleh,
//       <div class="sign-space"></div>
//       ( Admin Gudang / Operasional )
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

// const printInventoryReportDirect = (
//   report: ReportPayload,
//   rowsToPrint: ReportRow[],
//   isClientFiltered: boolean
// ) => {
//   const html = buildInventoryReportHtml(report, rowsToPrint, isClientFiltered);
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

//   const prevTitle = document.title;
//   document.title = `Laporan_Stok_${report.startDate}_sd_${report.endDate}`;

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

// export default function InventoryReportPage() {
//   const defStart = firstDayOfMonth();
//   const defEnd = todayStr();

//   const initialCacheRef = useRef<ReportPayload | null>(
//     readSwrCache<ReportPayload>(buildReportKey(defStart, defEnd, "", ""))
//   );

//   const [startDate, setStartDate] = useState(defStart);
//   const [endDate, setEndDate] = useState(defEnd);
//   const [warehouseId, setWarehouseId] = useState("");
//   const [category, setCategory] = useState("");
//   const [onlyLowStock, setOnlyLowStock] = useState(false);

//   const [report, setReport] = useState<ReportPayload | null>(
//     () => initialCacheRef.current
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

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
//   } = useTableColumnControls<RepTextCol, RepSortCol>(REP_TEXT_COLS);

//   const fetchReport = useCallback(
//     async (
//       params: {
//         start_date: string;
//         end_date: string;
//         warehouse_id: string;
//         category: string;
//       },
//       forceRefresh = false
//     ) => {
//       const key = buildReportKey(
//         params.start_date,
//         params.end_date,
//         params.warehouse_id,
//         params.category
//       );
//       const cached = !forceRefresh ? readSwrCache<ReportPayload>(key) : null;

//       if (cached) {
//         setReport(cached);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");
//       try {
//         const cleanParams: Record<string, string | number> = {
//           start_date: params.start_date,
//           end_date: params.end_date,
//         };
//         if (params.warehouse_id) cleanParams.warehouse_id = params.warehouse_id;
//         if (params.category) cleanParams.category = params.category;
//         if (forceRefresh) cleanParams.refresh = 1;

//         const res = await api.get("/inventory/report", { params: cleanParams });
//         const fresh: ReportPayload | null = res.data?.data ?? null;
//         if (fresh) {
//           setReport(fresh);
//           writeSwrCache(key, fresh);
//         }
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat laporan stok."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     fetchReport(
//       {
//         start_date: defStart,
//         end_date: defEnd,
//         warehouse_id: "",
//         category: "",
//       },
//       false
//     );
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const handleUpdated = () => {
//       clearSwrCacheByPrefix(CACHE_PREFIX);
//       fetchReport(
//         {
//           start_date: startDate,
//           end_date: endDate,
//           warehouse_id: warehouseId,
//           category,
//         },
//         true
//       );
//     };
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [startDate, endDate, warehouseId, category, fetchReport]);

//   const rows = useMemo(() => report?.rows ?? [], [report?.rows]);

//   const lowStockCount = useMemo(() => rows.filter(isRowLow).length, [rows]);

//   const baseRows = useMemo(
//     () => (onlyLowStock ? rows.filter(isRowLow) : rows),
//     [rows, onlyLowStock]
//   );

//   const extractTextCol = useCallback(
//     (r: ReportRow, col: RepTextCol): string => {
//       switch (col) {
//         case "sku":
//           return r.sku || "";
//         case "name":
//           return r.name || "";
//         case "category":
//           return r.category || "";
//         case "unit":
//           return r.unit || "";
//         case "status":
//           return getRowStatusLabel(r);
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(baseRows, REP_TEXT_COLS, extractTextCol),
//     [baseRows, extractTextCol]
//   );

//   const displayedRows = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = baseRows.filter((r) => {
//       const statusText = getRowStatusLabel(r);

//       if (q !== "") {
//         const haystack = [
//           formatDate(r.last_date),
//           r.sku,
//           r.name,
//           r.category,
//           r.unit,
//           statusText,
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(r.sku, columnFilters.sku)) return false;
//       if (!matchesTextColumnFilter(r.name, columnFilters.name)) return false;
//       if (!matchesTextColumnFilter(r.category, columnFilters.category))
//         return false;
//       if (!matchesTextColumnFilter(r.unit, columnFilters.unit)) return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       return true;
//     });

//     if (!sortConfig) return filtered;
//     const { key, direction } = sortConfig;

//     return [...filtered].sort((a, b) => {
//       let cmp = 0;
//       if (key === "last_date") {
//         cmp = compareDateStrings(a.last_date, b.last_date);
//       } else if (
//         key === "qty_in" ||
//         key === "in_ton" ||
//         key === "qty_out" ||
//         key === "current_stock"
//       ) {
//         cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [baseRows, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyTableFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const isClientFiltered =
//     onlyLowStock || search.trim() !== "" || hasActiveColumnFilters;

//   const handleFilter = (e: FormEvent) => {
//     e.preventDefault();
//     fetchReport(
//       {
//         start_date: startDate,
//         end_date: endDate,
//         warehouse_id: warehouseId,
//         category,
//       },
//       false
//     );
//   };

//   const handleReset = () => {
//     const s = firstDayOfMonth();
//     const e = todayStr();
//     setStartDate(s);
//     setEndDate(e);
//     setWarehouseId("");
//     setCategory("");
//     setOnlyLowStock(false);
//     setSearch("");
//     resetAllColumnControls();
//     fetchReport(
//       {
//         start_date: s,
//         end_date: e,
//         warehouse_id: "",
//         category: "",
//       },
//       false
//     );
//   };

//   const handleExportExcel = async () => {
//     setExporting(true);
//     try {
//       const params: Record<string, string> = {
//         format: "excel",
//         start_date: startDate,
//         end_date: endDate,
//       };
//       if (warehouseId) params.warehouse_id = warehouseId;
//       if (category) params.category = category;

//       const res = await api.get("/inventory/report/export", {
//         params,
//         responseType: "blob",
//       });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `Laporan_Stok_${startDate}_sd_${endDate}.xls`;
//       a.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor Excel."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between">
//           <span>{errorMsg}</span>
//           <button type="button" onClick={() => setErrorMsg("")}>
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//             <FileText className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
//             Laporan Stok &amp; Gula Harian
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1">
//             Rekap stok harian/bulanan, mutasi masuk-keluar, dan konversi tonase
//             gula
//           </p>
//         </div>

//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <button
//             type="button"
//             disabled={exporting || loading}
//             onClick={handleExportExcel}
//             className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Download className="w-4 h-4" /> Export Excel
//           </button>
//           <button
//             type="button"
//             disabled={loading || !report}
//             onClick={() => {
//               if (report) {
//                 printInventoryReportDirect(
//                   report,
//                   displayedRows,
//                   isClientFiltered
//                 );
//               }
//             }}
//             className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Cetak PDF (1 Hal)
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//         <form
//           onSubmit={handleFilter}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
//         >
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Dari Tanggal
//             </label>
//             <input
//               type="date"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Sampai Tanggal
//             </label>
//             <input
//               type="date"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
//             />
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Gudang
//             </label>
//             <select
//               value={warehouseId}
//               onChange={(e) => setWarehouseId(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Gudang</option>
//               {(report?.warehouses ?? []).map((wh) => (
//                 <option key={wh.id} value={wh.id}>
//                   {wh.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
//               Kategori / PG
//             </label>
//             <select
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
//             >
//               <option value="">Semua Kategori / PG</option>
//               {(report?.categories ?? []).map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="flex gap-2">
//             <button
//               type="submit"
//               className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm transition-colors"
//             >
//               Tampilkan
//             </button>
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
//               title="Reset Filter"
//             >
//               <RotateCcw className="w-4 h-4" />
//             </button>
//           </div>
//         </form>
//       </div>

//       {/* 4 KARTU RINGKASAN */}
//       {loading ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Masuk (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
//               {formatTon(report?.totalInTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalInQty ?? 0).toLocaleString("id-ID")} total unit
//               masuk
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Gula Keluar (Periode)
//             </p>
//             <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
//               {formatTon(report?.totalOutTon ?? 0)} Ton
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {(report?.totalOutQty ?? 0).toLocaleString("id-ID")} total unit
//               keluar
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Total Stok Akhir Saat Ini
//             </p>
//             <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
//               {(report?.totalCurrentStock ?? 0).toLocaleString("id-ID")}
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               {report?.selectedWarehouse?.name || "Seluruh Gudang"}
//             </p>
//           </div>

//           <div
//             className={`bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${
//               lowStockCount > 0 ? "border-l-red-600" : "border-l-emerald-500"
//             }`}
//           >
//             <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
//               Stok Menipis / Habis
//             </p>
//             <h3
//               className={`text-2xl font-black mt-1 ${
//                 lowStockCount > 0
//                   ? "text-red-600 dark:text-red-400"
//                   : "text-emerald-600 dark:text-emerald-400"
//               }`}
//             >
//               {lowStockCount} Produk
//             </h3>
//             <p className="text-xs text-slate-400 mt-0.5">
//               Stok akhir di bawah minimum atau kosong
//             </p>
//           </div>
//         </div>
//       )}

//       {/* FILTER CEPAT + LIVE SEARCH 0ms */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
//         <div className="flex flex-wrap items-center justify-between gap-2">
//           <div className="flex flex-wrap items-center gap-2">
//             <button
//               type="button"
//               onClick={() => setOnlyLowStock(false)}
//               className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
//                 !onlyLowStock
//                   ? "bg-teal-600 text-white shadow-sm"
//                   : "bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
//               }`}
//             >
//               Semua Produk ({rows.length})
//             </button>
//             <button
//               type="button"
//               onClick={() => setOnlyLowStock(true)}
//               className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
//                 onlyLowStock
//                   ? "bg-red-600 text-white shadow-sm"
//                   : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 hover:bg-red-50 dark:hover:bg-red-900/20"
//               }`}
//             >
//               <AlertTriangle className="w-3.5 h-3.5" /> Hanya Stok Menipis (
//               {lowStockCount})
//             </button>
//           </div>

//           {!loading && (
//             <span className="text-xs text-slate-500 dark:text-slate-400">
//               Menampilkan{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {displayedRows.length}
//               </b>{" "}
//               dari{" "}
//               <b className="text-slate-800 dark:text-white">
//                 {baseRows.length}
//               </b>{" "}
//               item
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Cari SKU, nama barang, kategori/PG, satuan, atau status stok (real-time)..."
//               className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-sm font-medium"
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

//           {hasAnyTableFilterOrSort && (
//             <button
//               type="button"
//               onClick={() => {
//                 setSearch("");
//                 resetAllColumnControls();
//               }}
//               className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
//             >
//               <RotateCcw className="w-3.5 h-3.5" /> Reset Filter Tabel
//             </button>
//           )}
//         </div>

//         {hasAnyTableFilterOrSort && (
//           <div className="flex flex-wrap items-center gap-1.5 text-xs">
//             {REP_TEXT_COLS.map((col) => {
//               const f = columnFilters[col];
//               if (!f.text.trim() && !f.firstLetter) return null;
//               return (
//                 <span
//                   key={col}
//                   className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
//                 >
//                   {REP_COL_LABELS[col]}:
//                   {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                   {f.firstLetter && f.text.trim() && " +"}
//                   {f.text.trim() && ` "${f.text.trim()}"`}
//                   <button
//                     type="button"
//                     onClick={() => resetColumnFilter(col)}
//                     className="hover:text-red-500"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               );
//             })}
//             {sortConfig && (
//               <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
//                 Urut: {REP_COL_LABELS[sortConfig.key]} (
//                 {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                 <button
//                   type="button"
//                   onClick={() => setSortConfig(null)}
//                   className="hover:text-red-500"
//                 >
//                   <X className="w-3 h-3" />
//                 </button>
//               </span>
//             )}
//           </div>
//         )}
//       </div>

//       {/* TABEL LAPORAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[980px]">
//             <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label="Tanggal"
//                     colKey="last_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
//                   />
//                 </th>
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
//                     label="Nama Barang"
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
//                   <TextColumnHeader
//                     label="Satuan"
//                     colKey="unit"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.unit}
//                     isOpen={openFilterCol?.key === "unit"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                     align="center"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Masuk (Qty)"
//                     colKey="qty_in"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Masuk (Ton)"
//                     colKey="in_ton"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Keluar (Qty)"
//                     colKey="qty_out"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Stok Akhir"
//                     colKey="current_stock"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//                 <th className="p-4 text-center">
//                   <TextColumnHeader
//                     label="Status Stok"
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
//                 Array.from({ length: 6 }).map((_, i) => (
//                   <tr
//                     key={i}
//                     className="border-b dark:border-slate-700 animate-pulse"
//                   >
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
//                     </td>
//                     <td className="p-4">
//                       <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16 mx-auto" />
//                     </td>
//                   </tr>
//                 ))
//               ) : displayedRows.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={10}
//                     className="p-8 text-center text-slate-500 dark:text-slate-400"
//                   >
//                     {hasAnyTableFilterOrSort
//                       ? "Tidak ada data stok yang cocok dengan pencarian atau filter."
//                       : "Tidak ada data stok untuk filter yang dipilih."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedRows.map((r) => {
//                   const isEmpty = r.current_stock <= 0;
//                   const low = isRowLow(r);

//                   return (
//                     <tr
//                       key={r.sku}
//                       className={`border-b border-slate-50 dark:border-slate-700 transition-colors ${
//                         low
//                           ? "bg-red-50/50 dark:bg-red-900/15 hover:bg-red-50 dark:hover:bg-red-900/25"
//                           : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       }`}
//                     >
//                       <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
//                         {formatDate(r.last_date)}
//                       </td>
//                       <td
//                         className={`p-4 text-sm font-mono font-bold ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-blue-600 dark:text-blue-400"
//                         }`}
//                       >
//                         {r.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
//                         {r.name}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
//                         {r.category}
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400">
//                         {r.unit}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-emerald-600 dark:text-emerald-400">
//                         +{r.qty_in.toLocaleString("id-ID")}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold">
//                         {formatTon(r.in_ton)}
//                       </td>
//                       <td className="p-4 text-sm text-right font-bold text-rose-600 dark:text-rose-400">
//                         -{r.qty_out.toLocaleString("id-ID")}
//                       </td>
//                       <td
//                         className={`p-4 text-sm text-right font-black ${
//                           low
//                             ? "text-red-600 dark:text-red-400"
//                             : "text-slate-800 dark:text-white"
//                         }`}
//                       >
//                         {r.current_stock.toLocaleString("id-ID")}
//                         {r.min_stock > 0 && (
//                           <div
//                             className={`text-[10px] font-medium ${
//                               low ? "text-red-500" : "text-slate-400"
//                             }`}
//                           >
//                             Min: {r.min_stock.toLocaleString("id-ID")}
//                           </div>
//                         )}
//                       </td>
//                       <td className="p-4 text-center">
//                         {isEmpty ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
//                             Habis
//                           </span>
//                         ) : low ? (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
//                             Menipis
//                           </span>
//                         ) : (
//                           <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
//                             Aman
//                           </span>
//                         )}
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
//         columnLabels={REP_COL_LABELS}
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

// src/pages/InventoryReportPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
} from "react";
import {
  FileText,
  Download,
  Printer,
  RotateCcw,
  AlertTriangle,
  X,
  Search,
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

type WarehouseOpt = { id: number; name: string };

type ReportRow = {
  last_date?: string | null;
  sku: string;
  name: string;
  category: string;
  unit: string;
  min_stock: number;
  qty_in: number;
  qty_out: number;
  in_ton: number;
  out_ton: number;
  current_stock: number;
  hpp: number;
};

type ReportPayload = {
  rows: ReportRow[];
  warehouses: WarehouseOpt[];
  categories: string[];
  selectedWarehouse?: WarehouseOpt | null;
  startDate: string;
  endDate: string;
  warehouseId?: string | number | null;
  category?: string | null;
  totalInQty: number;
  totalOutQty: number;
  totalInTon: number;
  totalOutTon: number;
  totalCurrentStock: number;
};

type PrintReportLabels = {
  lang: string;
  dateLocale: string;
  docTitle: string;
  sub: string;
  period: string;
  warehouse: string;
  allWarehouses: string;
  category: string;
  all: string;
  printed: string;
  noData: string;
  grandTotal: string;
  colDate: string;
  colSku: string;
  colName: string;
  colCategory: string;
  colUnit: string;
  colInQty: string;
  colInTon: string;
  colOutQty: string;
  colFinalStock: string;
  colStatus: string;
  statusEmpty: string;
  statusLow: string;
  statusSafe: string;
  signPrepared: string;
  signPreparedRole: string;
  signChecked: string;
  signCheckedRole: string;
  signApproved: string;
  signApprovedRole: string;
};

type RepTextCol = "sku" | "name" | "category" | "unit" | "status";
type RepSortCol =
  | RepTextCol
  | "last_date"
  | "qty_in"
  | "in_ton"
  | "qty_out"
  | "current_stock";

const REP_TEXT_COLS: readonly RepTextCol[] = [
  "sku",
  "name",
  "category",
  "unit",
  "status",
];

const CACHE_PREFIX = "bmp_inventory_report_v1_";
const buildReportKey = (s: string, e: string, wh: string, cat: string) =>
  `${CACHE_PREFIX}${s}_${e}_${wh || "all"}_${cat.trim().toLowerCase() || "all"}`;

const formatTon = (n: number) =>
  n.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const firstDayOfMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-01`;
};
const todayStr = () => new Date().toISOString().split("T")[0];

const isRowLow = (r: ReportRow) =>
  r.current_stock <= 0 || (r.min_stock > 0 && r.current_stock < r.min_stock);

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildInventoryReportHtml = (
  report: ReportPayload,
  rowsToPrint: ReportRow[],
  isClientFiltered: boolean,
  labels: PrintReportLabels
): string => {
  const fmtDate = (s?: string | null) =>
    s ? new Date(s).toLocaleDateString(labels.dateLocale) : "-";

  const printedAt = new Date().toLocaleString(labels.dateLocale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const totalInQty = isClientFiltered
    ? rowsToPrint.reduce((s, r) => s + Number(r.qty_in ?? 0), 0)
    : Number(report.totalInQty ?? 0);
  const totalInTon = isClientFiltered
    ? rowsToPrint.reduce((s, r) => s + Number(r.in_ton ?? 0), 0)
    : Number(report.totalInTon ?? 0);
  const totalOutQty = isClientFiltered
    ? rowsToPrint.reduce((s, r) => s + Number(r.qty_out ?? 0), 0)
    : Number(report.totalOutQty ?? 0);
  const totalCurrentStock = isClientFiltered
    ? rowsToPrint.reduce((s, r) => s + Number(r.current_stock ?? 0), 0)
    : Number(report.totalCurrentStock ?? 0);

  const rowsHtml =
    rowsToPrint.length === 0
      ? `<tr><td colspan="11" class="center" style="padding: 16px;">${escapeHtml(
          labels.noData
        )}</td></tr>`
      : rowsToPrint
          .map((r, i) => {
            const isEmpty = r.current_stock <= 0;
            const low = isRowLow(r);
            const statusText = (
              isEmpty
                ? labels.statusEmpty
                : low
                ? labels.statusLow
                : labels.statusSafe
            ).toUpperCase();
            const statusColor = isEmpty
              ? "#dc2626"
              : low
              ? "#d97706"
              : "#047857";

            return `
              <tr class="${low ? "row-low" : ""}">
                <td class="center">${escapeHtml(fmtDate(r.last_date))}</td>
                <td class="center">${i + 1}</td>
                <td class="center bold font-mono">${escapeHtml(r.sku)}</td>
                <td class="bold">${escapeHtml(r.name)}</td>
                <td class="center">${escapeHtml(r.category)}</td>
                <td class="center">${escapeHtml(r.unit)}</td>
                <td class="right text-emerald">${Number(
                  r.qty_in ?? 0
                ).toLocaleString("id-ID")}</td>
                <td class="right bold">${formatTon(Number(r.in_ton ?? 0))}</td>
                <td class="right text-red">${Number(
                  r.qty_out ?? 0
                ).toLocaleString("id-ID")}</td>
                <td class="right bold" style="${
                  low ? "color:#dc2626;" : ""
                }">${Number(r.current_stock ?? 0).toLocaleString("id-ID")}</td>
                <td class="center bold" style="color:${statusColor};">${escapeHtml(
              statusText
            )}</td>
              </tr>`;
          })
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(labels.docTitle)} (${escapeHtml(
    report.startDate
  )} - ${escapeHtml(report.endDate)})</title>
  <style>
    @page { size: A4 landscape; margin: 10mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10px; color: #1e293b; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #0f766e; padding-bottom: 8px; margin-bottom: 10px; }
    .company-name { font-size: 15px; font-weight: bold; color: #0f766e; }
    .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .doc-title { font-size: 13px; font-weight: bold; text-align: right; color: #0f172a; }
    .meta-bar { display: flex; justify-content: space-between; font-size: 10px; color: #475569; margin-bottom: 10px; gap: 12px; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 6px; }
    th { background-color: #0f766e; color: #ffffff; text-transform: uppercase; font-size: 9px; font-weight: bold; text-align: center; }
    .row-low { background-color: #fef2f2; }
    .total-row { background-color: #f1f5f9; font-weight: bold; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 9.5px; }
    .text-emerald { color: #047857; }
    .text-red { color: #dc2626; }
    .signatures { display: flex; justify-content: space-between; margin-top: 24px; text-align: center; font-size: 10px; page-break-inside: avoid; }
    .sign-box { width: 28%; }
    .sign-space { height: 48px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
      <div class="company-sub">${escapeHtml(labels.sub)}</div>
    </div>
    <div class="doc-title">${escapeHtml(labels.docTitle)}</div>
  </div>

  <div class="meta-bar">
    <div>
      <b>${escapeHtml(labels.period)}</b> ${escapeHtml(
    fmtDate(report.startDate)
  )} - ${escapeHtml(fmtDate(report.endDate))} &nbsp;|&nbsp;
      <b>${escapeHtml(labels.warehouse)}:</b> ${escapeHtml(
    report.selectedWarehouse?.name || labels.allWarehouses
  )} &nbsp;|&nbsp;
      <b>${escapeHtml(labels.category)}:</b> ${escapeHtml(
    report.category || labels.all
  )}
    </div>
    <div><b>${escapeHtml(labels.printed)}</b> ${escapeHtml(printedAt)}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 9%;">${escapeHtml(labels.colDate)}</th>
        <th style="width: 4%;">No</th>
        <th style="width: 9%;">${escapeHtml(labels.colSku)}</th>
        <th style="width: 19%;">${escapeHtml(labels.colName)}</th>
        <th style="width: 11%;">${escapeHtml(labels.colCategory)}</th>
        <th style="width: 7%;">${escapeHtml(labels.colUnit)}</th>
        <th style="width: 9%;">${escapeHtml(labels.colInQty)}</th>
        <th style="width: 9%;">${escapeHtml(labels.colInTon)}</th>
        <th style="width: 8%;">${escapeHtml(labels.colOutQty)}</th>
        <th style="width: 8%;">${escapeHtml(labels.colFinalStock)}</th>
        <th style="width: 7%;">${escapeHtml(labels.colStatus)}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
      <tr class="total-row">
        <td colspan="6" class="right">${escapeHtml(labels.grandTotal)}</td>
        <td class="right">${totalInQty.toLocaleString("id-ID")}</td>
        <td class="right">${formatTon(totalInTon)} Ton</td>
        <td class="right">${totalOutQty.toLocaleString("id-ID")}</td>
        <td class="right">${totalCurrentStock.toLocaleString("id-ID")}</td>
        <td class="center">-</td>
      </tr>
    </tbody>
  </table>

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

const printInventoryReportDirect = (
  report: ReportPayload,
  rowsToPrint: ReportRow[],
  isClientFiltered: boolean,
  labels: PrintReportLabels
) => {
  const html = buildInventoryReportHtml(
    report,
    rowsToPrint,
    isClientFiltered,
    labels
  );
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

  const prevTitle = document.title;
  document.title = `Laporan_Stok_${report.startDate}_sd_${report.endDate}`;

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

export default function InventoryReportPage() {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const getRowStatusLabel = useCallback(
    (r: ReportRow) =>
      r.current_stock <= 0
        ? t("invReport.statusEmpty")
        : isRowLow(r)
        ? t("invReport.statusLow")
        : t("invReport.statusSafe"),
    [t]
  );

  const colLabels = useMemo<Record<RepSortCol, string>>(
    () => ({
      last_date: t("inv.colDate"),
      sku: t("inv.colSku"),
      name: t("invReport.colName"),
      category: t("inv.colCategoryPg"),
      unit: t("inv.colUnit"),
      qty_in: t("invReport.colInQty"),
      in_ton: t("invReport.colInTon"),
      qty_out: t("invReport.colOutQty"),
      current_stock: t("invReport.colFinalStock"),
      status: t("invReport.colStockStatus"),
    }),
    [t]
  );

  const defStart = firstDayOfMonth();
  const defEnd = todayStr();

  const initialCacheRef = useRef<ReportPayload | null>(
    readSwrCache<ReportPayload>(buildReportKey(defStart, defEnd, "", ""))
  );

  const [startDate, setStartDate] = useState(defStart);
  const [endDate, setEndDate] = useState(defEnd);
  const [warehouseId, setWarehouseId] = useState("");
  const [category, setCategory] = useState("");
  const [onlyLowStock, setOnlyLowStock] = useState(false);

  const [report, setReport] = useState<ReportPayload | null>(
    () => initialCacheRef.current
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );
  const [exporting, setExporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
  } = useTableColumnControls<RepTextCol, RepSortCol>(REP_TEXT_COLS);

  const fetchReport = useCallback(
    async (
      params: {
        start_date: string;
        end_date: string;
        warehouse_id: string;
        category: string;
      },
      forceRefresh = false
    ) => {
      const key = buildReportKey(
        params.start_date,
        params.end_date,
        params.warehouse_id,
        params.category
      );
      const cached = !forceRefresh ? readSwrCache<ReportPayload>(key) : null;

      if (cached) {
        setReport(cached);
        setLoading(false);
      } else if (!forceRefresh) {
        setLoading(true);
      }

      setErrorMsg("");
      try {
        const cleanParams: Record<string, string | number> = {
          start_date: params.start_date,
          end_date: params.end_date,
        };
        if (params.warehouse_id) cleanParams.warehouse_id = params.warehouse_id;
        if (params.category) cleanParams.category = params.category;
        if (forceRefresh) cleanParams.refresh = 1;

        const res = await api.get("/inventory/report", { params: cleanParams });
        const fresh: ReportPayload | null = res.data?.data ?? null;
        if (fresh) {
          setReport(fresh);
          writeSwrCache(key, fresh);
        }
      } catch (err) {
        setErrorMsg(extractApiError(err, t("invReport.errLoad")));
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    fetchReport(
      {
        start_date: defStart,
        end_date: defEnd,
        warehouse_id: "",
        category: "",
      },
      false
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleUpdated = () => {
      clearSwrCacheByPrefix(CACHE_PREFIX);
      fetchReport(
        {
          start_date: startDate,
          end_date: endDate,
          warehouse_id: warehouseId,
          category,
        },
        true
      );
    };
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [startDate, endDate, warehouseId, category, fetchReport]);

  const rows = useMemo(() => report?.rows ?? [], [report?.rows]);
  const lowStockCount = useMemo(() => rows.filter(isRowLow).length, [rows]);

  const baseRows = useMemo(
    () => (onlyLowStock ? rows.filter(isRowLow) : rows),
    [rows, onlyLowStock]
  );

  const extractTextCol = useCallback(
    (r: ReportRow, col: RepTextCol): string => {
      switch (col) {
        case "sku":
          return r.sku || "";
        case "name":
          return r.name || "";
        case "category":
          return r.category || "";
        case "unit":
          return r.unit || "";
        case "status":
          return getRowStatusLabel(r);
      }
    },
    [getRowStatusLabel]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(baseRows, REP_TEXT_COLS, extractTextCol),
    [baseRows, extractTextCol]
  );

  const displayedRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = baseRows.filter((r) => {
      const statusText = getRowStatusLabel(r);

      if (q !== "") {
        const haystack = [
          formatDate(r.last_date),
          r.sku,
          r.name,
          r.category,
          r.unit,
          statusText,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(r.sku, columnFilters.sku)) return false;
      if (!matchesTextColumnFilter(r.name, columnFilters.name)) return false;
      if (!matchesTextColumnFilter(r.category, columnFilters.category))
        return false;
      if (!matchesTextColumnFilter(r.unit, columnFilters.unit)) return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
        return false;

      return true;
    });

    if (!sortConfig) return filtered;
    const { key, direction } = sortConfig;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (key === "last_date") {
        cmp = compareDateStrings(a.last_date, b.last_date);
      } else if (
        key === "qty_in" ||
        key === "in_ton" ||
        key === "qty_out" ||
        key === "current_stock"
      ) {
        cmp = Number(a[key] ?? 0) - Number(b[key] ?? 0);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    baseRows,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    formatDate,
    getRowStatusLabel,
  ]);

  const hasAnyTableFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const isClientFiltered =
    onlyLowStock || search.trim() !== "" || hasActiveColumnFilters;

  const handleFilter = (e: FormEvent) => {
    e.preventDefault();
    fetchReport(
      {
        start_date: startDate,
        end_date: endDate,
        warehouse_id: warehouseId,
        category,
      },
      false
    );
  };

  const handleReset = () => {
    const s = firstDayOfMonth();
    const e = todayStr();
    setStartDate(s);
    setEndDate(e);
    setWarehouseId("");
    setCategory("");
    setOnlyLowStock(false);
    setSearch("");
    resetAllColumnControls();
    fetchReport(
      {
        start_date: s,
        end_date: e,
        warehouse_id: "",
        category: "",
      },
      false
    );
  };

  const handleExportExcel = async () => {
    setExporting(true);
    try {
      const params: Record<string, string> = {
        format: "excel",
        start_date: startDate,
        end_date: endDate,
      };
      if (warehouseId) params.warehouse_id = warehouseId;
      if (category) params.category = category;

      const res = await api.get("/inventory/report/export", {
        params,
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `Laporan_Stok_${startDate}_sd_${endDate}.xls`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setErrorMsg(extractApiError(err, t("invReport.errExport")));
    } finally {
      setExporting(false);
    }
  };

  const handlePrintPdf = () => {
    if (!report) return;
    printInventoryReportDirect(report, displayedRows, isClientFiltered, {
      lang: locale === "en" ? "en" : "id",
      dateLocale,
      docTitle: t("invReport.printDocTitle"),
      sub: t("invReport.printSub"),
      period: t("invReport.printPeriod"),
      warehouse: t("invReport.warehouse"),
      allWarehouses: t("invReport.allWarehouses"),
      category: t("inv.colCategoryPg"),
      all: t("invReport.printAll"),
      printed: t("invReport.printPrinted"),
      noData: t("invReport.printNoData"),
      grandTotal: t("invReport.printGrandTotal"),
      colDate: t("inv.colDate"),
      colSku: t("inv.colSku"),
      colName: t("invReport.colName"),
      colCategory: t("inv.colCategoryPg"),
      colUnit: t("inv.colUnit"),
      colInQty: t("invReport.colInQty"),
      colInTon: t("invReport.colInTon"),
      colOutQty: t("invReport.colOutQty"),
      colFinalStock: t("invReport.colFinalStock"),
      colStatus: t("inv.colStatus"),
      statusEmpty: t("invReport.statusEmpty"),
      statusLow: t("invReport.statusLow"),
      statusSafe: t("invReport.statusSafe"),
      signPrepared: t("invReport.signPrepared"),
      signPreparedRole: t("invReport.signPreparedRole"),
      signChecked: t("invReport.signChecked"),
      signCheckedRole: t("invReport.signCheckedRole"),
      signApproved: t("invReport.signApproved"),
      signApprovedRole: t("invReport.signApprovedRole"),
    });
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {errorMsg && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg("")}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <FileText className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
            {t("invReport.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t("invReport.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            disabled={exporting || loading}
            onClick={handleExportExcel}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" /> {t("invReport.exportExcel")}
          </button>
          <button
            type="button"
            disabled={loading || !report}
            onClick={handlePrintPdf}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" /> {t("invReport.printPdf")}
          </button>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
        <form
          onSubmit={handleFilter}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("invReport.fromDate")}
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("invReport.toDate")}
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm dark:[color-scheme:dark]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("invReport.warehouse")}
            </label>
            <select
              value={warehouseId}
              onChange={(e) => setWarehouseId(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
            >
              <option value="">{t("invReport.allWarehouses")}</option>
              {(report?.warehouses ?? []).map((wh) => (
                <option key={wh.id} value={wh.id}>
                  {wh.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              {t("inv.colCategoryPg")}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
            >
              <option value="">{t("invReport.allCategories")}</option>
              {(report?.categories ?? []).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg text-sm font-bold shadow-sm transition-colors"
            >
              {t("invReport.showBtn")}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              title={t("inv.resetFilter")}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* 4 KARTU RINGKASAN */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              {t("invReport.kpiIn")}
            </p>
            <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              {formatTon(report?.totalInTon ?? 0)} Ton
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {t("invReport.kpiInSub", {
                qty: (report?.totalInQty ?? 0).toLocaleString("id-ID"),
              })}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              {t("invReport.kpiOut")}
            </p>
            <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
              {formatTon(report?.totalOutTon ?? 0)} Ton
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {t("invReport.kpiOutSub", {
                qty: (report?.totalOutQty ?? 0).toLocaleString("id-ID"),
              })}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              {t("invReport.kpiStock")}
            </p>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
              {(report?.totalCurrentStock ?? 0).toLocaleString("id-ID")}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {report?.selectedWarehouse?.name || t("invReport.kpiAllWh")}
            </p>
          </div>

          <div
            className={`bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${
              lowStockCount > 0 ? "border-l-red-600" : "border-l-emerald-500"
            }`}
          >
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              {t("invReport.kpiLow")}
            </p>
            <h3
              className={`text-2xl font-black mt-1 ${
                lowStockCount > 0
                  ? "text-red-600 dark:text-red-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {t("invReport.kpiLowVal", { count: lowStockCount })}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {t("invReport.kpiLowSub")}
            </p>
          </div>
        </div>
      )}

      {/* FILTER CEPAT + LIVE SEARCH 0ms */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyLowStock(false)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                !onlyLowStock
                  ? "bg-teal-600 text-white shadow-sm"
                  : "bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
              }`}
            >
              {t("invReport.tabAll", { count: rows.length })}
            </button>
            <button
              type="button"
              onClick={() => setOnlyLowStock(true)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                onlyLowStock
                  ? "bg-red-600 text-white shadow-sm"
                  : "bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/50 hover:bg-red-50 dark:hover:bg-red-900/20"
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />{" "}
              {t("invReport.tabLow", { count: lowStockCount })}
            </button>
          </div>

          {!loading && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t("invReport.showingCount", {
                shown: displayedRows.length,
                total: baseRows.length,
              })}
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("invReport.searchPlaceholder")}
              className="w-full pl-9 pr-9 py-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-500 text-sm font-medium"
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

          {hasAnyTableFilterOrSort && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                resetAllColumnControls();
              }}
              className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 w-full sm:w-auto shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t("invReport.resetTable")}
            </button>
          )}
        </div>

        {hasAnyTableFilterOrSort && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {REP_TEXT_COLS.map((col) => {
              const f = columnFilters[col];
              if (!f.text.trim() && !f.firstLetter) return null;
              return (
                <span
                  key={col}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 font-semibold"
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

      {/* TABEL LAPORAN */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4">
                  <NumericColumnHeader
                    label={colLabels.last_date}
                    colKey="last_date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
                  />
                </th>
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
                  <TextColumnHeader
                    label={colLabels.unit}
                    colKey="unit"
                    sortConfig={sortConfig}
                    filter={columnFilters.unit}
                    isOpen={openFilterCol?.key === "unit"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                    align="center"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.qty_in}
                    colKey="qty_in"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.in_ton}
                    colKey="in_ton"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.qty_out}
                    colKey="qty_out"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.current_stock}
                    colKey="current_stock"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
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
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr
                    key={i}
                    className="border-b dark:border-slate-700 animate-pulse"
                  >
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-20" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-40" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-12 mx-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-16 ml-auto" />
                    </td>
                    <td className="p-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : displayedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="p-8 text-center text-slate-500 dark:text-slate-400"
                  >
                    {hasAnyTableFilterOrSort
                      ? t("invReport.emptyFiltered")
                      : t("invReport.empty")}
                  </td>
                </tr>
              ) : (
                displayedRows.map((r) => {
                  const isEmpty = r.current_stock <= 0;
                  const low = isRowLow(r);

                  return (
                    <tr
                      key={r.sku}
                      className={`border-b border-slate-50 dark:border-slate-700 transition-colors ${
                        low
                          ? "bg-red-50/50 dark:bg-red-900/15 hover:bg-red-50 dark:hover:bg-red-900/25"
                          : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                      }`}
                    >
                      <td className="p-4 text-sm font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {formatDate(r.last_date)}
                      </td>
                      <td
                        className={`p-4 text-sm font-mono font-bold ${
                          low
                            ? "text-red-600 dark:text-red-400"
                            : "text-blue-600 dark:text-blue-400"
                        }`}
                      >
                        {r.sku}
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-800 dark:text-white">
                        {r.name}
                      </td>
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                        {r.category}
                      </td>
                      <td className="p-4 text-sm text-center text-slate-600 dark:text-slate-400">
                        {r.unit}
                      </td>
                      <td className="p-4 text-sm text-right font-bold text-emerald-600 dark:text-emerald-400">
                        +{r.qty_in.toLocaleString("id-ID")}
                      </td>
                      <td className="p-4 text-sm text-right font-bold">
                        {formatTon(r.in_ton)}
                      </td>
                      <td className="p-4 text-sm text-right font-bold text-rose-600 dark:text-rose-400">
                        -{r.qty_out.toLocaleString("id-ID")}
                      </td>
                      <td
                        className={`p-4 text-sm text-right font-black ${
                          low
                            ? "text-red-600 dark:text-red-400"
                            : "text-slate-800 dark:text-white"
                        }`}
                      >
                        {r.current_stock.toLocaleString("id-ID")}
                        {r.min_stock > 0 && (
                          <div
                            className={`text-[10px] font-medium ${
                              low ? "text-red-500" : "text-slate-400"
                            }`}
                          >
                            Min: {r.min_stock.toLocaleString("id-ID")}
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {isEmpty ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
                            {t("invReport.statusEmpty")}
                          </span>
                        ) : low ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            {t("invReport.statusLow")}
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                            {t("invReport.statusSafe")}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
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
    </div>
  );
}