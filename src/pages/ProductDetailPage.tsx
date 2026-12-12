// // src/pages/ProductDetailPage.tsx
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
// } from "lucide-react";

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
// };

// type TxRow = {
//   id: number;
//   date: string;
//   reference_no: string;
//   contact_name: string;
//   quantity: number;
//   price: number;
// };

// type AdjRow = {
//   id: number;
//   date: string;
//   type: string;
//   quantity: number;
//   reason: string;
// };

// type LedgerRow = {
//   date: string;
//   type: string;
//   ref: string;
//   contact: string;
//   qty_in: number;
//   qty_out: number;
//   balance: number;
//   price: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();
//   const [product, setProduct] = useState<Product | null>(null);
//   const [purchaseHistory, setPurchaseHistory] = useState<TxRow[]>([]);
//   const [saleHistory, setSaleHistory] = useState<TxRow[]>([]);
//   const [adjustments, setAdjustments] = useState<AdjRow[]>([]);
//   const [ledger, setLedger] = useState<LedgerRow[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     fetch(`${API_BASE}/products/${id}`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then((r) => r.json())
//       .then((json) => {
//         setProduct(json.product || null);
//         setPurchaseHistory(json.purchaseHistory || []);
//         setSaleHistory(json.saleHistory || []);
//         setAdjustments(json.adjustments || []);
//         setLedger(json.ledger || []);
//       })
//       .finally(() => setLoading(false));
//   }, [id]);

//   if (loading) {
//     return <div className="p-10 text-center text-slate-500 animate-pulse">Memuat Kartu Stok...</div>;
//   }
//   if (!product) {
//     return <div className="p-10 text-center text-slate-500">Produk tidak ditemukan.</div>;
//   }

//   const handleExportCsv = () => {
//     const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
//     const dateExport = new Date().toLocaleString("id-ID");
//     const lines = [
//       `"PT. MEKATATA PERKASA MAKMUR"`,
//       `"${reportTitle}"`,
//       `"SKU: ${product.sku}","Kategori: ${product.category || "-"}"`,
//       `"Diekspor pada: ${dateExport}"`,
//       "",
//       "Tanggal,No. Referensi,Keterangan,Kontak / Gudang,Masuk (Qty),Keluar (Qty),Saldo Sisa,Harga Ref (Rp)",
//       ...ledger.map(
//         (r) =>
//           `${new Date(r.date).toLocaleDateString("id-ID")},"${r.ref}","${r.type}","${r.contact}",${r.qty_in},${r.qty_out},${r.balance},${r.price}`
//       ),
//     ];
//     const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Kartu_Stok_${product.sku}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handlePrintLedger = () => {
//     const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
//     const dateExport = new Date().toLocaleString("id-ID");
//     const rowsHtml = ledger
//       .map((r) => {
//         const bg =
//           r.type === "Barang Masuk (PO)"
//             ? "#ecfdf5"
//             : r.type === "Barang Keluar (SO)"
//             ? "#fff1f2"
//             : "#f8fafc";
//         return `<tr style="background:${bg};">
//           <td style="text-align:center;">${new Date(r.date).toLocaleDateString("id-ID")}</td>
//           <td style="text-align:center;font-weight:bold;">${r.ref}</td>
//           <td><b>${r.type}</b><br><span style="font-size:10px;color:#555;">${r.contact}</span></td>
//           <td style="text-align:center;font-weight:bold;color:#059669;">${r.qty_in > 0 ? `+${r.qty_in}` : "-"}</td>
//           <td style="text-align:center;font-weight:bold;color:#e11d48;">${r.qty_out > 0 ? `-${r.qty_out}` : "-"}</td>
//           <td style="text-align:center;font-weight:bold;font-size:13px;color:#1e40af;">${r.balance}</td>
//           <td style="text-align:right;">${r.price > 0 ? formatRp(r.price) : "-"}</td>
//         </tr>`;
//       })
//       .join("");

//     const html = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Kartu Stok - ${product.sku}</title>
//   <style>
//     @page { size: A4 portrait; margin: 15mm; }
//     body { font-family: Helvetica, Arial, sans-serif; font-size: 12px; color: #222; padding: 16px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #cbd5e1; padding: 8px 10px; }
//     th { background: #1e40af; color: #fff; text-align: center; font-size: 11px; text-transform: uppercase; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="margin-bottom:16px;padding:8px 14px;background:#1e40af;color:#fff;border:none;border-radius:4px;font-weight:bold;cursor:pointer;">🖨️ Cetak Laporan (PDF)</button>
//   <div style="border-bottom:2px solid #1e40af;padding-bottom:10px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:flex-end;">
//     <div style="font-size:20px;font-weight:bold;color:#1e40af;">PT. MEKATATA PERKASA MAKMUR</div>
//     <div style="font-size:16px;font-weight:bold;text-align:right;">${reportTitle}</div>
//   </div>
//   <div style="display:flex;justify-content:space-between;background:#f8fafc;padding:10px 15px;border:1px solid #e2e8f0;">
//     <div>Nama Barang: <b style="font-size:15px;">${product.name}</b><br>SKU: <b>${product.sku}</b> | Kategori: <b>${product.category || "-"}</b></div>
//     <div style="text-align:right;">Waktu Cetak:<br><b>${dateExport}</b></div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th>Tanggal</th><th>No. Dokumen</th><th>Keterangan / Relasi</th>
//         <th>Masuk</th><th>Keluar</th><th>Saldo Sisa</th><th style="text-align:right;">Harga Ref.</th>
//       </tr>
//     </thead>
//     <tbody>${rowsHtml || '<tr><td colspan="7" style="text-align:center;padding:20px;">Belum ada pergerakan transaksi.</td></tr>'}</tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
//               <Box className="text-blue-600 w-6 h-6" /> Detail Kartu Stok: {product.name}
//             </h1>
//             <p className="text-slate-500 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> | Kategori:{" "}
//               {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         <div className="relative group z-20">
//           <button
//             type="button"
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//           >
//             <Printer className="w-4 h-4" /> Ekspor Kartu Stok
//           </button>
//           <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//             <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-500 uppercase">
//               Pilih Format Cetak
//             </div>
//             <button
//               type="button"
//               onClick={handlePrintLedger}
//               className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border-b flex items-center gap-2"
//             >
//               <FileText className="w-4 h-4 text-indigo-500" /> Cetak Dokumen (PDF)
//             </button>
//             <button
//               type="button"
//               onClick={handleExportCsv}
//               className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
//             >
//               <Download className="w-4 h-4 text-emerald-500" /> Unduh Excel (CSV)
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">Total Stok Beredar</p>
//           <h3 className={`text-2xl font-black ${product.stock <= 0 ? "text-red-500" : "text-emerald-600"}`}>
//             {product.stock ?? 0}{" "}
//             <span className="text-sm font-medium text-slate-400">{product.unit}</span>
//           </h3>
//         </div>
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-orange-500">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">HPP (Moving Average)</p>
//           <h3 className="text-xl font-bold text-orange-600">{formatRp(product.hpp)}</h3>
//         </div>
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">Harga Jual Acuan</p>
//           <h3 className="text-xl font-bold text-slate-700">{formatRp(product.sell_price)}</h3>
//         </div>
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">Harga Beli Akhir</p>
//           <h3 className="text-xl font-bold text-slate-700">{formatRp(product.buy_price)}</h3>
//         </div>
//       </div>

//       {/* HISTORI PENJUALAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-indigo-100 bg-indigo-50 font-bold text-indigo-800 flex items-center gap-2 text-sm uppercase">
//           <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang Keluar)
//         </div>
//         <div className="overflow-x-auto max-h-64">
//           <table className="w-full text-left text-sm">
//             <thead className="bg-white sticky top-0 border-b">
//               <tr>
//                 <th className="p-3 text-slate-500">Tanggal</th>
//                 <th className="p-3 text-slate-500">Customer</th>
//                 <th className="p-3 text-slate-500 text-center">Qty Keluar</th>
//                 <th className="p-3 text-slate-500 text-right">Harga Satuan</th>
//               </tr>
//             </thead>
//             <tbody>
//               {saleHistory.length > 0 ? (
//                 saleHistory.map((sh) => (
//                   <tr key={sh.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-3">{new Date(sh.date).toLocaleDateString("id-ID")}</td>
//                     <td className="p-3 font-bold">
//                       {sh.contact_name}
//                       <span className="block text-[10px] text-slate-400 font-mono">{sh.reference_no}</span>
//                     </td>
//                     <td className="p-3 text-center font-black text-indigo-600 text-lg">{sh.quantity}</td>
//                     <td className="p-3 text-right font-semibold">{formatRp(sh.price)}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-6 text-center text-slate-500">
//                     Belum ada riwayat penjualan produk ini.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* HISTORI PEMBELIAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-orange-100 bg-orange-50 font-bold text-orange-800 flex items-center gap-2 text-sm uppercase">
//           <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang Masuk)
//         </div>
//         <div className="overflow-x-auto max-h-64">
//           <table className="w-full text-left text-sm">
//             <thead className="bg-white sticky top-0 border-b">
//               <tr>
//                 <th className="p-3 text-slate-500">Tanggal</th>
//                 <th className="p-3 text-slate-500">Supplier</th>
//                 <th className="p-3 text-slate-500 text-center">Qty Masuk</th>
//                 <th className="p-3 text-slate-500 text-right">Harga Beli</th>
//               </tr>
//             </thead>
//             <tbody>
//               {purchaseHistory.length > 0 ? (
//                 purchaseHistory.map((ph) => (
//                   <tr key={ph.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-3">{new Date(ph.date).toLocaleDateString("id-ID")}</td>
//                     <td className="p-3 font-bold">
//                       {ph.contact_name}
//                       <span className="block text-[10px] text-slate-400 font-mono">{ph.reference_no}</span>
//                     </td>
//                     <td className="p-3 text-center font-black text-orange-600 text-lg">{ph.quantity}</td>
//                     <td className="p-3 text-right font-semibold">{formatRp(ph.price)}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-6 text-center text-slate-500">
//                     Belum ada riwayat pembelian produk ini.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* HISTORI STOCK OPNAME */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-teal-100 bg-teal-50 font-bold text-teal-800 flex items-center gap-2 text-sm uppercase">
//           <Settings className="w-4 h-4" /> Histori Stock Opname (Penyesuaian)
//         </div>
//         <div className="overflow-x-auto max-h-64">
//           <table className="w-full text-left text-sm">
//             <thead className="bg-white sticky top-0 border-b">
//               <tr>
//                 <th className="p-3 text-slate-500">Tanggal</th>
//                 <th className="p-3 text-slate-500 text-center">Mutasi</th>
//                 <th className="p-3 text-slate-500">Catatan / Alasan</th>
//               </tr>
//             </thead>
//             <tbody>
//               {adjustments.length > 0 ? (
//                 adjustments.map((adj) => (
//                   <tr key={adj.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-3">{new Date(adj.date).toLocaleDateString("id-ID")}</td>
//                     <td
//                       className={`p-3 text-center font-black text-lg ${
//                         adj.type === "Penambahan" ? "text-teal-600" : "text-red-600"
//                       }`}
//                     >
//                       {adj.type === "Penambahan" ? "+" : "-"}
//                       {adj.quantity}
//                     </td>
//                     <td className="p-3 text-xs text-slate-600 italic">{adj.reason}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={3} className="p-6 text-center text-slate-500">
//                     Belum ada riwayat penyesuaian stok.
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

// // src/pages/ProductDetailPage.tsx
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
//   MapPin,
// } from "lucide-react";
// import Swal from "sweetalert2";

// type ProductWarehouseStock = {
//   id: number;
//   warehouse_id: number;
//   warehouse_name: string;
//   quantity: number;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
//   total_stock?: number;
// };

// type TxRow = {
//   id: number;
//   date: string;
//   reference_no: string;
//   contact_name: string;
//   quantity: number;
//   price: number;
// };

// type AdjRow = {
//   id: number;
//   date: string;
//   warehouse_id?: number | null;
//   warehouse_name?: string;
//   type: string;
//   quantity: number;
//   reason: string;
// };

// type LedgerRow = {
//   date: string;
//   type: string;
//   ref: string;
//   contact: string;
//   qty_in: number;
//   qty_out: number;
//   balance: number;
//   price: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();
//   const [product, setProduct] = useState<Product | null>(null);
//   const [stocks, setStocks] = useState<ProductWarehouseStock[]>([]);
//   const [purchaseHistory, setPurchaseHistory] = useState<TxRow[]>([]);
//   const [saleHistory, setSaleHistory] = useState<TxRow[]>([]);
//   const [adjustments, setAdjustments] = useState<AdjRow[]>([]);
//   const [ledger, setLedger] = useState<LedgerRow[]>([]);
//   const [dateExport, setDateExport] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setLoading(true);
//     fetch(`${API_BASE}/products/${id}`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then(async (r) => {
//         const json = await r.json();
//         if (!r.ok) {
//           throw new Error(json.error || "Gagal memuat detail produk.");
//         }
//         setProduct(json.product || null);
//         setStocks(json.stocks || []);
//         setPurchaseHistory(json.purchaseHistory || []);
//         setSaleHistory(json.saleHistory || []);
//         setAdjustments(json.adjustments || []);
//         setLedger(json.ledger || []);
//         setDateExport(json.date_export || "");
//       })
//       .catch((err) => {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text:
//             err instanceof Error
//               ? err.message
//               : "Gagal mengambil data kartu stok.",
//           confirmButtonColor: "#ef4444",
//         });
//       })
//       .finally(() => setLoading(false));
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Memuat Kartu Stok...
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="p-10 text-center text-slate-500">
//         Produk tidak ditemukan.
//       </div>
//     );
//   }

//   const totalStock = product.total_stock ?? 0;

//   const getExportTimestamp = () =>
//     dateExport ||
//     new Date().toLocaleString("id-ID", {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });

//   // --- EKSPOR KARTU STOK (CSV) ---
//   const handleExportCsv = () => {
//     const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
//     const exportedAt = getExportTimestamp();
//     const q = (val: string | number) => `"${String(val ?? "").replace(/"/g, '""')}"`;

//     const lines = [
//       q("PT. MEKATATA PERKASA MAKMUR"),
//       q(reportTitle),
//       `${q(`SKU: ${product.sku}`)},${q(`Kategori: ${product.category || "-"}`)}`,
//       q(`Diekspor pada: ${exportedAt}`),
//       "",
//       "Tanggal,No. Referensi,Keterangan,Kontak / Gudang,Masuk (Qty),Keluar (Qty),Saldo Sisa,Harga Ref (Rp)",
//       ...ledger.map(
//         (r) =>
//           `${q(formatDateDMY(r.date))},${q(r.ref)},${q(r.type)},${q(
//             r.contact
//           )},${r.qty_in},${r.qty_out},${r.balance},${r.price}`
//       ),
//     ];

//     const blob = new Blob(["\uFEFF" + lines.join("\n")], {
//       type: "text/csv;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Kartu_Stok_${product.sku}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // --- CETAK KARTU STOK (PDF / LAYAR — SAMA PERSIS DENGAN print_ledger.blade.php) ---
//   const handlePrintLedger = () => {
//     const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
//     const exportedAt = getExportTimestamp();

//     const rowsHtml = ledger
//       .map((r) => {
//         const rowClass =
//           r.type === "Barang Masuk (PO)"
//             ? "row-in"
//             : r.type === "Barang Keluar (SO)"
//             ? "row-out"
//             : "row-adj";

//         return `<tr class="${rowClass}">
//           <td class="center">${formatDateDMY(r.date)}</td>
//           <td class="center" style="font-weight:bold;">${escapeHtml(r.ref)}</td>
//           <td>
//             <b>${escapeHtml(r.type)}</b><br />
//             <span style="font-size:10px;color:#555;">${escapeHtml(r.contact)}</span>
//           </td>
//           <td class="center" style="font-weight:bold;color:#059669;">${
//             r.qty_in > 0 ? `+${r.qty_in}` : "-"
//           }</td>
//           <td class="center" style="font-weight:bold;color:#e11d48;">${
//             r.qty_out > 0 ? `-${r.qty_out}` : "-"
//           }</td>
//           <td class="center" style="font-weight:bold;font-size:13px;color:#1e40af;">${
//             r.balance
//           }</td>
//           <td class="right">${r.price > 0 ? formatRp(r.price) : "-"}</td>
//         </tr>`;
//       })
//       .join("");

//     const html = `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Kartu Stok - ${escapeHtml(product.sku)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 15mm; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 12px; color: #222; background: #fff; margin: 0; padding: 16px; }
//     .header { border-bottom: 2px solid #1e40af; padding-bottom: 10px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; }
//     .company-name { font-size: 20px; font-weight: bold; font-family: 'Arial Black', sans-serif; color: #1e40af; }
//     .doc-title { font-size: 18px; font-weight: bold; color: #222; text-align: right; }
//     .info-grid { display: flex; justify-content: space-between; margin-bottom: 20px; background-color: #f8fafc; padding: 10px 15px; border: 1px solid #e2e8f0; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
//     th, td { border: 1px solid #cbd5e1; padding: 8px 10px; }
//     th { background-color: #1e40af; color: #fff; text-align: center; font-size: 11px; text-transform: uppercase; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .row-in { background-color: #ecfdf5; }
//     .row-out { background-color: #fff1f2; }
//     .row-adj { background-color: #f8fafc; }
//     @media print { .no-print { display: none; } body { padding: 0; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="margin-bottom:20px;padding:10px 15px;cursor:pointer;background:#1e40af;color:#fff;border:none;border-radius:4px;font-weight:bold;">🖨️ Cetak Laporan (PDF)</button>
//   <div class="header">
//     <div><div class="company-name">PT. MEKATATA PERKASA MAKMUR</div></div>
//     <div class="doc-title">${escapeHtml(reportTitle)}</div>
//   </div>
//   <div class="info-grid">
//     <div>
//       <p style="margin:0;font-size:13px;">Nama Barang: <b style="font-size:16px;">${escapeHtml(
//         product.name
//       )}</b></p>
//       <p style="margin:3px 0 0 0;">SKU: <b>${escapeHtml(
//         product.sku
//       )}</b> | Kategori: <b>${escapeHtml(product.category || "-")}</b></p>
//     </div>
//     <div style="text-align:right;">
//       <p style="margin:0;">Waktu Cetak:</p>
//       <p style="margin:2px 0 0 0;font-weight:bold;">${escapeHtml(exportedAt)}</p>
//     </div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:10%;">Tanggal</th>
//         <th style="width:15%;">No. Dokumen</th>
//         <th style="width:25%;">Keterangan / Relasi</th>
//         <th style="width:10%;">Masuk</th>
//         <th style="width:10%;">Keluar</th>
//         <th style="width:10%;">Saldo Sisa</th>
//         <th style="width:20%;text-align:right;">Harga Ref. Satuan</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="7" class="center" style="padding:20px;">Belum ada pergerakan transaksi untuk produk ini.</td></tr>'
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER KARTU STOK & TOMBOL EKSPOR */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
//               <Box className="text-blue-600 w-6 h-6" /> Detail Kartu Stok:{" "}
//               {product.name}
//             </h1>
//             <p className="text-slate-500 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> |
//               Kategori: {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         {/* TOMBOL EKSPOR BUKU BESAR BARANG */}
//         <div className="relative group z-20">
//           <button
//             type="button"
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//           >
//             <Printer className="w-4 h-4" /> Ekspor Kartu Stok
//           </button>
//           <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//             <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//               Pilih Format Cetak
//             </div>
//             <button
//               type="button"
//               onClick={handlePrintLedger}
//               className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border-b transition-colors flex items-center gap-2"
//             >
//               <FileText className="w-4 h-4 text-indigo-500" /> Cetak Dokumen
//               (PDF)
//             </button>
//             <button
//               type="button"
//               onClick={handleExportCsv}
//               className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center gap-2"
//             >
//               <Download className="w-4 h-4 text-emerald-500" /> Unduh Excel
//               (CSV)
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* KARTU RINGKASAN METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             Total Stok Beredar
//           </p>
//           <h3
//             className={`text-2xl font-black ${
//               totalStock <= 0 ? "text-red-500" : "text-emerald-600"
//             }`}
//           >
//             {totalStock}{" "}
//             <span className="text-sm font-medium text-slate-400">
//               {product.unit}
//             </span>
//           </h3>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-orange-500">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             HPP (Moving Average)
//           </p>
//           <h3 className="text-xl font-bold text-orange-600">
//             {formatRp(product.hpp)}
//           </h3>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             Harga Jual Acuan
//           </p>
//           <h3 className="text-xl font-bold text-slate-700">
//             {formatRp(product.sell_price)}
//           </h3>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             Harga Beli Akhir
//           </p>
//           <h3 className="text-xl font-bold text-slate-700">
//             {formatRp(product.buy_price)}
//           </h3>
//         </div>
//       </div>

//       {/* GRID 3 KOLOM: PETA LOKASI GUDANG (KIRI) + RIWAYAT BUKU BESAR BARANG (KANAN) */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* PANEL KIRI: LOKASI GUDANG */}
//         <div className="lg:col-span-1 space-y-6">
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <MapPin className="w-4 h-4" /> Peta Lokasi Gudang
//             </div>
//             <div className="p-0">
//               {stocks.length > 0 ? (
//                 stocks.map((st) => (
//                   <div
//                     key={st.id}
//                     className="flex justify-between items-center p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <span className="font-bold text-slate-700 text-sm">
//                       {st.warehouse_name || "Gudang Utama"}
//                     </span>
//                     <span className="font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded text-xs">
//                       {st.quantity} {product.unit}
//                     </span>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-8 text-center text-slate-500 text-sm">
//                   Belum ada alokasi stok di gudang manapun.
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* PANEL KANAN: RIWAYAT BUKU BESAR BARANG */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* RIWAYAT PENJUALAN (KELUAR) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-indigo-100 bg-indigo-50 font-bold text-indigo-800 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang
//               Keluar)
//             </div>
//             <div className="overflow-x-auto max-h-64 custom-scrollbar">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white sticky top-0 shadow-sm">
//                   <tr>
//                     <th className="p-3 border-b text-slate-500">Tanggal</th>
//                     <th className="p-3 border-b text-slate-500">
//                       Customer (Pelanggan)
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-center">
//                       Qty Keluar
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-right">
//                       Harga Satuan
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {saleHistory.length > 0 ? (
//                     saleHistory.map((sh) => (
//                       <tr
//                         key={sh.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700">
//                           {formatDateDMY(sh.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-700">
//                           {sh.contact_name}
//                           <span className="block text-[10px] text-slate-400 font-mono font-normal">
//                             {sh.reference_no}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-indigo-600 text-lg">
//                           {sh.quantity}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700">
//                           {formatRp(sh.price)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500"
//                       >
//                         Belum ada riwayat penjualan produk ini.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* RIWAYAT PEMBELIAN (MASUK) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-orange-100 bg-orange-50 font-bold text-orange-800 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang
//               Masuk)
//             </div>
//             <div className="overflow-x-auto max-h-64 custom-scrollbar">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white sticky top-0 shadow-sm">
//                   <tr>
//                     <th className="p-3 border-b text-slate-500">Tanggal</th>
//                     <th className="p-3 border-b text-slate-500">
//                       Supplier (Pemasok)
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-center">
//                       Qty Masuk
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-right">
//                       Harga Beli
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {purchaseHistory.length > 0 ? (
//                     purchaseHistory.map((ph) => (
//                       <tr
//                         key={ph.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700">
//                           {formatDateDMY(ph.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-700">
//                           {ph.contact_name}
//                           <span className="block text-[10px] text-slate-400 font-mono font-normal">
//                             {ph.reference_no}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-orange-600 text-lg">
//                           {ph.quantity}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700">
//                           {formatRp(ph.price)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500"
//                       >
//                         Belum ada riwayat kulakan produk ini.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* RIWAYAT PENYESUAIAN STOK (STOCK OPNAME) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-teal-100 bg-teal-50 font-bold text-teal-800 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <Settings className="w-4 h-4" /> Histori Stock Opname
//               (Penyesuaian)
//             </div>
//             <div className="overflow-x-auto max-h-64 custom-scrollbar">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white sticky top-0 shadow-sm">
//                   <tr>
//                     <th className="p-3 border-b text-slate-500">Tanggal</th>
//                     <th className="p-3 border-b text-slate-500">
//                       Gudang Tempat Mutasi
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-center">
//                       Mutasi
//                     </th>
//                     <th className="p-3 border-b text-slate-500">
//                       Catatan/Alasan
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {adjustments.length > 0 ? (
//                     adjustments.map((adj) => (
//                       <tr
//                         key={adj.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700">
//                           {formatDateDMY(adj.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-700">
//                           {adj.warehouse_name || "-"}
//                         </td>
//                         <td
//                           className={`p-3 text-center font-black text-lg ${
//                             adj.type === "Penambahan"
//                               ? "text-teal-600"
//                               : "text-red-600"
//                           }`}
//                         >
//                           {adj.type === "Penambahan" ? "+" : "-"}
//                           {adj.quantity}
//                         </td>
//                         <td className="p-3 text-xs text-slate-600 italic">
//                           {adj.reason}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500"
//                       >
//                         Belum ada riwayat kerusakan/penyesuaian stok.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/ProductDetailPage.tsx
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
//   MapPin,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useLanguage } from "../../contexts/LanguageContext";

// type ProductWarehouseStock = {
//   id: number;
//   warehouse_id: number;
//   warehouse_name: string;
//   quantity: number;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
//   total_stock?: number;
// };

// type TxRow = {
//   id: number;
//   date: string;
//   reference_no: string;
//   contact_name: string;
//   quantity: number;
//   price: number;
// };

// type AdjRow = {
//   id: number;
//   date: string;
//   warehouse_id?: number | null;
//   warehouse_name?: string;
//   type: string;
//   quantity: number;
//   reason: string;
// };

// type LedgerRow = {
//   date: string;
//   type: string;
//   ref: string;
//   contact: string;
//   qty_in: number;
//   qty_out: number;
//   balance: number;
//   price: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatDateDMY = (dateStr: string): string => {
//   if (!dateStr) return "-";
//   const datePart = dateStr.split("T")[0];
//   const parts = datePart.split("-");
//   if (parts.length === 3) {
//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }
//   return new Date(dateStr).toLocaleDateString("id-ID", {
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//   });
// };

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();
//   const { locale, t } = useLanguage();

//   const [product, setProduct] = useState<Product | null>(null);
//   const [stocks, setStocks] = useState<ProductWarehouseStock[]>([]);
//   const [purchaseHistory, setPurchaseHistory] = useState<TxRow[]>([]);
//   const [saleHistory, setSaleHistory] = useState<TxRow[]>([]);
//   const [adjustments, setAdjustments] = useState<AdjRow[]>([]);
//   const [ledger, setLedger] = useState<LedgerRow[]>([]);
//   const [dateExport, setDateExport] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setLoading(true);
//     fetch(`${API_BASE}/products/${id}`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then(async (r) => {
//         const json = await r.json();
//         if (!r.ok) {
//           throw new Error(json.error || t("productDetail.errLoad"));
//         }
//         setProduct(json.product || null);
//         setStocks(json.stocks || []);
//         setPurchaseHistory(json.purchaseHistory || []);
//         setSaleHistory(json.saleHistory || []);
//         setAdjustments(json.adjustments || []);
//         setLedger(json.ledger || []);
//         setDateExport(json.date_export || "");
//       })
//       .catch((err) => {
//         Swal.fire({
//           icon: "error",
//           title: t("expense.swalErrorTitle"),
//           text:
//             err instanceof Error ? err.message : t("productDetail.errFetch"),
//           confirmButtonColor: "#ef4444",
//         });
//       })
//       .finally(() => setLoading(false));
//   }, [id, t]);

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         {t("productDetail.loading")}
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="p-10 text-center text-slate-500">
//         {t("productDetail.notFound")}
//       </div>
//     );
//   }

//   const totalStock = product.total_stock ?? 0;

//   const getExportTimestamp = () =>
//     dateExport ||
//     new Date().toLocaleString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });

//   // --- EKSPOR KARTU STOK (CSV) ---
//   const handleExportCsv = () => {
//     const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
//     const exportedAt = getExportTimestamp();
//     const q = (val: string | number) =>
//       `"${String(val ?? "").replace(/"/g, '""')}"`;

//     const lines = [
//       q("PT. MEKATATA PERKASA MAKMUR"),
//       q(reportTitle),
//       `${q(`SKU: ${product.sku}`)},${q(`Kategori: ${product.category || "-"}`)}`,
//       q(`Diekspor pada: ${exportedAt}`),
//       "",
//       "Tanggal,No. Referensi,Keterangan,Kontak / Gudang,Masuk (Qty),Keluar (Qty),Saldo Sisa,Harga Ref (Rp)",
//       ...ledger.map(
//         (r) =>
//           `${q(formatDateDMY(r.date))},${q(r.ref)},${q(r.type)},${q(
//             r.contact
//           )},${r.qty_in},${r.qty_out},${r.balance},${r.price}`
//       ),
//     ];

//     const blob = new Blob(["\uFEFF" + lines.join("\n")], {
//       type: "text/csv;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Kartu_Stok_${product.sku}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // --- CETAK KARTU STOK (PDF / LAYAR) ---
//   const handlePrintLedger = () => {
//     const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
//     const exportedAt = getExportTimestamp();

//     const rowsHtml = ledger
//       .map((r) => {
//         const rowClass =
//           r.type === "Barang Masuk (PO)"
//             ? "row-in"
//             : r.type === "Barang Keluar (SO)"
//             ? "row-out"
//             : "row-adj";

//         return `<tr class="${rowClass}">
//           <td class="center">${formatDateDMY(r.date)}</td>
//           <td class="center" style="font-weight:bold;">${escapeHtml(r.ref)}</td>
//           <td>
//             <b>${escapeHtml(r.type)}</b><br />
//             <span style="font-size:10px;color:#555;">${escapeHtml(r.contact)}</span>
//           </td>
//           <td class="center" style="font-weight:bold;color:#059669;">${
//             r.qty_in > 0 ? `+${r.qty_in}` : "-"
//           }</td>
//           <td class="center" style="font-weight:bold;color:#e11d48;">${
//             r.qty_out > 0 ? `-${r.qty_out}` : "-"
//           }</td>
//           <td class="center" style="font-weight:bold;font-size:13px;color:#1e40af;">${
//             r.balance
//           }</td>
//           <td class="right">${r.price > 0 ? formatRp(r.price) : "-"}</td>
//         </tr>`;
//       })
//       .join("");

//     const html = `<!DOCTYPE html>
// <html lang="${locale}">
// <head>
//   <meta charset="UTF-8" />
//   <title>Kartu Stok - ${escapeHtml(product.sku)}</title>
//   <style>
//     @page { size: A4 portrait; margin: 15mm; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 12px; color: #222; background: #fff; margin: 0; padding: 16px; }
//     .header { border-bottom: 2px solid #1e40af; padding-bottom: 10px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; }
//     .company-name { font-size: 20px; font-weight: bold; font-family: 'Arial Black', sans-serif; color: #1e40af; }
//     .doc-title { font-size: 18px; font-weight: bold; color: #222; text-align: right; }
//     .info-grid { display: flex; justify-content: space-between; margin-bottom: 20px; background-color: #f8fafc; padding: 10px 15px; border: 1px solid #e2e8f0; }
//     table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
//     th, td { border: 1px solid #cbd5e1; padding: 8px 10px; }
//     th { background-color: #1e40af; color: #fff; text-align: center; font-size: 11px; text-transform: uppercase; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .row-in { background-color: #ecfdf5; }
//     .row-out { background-color: #fff1f2; }
//     .row-adj { background-color: #f8fafc; }
//     @media print { .no-print { display: none; } body { padding: 0; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="margin-bottom:20px;padding:10px 15px;cursor:pointer;background:#1e40af;color:#fff;border:none;border-radius:4px;font-weight:bold;">🖨️ ${escapeHtml(
//     t("productDetail.printPdf")
//   )}</button>
//   <div class="header">
//     <div><div class="company-name">PT. MEKATATA PERKASA MAKMUR</div></div>
//     <div class="doc-title">${escapeHtml(reportTitle)}</div>
//   </div>
//   <div class="info-grid">
//     <div>
//       <p style="margin:0;font-size:13px;">Nama Barang: <b style="font-size:16px;">${escapeHtml(
//         product.name
//       )}</b></p>
//       <p style="margin:3px 0 0 0;">SKU: <b>${escapeHtml(
//         product.sku
//       )}</b> | ${escapeHtml(t("productDetail.categoryLabel"))} <b>${escapeHtml(
//       product.category || "-"
//     )}</b></p>
//     </div>
//     <div style="text-align:right;">
//       <p style="margin:0;">Waktu Cetak:</p>
//       <p style="margin:2px 0 0 0;font-weight:bold;">${escapeHtml(exportedAt)}</p>
//     </div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:10%;">Tanggal</th>
//         <th style="width:15%;">No. Dokumen</th>
//         <th style="width:25%;">Keterangan / Relasi</th>
//         <th style="width:10%;">Masuk</th>
//         <th style="width:10%;">Keluar</th>
//         <th style="width:10%;">Saldo Sisa</th>
//         <th style="width:20%;text-align:right;">Harga Ref. Satuan</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         '<tr><td colspan="7" class="center" style="padding:20px;">Belum ada pergerakan transaksi untuk produk ini.</td></tr>'
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;

//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER KARTU STOK & TOMBOL EKSPOR */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
//               <Box className="text-blue-600 w-6 h-6" />{" "}
//               {t("productDetail.titlePrefix")} {product.name}
//             </h1>
//             <p className="text-slate-500 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> |{" "}
//               {t("productDetail.categoryLabel")} {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         {/* TOMBOL EKSPOR BUKU BESAR BARANG */}
//         <div className="relative group z-20">
//           <button
//             type="button"
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//           >
//             <Printer className="w-4 h-4" /> {t("productDetail.exportBtn")}
//           </button>
//           <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//             <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//               {t("productDetail.selectFormat")}
//             </div>
//             <button
//               type="button"
//               onClick={handlePrintLedger}
//               className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border-b transition-colors flex items-center gap-2"
//             >
//               <FileText className="w-4 h-4 text-indigo-500" />{" "}
//               {t("productDetail.printPdf")}
//             </button>
//             <button
//               type="button"
//               onClick={handleExportCsv}
//               className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center gap-2"
//             >
//               <Download className="w-4 h-4 text-emerald-500" />{" "}
//               {t("productDetail.downloadCsv")}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* KARTU RINGKASAN METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             {t("productDetail.totalStock")}
//           </p>
//           <h3
//             className={`text-2xl font-black ${
//               totalStock <= 0 ? "text-red-500" : "text-emerald-600"
//             }`}
//           >
//             {totalStock}{" "}
//             <span className="text-sm font-medium text-slate-400">
//               {product.unit}
//             </span>
//           </h3>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-orange-500">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             {t("productDetail.hppLabel")}
//           </p>
//           <h3 className="text-xl font-bold text-orange-600">
//             {formatRp(product.hpp)}
//           </h3>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             {t("productDetail.sellPriceLabel")}
//           </p>
//           <h3 className="text-xl font-bold text-slate-700">
//             {formatRp(product.sell_price)}
//           </h3>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             {t("productDetail.buyPriceLabel")}
//           </p>
//           <h3 className="text-xl font-bold text-slate-700">
//             {formatRp(product.buy_price)}
//           </h3>
//         </div>
//       </div>

//       {/* GRID 3 KOLOM */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* PANEL KIRI: LOKASI GUDANG */}
//         <div className="lg:col-span-1 space-y-6">
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <MapPin className="w-4 h-4" />{" "}
//               {t("productDetail.warehouseMapTitle")}
//             </div>
//             <div className="p-0">
//               {stocks.length > 0 ? (
//                 stocks.map((st) => (
//                   <div
//                     key={st.id}
//                     className="flex justify-between items-center p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <span className="font-bold text-slate-700 text-sm">
//                       {st.warehouse_name || t("productDetail.mainWarehouse")}
//                     </span>
//                     <span className="font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded text-xs">
//                       {st.quantity} {product.unit}
//                     </span>
//                   </div>
//                 ))
//               ) : (
//                 <div className="p-8 text-center text-slate-500 text-sm">
//                   {t("productDetail.noWarehouseStock")}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* PANEL KANAN: RIWAYAT BUKU BESAR BARANG */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* RIWAYAT PENJUALAN (KELUAR) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-indigo-100 bg-indigo-50 font-bold text-indigo-800 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <ShoppingBag className="w-4 h-4" />{" "}
//               {t("productDetail.salesHistoryTitle")}
//             </div>
//             <div className="overflow-x-auto max-h-64 custom-scrollbar">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white sticky top-0 shadow-sm">
//                   <tr>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colDate")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colCustomer")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-center">
//                       {t("productDetail.colQtyOut")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-right">
//                       {t("productDetail.colUnitPrice")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {saleHistory.length > 0 ? (
//                     saleHistory.map((sh) => (
//                       <tr
//                         key={sh.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700">
//                           {formatDateDMY(sh.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-700">
//                           {sh.contact_name}
//                           <span className="block text-[10px] text-slate-400 font-mono font-normal">
//                             {sh.reference_no}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-indigo-600 text-lg">
//                           {sh.quantity}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700">
//                           {formatRp(sh.price)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500"
//                       >
//                         {t("productDetail.emptySales")}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* RIWAYAT PEMBELIAN (MASUK) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-orange-100 bg-orange-50 font-bold text-orange-800 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <ShoppingCart className="w-4 h-4" />{" "}
//               {t("productDetail.purchaseHistoryTitle")}
//             </div>
//             <div className="overflow-x-auto max-h-64 custom-scrollbar">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white sticky top-0 shadow-sm">
//                   <tr>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colDate")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colSupplier")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-center">
//                       {t("productDetail.colQtyIn")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-right">
//                       {t("productDetail.colBuyPrice")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {purchaseHistory.length > 0 ? (
//                     purchaseHistory.map((ph) => (
//                       <tr
//                         key={ph.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700">
//                           {formatDateDMY(ph.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-700">
//                           {ph.contact_name}
//                           <span className="block text-[10px] text-slate-400 font-mono font-normal">
//                             {ph.reference_no}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-orange-600 text-lg">
//                           {ph.quantity}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700">
//                           {formatRp(ph.price)}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500"
//                       >
//                         {t("productDetail.emptyPurchases")}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* RIWAYAT PENYESUAIAN STOK (STOCK OPNAME) */}
//           <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//             <div className="p-4 border-b border-teal-100 bg-teal-50 font-bold text-teal-800 flex items-center gap-2 text-sm uppercase tracking-wide">
//               <Settings className="w-4 h-4" />{" "}
//               {t("productDetail.adjustmentHistoryTitle")}
//             </div>
//             <div className="overflow-x-auto max-h-64 custom-scrollbar">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white sticky top-0 shadow-sm">
//                   <tr>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colDate")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colWarehouse")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500 text-center">
//                       {t("productDetail.colMutation")}
//                     </th>
//                     <th className="p-3 border-b text-slate-500">
//                       {t("productDetail.colReason")}
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {adjustments.length > 0 ? (
//                     adjustments.map((adj) => (
//                       <tr
//                         key={adj.id}
//                         className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700">
//                           {formatDateDMY(adj.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-700">
//                           {adj.warehouse_name || "-"}
//                         </td>
//                         <td
//                           className={`p-3 text-center font-black text-lg ${
//                             adj.type === "Penambahan"
//                               ? "text-teal-600"
//                               : "text-red-600"
//                           }`}
//                         >
//                           {adj.type === "Penambahan" ? "+" : "-"}
//                           {adj.quantity}
//                         </td>
//                         <td className="p-3 text-xs text-slate-600 italic">
//                           {adj.reason}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500"
//                       >
//                         {t("productDetail.emptyAdjustments")}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // src/pages/products/ProductDetailPage.tsx
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   MapPin,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductDetail = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   total_stock: number;
//   hpp: number;
//   sell_price: number;
//   buy_price: number;
// };

// type StockRow = {
//   id: number;
//   quantity: number;
//   warehouse?: { name: string };
// };

// type HistorySaleItem = {
//   id: number;
//   quantity: number;
//   price: number;
//   sale?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type HistoryPurchaseItem = {
//   id: number;
//   quantity: number;
//   price: number;
//   purchase?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   type: string;
//   quantity: number;
//   reason?: string;
//   warehouse?: { name: string };
// };

// type LedgerPrintPayload = {
//   product: ProductDetail;
//   reportTitle: string;
//   dateExport: string;
//   history: {
//     date: string;
//     type: string;
//     ref: string;
//     contact: string;
//     qty_in: number;
//     qty_out: number;
//     balance: number;
//     price: number;
//   }[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();

//   const [product, setProduct] = useState<ProductDetail | null>(null);
//   const [stocks, setStocks] = useState<StockRow[]>([]);
//   const [saleHistory, setSaleHistory] = useState<HistorySaleItem[]>([]);
//   const [purchaseHistory, setPurchaseHistory] = useState<HistoryPurchaseItem[]>(
//     []
//   );
//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");

//   // Print Preview Kartu Stok (pengganti print_ledger.blade.php)
//   const [ledgerPrint, setLedgerPrint] = useState<LedgerPrintPayload | null>(
//     null
//   );

//   useEffect(() => {
//     if (!id) return;
//     setLoading(true);
//     api
//       .get(`/products/${id}`)
//       .then((res) => {
//         const d = res.data?.data;
//         setProduct(d?.product ?? null);
//         setStocks(d?.stocks ?? []);
//         setSaleHistory(d?.saleHistory ?? []);
//         setPurchaseHistory(d?.purchaseHistory ?? []);
//         setAdjustments(d?.adjustments ?? []);
//       })
//       .catch((err) => {
//         setErrorMsg(extractApiError(err, "Gagal memuat detail kartu stok."));
//       })
//       .finally(() => setLoading(false));
//   }, [id]);

//   const handleExportLedger = async (format: "csv" | "pdf") => {
//     if (!id || !product) return;
//     try {
//       if (format === "csv") {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kartu_Stok_${product.sku}.csv`;
//         a.click();
//       } else {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "json" },
//         });
//         if (res.data?.data) {
//           setLedgerPrint(res.data.data);
//         }
//       }
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor kartu stok."));
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-lg w-80" />
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="lg:col-span-2 space-y-6">
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border text-center space-y-3">
//         <p className="text-red-600 font-bold">
//           {errorMsg || "Produk tidak ditemukan."}
//         </p>
//         <Link
//           to="/produk"
//           className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
//         >
//           <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Produk
//         </Link>
//       </div>
//     );
//   }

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

//       {/* HEADER KARTU STOK */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4 print:hidden">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//               <Box className="text-blue-600 dark:text-blue-400 w-6 h-6" /> Detail
//               Kartu Stok: {product.name}
//             </h1>
//             <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> |
//               Kategori: {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         {/* DROPDOWN EKSPOR KARTU STOK */}
//         <div className="relative group z-20">
//           <button
//             type="button"
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
//           >
//             <Printer className="w-4 h-4" /> Ekspor Kartu Stok
//           </button>
//           <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b dark:border-slate-700 font-bold text-xs text-slate-400 uppercase">
//                 Pilih Format Cetak
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportLedger("pdf")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold hover:bg-indigo-50 dark:hover:bg-indigo-900/30 border-b dark:border-slate-700 flex items-center gap-2"
//               >
//                 <FileText className="w-4 h-4 text-indigo-500" /> Cetak Dokumen
//                 (PDF)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportLedger("csv")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold hover:bg-emerald-50 dark:hover:bg-emerald-900/30 flex items-center gap-2"
//               >
//                 <Download className="w-4 h-4 text-emerald-500" /> Unduh Excel
//                 (CSV)
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* KARTU METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:hidden">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             Total Stok Beredar
//           </p>
//           <h3
//             className={`text-2xl font-black ${
//               product.total_stock <= 0 ? "text-red-500" : "text-emerald-600"
//             }`}
//           >
//             {product.total_stock}{" "}
//             <span className="text-sm font-medium text-slate-400">
//               {product.unit}
//             </span>
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-orange-500">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             HPP (Moving Average)
//           </p>
//           <h3 className="text-xl font-bold text-orange-600">
//             {formatRp(product.hpp)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             Harga Jual Acuan
//           </p>
//           <h3 className="text-xl font-bold">{formatRp(product.sell_price)}</h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
//           <p className="text-xs text-slate-500 font-bold uppercase mb-1">
//             Harga Beli Akhir
//           </p>
//           <h3 className="text-xl font-bold">{formatRp(product.buy_price)}</h3>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:hidden">
//         {/* PANEL KIRI: PETA GUDANG */}
//         <div className="lg:col-span-1">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//             <div className="p-4 border-b bg-slate-50 dark:bg-slate-700/50 font-bold flex items-center gap-2 text-sm uppercase">
//               <MapPin className="w-4 h-4" /> Peta Lokasi Gudang
//             </div>
//             {stocks.length === 0 ? (
//               <div className="p-8 text-center text-slate-500 text-sm">
//                 Belum ada alokasi stok di gudang manapun.
//               </div>
//             ) : (
//               stocks.map((st) => (
//                 <div
//                   key={st.id}
//                   className="flex justify-between items-center p-4 border-b dark:border-slate-700"
//                 >
//                   <span className="font-bold text-sm">
//                     {st.warehouse?.name || "Gudang Utama"}
//                   </span>
//                   <span className="font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded text-xs">
//                     {st.quantity} {product.unit}
//                   </span>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* PANEL KANAN: 3 RIWAYAT MUTASI */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* PENJUALAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//             <div className="p-4 border-b bg-indigo-50 dark:bg-indigo-900/20 font-bold text-indigo-800 dark:text-indigo-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang
//               Keluar)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b dark:border-slate-700 text-slate-500">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Customer (Pelanggan)</th>
//                     <th className="p-3 text-center">Qty Keluar</th>
//                     <th className="p-3 text-right">Harga Satuan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {saleHistory.length === 0 ? (
//                     <tr>
//                       <td colSpan={4} className="p-6 text-center text-slate-500">
//                         Belum ada riwayat penjualan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     saleHistory.map((sh) => (
//                       <tr
//                         key={sh.id}
//                         className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <td className="p-3">{formatDate(sh.sale?.date)}</td>
//                         <td className="p-3 font-bold">
//                           {sh.sale?.contact?.name || "-"}
//                           <span className="block text-[10px] text-slate-400 font-mono">
//                             {sh.sale?.reference_no || `SO #${sh.sale?.id}`}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-indigo-600 text-lg">
//                           {sh.quantity}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {formatRp(sh.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* PEMBELIAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//             <div className="p-4 border-b bg-orange-50 dark:bg-orange-900/20 font-bold text-orange-800 dark:text-orange-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang
//               Masuk)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b dark:border-slate-700 text-slate-500">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Supplier (Pemasok)</th>
//                     <th className="p-3 text-center">Qty Masuk</th>
//                     <th className="p-3 text-right">Harga Beli</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {purchaseHistory.length === 0 ? (
//                     <tr>
//                       <td colSpan={4} className="p-6 text-center text-slate-500">
//                         Belum ada riwayat kulakan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     purchaseHistory.map((ph) => (
//                       <tr
//                         key={ph.id}
//                         className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <td className="p-3">{formatDate(ph.purchase?.date)}</td>
//                         <td className="p-3 font-bold">
//                           {ph.purchase?.contact?.name || "-"}
//                           <span className="block text-[10px] text-slate-400 font-mono">
//                             {ph.purchase?.reference_no ||
//                               `PO #${ph.purchase?.id}`}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-orange-600 text-lg">
//                           {ph.quantity}
//                         </td>
//                         <td className="p-3 text-right font-semibold">
//                           {formatRp(ph.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* STOCK OPNAME */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
//             <div className="p-4 border-b bg-teal-50 dark:bg-teal-900/20 font-bold text-teal-800 dark:text-teal-400 flex items-center gap-2 text-sm uppercase">
//               <Settings className="w-4 h-4" /> Histori Stock Opname
//               (Penyesuaian)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b dark:border-slate-700 text-slate-500">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Gudang Tempat Mutasi</th>
//                     <th className="p-3 text-center">Mutasi</th>
//                     <th className="p-3">Catatan / Alasan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {adjustments.length === 0 ? (
//                     <tr>
//                       <td colSpan={4} className="p-6 text-center text-slate-500">
//                         Belum ada riwayat penyesuaian stok.
//                       </td>
//                     </tr>
//                   ) : (
//                     adjustments.map((adj) => (
//                       <tr
//                         key={adj.id}
//                         className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                       >
//                         <td className="p-3">{formatDate(adj.date)}</td>
//                         <td className="p-3 font-bold">
//                           {adj.warehouse?.name || "-"}
//                         </td>
//                         <td
//                           className={`p-3 text-center font-black text-lg ${
//                             adj.type === "Penambahan"
//                               ? "text-teal-600"
//                               : "text-red-600"
//                           }`}
//                         >
//                           {adj.type === "Penambahan" ? "+" : "-"}
//                           {adj.quantity}
//                         </td>
//                         <td className="p-3 text-xs text-slate-500 italic">
//                           {adj.reason || "-"}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* PRINT PREVIEW KARTU STOK / BIN CARD (Pengganti print_ledger.blade.php) */}
//       {ledgerPrint && (
//         <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0">
//           <div className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none">
//             <div className="flex justify-between items-center px-6 py-4 bg-blue-900 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 {ledgerPrint.reportTitle}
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
//                   onClick={() => setLedgerPrint(null)}
//                   className="bg-blue-800 hover:bg-blue-700 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-8 text-black text-xs font-sans">
//               <div className="border-b-2 border-blue-800 pb-3 mb-5 flex justify-between items-end">
//                 <div className="text-xl font-black text-blue-800">
//                   PT. BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-base font-bold text-right">
//                   {ledgerPrint.reportTitle}
//                 </div>
//               </div>

//               <div className="flex justify-between bg-slate-50 p-3 border border-slate-200 mb-5">
//                 <div>
//                   <p>
//                     Nama Barang:{" "}
//                     <b className="text-sm">{ledgerPrint.product.name}</b>
//                   </p>
//                   <p className="mt-1">
//                     SKU: <b>{ledgerPrint.product.sku}</b> | Kategori:{" "}
//                     <b>{ledgerPrint.product.category || "-"}</b>
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p>Waktu Cetak:</p>
//                   <p className="font-bold mt-0.5">{ledgerPrint.dateExport}</p>
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-300">
//                 <thead className="bg-blue-800 text-white uppercase text-[11px]">
//                   <tr>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       No. Dokumen
//                     </th>
//                     <th className="border border-slate-300 p-2 text-left">
//                       Keterangan / Relasi
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Masuk
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Keluar
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Saldo Sisa
//                     </th>
//                     <th className="border border-slate-300 p-2 text-right">
//                       Harga Ref. Satuan
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {ledgerPrint.history.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7}
//                         className="border border-slate-300 p-5 text-center"
//                       >
//                         Belum ada pergerakan transaksi untuk produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     ledgerPrint.history.map((row, i) => {
//                       const rowBg =
//                         row.type === "Barang Masuk (PO)"
//                           ? "bg-emerald-50"
//                           : row.type === "Barang Keluar (SO)"
//                           ? "bg-rose-50"
//                           : "bg-slate-50";
//                       return (
//                         <tr key={i} className={rowBg}>
//                           <td className="border border-slate-300 p-2 text-center">
//                             {formatDate(row.date)}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold">
//                             {row.ref}
//                           </td>
//                           <td className="border border-slate-300 p-2">
//                             <b>{row.type}</b>
//                             <span className="block text-[10px] text-slate-600">
//                               {row.contact}
//                             </span>
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold text-emerald-700">
//                             {row.qty_in > 0 ? `+${row.qty_in}` : "-"}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold text-rose-700">
//                             {row.qty_out > 0 ? `-${row.qty_out}` : "-"}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-black text-blue-800">
//                             {row.balance}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-right">
//                             {row.price > 0 ? formatRp(row.price) : "-"}
//                           </td>
//                         </tr>
//                       );
//                     })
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

// // src/pages/ProductDetailPage.tsx
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   MapPin,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";

// type ProductDetail = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   total_stock: number;
//   hpp: number;
//   sell_price: number;
//   buy_price: number;
// };

// type StockRow = {
//   id: number;
//   quantity: number | string;
//   warehouse?: { id?: number; code?: string; name: string };
// };

// type HistorySaleItem = {
//   id: number;
//   quantity: number | string;
//   price: number | string;
//   date?: string;
//   reference_no?: string | null;
//   contact_name?: string;
//   sale?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type HistoryPurchaseItem = {
//   id: number;
//   quantity: number | string;
//   price: number | string;
//   date?: string;
//   reference_no?: string | null;
//   contact_name?: string;
//   purchase?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   type: string;
//   quantity: number | string;
//   reason?: string | null;
//   warehouse_name?: string;
//   warehouse?: { name: string };
// };

// type LedgerPrintPayload = {
//   product: ProductDetail;
//   reportTitle: string;
//   dateExport: string;
//   history: {
//     date: string;
//     type: string;
//     ref: string;
//     contact: string;
//     qty_in: number;
//     qty_out: number;
//     balance: number;
//     price: number;
//   }[];
// };

// const formatRp = (val: number | string | null | undefined) =>
//   `Rp ${Math.round(Number(val ?? 0)).toLocaleString("id-ID")}`;

// const formatNum = (val: number | string | null | undefined) =>
//   Number(val ?? 0).toLocaleString("id-ID");

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const toArray = <T,>(val: unknown): T[] => {
//   if (Array.isArray(val)) return val as T[];
//   if (val && typeof val === "object") return Object.values(val) as T[];
//   return [];
// };

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();

//   const [product, setProduct] = useState<ProductDetail | null>(null);
//   const [stocks, setStocks] = useState<StockRow[]>([]);
//   const [saleHistory, setSaleHistory] = useState<HistorySaleItem[]>([]);
//   const [purchaseHistory, setPurchaseHistory] = useState<HistoryPurchaseItem[]>(
//     []
//   );
//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");

//   // Print Preview Kartu Stok (Pengganti print_ledger.blade.php)
//   const [ledgerPrint, setLedgerPrint] = useState<LedgerPrintPayload | null>(
//     null
//   );

//   useEffect(() => {
//     if (!id) return;
//     setLoading(true);
//     setErrorMsg("");

//     api
//       .get(`/products/${id}`)
//       .then((res) => {
//         const root = res.data?.data ?? res.data ?? {};
//         const rawProd = root.product ?? (root.sku ? root : null);

//         if (rawProd) {
//           setProduct({
//             id: Number(rawProd.id),
//             sku: String(rawProd.sku ?? ""),
//             name: String(rawProd.name ?? ""),
//             category: rawProd.category ?? null,
//             unit: rawProd.unit ?? null,
//             total_stock: Number(rawProd.total_stock ?? rawProd.stock ?? 0),
//             hpp: Number(rawProd.hpp ?? 0),
//             sell_price: Number(rawProd.sell_price ?? 0),
//             buy_price: Number(rawProd.buy_price ?? 0),
//           });
//         } else {
//           setProduct(null);
//         }

//         setStocks(
//           toArray<StockRow>(
//             root.stocks ?? root.product_stocks ?? rawProd?.stocks
//           )
//         );
//         setSaleHistory(
//           toArray<HistorySaleItem>(
//             root.sale_history ??
//               root.saleHistory ??
//               root.sales ??
//               root.sale_items ??
//               rawProd?.sale_items
//           )
//         );
//         setPurchaseHistory(
//           toArray<HistoryPurchaseItem>(
//             root.purchase_history ??
//               root.purchaseHistory ??
//               root.purchases ??
//               root.purchase_items ??
//               rawProd?.purchase_items
//           )
//         );
//         setAdjustments(
//           toArray<AdjustmentRow>(
//             root.adjustments ??
//               root.stock_adjustments ??
//               root.stockAdjustments ??
//               root.adjustment_history ??
//               rawProd?.stock_adjustments
//           )
//         );
//       })
//       .catch((err) => {
//         setErrorMsg(extractApiError(err, "Gagal memuat detail kartu stok."));
//       })
//       .finally(() => setLoading(false));
//   }, [id]);

//   const handleExportLedger = async (format: "csv" | "pdf") => {
//     if (!id || !product) return;
//     setErrorMsg("");
//     try {
//       if (format === "csv") {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kartu_Stok_${product.sku}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "json" },
//         });
//         const d = res.data?.data ?? res.data;
//         if (d) {
//           setLedgerPrint({
//             product: d.product ?? product,
//             reportTitle: d.reportTitle ?? d.report_title ?? "KARTU STOK (BIN CARD)",
//             dateExport:
//               d.dateExport ??
//               d.date_export ??
//               new Date().toLocaleString("id-ID"),
//             history: toArray(d.history),
//           });
//         }
//       }
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor kartu stok."));
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
//           <div className="flex items-center gap-4">
//             <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="space-y-2">
//               <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
//               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//             </div>
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-44" />
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="lg:col-span-2 space-y-6">
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-3">
//         <p className="text-red-600 dark:text-red-400 font-bold">
//           {errorMsg || "Produk tidak ditemukan."}
//         </p>
//         <Link
//           to="/produk"
//           className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline"
//         >
//           <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Produk
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center print:hidden">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER KARTU STOK */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4 print:hidden">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//               <Box className="text-blue-600 dark:text-blue-400 w-6 h-6" /> Detail
//               Kartu Stok: {product.name}
//             </h1>
//             <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> |
//               Kategori: {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         {/* DROPDOWN EKSPOR KARTU STOK */}
//         <div className="relative group z-20">
//           <button
//             type="button"
//             className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Ekspor Kartu Stok
//           </button>
//           <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                 Pilih Format Cetak
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportLedger("pdf")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2 transition-colors"
//               >
//                 <FileText className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />{" "}
//                 Cetak Dokumen (PDF)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportLedger("csv")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 flex items-center gap-2 transition-colors"
//               >
//                 <Download className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />{" "}
//                 Unduh Excel (CSV)
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* KARTU METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:hidden">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Total Stok Beredar
//           </p>
//           <h3
//             className={`text-2xl font-black ${
//               product.total_stock <= 0
//                 ? "text-red-500 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {formatNum(product.total_stock)}{" "}
//             <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
//               {product.unit || "Unit"}
//             </span>
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-orange-500 dark:border-l-orange-400 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             HPP (Moving Average)
//           </p>
//           <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
//             {formatRp(product.hpp)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Harga Jual Acuan
//           </p>
//           <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//             {formatRp(product.sell_price)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Harga Beli Akhir
//           </p>
//           <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//             {formatRp(product.buy_price)}
//           </h3>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:hidden">
//         {/* PANEL KIRI: PETA GUDANG */}
//         <div className="lg:col-span-1">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm uppercase">
//               <MapPin className="w-4 h-4" /> Peta Lokasi Gudang
//             </div>
//             {stocks.length === 0 ? (
//               <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
//                 Belum ada alokasi stok di gudang manapun.
//               </div>
//             ) : (
//               stocks.map((st) => (
//                 <div
//                   key={st.id}
//                   className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-700 last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <span className="font-bold text-sm text-slate-700 dark:text-slate-200">
//                     {st.warehouse?.name || "Gudang Utama"}
//                   </span>
//                   <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/40 px-2.5 py-1 rounded text-xs">
//                     {formatNum(st.quantity)} {product.unit || "Unit"}
//                   </span>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* PANEL KANAN: 3 RIWAYAT MUTASI */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* HISTORI PENJUALAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-indigo-100 dark:border-indigo-900/30 bg-indigo-50 dark:bg-indigo-900/20 font-bold text-indigo-800 dark:text-indigo-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang
//               Keluar)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Customer (Pelanggan)</th>
//                     <th className="p-3 text-center">Qty Keluar</th>
//                     <th className="p-3 text-right">Harga Satuan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {saleHistory.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat penjualan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     saleHistory.map((sh) => (
//                       <tr
//                         key={sh.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(sh.sale?.date ?? sh.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {sh.sale?.contact?.name || sh.contact_name || "-"}
//                           <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
//                             {sh.sale?.reference_no ||
//                               sh.reference_no ||
//                               (sh.sale?.id ? `SO #${sh.sale.id}` : "-")}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-indigo-600 dark:text-indigo-400 text-lg">
//                           {formatNum(sh.quantity)}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                           {formatRp(sh.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* HISTORI PEMBELIAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-orange-100 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/20 font-bold text-orange-800 dark:text-orange-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang
//               Masuk)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Supplier (Pemasok)</th>
//                     <th className="p-3 text-center">Qty Masuk</th>
//                     <th className="p-3 text-right">Harga Beli</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {purchaseHistory.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat kulakan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     purchaseHistory.map((ph) => (
//                       <tr
//                         key={ph.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(ph.purchase?.date ?? ph.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {ph.purchase?.contact?.name || ph.contact_name || "-"}
//                           <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
//                             {ph.purchase?.reference_no ||
//                               ph.reference_no ||
//                               (ph.purchase?.id ? `PO #${ph.purchase.id}` : "-")}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-orange-600 dark:text-orange-400 text-lg">
//                           {formatNum(ph.quantity)}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                           {formatRp(ph.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* HISTORI STOCK OPNAME */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-teal-100 dark:border-teal-900/30 bg-teal-50 dark:bg-teal-900/20 font-bold text-teal-800 dark:text-teal-400 flex items-center gap-2 text-sm uppercase">
//               <Settings className="w-4 h-4" /> Histori Stock Opname
//               (Penyesuaian)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Gudang Tempat Mutasi</th>
//                     <th className="p-3 text-center">Mutasi</th>
//                     <th className="p-3">Catatan / Alasan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {adjustments.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat penyesuaian stok.
//                       </td>
//                     </tr>
//                   ) : (
//                     adjustments.map((adj) => (
//                       <tr
//                         key={adj.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(adj.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {adj.warehouse?.name || adj.warehouse_name || "-"}
//                         </td>
//                         <td
//                           className={`p-3 text-center font-black text-lg ${
//                             adj.type === "Penambahan"
//                               ? "text-teal-600 dark:text-teal-400"
//                               : "text-red-600 dark:text-red-400"
//                           }`}
//                         >
//                           {adj.type === "Penambahan" ? "+" : "-"}
//                           {formatNum(adj.quantity)}
//                         </td>
//                         <td className="p-3 text-xs text-slate-500 dark:text-slate-400 italic">
//                           {adj.reason || "-"}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* PRINT PREVIEW KARTU STOK / BIN CARD (Tetap putih bersih untuk kertas cetak) */}
//       {ledgerPrint && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setLedgerPrint(null)}
//         >
//           <div
//             className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center px-6 py-4 bg-blue-900 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 {ledgerPrint.reportTitle}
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
//                   onClick={() => setLedgerPrint(null)}
//                   className="bg-blue-800 hover:bg-blue-700 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-8 text-black text-xs font-sans">
//               <div className="border-b-2 border-blue-800 pb-3 mb-5 flex justify-between items-end">
//                 <div className="text-xl font-black text-blue-800">
//                   PT. BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-base font-bold text-right">
//                   {ledgerPrint.reportTitle}
//                 </div>
//               </div>

//               <div className="flex justify-between bg-slate-50 p-3 border border-slate-200 mb-5">
//                 <div>
//                   <p>
//                     Nama Barang:{" "}
//                     <b className="text-sm">{ledgerPrint.product.name}</b>
//                   </p>
//                   <p className="mt-1">
//                     SKU: <b>{ledgerPrint.product.sku}</b> | Kategori:{" "}
//                     <b>{ledgerPrint.product.category || "-"}</b>
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p>Waktu Cetak:</p>
//                   <p className="font-bold mt-0.5">{ledgerPrint.dateExport}</p>
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-300">
//                 <thead className="bg-blue-800 text-white uppercase text-[11px]">
//                   <tr>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       No. Dokumen
//                     </th>
//                     <th className="border border-slate-300 p-2 text-left">
//                       Keterangan / Relasi
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Masuk
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Keluar
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Saldo Sisa
//                     </th>
//                     <th className="border border-slate-300 p-2 text-right">
//                       Harga Ref. Satuan
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {ledgerPrint.history.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7}
//                         className="border border-slate-300 p-5 text-center"
//                       >
//                         Belum ada pergerakan transaksi untuk produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     ledgerPrint.history.map((row, i) => {
//                       const rowBg =
//                         row.type === "Barang Masuk (PO)"
//                           ? "bg-emerald-50"
//                           : row.type === "Barang Keluar (SO)"
//                           ? "bg-rose-50"
//                           : "bg-slate-50";
//                       return (
//                         <tr key={i} className={rowBg}>
//                           <td className="border border-slate-300 p-2 text-center">
//                             {formatDate(row.date)}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold">
//                             {row.ref}
//                           </td>
//                           <td className="border border-slate-300 p-2">
//                             <b>{row.type}</b>
//                             <span className="block text-[10px] text-slate-600">
//                               {row.contact}
//                             </span>
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold text-emerald-700">
//                             {row.qty_in > 0 ? `+${formatNum(row.qty_in)}` : "-"}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold text-rose-700">
//                             {row.qty_out > 0
//                               ? `-${formatNum(row.qty_out)}`
//                               : "-"}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-black text-blue-800">
//                             {formatNum(row.balance)}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-right">
//                             {row.price > 0 ? formatRp(row.price) : "-"}
//                           </td>
//                         </tr>
//                       );
//                     })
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

// // src/pages/ProductDetailPage.tsx
// import { useEffect, useState, useCallback } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   MapPin,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";

// type ProductDetail = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   total_stock: number;
//   hpp: number;
//   sell_price: number;
//   buy_price: number;
// };

// type StockRow = {
//   id: number;
//   quantity: number | string;
//   warehouse?: { id?: number; code?: string; name: string };
// };

// type HistorySaleItem = {
//   id: number;
//   quantity: number | string;
//   price: number | string;
//   date?: string;
//   reference_no?: string | null;
//   contact_name?: string;
//   sale?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type HistoryPurchaseItem = {
//   id: number;
//   quantity: number | string;
//   price: number | string;
//   date?: string;
//   reference_no?: string | null;
//   contact_name?: string;
//   purchase?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   type: string;
//   quantity: number | string;
//   reason?: string | null;
//   warehouse_name?: string;
//   warehouse?: { name: string };
// };

// type LedgerPrintPayload = {
//   product: ProductDetail;
//   reportTitle: string;
//   dateExport: string;
//   history: {
//     date: string;
//     type: string;
//     ref: string;
//     contact: string;
//     qty_in: number;
//     qty_out: number;
//     balance: number;
//     price: number;
//   }[];
// };

// type ProductDetailCache = {
//   product: ProductDetail;
//   stocks: StockRow[];
//   saleHistory: HistorySaleItem[];
//   purchaseHistory: HistoryPurchaseItem[];
//   adjustments: AdjustmentRow[];
// };

// const detailCacheKey = (id: string) => `bmp_product_detail_v1_${id}`;

// const formatRp = (val: number | string | null | undefined) =>
//   `Rp ${Math.round(Number(val ?? 0)).toLocaleString("id-ID")}`;

// const formatNum = (val: number | string | null | undefined) =>
//   Number(val ?? 0).toLocaleString("id-ID");

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const toArray = <T,>(val: unknown): T[] => {
//   if (Array.isArray(val)) return val as T[];
//   if (val && typeof val === "object") return Object.values(val) as T[];
//   return [];
// };

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();

//   const initialCache = id
//     ? readSwrCache<ProductDetailCache>(detailCacheKey(id))
//     : null;

//   const [product, setProduct] = useState<ProductDetail | null>(
//     () => initialCache?.product ?? null
//   );
//   const [stocks, setStocks] = useState<StockRow[]>(
//     () => initialCache?.stocks ?? []
//   );
//   const [saleHistory, setSaleHistory] = useState<HistorySaleItem[]>(
//     () => initialCache?.saleHistory ?? []
//   );
//   const [purchaseHistory, setPurchaseHistory] = useState<HistoryPurchaseItem[]>(
//     () => initialCache?.purchaseHistory ?? []
//   );
//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>(
//     () => initialCache?.adjustments ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//   const [errorMsg, setErrorMsg] = useState("");

//   // Print Preview Kartu Stok
//   const [ledgerPrint, setLedgerPrint] = useState<LedgerPrintPayload | null>(
//     null
//   );

//   const fetchDetail = useCallback(
//     async (targetId: string, forceRefresh = false) => {
//       const key = detailCacheKey(targetId);
//       const cached = !forceRefresh
//         ? readSwrCache<ProductDetailCache>(key)
//         : null;

//       if (cached) {
//         setProduct(cached.product);
//         setStocks(cached.stocks);
//         setSaleHistory(cached.saleHistory);
//         setPurchaseHistory(cached.purchaseHistory);
//         setAdjustments(cached.adjustments);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");

//       try {
//         const res = await api.get(`/products/${targetId}`, {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const root = res.data?.data ?? res.data ?? {};
//         const rawProd = root.product ?? (root.sku ? root : null);

//         const normalizedProd: ProductDetail | null = rawProd
//           ? {
//               id: Number(rawProd.id),
//               sku: String(rawProd.sku ?? ""),
//               name: String(rawProd.name ?? ""),
//               category: rawProd.category ?? null,
//               unit: rawProd.unit ?? null,
//               total_stock: Number(rawProd.total_stock ?? rawProd.stock ?? 0),
//               hpp: Number(rawProd.hpp ?? 0),
//               sell_price: Number(rawProd.sell_price ?? 0),
//               buy_price: Number(rawProd.buy_price ?? 0),
//             }
//           : null;

//         const nextStocks = toArray<StockRow>(
//           root.stocks ?? root.product_stocks ?? rawProd?.stocks
//         );
//         const nextSales = toArray<HistorySaleItem>(
//           root.sale_history ??
//             root.saleHistory ??
//             root.sales ??
//             root.sale_items ??
//             rawProd?.sale_items
//         );
//         const nextPurchases = toArray<HistoryPurchaseItem>(
//           root.purchase_history ??
//             root.purchaseHistory ??
//             root.purchases ??
//             root.purchase_items ??
//             rawProd?.purchase_items
//         );
//         const nextAdjustments = toArray<AdjustmentRow>(
//           root.adjustments ??
//             root.stock_adjustments ??
//             root.stockAdjustments ??
//             root.adjustment_history ??
//             rawProd?.stock_adjustments
//         );

//         setProduct(normalizedProd);
//         setStocks(nextStocks);
//         setSaleHistory(nextSales);
//         setPurchaseHistory(nextPurchases);
//         setAdjustments(nextAdjustments);

//         if (normalizedProd) {
//           writeSwrCache<ProductDetailCache>(key, {
//             product: normalizedProd,
//             stocks: nextStocks,
//             saleHistory: nextSales,
//             purchaseHistory: nextPurchases,
//             adjustments: nextAdjustments,
//           });
//         }
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat detail kartu stok."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     if (!id) return;
//     fetchDetail(id, false);

//     const handleUpdated = () => fetchDetail(id, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [id, fetchDetail]);

//   const handleExportLedger = async (format: "csv" | "pdf") => {
//     if (!id || !product) return;
//     setErrorMsg("");
//     try {
//       if (format === "csv") {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kartu_Stok_${product.sku}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "json" },
//         });
//         const d = res.data?.data ?? res.data;
//         if (d) {
//           setLedgerPrint({
//             product: d.product ?? product,
//             reportTitle:
//               d.reportTitle ?? d.report_title ?? "KARTU STOK (BIN CARD)",
//             dateExport:
//               d.dateExport ??
//               d.date_export ??
//               new Date().toLocaleString("id-ID"),
//             history: toArray(d.history),
//           });
//         }
//       }
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor kartu stok."));
//     }
//   };

//   if (loading && !product) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
//           <div className="flex items-center gap-4">
//             <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="space-y-2">
//               <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
//               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//             </div>
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-44" />
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="lg:col-span-2 space-y-6">
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-3">
//         <p className="text-red-600 dark:text-red-400 font-bold">
//           {errorMsg || "Produk tidak ditemukan."}
//         </p>
//         <Link
//           to="/produk"
//           className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline"
//         >
//           <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Produk
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center print:hidden">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER KARTU STOK */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4 print:hidden">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//               <Box className="text-blue-600 dark:text-blue-400 w-6 h-6" /> Detail
//               Kartu Stok: {product.name}
//             </h1>
//             <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> |
//               Kategori: {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         {/* DROPDOWN EKSPOR KARTU STOK */}
//         <div className="relative group z-20">
//           <button
//             type="button"
//             className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//           >
//             <Printer className="w-4 h-4" /> Ekspor Kartu Stok
//           </button>
//           <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                 Pilih Format Cetak
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportLedger("pdf")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2 transition-colors"
//               >
//                 <FileText className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />{" "}
//                 Cetak Dokumen (PDF)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportLedger("csv")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 flex items-center gap-2 transition-colors"
//               >
//                 <Download className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />{" "}
//                 Unduh Excel (CSV)
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* KARTU METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:hidden">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Total Stok Beredar
//           </p>
//           <h3
//             className={`text-2xl font-black ${
//               product.total_stock <= 0
//                 ? "text-red-500 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {formatNum(product.total_stock)}{" "}
//             <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
//               {product.unit || "Unit"}
//             </span>
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-orange-500 dark:border-l-orange-400 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             HPP (Moving Average)
//           </p>
//           <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
//             {formatRp(product.hpp)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Harga Jual Acuan
//           </p>
//           <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//             {formatRp(product.sell_price)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Harga Beli Akhir
//           </p>
//           <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//             {formatRp(product.buy_price)}
//           </h3>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:hidden">
//         {/* PANEL KIRI: PETA GUDANG */}
//         <div className="lg:col-span-1">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm uppercase">
//               <MapPin className="w-4 h-4" /> Peta Lokasi Gudang
//             </div>
//             {stocks.length === 0 ? (
//               <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
//                 Belum ada alokasi stok di gudang manapun.
//               </div>
//             ) : (
//               stocks.map((st) => (
//                 <div
//                   key={st.id}
//                   className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-700 last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <span className="font-bold text-sm text-slate-700 dark:text-slate-200">
//                     {st.warehouse?.name || "Gudang Utama"}
//                   </span>
//                   <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/40 px-2.5 py-1 rounded text-xs">
//                     {formatNum(st.quantity)} {product.unit || "Unit"}
//                   </span>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* PANEL KANAN: 3 RIWAYAT MUTASI */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* HISTORI PENJUALAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-indigo-100 dark:border-indigo-900/30 bg-indigo-50 dark:bg-indigo-900/20 font-bold text-indigo-800 dark:text-indigo-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang
//               Keluar)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Customer (Pelanggan)</th>
//                     <th className="p-3 text-center">Qty Keluar</th>
//                     <th className="p-3 text-right">Harga Satuan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {saleHistory.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat penjualan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     saleHistory.map((sh) => (
//                       <tr
//                         key={sh.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(sh.sale?.date ?? sh.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {sh.sale?.contact?.name || sh.contact_name || "-"}
//                           <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
//                             {sh.sale?.reference_no ||
//                               sh.reference_no ||
//                               (sh.sale?.id ? `SO #${sh.sale.id}` : "-")}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-indigo-600 dark:text-indigo-400 text-lg">
//                           {formatNum(sh.quantity)}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                           {formatRp(sh.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* HISTORI PEMBELIAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-orange-100 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/20 font-bold text-orange-800 dark:text-orange-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang
//               Masuk)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Supplier (Pemasok)</th>
//                     <th className="p-3 text-center">Qty Masuk</th>
//                     <th className="p-3 text-right">Harga Beli</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {purchaseHistory.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat kulakan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     purchaseHistory.map((ph) => (
//                       <tr
//                         key={ph.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(ph.purchase?.date ?? ph.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {ph.purchase?.contact?.name || ph.contact_name || "-"}
//                           <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
//                             {ph.purchase?.reference_no ||
//                               ph.reference_no ||
//                               (ph.purchase?.id ? `PO #${ph.purchase.id}` : "-")}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-orange-600 dark:text-orange-400 text-lg">
//                           {formatNum(ph.quantity)}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                           {formatRp(ph.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* HISTORI STOCK OPNAME */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-teal-100 dark:border-teal-900/30 bg-teal-50 dark:bg-teal-900/20 font-bold text-teal-800 dark:text-teal-400 flex items-center gap-2 text-sm uppercase">
//               <Settings className="w-4 h-4" /> Histori Stock Opname
//               (Penyesuaian)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Gudang Tempat Mutasi</th>
//                     <th className="p-3 text-center">Mutasi</th>
//                     <th className="p-3">Catatan / Alasan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {adjustments.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat penyesuaian stok.
//                       </td>
//                     </tr>
//                   ) : (
//                     adjustments.map((adj) => (
//                       <tr
//                         key={adj.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(adj.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {adj.warehouse?.name || adj.warehouse_name || "-"}
//                         </td>
//                         <td
//                           className={`p-3 text-center font-black text-lg ${
//                             adj.type === "Penambahan"
//                               ? "text-teal-600 dark:text-teal-400"
//                               : "text-red-600 dark:text-red-400"
//                           }`}
//                         >
//                           {adj.type === "Penambahan" ? "+" : "-"}
//                           {formatNum(adj.quantity)}
//                         </td>
//                         <td className="p-3 text-xs text-slate-500 dark:text-slate-400 italic">
//                           {adj.reason || "-"}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* PRINT PREVIEW KARTU STOK / BIN CARD */}
//       {ledgerPrint && (
//         <div
//           className="fixed inset-0 bg-black/75 flex items-center justify-center z-[70] p-4 overflow-y-auto print:static print:bg-white print:p-0"
//           onClick={() => setLedgerPrint(null)}
//         >
//           <div
//             className="bg-white w-full max-w-4xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:max-w-none print:rounded-none"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex justify-between items-center px-6 py-4 bg-blue-900 text-white print:hidden">
//               <span className="font-bold text-sm">
//                 {ledgerPrint.reportTitle}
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
//                   onClick={() => setLedgerPrint(null)}
//                   className="bg-blue-800 hover:bg-blue-700 p-1.5 rounded-lg"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>

//             <div className="p-8 text-black text-xs font-sans">
//               <div className="border-b-2 border-blue-800 pb-3 mb-5 flex justify-between items-end">
//                 <div className="text-xl font-black text-blue-800">
//                   PT. BERLIAN MANDIRI PERKASA
//                 </div>
//                 <div className="text-base font-bold text-right">
//                   {ledgerPrint.reportTitle}
//                 </div>
//               </div>

//               <div className="flex justify-between bg-slate-50 p-3 border border-slate-200 mb-5">
//                 <div>
//                   <p>
//                     Nama Barang:{" "}
//                     <b className="text-sm">{ledgerPrint.product.name}</b>
//                   </p>
//                   <p className="mt-1">
//                     SKU: <b>{ledgerPrint.product.sku}</b> | Kategori:{" "}
//                     <b>{ledgerPrint.product.category || "-"}</b>
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p>Waktu Cetak:</p>
//                   <p className="font-bold mt-0.5">{ledgerPrint.dateExport}</p>
//                 </div>
//               </div>

//               <table className="w-full border-collapse border border-slate-300">
//                 <thead className="bg-blue-800 text-white uppercase text-[11px]">
//                   <tr>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Tanggal
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       No. Dokumen
//                     </th>
//                     <th className="border border-slate-300 p-2 text-left">
//                       Keterangan / Relasi
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Masuk
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Keluar
//                     </th>
//                     <th className="border border-slate-300 p-2 text-center">
//                       Saldo Sisa
//                     </th>
//                     <th className="border border-slate-300 p-2 text-right">
//                       Harga Ref. Satuan
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {ledgerPrint.history.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={7}
//                         className="border border-slate-300 p-5 text-center"
//                       >
//                         Belum ada pergerakan transaksi untuk produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     ledgerPrint.history.map((row, i) => {
//                       const rowBg =
//                         row.type === "Barang Masuk (PO)"
//                           ? "bg-emerald-50"
//                           : row.type === "Barang Keluar (SO)"
//                           ? "bg-rose-50"
//                           : "bg-slate-50";
//                       return (
//                         <tr key={i} className={rowBg}>
//                           <td className="border border-slate-300 p-2 text-center">
//                             {formatDate(row.date)}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold">
//                             {row.ref}
//                           </td>
//                           <td className="border border-slate-300 p-2">
//                             <b>{row.type}</b>
//                             <span className="block text-[10px] text-slate-600">
//                               {row.contact}
//                             </span>
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold text-emerald-700">
//                             {row.qty_in > 0 ? `+${formatNum(row.qty_in)}` : "-"}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-bold text-rose-700">
//                             {row.qty_out > 0
//                               ? `-${formatNum(row.qty_out)}`
//                               : "-"}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-center font-black text-blue-800">
//                             {formatNum(row.balance)}
//                           </td>
//                           <td className="border border-slate-300 p-2 text-right">
//                             {row.price > 0 ? formatRp(row.price) : "-"}
//                           </td>
//                         </tr>
//                       );
//                     })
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

// // src/pages/ProductDetailPage.tsx
// import { useEffect, useState, useCallback } from "react";
// import { Link, useParams } from "react-router-dom";
// import {
//   ArrowLeft,
//   Box,
//   Printer,
//   FileText,
//   Download,
//   MapPin,
//   ShoppingBag,
//   ShoppingCart,
//   Settings,
//   X,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";

// type ProductDetail = {
//   id: number;
//   sku: string;
//   name: string;
//   category?: string | null;
//   unit?: string | null;
//   total_stock: number;
//   hpp: number;
//   sell_price: number;
//   buy_price: number;
// };

// type StockRow = {
//   id: number;
//   quantity: number | string;
//   warehouse?: { id?: number; code?: string; name: string };
// };

// type HistorySaleItem = {
//   id: number;
//   quantity: number | string;
//   price: number | string;
//   date?: string;
//   reference_no?: string | null;
//   contact_name?: string;
//   sale?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type HistoryPurchaseItem = {
//   id: number;
//   quantity: number | string;
//   price: number | string;
//   date?: string;
//   reference_no?: string | null;
//   contact_name?: string;
//   purchase?: {
//     id: number;
//     date: string;
//     reference_no?: string | null;
//     contact?: { name: string };
//   };
// };

// type AdjustmentRow = {
//   id: number;
//   date: string;
//   type: string;
//   quantity: number | string;
//   reason?: string | null;
//   warehouse_name?: string;
//   warehouse?: { name: string };
// };

// type LedgerHistoryRow = {
//   date: string;
//   type: string;
//   ref: string;
//   contact: string;
//   qty_in: number;
//   qty_out: number;
//   balance: number;
//   price: number;
// };

// type LedgerPrintPayload = {
//   product: ProductDetail;
//   reportTitle: string;
//   dateExport: string;
//   history: LedgerHistoryRow[];
// };

// type ProductDetailCache = {
//   product: ProductDetail;
//   stocks: StockRow[];
//   saleHistory: HistorySaleItem[];
//   purchaseHistory: HistoryPurchaseItem[];
//   adjustments: AdjustmentRow[];
// };

// const detailCacheKey = (id: string) => `bmp_product_detail_v1_${id}`;

// const formatRp = (val: number | string | null | undefined) =>
//   `Rp ${Math.round(Number(val ?? 0)).toLocaleString("id-ID")}`;

// const formatNum = (val: number | string | null | undefined) =>
//   Number(val ?? 0).toLocaleString("id-ID");

// const formatDate = (s?: string | null) =>
//   s ? new Date(s).toLocaleDateString("id-ID") : "-";

// const toArray = <T,>(val: unknown): T[] => {
//   if (Array.isArray(val)) return val as T[];
//   if (val && typeof val === "object") return Object.values(val) as T[];
//   return [];
// };

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildLedgerHtml = (data: LedgerPrintPayload): string => {
//   const rowsHtml =
//     data.history.length === 0
//       ? `<tr><td colspan="7" class="center text-muted" style="padding: 18px;">Belum ada pergerakan transaksi untuk produk ini.</td></tr>`
//       : data.history
//           .map((row) => {
//             const rowClass =
//               row.type === "Barang Masuk (PO)"
//                 ? "row-in"
//                 : row.type === "Barang Keluar (SO)"
//                 ? "row-out"
//                 : "row-adj";

//             return `
//               <tr class="${rowClass}">
//                 <td class="center">${escapeHtml(formatDate(row.date))}</td>
//                 <td class="center bold font-mono">${escapeHtml(row.ref)}</td>
//                 <td>
//                   <div class="bold">${escapeHtml(row.type)}</div>
//                   <div class="sub-contact">${escapeHtml(row.contact)}</div>
//                 </td>
//                 <td class="center bold text-emerald">${
//                   Number(row.qty_in ?? 0) > 0
//                     ? `+${escapeHtml(formatNum(row.qty_in))}`
//                     : "-"
//                 }</td>
//                 <td class="center bold text-rose">${
//                   Number(row.qty_out ?? 0) > 0
//                     ? `-${escapeHtml(formatNum(row.qty_out))}`
//                     : "-"
//                 }</td>
//                 <td class="center bold text-blue">${escapeHtml(
//                   formatNum(row.balance)
//                 )}</td>
//                 <td class="right">${
//                   Number(row.price ?? 0) > 0
//                     ? escapeHtml(formatRp(row.price))
//                     : "-"
//                 }</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Kartu Stok - ${escapeHtml(data.product.sku)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
//     .header { border-bottom: 2px solid #1e40af; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; }
//     .company-name { font-size: 18px; font-weight: 900; color: #1e40af; }
//     .doc-title { font-size: 14px; font-weight: bold; text-align: right; color: #0f172a; }
//     .info-bar { display: flex; justify-content: space-between; background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px 12px; margin-bottom: 14px; }
//     .info-bar p { margin: 2px 0; }
//     .prod-name { font-size: 13px; font-weight: bold; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 8px; vertical-align: middle; }
//     thead th { background-color: #1e40af; color: #ffffff; text-transform: uppercase; font-size: 10px; font-weight: bold; }
//     .row-in { background-color: #ecfdf5; }
//     .row-out { background-color: #fff1f2; }
//     .row-adj { background-color: #f8fafc; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .left { text-align: left; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
//     .sub-contact { font-size: 9.5px; color: #475569; margin-top: 2px; }
//     .text-emerald { color: #047857; }
//     .text-rose { color: #be123c; }
//     .text-blue { color: #1e40af; }
//     .text-muted { color: #64748b; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//     <div class="doc-title">${escapeHtml(data.reportTitle)}</div>
//   </div>

//   <div class="info-bar">
//     <div>
//       <p>Nama Barang: <span class="prod-name">${escapeHtml(
//         data.product.name
//       )}</span></p>
//       <p>SKU: <b class="font-mono">${escapeHtml(
//         data.product.sku
//       )}</b> | Kategori: <b>${escapeHtml(
//     data.product.category || "-"
//   )}</b> | Satuan: <b>${escapeHtml(data.product.unit || "Unit")}</b></p>
//     </div>
//     <div class="right">
//       <p>Waktu Cetak:</p>
//       <p class="bold">${escapeHtml(data.dateExport)}</p>
//     </div>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th class="center" style="width: 11%;">Tanggal</th>
//         <th class="center" style="width: 16%;">No. Dokumen</th>
//         <th class="left" style="width: 29%;">Keterangan / Relasi</th>
//         <th class="center" style="width: 10%;">Masuk</th>
//         <th class="center" style="width: 10%;">Keluar</th>
//         <th class="center" style="width: 11%;">Saldo Sisa</th>
//         <th class="right" style="width: 13%;">Harga Ref. Satuan</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//   </table>
// </body>
// </html>`;
// };

// const printLedgerDirect = (data: LedgerPrintPayload) => {
//   const html = buildLedgerHtml(data);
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
//   document.title = `Kartu_Stok_${data.product.sku}`;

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

// export default function ProductDetailPage() {
//   const { id } = useParams<{ id: string }>();

//   const initialCache = id
//     ? readSwrCache<ProductDetailCache>(detailCacheKey(id))
//     : null;

//   const [product, setProduct] = useState<ProductDetail | null>(
//     () => initialCache?.product ?? null
//   );
//   const [stocks, setStocks] = useState<StockRow[]>(
//     () => initialCache?.stocks ?? []
//   );
//   const [saleHistory, setSaleHistory] = useState<HistorySaleItem[]>(
//     () => initialCache?.saleHistory ?? []
//   );
//   const [purchaseHistory, setPurchaseHistory] = useState<HistoryPurchaseItem[]>(
//     () => initialCache?.purchaseHistory ?? []
//   );
//   const [adjustments, setAdjustments] = useState<AdjustmentRow[]>(
//     () => initialCache?.adjustments ?? []
//   );
//   const [loading, setLoading] = useState<boolean>(() => initialCache === null);
//   const [exporting, setExporting] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const fetchDetail = useCallback(
//     async (targetId: string, forceRefresh = false) => {
//       const key = detailCacheKey(targetId);
//       const cached = !forceRefresh
//         ? readSwrCache<ProductDetailCache>(key)
//         : null;

//       if (cached) {
//         setProduct(cached.product);
//         setStocks(cached.stocks);
//         setSaleHistory(cached.saleHistory);
//         setPurchaseHistory(cached.purchaseHistory);
//         setAdjustments(cached.adjustments);
//         setLoading(false);
//       } else if (!forceRefresh) {
//         setLoading(true);
//       }

//       setErrorMsg("");

//       try {
//         const res = await api.get(`/products/${targetId}`, {
//           params: forceRefresh ? { refresh: 1 } : undefined,
//         });
//         const root = res.data?.data ?? res.data ?? {};
//         const rawProd = root.product ?? (root.sku ? root : null);

//         const normalizedProd: ProductDetail | null = rawProd
//           ? {
//               id: Number(rawProd.id),
//               sku: String(rawProd.sku ?? ""),
//               name: String(rawProd.name ?? ""),
//               category: rawProd.category ?? null,
//               unit: rawProd.unit ?? null,
//               total_stock: Number(rawProd.total_stock ?? rawProd.stock ?? 0),
//               hpp: Number(rawProd.hpp ?? 0),
//               sell_price: Number(rawProd.sell_price ?? 0),
//               buy_price: Number(rawProd.buy_price ?? 0),
//             }
//           : null;

//         const nextStocks = toArray<StockRow>(
//           root.stocks ?? root.product_stocks ?? rawProd?.stocks
//         );
//         const nextSales = toArray<HistorySaleItem>(
//           root.sale_history ??
//             root.saleHistory ??
//             root.sales ??
//             root.sale_items ??
//             rawProd?.sale_items
//         );
//         const nextPurchases = toArray<HistoryPurchaseItem>(
//           root.purchase_history ??
//             root.purchaseHistory ??
//             root.purchases ??
//             root.purchase_items ??
//             rawProd?.purchase_items
//         );
//         const nextAdjustments = toArray<AdjustmentRow>(
//           root.adjustments ??
//             root.stock_adjustments ??
//             root.stockAdjustments ??
//             root.adjustment_history ??
//             rawProd?.stock_adjustments
//         );

//         setProduct(normalizedProd);
//         setStocks(nextStocks);
//         setSaleHistory(nextSales);
//         setPurchaseHistory(nextPurchases);
//         setAdjustments(nextAdjustments);

//         if (normalizedProd) {
//           writeSwrCache<ProductDetailCache>(key, {
//             product: normalizedProd,
//             stocks: nextStocks,
//             saleHistory: nextSales,
//             purchaseHistory: nextPurchases,
//             adjustments: nextAdjustments,
//           });
//         }
//       } catch (err) {
//         setErrorMsg(extractApiError(err, "Gagal memuat detail kartu stok."));
//       } finally {
//         setLoading(false);
//       }
//     },
//     []
//   );

//   useEffect(() => {
//     if (!id) return;
//     fetchDetail(id, false);

//     const handleUpdated = () => fetchDetail(id, true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [id, fetchDetail]);

//   const handleExportLedger = async (format: "csv" | "pdf") => {
//     if (!id || !product || exporting) return;
//     setExporting(true);
//     setErrorMsg("");
//     try {
//       if (format === "csv") {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "csv" },
//           responseType: "blob",
//         });
//         const url = window.URL.createObjectURL(new Blob([res.data]));
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = `Kartu_Stok_${product.sku}.csv`;
//         a.click();
//         window.URL.revokeObjectURL(url);
//       } else {
//         const res = await api.get(`/products/${id}/export-ledger`, {
//           params: { format: "json" },
//         });
//         const d = res.data?.data ?? res.data;
//         if (d) {
//           printLedgerDirect({
//             product: d.product ?? product,
//             reportTitle:
//               d.reportTitle ?? d.report_title ?? "KARTU STOK (BIN CARD)",
//             dateExport:
//               d.dateExport ??
//               d.date_export ??
//               new Date().toLocaleString("id-ID"),
//             history: toArray<LedgerHistoryRow>(d.history),
//           });
//         }
//       }
//     } catch (err) {
//       setErrorMsg(extractApiError(err, "Gagal mengekspor kartu stok."));
//     } finally {
//       setExporting(false);
//     }
//   };

//   if (loading && !product) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
//           <div className="flex items-center gap-4">
//             <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg" />
//             <div className="space-y-2">
//               <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
//               <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
//             </div>
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-44" />
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {Array.from({ length: 4 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="lg:col-span-2 space-y-6">
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-3">
//         <p className="text-red-600 dark:text-red-400 font-bold">
//           {errorMsg || "Produk tidak ditemukan."}
//         </p>
//         <Link
//           to="/produk"
//           className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline"
//         >
//           <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Produk
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       {errorMsg && (
//         <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center">
//           <span>{errorMsg}</span>
//           <button
//             type="button"
//             onClick={() => setErrorMsg("")}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER KARTU STOK */}
//       <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
//         <div className="flex items-center gap-4">
//           <Link
//             to="/produk"
//             className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//           </Link>
//           <div>
//             <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
//               <Box className="text-blue-600 dark:text-blue-400 w-6 h-6" /> Detail
//               Kartu Stok: {product.name}
//             </h1>
//             <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
//               SKU: <span className="font-mono font-bold">{product.sku}</span> |
//               Kategori: {product.category || "-"}
//             </p>
//           </div>
//         </div>

//         {/* DROPDOWN EKSPOR KARTU STOK */}
//         <div className="relative group z-20">
//           <button
//             type="button"
//             disabled={exporting}
//             className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
//           >
//             <Printer className="w-4 h-4" />{" "}
//             {exporting ? "Menyiapkan..." : "Ekspor Kartu Stok"}
//           </button>
//           <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
//             <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
//                 Pilih Format Cetak
//               </div>
//               <button
//                 type="button"
//                 disabled={exporting}
//                 onClick={() => handleExportLedger("pdf")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 disabled:opacity-50 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2 transition-colors"
//               >
//                 <FileText className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />{" "}
//                 Cetak Dokumen (PDF)
//               </button>
//               <button
//                 type="button"
//                 disabled={exporting}
//                 onClick={() => handleExportLedger("csv")}
//                 className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 disabled:opacity-50 flex items-center gap-2 transition-colors"
//               >
//                 <Download className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />{" "}
//                 Unduh Excel (CSV)
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* KARTU METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Total Stok Beredar
//           </p>
//           <h3
//             className={`text-2xl font-black ${
//               product.total_stock <= 0
//                 ? "text-red-500 dark:text-red-400"
//                 : "text-emerald-600 dark:text-emerald-400"
//             }`}
//           >
//             {formatNum(product.total_stock)}{" "}
//             <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
//               {product.unit || "Unit"}
//             </span>
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-orange-500 dark:border-l-orange-400 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             HPP (Moving Average)
//           </p>
//           <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
//             {formatRp(product.hpp)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Harga Jual Acuan
//           </p>
//           <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//             {formatRp(product.sell_price)}
//           </h3>
//         </div>
//         <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
//           <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
//             Harga Beli Akhir
//           </p>
//           <h3 className="text-xl font-bold text-slate-800 dark:text-white">
//             {formatRp(product.buy_price)}
//           </h3>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* PANEL KIRI: PETA GUDANG */}
//         <div className="lg:col-span-1">
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm uppercase">
//               <MapPin className="w-4 h-4" /> Peta Lokasi Gudang
//             </div>
//             {stocks.length === 0 ? (
//               <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
//                 Belum ada alokasi stok di gudang manapun.
//               </div>
//             ) : (
//               stocks.map((st) => (
//                 <div
//                   key={st.id}
//                   className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-700 last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                 >
//                   <span className="font-bold text-sm text-slate-700 dark:text-slate-200">
//                     {st.warehouse?.name || "Gudang Utama"}
//                   </span>
//                   <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/40 px-2.5 py-1 rounded text-xs">
//                     {formatNum(st.quantity)} {product.unit || "Unit"}
//                   </span>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* PANEL KANAN: 3 RIWAYAT MUTASI */}
//         <div className="lg:col-span-2 space-y-6">
//           {/* HISTORI PENJUALAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-indigo-100 dark:border-indigo-900/30 bg-indigo-50 dark:bg-indigo-900/20 font-bold text-indigo-800 dark:text-indigo-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang
//               Keluar)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Customer (Pelanggan)</th>
//                     <th className="p-3 text-center">Qty Keluar</th>
//                     <th className="p-3 text-right">Harga Satuan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {saleHistory.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat penjualan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     saleHistory.map((sh) => (
//                       <tr
//                         key={sh.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(sh.sale?.date ?? sh.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {sh.sale?.contact?.name || sh.contact_name || "-"}
//                           <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
//                             {sh.sale?.reference_no ||
//                               sh.reference_no ||
//                               (sh.sale?.id ? `SO #${sh.sale.id}` : "-")}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-indigo-600 dark:text-indigo-400 text-lg">
//                           {formatNum(sh.quantity)}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                           {formatRp(sh.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* HISTORI PEMBELIAN */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-orange-100 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/20 font-bold text-orange-800 dark:text-orange-400 flex items-center gap-2 text-sm uppercase">
//               <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang
//               Masuk)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Supplier (Pemasok)</th>
//                     <th className="p-3 text-center">Qty Masuk</th>
//                     <th className="p-3 text-right">Harga Beli</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {purchaseHistory.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat kulakan produk ini.
//                       </td>
//                     </tr>
//                   ) : (
//                     purchaseHistory.map((ph) => (
//                       <tr
//                         key={ph.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(ph.purchase?.date ?? ph.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {ph.purchase?.contact?.name || ph.contact_name || "-"}
//                           <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
//                             {ph.purchase?.reference_no ||
//                               ph.reference_no ||
//                               (ph.purchase?.id ? `PO #${ph.purchase.id}` : "-")}
//                           </span>
//                         </td>
//                         <td className="p-3 text-center font-black text-orange-600 dark:text-orange-400 text-lg">
//                           {formatNum(ph.quantity)}
//                         </td>
//                         <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
//                           {formatRp(ph.price)}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* HISTORI STOCK OPNAME */}
//           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//             <div className="p-4 border-b border-teal-100 dark:border-teal-900/30 bg-teal-50 dark:bg-teal-900/20 font-bold text-teal-800 dark:text-teal-400 flex items-center gap-2 text-sm uppercase">
//               <Settings className="w-4 h-4" /> Histori Stock Opname
//               (Penyesuaian)
//             </div>
//             <div className="overflow-x-auto max-h-64">
//               <table className="w-full text-left text-sm">
//                 <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
//                   <tr>
//                     <th className="p-3">Tanggal</th>
//                     <th className="p-3">Gudang Tempat Mutasi</th>
//                     <th className="p-3 text-center">Mutasi</th>
//                     <th className="p-3">Catatan / Alasan</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {adjustments.length === 0 ? (
//                     <tr>
//                       <td
//                         colSpan={4}
//                         className="p-6 text-center text-slate-500 dark:text-slate-400"
//                       >
//                         Belum ada riwayat penyesuaian stok.
//                       </td>
//                     </tr>
//                   ) : (
//                     adjustments.map((adj) => (
//                       <tr
//                         key={adj.id}
//                         className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
//                       >
//                         <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
//                           {formatDate(adj.date)}
//                         </td>
//                         <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
//                           {adj.warehouse?.name || adj.warehouse_name || "-"}
//                         </td>
//                         <td
//                           className={`p-3 text-center font-black text-lg ${
//                             adj.type === "Penambahan"
//                               ? "text-teal-600 dark:text-teal-400"
//                               : "text-red-600 dark:text-red-400"
//                           }`}
//                         >
//                           {adj.type === "Penambahan" ? "+" : "-"}
//                           {formatNum(adj.quantity)}
//                         </td>
//                         <td className="p-3 text-xs text-slate-500 dark:text-slate-400 italic">
//                           {adj.reason || "-"}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/ProductDetailPage.tsx
import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Box,
  Printer,
  FileText,
  Download,
  MapPin,
  ShoppingBag,
  ShoppingCart,
  Settings,
  X,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useLanguage } from "../../contexts/LanguageContext";
import { readSwrCache, writeSwrCache } from "../lib/swrCache";

type ProductDetail = {
  id: number;
  sku: string;
  name: string;
  category?: string | null;
  unit?: string | null;
  total_stock: number;
  hpp: number;
  sell_price: number;
  buy_price: number;
};

type StockRow = {
  id: number;
  quantity: number | string;
  warehouse?: { id?: number; code?: string; name: string };
};

type HistorySaleItem = {
  id: number;
  quantity: number | string;
  price: number | string;
  date?: string;
  reference_no?: string | null;
  contact_name?: string;
  sale?: {
    id: number;
    date: string;
    reference_no?: string | null;
    contact?: { name: string };
  };
};

type HistoryPurchaseItem = {
  id: number;
  quantity: number | string;
  price: number | string;
  date?: string;
  reference_no?: string | null;
  contact_name?: string;
  purchase?: {
    id: number;
    date: string;
    reference_no?: string | null;
    contact?: { name: string };
  };
};

type AdjustmentRow = {
  id: number;
  date: string;
  type: string;
  quantity: number | string;
  reason?: string | null;
  warehouse_name?: string;
  warehouse?: { name: string };
};

type LedgerHistoryRow = {
  date: string;
  type: string;
  ref: string;
  contact: string;
  qty_in: number;
  qty_out: number;
  balance: number;
  price: number;
};

type LedgerPrintPayload = {
  product: ProductDetail;
  reportTitle: string;
  dateExport: string;
  history: LedgerHistoryRow[];
};

type LedgerPrintLabels = {
  lang: string;
  dateLocale: string;
  itemName: string;
  category: string;
  unit: string;
  printTime: string;
  colDate: string;
  colDocNo: string;
  colDesc: string;
  colIn: string;
  colOut: string;
  colBalance: string;
  colRefPrice: string;
  empty: string;
};

type ProductDetailCache = {
  product: ProductDetail;
  stocks: StockRow[];
  saleHistory: HistorySaleItem[];
  purchaseHistory: HistoryPurchaseItem[];
  adjustments: AdjustmentRow[];
};

const detailCacheKey = (id: string) => `bmp_product_detail_v1_${id}`;

const formatRp = (val: number | string | null | undefined) =>
  `Rp ${Math.round(Number(val ?? 0)).toLocaleString("id-ID")}`;

const formatNum = (val: number | string | null | undefined) =>
  Number(val ?? 0).toLocaleString("id-ID");

const toArray = <T,>(val: unknown): T[] => {
  if (Array.isArray(val)) return val as T[];
  if (val && typeof val === "object") return Object.values(val) as T[];
  return [];
};

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildLedgerHtml = (
  data: LedgerPrintPayload,
  labels: LedgerPrintLabels
): string => {
  const fmtDate = (s?: string | null) =>
    s ? new Date(s).toLocaleDateString(labels.dateLocale) : "-";

  const rowsHtml =
    data.history.length === 0
      ? `<tr><td colspan="7" class="center text-muted" style="padding: 18px;">${escapeHtml(
          labels.empty
        )}</td></tr>`
      : data.history
          .map((row) => {
            const rowClass =
              row.type === "Barang Masuk (PO)"
                ? "row-in"
                : row.type === "Barang Keluar (SO)"
                ? "row-out"
                : "row-adj";

            return `
              <tr class="${rowClass}">
                <td class="center">${escapeHtml(fmtDate(row.date))}</td>
                <td class="center bold font-mono">${escapeHtml(row.ref)}</td>
                <td>
                  <div class="bold">${escapeHtml(row.type)}</div>
                  <div class="sub-contact">${escapeHtml(row.contact)}</div>
                </td>
                <td class="center bold text-emerald">${
                  Number(row.qty_in ?? 0) > 0
                    ? `+${escapeHtml(formatNum(row.qty_in))}`
                    : "-"
                }</td>
                <td class="center bold text-rose">${
                  Number(row.qty_out ?? 0) > 0
                    ? `-${escapeHtml(formatNum(row.qty_out))}`
                    : "-"
                }</td>
                <td class="center bold text-blue">${escapeHtml(
                  formatNum(row.balance)
                )}</td>
                <td class="right">${
                  Number(row.price ?? 0) > 0
                    ? escapeHtml(formatRp(row.price))
                    : "-"
                }</td>
              </tr>`;
          })
          .join("");

  return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(data.reportTitle)} - ${escapeHtml(
    data.product.sku
  )}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 11px; color: #0f172a; margin: 0; padding: 0; }
    .header { border-bottom: 2px solid #1e40af; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; }
    .company-name { font-size: 18px; font-weight: 900; color: #1e40af; }
    .doc-title { font-size: 14px; font-weight: bold; text-align: right; color: #0f172a; }
    .info-bar { display: flex; justify-content: space-between; background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px 12px; margin-bottom: 14px; }
    .info-bar p { margin: 2px 0; }
    .prod-name { font-size: 13px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; vertical-align: middle; }
    thead th { background-color: #1e40af; color: #ffffff; text-transform: uppercase; font-size: 10px; font-weight: bold; }
    .row-in { background-color: #ecfdf5; }
    .row-out { background-color: #fff1f2; }
    .row-adj { background-color: #f8fafc; }
    .center { text-align: center; }
    .right { text-align: right; }
    .left { text-align: left; }
    .bold { font-weight: bold; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 10px; }
    .sub-contact { font-size: 9.5px; color: #475569; margin-top: 2px; }
    .text-emerald { color: #047857; }
    .text-rose { color: #be123c; }
    .text-blue { color: #1e40af; }
    .text-muted { color: #64748b; }
  </style>
</head>
<body>
  <div class="header">
    <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
    <div class="doc-title">${escapeHtml(data.reportTitle)}</div>
  </div>

  <div class="info-bar">
    <div>
      <p>${escapeHtml(labels.itemName)} <span class="prod-name">${escapeHtml(
    data.product.name
  )}</span></p>
      <p>SKU: <b class="font-mono">${escapeHtml(
        data.product.sku
      )}</b> | ${escapeHtml(labels.category)} <b>${escapeHtml(
    data.product.category || "-"
  )}</b> | ${escapeHtml(labels.unit)} <b>${escapeHtml(
    data.product.unit || "Unit"
  )}</b></p>
    </div>
    <div class="right">
      <p>${escapeHtml(labels.printTime)}</p>
      <p class="bold">${escapeHtml(data.dateExport)}</p>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th class="center" style="width: 11%;">${escapeHtml(labels.colDate)}</th>
        <th class="center" style="width: 16%;">${escapeHtml(
          labels.colDocNo
        )}</th>
        <th class="left" style="width: 29%;">${escapeHtml(labels.colDesc)}</th>
        <th class="center" style="width: 10%;">${escapeHtml(labels.colIn)}</th>
        <th class="center" style="width: 10%;">${escapeHtml(labels.colOut)}</th>
        <th class="center" style="width: 11%;">${escapeHtml(
          labels.colBalance
        )}</th>
        <th class="right" style="width: 13%;">${escapeHtml(
          labels.colRefPrice
        )}</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;
};

const printLedgerDirect = (
  data: LedgerPrintPayload,
  labels: LedgerPrintLabels
) => {
  const html = buildLedgerHtml(data, labels);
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
  document.title = `Kartu_Stok_${data.product.sku}`;

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.title = prevTitle;
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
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

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const formatDate = useCallback(
    (s?: string | null) =>
      s ? new Date(s).toLocaleDateString(dateLocale) : "-",
    [dateLocale]
  );

  const initialCache = id
    ? readSwrCache<ProductDetailCache>(detailCacheKey(id))
    : null;

  const [product, setProduct] = useState<ProductDetail | null>(
    () => initialCache?.product ?? null
  );
  const [stocks, setStocks] = useState<StockRow[]>(
    () => initialCache?.stocks ?? []
  );
  const [saleHistory, setSaleHistory] = useState<HistorySaleItem[]>(
    () => initialCache?.saleHistory ?? []
  );
  const [purchaseHistory, setPurchaseHistory] = useState<HistoryPurchaseItem[]>(
    () => initialCache?.purchaseHistory ?? []
  );
  const [adjustments, setAdjustments] = useState<AdjustmentRow[]>(
    () => initialCache?.adjustments ?? []
  );
  const [loading, setLoading] = useState<boolean>(() => initialCache === null);
  const [exporting, setExporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchDetail = useCallback(
    async (targetId: string, forceRefresh = false) => {
      const key = detailCacheKey(targetId);
      const cached = !forceRefresh
        ? readSwrCache<ProductDetailCache>(key)
        : null;

      if (cached) {
        setProduct(cached.product);
        setStocks(cached.stocks);
        setSaleHistory(cached.saleHistory);
        setPurchaseHistory(cached.purchaseHistory);
        setAdjustments(cached.adjustments);
        setLoading(false);
      } else if (!forceRefresh) {
        setLoading(true);
      }

      setErrorMsg("");

      try {
        const res = await api.get(`/products/${targetId}`, {
          params: forceRefresh ? { refresh: 1 } : undefined,
        });
        const root = res.data?.data ?? res.data ?? {};
        const rawProd = root.product ?? (root.sku ? root : null);

        const normalizedProd: ProductDetail | null = rawProd
          ? {
              id: Number(rawProd.id),
              sku: String(rawProd.sku ?? ""),
              name: String(rawProd.name ?? ""),
              category: rawProd.category ?? null,
              unit: rawProd.unit ?? null,
              total_stock: Number(rawProd.total_stock ?? rawProd.stock ?? 0),
              hpp: Number(rawProd.hpp ?? 0),
              sell_price: Number(rawProd.sell_price ?? 0),
              buy_price: Number(rawProd.buy_price ?? 0),
            }
          : null;

        const nextStocks = toArray<StockRow>(
          root.stocks ?? root.product_stocks ?? rawProd?.stocks
        );
        const nextSales = toArray<HistorySaleItem>(
          root.sale_history ??
            root.saleHistory ??
            root.sales ??
            root.sale_items ??
            rawProd?.sale_items
        );
        const nextPurchases = toArray<HistoryPurchaseItem>(
          root.purchase_history ??
            root.purchaseHistory ??
            root.purchases ??
            root.purchase_items ??
            rawProd?.purchase_items
        );
        const nextAdjustments = toArray<AdjustmentRow>(
          root.adjustments ??
            root.stock_adjustments ??
            root.stockAdjustments ??
            root.adjustment_history ??
            rawProd?.stock_adjustments
        );

        setProduct(normalizedProd);
        setStocks(nextStocks);
        setSaleHistory(nextSales);
        setPurchaseHistory(nextPurchases);
        setAdjustments(nextAdjustments);

        if (normalizedProd) {
          writeSwrCache<ProductDetailCache>(key, {
            product: normalizedProd,
            stocks: nextStocks,
            saleHistory: nextSales,
            purchaseHistory: nextPurchases,
            adjustments: nextAdjustments,
          });
        }
      } catch (err) {
        setErrorMsg(extractApiError(err, t("productDetail.errLoad")));
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    if (!id) return;
    fetchDetail(id, false);
    const handleUpdated = () => fetchDetail(id, true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [id, fetchDetail]);

  const handleExportLedger = async (format: "csv" | "pdf") => {
    if (!id || !product || exporting) return;
    setExporting(true);
    setErrorMsg("");
    try {
      if (format === "csv") {
        const res = await api.get(`/products/${id}/export-ledger`, {
          params: { format: "csv" },
          responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `Kartu_Stok_${product.sku}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        const res = await api.get(`/products/${id}/export-ledger`, {
          params: { format: "json" },
        });
        const d = res.data?.data ?? res.data;
        if (d) {
          printLedgerDirect(
            {
              product: d.product ?? product,
              reportTitle: t("productDetail.printDefaultTitle"),
              dateExport:
                d.dateExport ??
                d.date_export ??
                new Date().toLocaleString(dateLocale),
              history: toArray<LedgerHistoryRow>(d.history),
            },
            {
              lang: locale === "en" ? "en" : "id",
              dateLocale,
              itemName: t("productDetail.printItemName"),
              category: t("productDetail.category"),
              unit: t("productDetail.printUnit"),
              printTime: t("productDetail.printTime"),
              colDate: t("productDetail.colDate"),
              colDocNo: t("productDetail.printColDocNo"),
              colDesc: t("productDetail.printColDesc"),
              colIn: t("productDetail.printColIn"),
              colOut: t("productDetail.printColOut"),
              colBalance: t("productDetail.printColBalance"),
              colRefPrice: t("productDetail.printColRefPrice"),
              empty: t("productDetail.printEmpty"),
            }
          );
        }
      }
    } catch (err) {
      setErrorMsg(extractApiError(err, t("productDetail.errExport")));
    } finally {
      setExporting(false);
    }
  };

  if (loading && !product) {
    return (
      <div className="space-y-6 pb-10 animate-pulse">
        <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg" />
            <div className="space-y-2">
              <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-72" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-52" />
            </div>
          </div>
          <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-44" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="lg:col-span-2 space-y-6">
            <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            <div className="h-52 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            <div className="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-8 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-center space-y-3">
        <p className="text-red-600 dark:text-red-400 font-bold">
          {errorMsg || t("productDetail.notFound")}
        </p>
        <Link
          to="/produk"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> {t("productDetail.backToList")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      {errorMsg && (
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-800 dark:text-red-300 px-4 py-3 rounded-lg text-sm font-medium flex justify-between items-center">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg("")}
            className="p-1 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER KARTU STOK */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
        <div className="flex items-center gap-4">
          <Link
            to="/produk"
            className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
              <Box className="text-blue-600 dark:text-blue-400 w-6 h-6" />{" "}
              {t("productDetail.title")} {product.name}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              SKU: <span className="font-mono font-bold">{product.sku}</span> |{" "}
              {t("productDetail.category")} {product.category || "-"}
            </p>
          </div>
        </div>

        <div className="relative group z-20">
          <button
            type="button"
            disabled={exporting}
            className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" />{" "}
            {exporting
              ? t("productDetail.preparing")
              : t("productDetail.exportBtn")}
          </button>
          <div className="absolute right-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-30">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl overflow-hidden">
              <div className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-400 dark:text-slate-300 uppercase">
                {t("productDetail.selectFormat")}
              </div>
              <button
                type="button"
                disabled={exporting}
                onClick={() => handleExportLedger("pdf")}
                className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 disabled:opacity-50 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2 transition-colors"
              >
                <FileText className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />{" "}
                {t("productDetail.printPdf")}
              </button>
              <button
                type="button"
                disabled={exporting}
                onClick={() => handleExportLedger("csv")}
                className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 disabled:opacity-50 flex items-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />{" "}
                {t("productDetail.downloadCsv")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KARTU METRIK */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
            {t("productDetail.metricTotalStock")}
          </p>
          <h3
            className={`text-2xl font-black ${
              product.total_stock <= 0
                ? "text-red-500 dark:text-red-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {formatNum(product.total_stock)}{" "}
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
              {product.unit || "Unit"}
            </span>
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 border-l-orange-500 dark:border-l-orange-400 transition-colors">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
            {t("productDetail.metricHpp")}
          </p>
          <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400">
            {formatRp(product.hpp)}
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
            {t("productDetail.metricSellPrice")}
          </p>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">
            {formatRp(product.sell_price)}
          </h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mb-1">
            {t("productDetail.metricBuyPrice")}
          </p>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">
            {formatRp(product.buy_price)}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PETA GUDANG */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50 font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2 text-sm uppercase">
              <MapPin className="w-4 h-4" />{" "}
              {t("productDetail.warehouseMapTitle")}
            </div>
            {stocks.length === 0 ? (
              <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                {t("productDetail.warehouseMapEmpty")}
              </div>
            ) : (
              stocks.map((st) => (
                <div
                  key={st.id}
                  className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-700 last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <span className="font-bold text-sm text-slate-700 dark:text-slate-200">
                    {st.warehouse?.name || t("productDetail.mainWarehouse")}
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/40 px-2.5 py-1 rounded text-xs">
                    {formatNum(st.quantity)} {product.unit || "Unit"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 3 RIWAYAT MUTASI */}
        <div className="lg:col-span-2 space-y-6">
          {/* HISTORI PENJUALAN */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
            <div className="p-4 border-b border-indigo-100 dark:border-indigo-900/30 bg-indigo-50 dark:bg-indigo-900/20 font-bold text-indigo-800 dark:text-indigo-400 flex items-center gap-2 text-sm uppercase">
              <ShoppingBag className="w-4 h-4" />{" "}
              {t("productDetail.salesHistoryTitle")}
            </div>
            <div className="overflow-x-auto max-h-64">
              <table className="w-full text-left text-sm">
                <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="p-3">{t("productDetail.colDate")}</th>
                    <th className="p-3">{t("productDetail.colCustomer")}</th>
                    <th className="p-3 text-center">
                      {t("productDetail.colQtyOut")}
                    </th>
                    <th className="p-3 text-right">
                      {t("productDetail.colUnitPrice")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {saleHistory.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-6 text-center text-slate-500 dark:text-slate-400"
                      >
                        {t("productDetail.emptySales")}
                      </td>
                    </tr>
                  ) : (
                    saleHistory.map((sh) => (
                      <tr
                        key={sh.id}
                        className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {formatDate(sh.sale?.date ?? sh.date)}
                        </td>
                        <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
                          {sh.sale?.contact?.name || sh.contact_name || "-"}
                          <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                            {sh.sale?.reference_no ||
                              sh.reference_no ||
                              (sh.sale?.id ? `SO #${sh.sale.id}` : "-")}
                          </span>
                        </td>
                        <td className="p-3 text-center font-black text-indigo-600 dark:text-indigo-400 text-lg">
                          {formatNum(sh.quantity)}
                        </td>
                        <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                          {formatRp(sh.price)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* HISTORI PEMBELIAN */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
            <div className="p-4 border-b border-orange-100 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/20 font-bold text-orange-800 dark:text-orange-400 flex items-center gap-2 text-sm uppercase">
              <ShoppingCart className="w-4 h-4" />{" "}
              {t("productDetail.purchaseHistoryTitle")}
            </div>
            <div className="overflow-x-auto max-h-64">
              <table className="w-full text-left text-sm">
                <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="p-3">{t("productDetail.colDate")}</th>
                    <th className="p-3">{t("productDetail.colSupplier")}</th>
                    <th className="p-3 text-center">
                      {t("productDetail.colQtyIn")}
                    </th>
                    <th className="p-3 text-right">
                      {t("productDetail.colBuyPrice")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseHistory.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-6 text-center text-slate-500 dark:text-slate-400"
                      >
                        {t("productDetail.emptyPurchases")}
                      </td>
                    </tr>
                  ) : (
                    purchaseHistory.map((ph) => (
                      <tr
                        key={ph.id}
                        className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {formatDate(ph.purchase?.date ?? ph.date)}
                        </td>
                        <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
                          {ph.purchase?.contact?.name || ph.contact_name || "-"}
                          <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                            {ph.purchase?.reference_no ||
                              ph.reference_no ||
                              (ph.purchase?.id ? `PO #${ph.purchase.id}` : "-")}
                          </span>
                        </td>
                        <td className="p-3 text-center font-black text-orange-600 dark:text-orange-400 text-lg">
                          {formatNum(ph.quantity)}
                        </td>
                        <td className="p-3 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                          {formatRp(ph.price)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* HISTORI STOCK OPNAME */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
            <div className="p-4 border-b border-teal-100 dark:border-teal-900/30 bg-teal-50 dark:bg-teal-900/20 font-bold text-teal-800 dark:text-teal-400 flex items-center gap-2 text-sm uppercase">
              <Settings className="w-4 h-4" />{" "}
              {t("productDetail.adjustmentHistoryTitle")}
            </div>
            <div className="overflow-x-auto max-h-64">
              <table className="w-full text-left text-sm">
                <thead className="bg-white dark:bg-slate-800 sticky top-0 border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="p-3">{t("productDetail.colDate")}</th>
                    <th className="p-3">{t("productDetail.colWarehouse")}</th>
                    <th className="p-3 text-center">
                      {t("productDetail.colMutation")}
                    </th>
                    <th className="p-3">{t("productDetail.colReason")}</th>
                  </tr>
                </thead>
                <tbody>
                  {adjustments.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-6 text-center text-slate-500 dark:text-slate-400"
                      >
                        {t("productDetail.emptyAdjustments")}
                      </td>
                    </tr>
                  ) : (
                    adjustments.map((adj) => (
                      <tr
                        key={adj.id}
                        className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="p-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {formatDate(adj.date)}
                        </td>
                        <td className="p-3 font-bold text-slate-800 dark:text-slate-200">
                          {adj.warehouse?.name || adj.warehouse_name || "-"}
                        </td>
                        <td
                          className={`p-3 text-center font-black text-lg ${
                            adj.type === "Penambahan"
                              ? "text-teal-600 dark:text-teal-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          {adj.type === "Penambahan" ? "+" : "-"}
                          {formatNum(adj.quantity)}
                        </td>
                        <td className="p-3 text-xs text-slate-500 dark:text-slate-400 italic">
                          {adj.reason || "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}