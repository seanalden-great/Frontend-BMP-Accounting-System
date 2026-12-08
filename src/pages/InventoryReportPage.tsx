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
import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
import {
  FileText,
  Download,
  Printer,
  RotateCcw,
  AlertTriangle,
  X,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import {
  readSwrCache,
  writeSwrCache,
  clearSwrCacheByPrefix,
} from "../lib/swrCache";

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

const CACHE_PREFIX = "bmp_inventory_report_v1_";
const buildReportKey = (s: string, e: string, wh: string, cat: string) =>
  `${CACHE_PREFIX}${s}_${e}_${wh || "all"}_${cat.trim().toLowerCase() || "all"}`;

const formatDate = (s?: string | null) =>
  s ? new Date(s).toLocaleDateString("id-ID") : "-";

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

export default function InventoryReportPage() {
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
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
        setErrorMsg(extractApiError(err, "Gagal memuat laporan stok."));
      } finally {
        setLoading(false);
      }
    },
    []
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
      setErrorMsg(extractApiError(err, "Gagal mengekspor Excel."));
    } finally {
      setExporting(false);
    }
  };

  const rows = report?.rows ?? [];
  const isRowLow = (r: ReportRow) =>
    r.current_stock <= 0 || (r.min_stock > 0 && r.current_stock < r.min_stock);

  const lowStockCount = rows.filter(isRowLow).length;
  const displayedRows = onlyLowStock ? rows.filter(isRowLow) : rows;
  const printedAt = new Date().toLocaleString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {errorMsg && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between print:hidden">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg("")}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <FileText className="text-teal-600 dark:text-teal-400 w-7 h-7" />{" "}
            Laporan Stok &amp; Gula Harian
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Rekap stok harian/bulanan, mutasi masuk-keluar, dan konversi tonase
            gula
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            disabled={exporting || loading}
            onClick={handleExportExcel}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" /> Export Excel
          </button>
          <button
            type="button"
            disabled={loading || !report}
            onClick={() => setShowPrintPreview(true)}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" /> Cetak PDF (1 Hal)
          </button>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 print:hidden">
        <form
          onSubmit={handleFilter}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              Dari Tanggal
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
              Sampai Tanggal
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
              Gudang
            </label>
            <select
              value={warehouseId}
              onChange={(e) => setWarehouseId(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
            >
              <option value="">Semua Gudang</option>
              {(report?.warehouses ?? []).map((wh) => (
                <option key={wh.id} value={wh.id}>
                  {wh.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              Kategori / PG
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-sm"
            >
              <option value="">Semua Kategori / PG</option>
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
              Tampilkan
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              title="Reset Filter"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* 4 KARTU RINGKASAN */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse print:hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-28 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-emerald-500">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              Total Gula Masuk (Periode)
            </p>
            <h3 className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              {formatTon(report?.totalInTon ?? 0)} Ton
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {(report?.totalInQty ?? 0).toLocaleString("id-ID")} total unit
              masuk
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-rose-500">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              Total Gula Keluar (Periode)
            </p>
            <h3 className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
              {formatTon(report?.totalOutTon ?? 0)} Ton
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {(report?.totalOutQty ?? 0).toLocaleString("id-ID")} total unit
              keluar
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-blue-600">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              Total Stok Akhir Saat Ini
            </p>
            <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
              {(report?.totalCurrentStock ?? 0).toLocaleString("id-ID")}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {report?.selectedWarehouse?.name || "Seluruh Gudang"}
            </p>
          </div>

          <div
            className={`bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${
              lowStockCount > 0 ? "border-l-red-600" : "border-l-emerald-500"
            }`}
          >
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              Stok Menipis / Habis
            </p>
            <h3
              className={`text-2xl font-black mt-1 ${
                lowStockCount > 0
                  ? "text-red-600 dark:text-red-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {lowStockCount} Produk
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Stok akhir di bawah minimum atau kosong
            </p>
          </div>
        </div>
      )}

      {/* FILTER CEPAT: SEMUA VS HANYA STOK MENIPIS */}
      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <button
          type="button"
          onClick={() => setOnlyLowStock(false)}
          className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
            !onlyLowStock
              ? "bg-teal-600 text-white shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
          }`}
        >
          Semua Produk ({rows.length})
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
          <AlertTriangle className="w-3.5 h-3.5" /> Hanya Stok Menipis (
          {lowStockCount})
        </button>
      </div>

      {/* TABEL LAPORAN */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print:hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4 font-semibold">Tanggal</th>
                <th className="p-4 font-semibold">SKU</th>
                <th className="p-4 font-semibold">Nama Barang</th>
                <th className="p-4 font-semibold">Kategori / PG</th>
                <th className="p-4 font-semibold text-center">Satuan</th>
                <th className="p-4 font-semibold text-right">Masuk (Qty)</th>
                <th className="p-4 font-semibold text-right">Masuk (Ton)</th>
                <th className="p-4 font-semibold text-right">Keluar (Qty)</th>
                <th className="p-4 font-semibold text-right">Stok Akhir</th>
                <th className="p-4 font-semibold text-center">Status Stok</th>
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
                    Tidak ada data stok untuk filter yang dipilih.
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
                            Habis
                          </span>
                        ) : low ? (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            Menipis
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                            Aman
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

      {/* PRINT PREVIEW A4 LANDSCAPE */}
      {showPrintPreview && report && (
        <div
          className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
          onClick={() => setShowPrintPreview(false)}
        >
          <style>{`@media print { @page { size: A4 landscape; margin: 10mm; } }`}</style>
          <div
            className="bg-white w-full max-w-6xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Toolbar Non-Print */}
            <div className="flex justify-between items-center px-6 py-4 bg-teal-800 text-white print:hidden">
              <span className="font-bold text-sm">
                Pratinjau Cetak A4 Landscape — Laporan Stok &amp; Gula Harian
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-emerald-600 hover:bg-emerald-700 px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" /> Cetak Laporan (PDF)
                </button>
                <button
                  type="button"
                  onClick={() => setShowPrintPreview(false)}
                  className="bg-teal-700 hover:bg-teal-600 p-1.5 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Konten Kertas A4 Landscape */}
            <div className="p-6 text-slate-800 text-[10px] font-sans overflow-x-auto">
              <div className="flex justify-between items-end border-b-2 border-teal-700 pb-2 mb-3">
                <div>
                  <div className="text-base font-bold text-teal-700">
                    PT. BERLIAN MANDIRI PERKASA
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Sistem Informasi Inventori &amp; Distribusi Gula
                  </div>
                </div>
                <div className="text-[13px] font-bold text-right">
                  LAPORAN STOK &amp; MUTASI GULA HARIAN
                </div>
              </div>

              <div className="flex justify-between text-[10px] text-slate-600 mb-3">
                <div>
                  <b>Periode:</b> {formatDate(report.startDate)} s/d{" "}
                  {formatDate(report.endDate)} &nbsp;|&nbsp;
                  <b>Gudang:</b>{" "}
                  {report.selectedWarehouse?.name || "Semua Gudang"}{" "}
                  &nbsp;|&nbsp;
                  <b>Kategori/PG:</b> {report.category || "Semua"}
                </div>
                <div>
                  <b>Dicetak:</b> {printedAt}
                </div>
              </div>

              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-teal-700 text-white uppercase text-[9px]">
                    <th className="border border-slate-300 p-1.5 text-center w-[9%]">
                      Tanggal
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[4%]">
                      No
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[9%]">
                      SKU
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[19%]">
                      Nama Barang
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[11%]">
                      Kategori / PG
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[7%]">
                      Satuan
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[9%]">
                      Masuk (Qty)
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[9%]">
                      Masuk (Ton)
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[8%]">
                      Keluar (Qty)
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[8%]">
                      Stok Akhir
                    </th>
                    <th className="border border-slate-300 p-1.5 text-center w-[7%]">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayedRows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={11}
                        className="border border-slate-300 p-4 text-center"
                      >
                        Tidak ada data.
                      </td>
                    </tr>
                  ) : (
                    displayedRows.map((r, i) => {
                      const isEmpty = r.current_stock <= 0;
                      const low = isRowLow(r);
                      return (
                        <tr
                          key={r.sku}
                          className={low ? "bg-red-50" : "bg-white"}
                        >
                          <td className="border border-slate-300 p-1.5 text-center">
                            {formatDate(r.last_date)}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center">
                            {i + 1}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center font-bold">
                            {r.sku}
                          </td>
                          <td className="border border-slate-300 p-1.5 font-bold">
                            {r.name}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center">
                            {r.category}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center">
                            {r.unit}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-right text-emerald-700">
                            {r.qty_in.toLocaleString("id-ID")}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-right font-bold">
                            {formatTon(r.in_ton)}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-right text-red-600">
                            {r.qty_out.toLocaleString("id-ID")}
                          </td>
                          <td
                            className={`border border-slate-300 p-1.5 text-right font-bold ${
                              low ? "text-red-600" : ""
                            }`}
                          >
                            {r.current_stock.toLocaleString("id-ID")}
                          </td>
                          <td
                            className={`border border-slate-300 p-1.5 text-center font-bold ${
                              isEmpty
                                ? "text-red-600"
                                : low
                                ? "text-amber-600"
                                : "text-emerald-700"
                            }`}
                          >
                            {isEmpty ? "HABIS" : low ? "MENIPIS" : "AMAN"}
                          </td>
                        </tr>
                      );
                    })
                  )}
                  <tr className="bg-slate-100 font-bold">
                    <td
                      colSpan={6}
                      className="border border-slate-300 p-1.5 text-right"
                    >
                      TOTAL KESELURUHAN
                    </td>
                    <td className="border border-slate-300 p-1.5 text-right">
                      {report.totalInQty.toLocaleString("id-ID")}
                    </td>
                    <td className="border border-slate-300 p-1.5 text-right">
                      {formatTon(report.totalInTon)} Ton
                    </td>
                    <td className="border border-slate-300 p-1.5 text-right">
                      {report.totalOutQty.toLocaleString("id-ID")}
                    </td>
                    <td className="border border-slate-300 p-1.5 text-right">
                      {report.totalCurrentStock.toLocaleString("id-ID")}
                    </td>
                    <td className="border border-slate-300 p-1.5 text-center">
                      -
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-6 flex justify-between text-center text-[10px]">
                <div className="w-[28%]">
                  Dibuat Oleh,
                  <div className="h-12" />( Admin Gudang / Operasional )
                </div>
                <div className="w-[28%]">
                  Diperiksa Oleh,
                  <div className="h-12" />( HEAD / SPV )
                </div>
                <div className="w-[28%]">
                  Disetujui Oleh,
                  <div className="h-12" />( Direktur )
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}