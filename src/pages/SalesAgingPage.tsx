// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState } from "react";
// import { PieChart, Printer } from "lucide-react";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingDetail = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesAgingPage() {
//   const [agingData, setAgingData] = useState<AgingData>({
//     belum_jatuh_tempo: 0,
//     "1_30_hari": 0,
//     "31_60_hari": 0,
//     "61_90_hari": 0,
//     lebih_90_hari: 0,
//   });
//   const [details, setDetails] = useState<AgingDetail[]>([]);
//   const [totalPiutang, setTotalPiutang] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     fetch(`${API_BASE}/sales/aging`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then((r) => r.json())
//       .then((json) => {
//         if (json.agingData) setAgingData(json.agingData);
//         setDetails(json.details || []);
//         setTotalPiutang(Number(json.totalPiutang || 0));
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const pct = (val: number) => (totalPiutang > 0 ? (val / totalPiutang) * 100 : 0);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <PieChart className="text-indigo-600 w-7 h-7" /> Laporan Umur Piutang
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Account Receivable (AR) Aging - Ringkasan Tagihan Pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 print:hidden"
//         >
//           <Printer className="w-4 h-4" /> Cetak Laporan Penagihan
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-emerald-800 font-bold text-xs uppercase mb-1">Belum Jatuh Tempo</h4>
//           <p className="text-lg font-black text-emerald-600">{formatRp(agingData.belum_jatuh_tempo)}</p>
//         </div>
//         <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-amber-800 font-bold text-xs uppercase mb-1">Menunggak 1-30 Hari</h4>
//           <p className="text-lg font-black text-amber-600">{formatRp(agingData["1_30_hari"])}</p>
//         </div>
//         <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-orange-800 font-bold text-xs uppercase mb-1">Menunggak 31-60 Hari</h4>
//           <p className="text-lg font-black text-orange-600">{formatRp(agingData["31_60_hari"])}</p>
//         </div>
//         <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-rose-800 font-bold text-xs uppercase mb-1">Menunggak 61-90 Hari</h4>
//           <p className="text-lg font-black text-rose-600">{formatRp(agingData["61_90_hari"])}</p>
//         </div>
//         <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-red-900 font-bold text-xs uppercase mb-1">Macet &gt; 90 Hari</h4>
//           <p className="text-lg font-black text-red-700">{formatRp(agingData.lebih_90_hari)}</p>
//         </div>
//       </div>

//       {/* PROGRESS BAR AR HEALTH */}
//       <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm print:hidden">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700">Rasio Kesehatan Piutang Usaha (AR Health)</h3>
//           <span className="font-black text-indigo-700 text-lg">Total: {formatRp(totalPiutang)}</span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200">
//           {totalPiutang > 0 ? (
//             <>
//               <div style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }} className="bg-emerald-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData.belum_jatuh_tempo) > 10 && `${Math.round(pct(agingData.belum_jatuh_tempo))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["1_30_hari"])}%` }} className="bg-amber-400 h-full flex items-center justify-center text-[10px] text-amber-900 font-bold">
//                 {pct(agingData["1_30_hari"]) > 10 && `${Math.round(pct(agingData["1_30_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["31_60_hari"])}%` }} className="bg-orange-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData["31_60_hari"]) > 10 && `${Math.round(pct(agingData["31_60_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["61_90_hari"])}%` }} className="bg-rose-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData["61_90_hari"]) > 10 && `${Math.round(pct(agingData["61_90_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData.lebih_90_hari)}%` }} className="bg-red-700 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData.lebih_90_hari) > 10 && `${Math.round(pct(agingData.lebih_90_hari))}%`}
//               </div>
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               SELURUH PIUTANG TELAH LUNAS
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 print:hidden">
//           <h3 className="font-bold text-slate-800">Daftar Tagihan Belum Lunas (Prioritas Penagihan)</h3>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Telepon / Kontak</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi (SO)</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Jatuh Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status &amp; Keterlambatan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Sisa Tagihan (Rp)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat laporan umur piutang...
//                   </td>
//                 </tr>
//               ) : details.length > 0 ? (
//                 details.map((row) => (
//                   <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-bold text-slate-800">{row.customer}</td>
//                     <td className="p-4 text-sm text-slate-600">{row.phone || "Tidak ada nomor"}</td>
//                     <td className="p-4 text-sm font-bold text-indigo-700">{row.reference_no}</td>
//                     <td className="p-4 text-sm text-slate-600">
//                       {new Date(row.due_date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           Aman (Tunggu)
//                         </span>
//                       ) : row.category === "1_30_hari" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       ) : row.category === "31_60_hari" ? (
//                         <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       ) : row.category === "61_90_hari" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
//                           MACET ({row.days_overdue} Hari)
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-black text-slate-800 text-right">
//                       {Math.round(row.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 font-bold">
//                     Hebat! Tidak ada piutang yang belum tertagih saat ini.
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

// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState } from "react";
// import { PieChart, Printer } from "lucide-react";
// import { useLanguage } from "../../contexts/LanguageContext";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingDetail = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesAgingPage() {
//   const { locale, t } = useLanguage();
//   const [agingData, setAgingData] = useState<AgingData>({
//     belum_jatuh_tempo: 0,
//     "1_30_hari": 0,
//     "31_60_hari": 0,
//     "61_90_hari": 0,
//     lebih_90_hari: 0,
//   });
//   const [details, setDetails] = useState<AgingDetail[]>([]);
//   const [totalPiutang, setTotalPiutang] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     fetch(`${API_BASE}/sales/aging`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then((r) => r.json())
//       .then((json) => {
//         if (json.agingData) setAgingData(json.agingData);
//         setDetails(json.details || []);
//         setTotalPiutang(Number(json.totalPiutang || 0));
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const pct = (val: number) => (totalPiutang > 0 ? (val / totalPiutang) * 100 : 0);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <PieChart className="text-indigo-600 w-7 h-7" /> {t("salesAging.title")}
//           </h1>
//           <p className="text-slate-500 mt-1">{t("salesAging.subtitle")}</p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 print:hidden"
//         >
//           <Printer className="w-4 h-4" /> {t("salesAging.printBtn")}
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-emerald-800 font-bold text-xs uppercase mb-1">{t("salesAging.notDue")}</h4>
//           <p className="text-lg font-black text-emerald-600">{formatRp(agingData.belum_jatuh_tempo)}</p>
//         </div>
//         <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-amber-800 font-bold text-xs uppercase mb-1">{t("salesAging.overdue1_30")}</h4>
//           <p className="text-lg font-black text-amber-600">{formatRp(agingData["1_30_hari"])}</p>
//         </div>
//         <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-orange-800 font-bold text-xs uppercase mb-1">{t("salesAging.overdue31_60")}</h4>
//           <p className="text-lg font-black text-orange-600">{formatRp(agingData["31_60_hari"])}</p>
//         </div>
//         <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-rose-800 font-bold text-xs uppercase mb-1">{t("salesAging.overdue61_90")}</h4>
//           <p className="text-lg font-black text-rose-600">{formatRp(agingData["61_90_hari"])}</p>
//         </div>
//         <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-red-900 font-bold text-xs uppercase mb-1">{t("salesAging.overdue90Plus")}</h4>
//           <p className="text-lg font-black text-red-700">{formatRp(agingData.lebih_90_hari)}</p>
//         </div>
//       </div>

//       {/* PROGRESS BAR AR HEALTH */}
//       <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm print:hidden">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700">{t("salesAging.healthTitle")}</h3>
//           <span className="font-black text-indigo-700 text-lg">
//             {t("salesAging.totalLabel")} {formatRp(totalPiutang)}
//           </span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200">
//           {totalPiutang > 0 ? (
//             <>
//               <div style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }} className="bg-emerald-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData.belum_jatuh_tempo) > 10 && `${Math.round(pct(agingData.belum_jatuh_tempo))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["1_30_hari"])}%` }} className="bg-amber-400 h-full flex items-center justify-center text-[10px] text-amber-900 font-bold">
//                 {pct(agingData["1_30_hari"]) > 10 && `${Math.round(pct(agingData["1_30_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["31_60_hari"])}%` }} className="bg-orange-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData["31_60_hari"]) > 10 && `${Math.round(pct(agingData["31_60_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["61_90_hari"])}%` }} className="bg-rose-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData["61_90_hari"]) > 10 && `${Math.round(pct(agingData["61_90_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData.lebih_90_hari)}%` }} className="bg-red-700 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData.lebih_90_hari) > 10 && `${Math.round(pct(agingData.lebih_90_hari))}%`}
//               </div>
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               {t("salesAging.allPaid")}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 print:hidden">
//           <h3 className="font-bold text-slate-800">{t("salesAging.tableTitle")}</h3>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colCustomer")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colPhone")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colRefNo")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colDueDate")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesAging.colStatusOverdue")}</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("salesAging.colRemaining")}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
//                     {t("salesAging.loading")}
//                   </td>
//                 </tr>
//               ) : details.length > 0 ? (
//                 details.map((row) => (
//                   <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-bold text-slate-800">{row.customer}</td>
//                     <td className="p-4 text-sm text-slate-600">{row.phone || t("salesAging.noPhone")}</td>
//                     <td className="p-4 text-sm font-bold text-indigo-700">{row.reference_no}</td>
//                     <td className="p-4 text-sm text-slate-600">
//                       {new Date(row.due_date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB")}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           {t("salesAging.statusSafe")}
//                         </span>
//                       ) : row.category === "1_30_hari" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
//                           {t("salesAging.statusLate", { days: row.days_overdue })}
//                         </span>
//                       ) : row.category === "31_60_hari" ? (
//                         <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
//                           {t("salesAging.statusLate", { days: row.days_overdue })}
//                         </span>
//                       ) : row.category === "61_90_hari" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-bold">
//                           {t("salesAging.statusLate", { days: row.days_overdue })}
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
//                           {t("salesAging.statusBadDebt", { days: row.days_overdue })}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-black text-slate-800 text-right">
//                       {Math.round(row.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 font-bold">
//                     {t("salesAging.empty")}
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

// // src/pages/sales/SalesAgingPage.tsx
// import { useEffect, useState } from "react";
// import { PieChart, Printer } from "lucide-react";
// import api from "../lib/api";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingRow = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone?: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
//   items?: { product_sku: string; quantity: number; product?: { name: string; unit?: string } }[];
// };

// const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function SalesAgingPage() {
//   const [agingData, setAgingData] = useState<AgingData>({
//     belum_jatuh_tempo: 0,
//     "1_30_hari": 0,
//     "31_60_hari": 0,
//     "61_90_hari": 0,
//     lebih_90_hari: 0,
//   });
//   const [details, setDetails] = useState<AgingRow[]>([]);
//   const [totalPiutang, setTotalPiutang] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.get("/sales/aging").then((res) => {
//       const d = res.data?.data;
//       if (d?.agingData) setAgingData(d.agingData);
//       setDetails(d?.details ?? []);
//       setTotalPiutang(Number(d?.totalPiutang ?? 0));
//     }).finally(() => setLoading(false));
//   }, []);

//   const pct = (val: number) => (totalPiutang > 0 ? (val / totalPiutang) * 100 : 0);

//   if (loading) return <div className="p-10 text-center text-slate-500">Memuat laporan umur piutang...</div>;

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold flex items-center gap-3">
//             <PieChart className="text-indigo-600 w-7 h-7" /> Laporan Umur Piutang
//           </h1>
//           <p className="text-slate-500 mt-1">Account Receivable (AR) Aging - Ringkasan Tagihan Pelanggan</p>
//         </div>
//         <button
//           onClick={() => window.print()}
//           className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 print:hidden"
//         >
//           <Printer className="w-4 h-4" /> Cetak Laporan Penagihan
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-center">
//           <h4 className="text-emerald-800 font-bold text-xs uppercase mb-1">Belum Jatuh Tempo</h4>
//           <p className="text-lg font-black text-emerald-600">{formatRp(agingData.belum_jatuh_tempo)}</p>
//         </div>
//         <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-center">
//           <h4 className="text-amber-800 font-bold text-xs uppercase mb-1">Menunggak 1-30 Hari</h4>
//           <p className="text-lg font-black text-amber-600">{formatRp(agingData["1_30_hari"])}</p>
//         </div>
//         <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl text-center">
//           <h4 className="text-orange-800 font-bold text-xs uppercase mb-1">Menunggak 31-60 Hari</h4>
//           <p className="text-lg font-black text-orange-600">{formatRp(agingData["31_60_hari"])}</p>
//         </div>
//         <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl text-center">
//           <h4 className="text-rose-800 font-bold text-xs uppercase mb-1">Menunggak 61-90 Hari</h4>
//           <p className="text-lg font-black text-rose-600">{formatRp(agingData["61_90_hari"])}</p>
//         </div>
//         <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-center">
//           <h4 className="text-red-900 font-bold text-xs uppercase mb-1">Macet &gt; 90 Hari</h4>
//           <p className="text-lg font-black text-red-700">{formatRp(agingData.lebih_90_hari)}</p>
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm print:hidden">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700">Rasio Kesehatan Piutang Usaha (AR Health)</h3>
//           <span className="font-black text-indigo-700 text-lg">Total: {formatRp(totalPiutang)}</span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200">
//           {totalPiutang > 0 ? (
//             <>
//               <div style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }} className="bg-emerald-500 h-full" />
//               <div style={{ width: `${pct(agingData["1_30_hari"])}%` }} className="bg-amber-400 h-full" />
//               <div style={{ width: `${pct(agingData["31_60_hari"])}%` }} className="bg-orange-500 h-full" />
//               <div style={{ width: `${pct(agingData["61_90_hari"])}%` }} className="bg-rose-500 h-full" />
//               <div style={{ width: `${pct(agingData.lebih_90_hari)}%` }} className="bg-red-700 h-full" />
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               SELURUH PIUTANG TELAH LUNAS
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b bg-slate-50 font-bold">Daftar Tagihan Belum Lunas (Prioritas Penagihan)</div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 border-b text-sm text-slate-600">
//               <tr>
//                 <th className="p-4">Pelanggan</th>
//                 <th className="p-4">Telepon</th>
//                 <th className="p-4">No. Referensi (SO)</th>
//                 <th className="p-4">Produk</th>
//                 <th className="p-4">Jatuh Tempo</th>
//                 <th className="p-4 text-center">Status</th>
//                 <th className="p-4 text-right">Sisa Tagihan (Rp)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {details.length === 0 ? (
//                 <tr><td colSpan={7} className="p-10 text-center text-slate-500 font-bold">Tidak ada piutang yang belum tertagih saat ini.</td></tr>
//               ) : (
//                 details.map((row) => (
//                   <tr key={row.id} className="border-b hover:bg-slate-50 text-sm">
//                     <td className="p-4 font-bold">{row.customer}</td>
//                     <td className="p-4 text-slate-600">{row.phone || "Tidak ada nomor"}</td>
//                     <td className="p-4 font-bold text-indigo-700">{row.reference_no}</td>
//                     <td className="p-4 text-xs max-w-[220px]">
//                       {row.items && row.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold truncate">{row.items[0].product?.name || row.items[0].product_sku}</div>
//                           <span className="text-[11px] text-slate-500">{row.items[0].quantity} {row.items[0].product?.unit || "Unit"}</span>
//                         </div>
//                       ) : row.items && row.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {row.items.map((it, i) => (
//                             <li key={i} className="flex justify-between gap-2 bg-slate-50 px-2 py-0.5 rounded border">
//                               <span className="truncate">• {it.product?.name || it.product_sku}</span>
//                               <span className="text-[10px] font-bold text-indigo-600 shrink-0">{it.quantity}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : "-"}
//                     </td>
//                     <td className="p-4 text-slate-600">{new Date(row.due_date).toLocaleDateString("id-ID")}</td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">Aman</span>
//                       ) : (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 font-black text-right">{row.total.toLocaleString("id-ID")}</td>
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

// // src/pages/sales/SalesAgingPage.tsx
// import { useEffect, useState } from "react";
// import { PieChart, Printer } from "lucide-react";
// import api from "../lib/api";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingRow = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone?: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
//   items?: {
//     product_sku: string;
//     quantity: number;
//     product?: { name: string; unit?: string };
//   }[];
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function SalesAgingPage() {
//   const [agingData, setAgingData] = useState<AgingData>({
//     belum_jatuh_tempo: 0,
//     "1_30_hari": 0,
//     "31_60_hari": 0,
//     "61_90_hari": 0,
//     lebih_90_hari: 0,
//   });
//   const [details, setDetails] = useState<AgingRow[]>([]);
//   const [totalPiutang, setTotalPiutang] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get("/sales/aging")
//       .then((res) => {
//         const d = res.data?.data;
//         if (d?.agingData) setAgingData(d.agingData);
//         setDetails(d?.details ?? []);
//         setTotalPiutang(Number(d?.totalPiutang ?? 0));
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const pct = (val: number) =>
//     totalPiutang > 0 ? (val / totalPiutang) * 100 : 0;

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-48" />
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <PieChart className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Laporan Umur Piutang
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Account Receivable (AR) Aging - Ringkasan Tagihan Pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 print:hidden transition-colors"
//         >
//           <Printer className="w-4 h-4" /> Cetak Laporan Penagihan
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-emerald-800 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
//             Belum Jatuh Tempo
//           </h4>
//           <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
//             {formatRp(agingData.belum_jatuh_tempo)}
//           </p>
//         </div>
//         <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase mb-1">
//             Menunggak 1-30 Hari
//           </h4>
//           <p className="text-lg font-black text-amber-600 dark:text-amber-400">
//             {formatRp(agingData["1_30_hari"])}
//           </p>
//         </div>
//         <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-orange-800 dark:text-orange-400 font-bold text-xs uppercase mb-1">
//             Menunggak 31-60 Hari
//           </h4>
//           <p className="text-lg font-black text-orange-600 dark:text-orange-400">
//             {formatRp(agingData["31_60_hari"])}
//           </p>
//         </div>
//         <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-rose-800 dark:text-rose-400 font-bold text-xs uppercase mb-1">
//             Menunggak 61-90 Hari
//           </h4>
//           <p className="text-lg font-black text-rose-600 dark:text-rose-400">
//             {formatRp(agingData["61_90_hari"])}
//           </p>
//         </div>
//         <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-red-900 dark:text-red-400 font-bold text-xs uppercase mb-1">
//             Macet &gt; 90 Hari
//           </h4>
//           <p className="text-lg font-black text-red-700 dark:text-red-400">
//             {formatRp(agingData.lebih_90_hari)}
//           </p>
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm print:hidden transition-colors">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200">
//             Rasio Kesehatan Piutang Usaha (AR Health)
//           </h3>
//           <span className="font-black text-indigo-700 dark:text-indigo-400 text-lg">
//             Total: {formatRp(totalPiutang)}
//           </span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
//           {totalPiutang > 0 ? (
//             <>
//               <div
//                 style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }}
//                 className="bg-emerald-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["1_30_hari"])}%` }}
//                 className="bg-amber-400 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["31_60_hari"])}%` }}
//                 className="bg-orange-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["61_90_hari"])}%` }}
//                 className="bg-rose-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData.lebih_90_hari)}%` }}
//                 className="bg-red-700 h-full"
//               />
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 dark:bg-slate-700 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               SELURUH PIUTANG TELAH LUNAS
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white">
//           Daftar Tagihan Belum Lunas (Prioritas Penagihan)
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">Pelanggan</th>
//                 <th className="p-4">Telepon</th>
//                 <th className="p-4">No. Referensi (SO)</th>
//                 <th className="p-4">Produk</th>
//                 <th className="p-4">Jatuh Tempo</th>
//                 <th className="p-4 text-center">Status</th>
//                 <th className="p-4 text-right">Sisa Tagihan (Rp)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {details.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-bold"
//                   >
//                     Tidak ada piutang yang belum tertagih saat ini.
//                   </td>
//                 </tr>
//               ) : (
//                 details.map((row) => (
//                   <tr
//                     key={row.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors"
//                   >
//                     <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
//                       {row.customer}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {row.phone || "Tidak ada nomor"}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {row.reference_no}
//                     </td>
//                     <td className="p-4 text-xs max-w-[220px]">
//                       {row.items && row.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {row.items[0].product?.name ||
//                               row.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {row.items[0].quantity}{" "}
//                             {row.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : row.items && row.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {row.items.map((it, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {it.product?.name || it.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
//                                 {it.quantity}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {new Date(row.due_date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold">
//                           Aman
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 font-black text-slate-800 dark:text-white text-right">
//                       {row.total.toLocaleString("id-ID")}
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

// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState, useCallback, useRef } from "react";
// import { PieChart, Printer } from "lucide-react";
// import api from "../lib/api";
// import { readSwrCache, writeSwrCache } from "../lib/swrCache";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingRow = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone?: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
//   items?: {
//     product_sku: string;
//     quantity: number;
//     product?: { name: string; unit?: string };
//   }[];
// };

// type AgingCache = {
//   agingData: AgingData;
//   details: AgingRow[];
//   totalPiutang: number;
// };

// const CACHE_KEY = "bmp_sales_aging_v1";

// const EMPTY_AGING: AgingData = {
//   belum_jatuh_tempo: 0,
//   "1_30_hari": 0,
//   "31_60_hari": 0,
//   "61_90_hari": 0,
//   lebih_90_hari: 0,
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function SalesAgingPage() {
//   const initialCacheRef = useRef<AgingCache | null>(
//     readSwrCache<AgingCache>(CACHE_KEY)
//   );

//   const [agingData, setAgingData] = useState<AgingData>(
//     () => initialCacheRef.current?.agingData ?? EMPTY_AGING
//   );
//   const [details, setDetails] = useState<AgingRow[]>(
//     () => initialCacheRef.current?.details ?? []
//   );
//   const [totalPiutang, setTotalPiutang] = useState<number>(
//     () => initialCacheRef.current?.totalPiutang ?? 0
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

//   const fetchAging = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/aging", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AgingCache = {
//         agingData: d?.agingData ?? EMPTY_AGING,
//         details: d?.details ?? [],
//         totalPiutang: Number(d?.totalPiutang ?? 0),
//       };
//       setAgingData(fresh.agingData);
//       setDetails(fresh.details);
//       setTotalPiutang(fresh.totalPiutang);
//       writeSwrCache(CACHE_KEY, fresh);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAging(false);
//     const handleUpdated = () => fetchAging(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAging]);

//   const pct = (val: number) =>
//     totalPiutang > 0 ? (val / totalPiutang) * 100 : 0;

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-48" />
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <PieChart className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Laporan Umur Piutang
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Account Receivable (AR) Aging - Ringkasan Tagihan Pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 print:hidden transition-colors"
//         >
//           <Printer className="w-4 h-4" /> Cetak Laporan Penagihan
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-emerald-800 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
//             Belum Jatuh Tempo
//           </h4>
//           <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
//             {formatRp(agingData.belum_jatuh_tempo)}
//           </p>
//         </div>
//         <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase mb-1">
//             Menunggak 1-30 Hari
//           </h4>
//           <p className="text-lg font-black text-amber-600 dark:text-amber-400">
//             {formatRp(agingData["1_30_hari"])}
//           </p>
//         </div>
//         <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-orange-800 dark:text-orange-400 font-bold text-xs uppercase mb-1">
//             Menunggak 31-60 Hari
//           </h4>
//           <p className="text-lg font-black text-orange-600 dark:text-orange-400">
//             {formatRp(agingData["31_60_hari"])}
//           </p>
//         </div>
//         <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-rose-800 dark:text-rose-400 font-bold text-xs uppercase mb-1">
//             Menunggak 61-90 Hari
//           </h4>
//           <p className="text-lg font-black text-rose-600 dark:text-rose-400">
//             {formatRp(agingData["61_90_hari"])}
//           </p>
//         </div>
//         <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-red-900 dark:text-red-400 font-bold text-xs uppercase mb-1">
//             Macet &gt; 90 Hari
//           </h4>
//           <p className="text-lg font-black text-red-700 dark:text-red-400">
//             {formatRp(agingData.lebih_90_hari)}
//           </p>
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm print:hidden transition-colors">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200">
//             Rasio Kesehatan Piutang Usaha (AR Health)
//           </h3>
//           <span className="font-black text-indigo-700 dark:text-indigo-400 text-lg">
//             Total: {formatRp(totalPiutang)}
//           </span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
//           {totalPiutang > 0 ? (
//             <>
//               <div
//                 style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }}
//                 className="bg-emerald-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["1_30_hari"])}%` }}
//                 className="bg-amber-400 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["31_60_hari"])}%` }}
//                 className="bg-orange-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["61_90_hari"])}%` }}
//                 className="bg-rose-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData.lebih_90_hari)}%` }}
//                 className="bg-red-700 h-full"
//               />
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 dark:bg-slate-700 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               SELURUH PIUTANG TELAH LUNAS
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white">
//           Daftar Tagihan Belum Lunas (Prioritas Penagihan)
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">Pelanggan</th>
//                 <th className="p-4">Telepon</th>
//                 <th className="p-4">No. Referensi (SO)</th>
//                 <th className="p-4">Produk</th>
//                 <th className="p-4">Jatuh Tempo</th>
//                 <th className="p-4 text-center">Status</th>
//                 <th className="p-4 text-right">Sisa Tagihan (Rp)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {details.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-bold"
//                   >
//                     Tidak ada piutang yang belum tertagih saat ini.
//                   </td>
//                 </tr>
//               ) : (
//                 details.map((row) => (
//                   <tr
//                     key={row.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors"
//                   >
//                     <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
//                       {row.customer}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {row.phone || "Tidak ada nomor"}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {row.reference_no}
//                     </td>
//                     <td className="p-4 text-xs max-w-[220px]">
//                       {row.items && row.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {row.items[0].product?.name ||
//                               row.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {row.items[0].quantity}{" "}
//                             {row.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : row.items && row.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {row.items.map((it, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {it.product?.name || it.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
//                                 {it.quantity}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {new Date(row.due_date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold">
//                           Aman
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 font-black text-slate-800 dark:text-white text-right">
//                       {row.total.toLocaleString("id-ID")}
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

// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import { PieChart, Printer, Search, X, RotateCcw } from "lucide-react";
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

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingRow = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone?: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
//   items?: {
//     product_sku: string;
//     quantity: number;
//     product?: { name: string; unit?: string };
//   }[];
// };

// type AgingCache = {
//   agingData: AgingData;
//   details: AgingRow[];
//   totalPiutang: number;
// };

// type AgingTextCol =
//   | "customer"
//   | "phone"
//   | "reference_no"
//   | "product"
//   | "status";
// type AgingSortCol = AgingTextCol | "due_date" | "total";

// const AGING_TEXT_COLS: readonly AgingTextCol[] = [
//   "customer",
//   "phone",
//   "reference_no",
//   "product",
//   "status",
// ];

// const AGING_COL_LABELS: Record<AgingSortCol, string> = {
//   customer: "Pelanggan",
//   phone: "Telepon",
//   reference_no: "No. Referensi (SO)",
//   product: "Produk",
//   due_date: "Jatuh Tempo",
//   status: "Status",
//   total: "Sisa Tagihan (Rp)",
// };

// const CACHE_KEY = "bmp_sales_aging_v1";

// const EMPTY_AGING: AgingData = {
//   belum_jatuh_tempo: 0,
//   "1_30_hari": 0,
//   "31_60_hari": 0,
//   "61_90_hari": 0,
//   lebih_90_hari: 0,
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getAgingStatusText = (row: AgingRow) =>
//   row.category === "belum_jatuh_tempo"
//     ? "Aman"
//     : `Telat ${row.days_overdue} Hari`;

// const getItemsSummary = (items?: AgingRow["items"]) =>
//   (items ?? [])
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items?: AgingRow["items"]) =>
//   items?.[0]?.product?.name || items?.[0]?.product_sku || "";

// export default function SalesAgingPage() {
//   const initialCacheRef = useRef<AgingCache | null>(
//     readSwrCache<AgingCache>(CACHE_KEY)
//   );

//   const [agingData, setAgingData] = useState<AgingData>(
//     () => initialCacheRef.current?.agingData ?? EMPTY_AGING
//   );
//   const [details, setDetails] = useState<AgingRow[]>(
//     () => initialCacheRef.current?.details ?? []
//   );
//   const [totalPiutang, setTotalPiutang] = useState<number>(
//     () => initialCacheRef.current?.totalPiutang ?? 0
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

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
//   } = useTableColumnControls<AgingTextCol, AgingSortCol>(AGING_TEXT_COLS);

//   const fetchAging = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/aging", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AgingCache = {
//         agingData: d?.agingData ?? EMPTY_AGING,
//         details: d?.details ?? [],
//         totalPiutang: Number(d?.totalPiutang ?? 0),
//       };
//       setAgingData(fresh.agingData);
//       setDetails(fresh.details);
//       setTotalPiutang(fresh.totalPiutang);
//       writeSwrCache(CACHE_KEY, fresh);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAging(false);
//     const handleUpdated = () => fetchAging(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAging]);

//   const extractTextCol = useCallback(
//     (row: AgingRow, col: AgingTextCol): string => {
//       switch (col) {
//         case "customer":
//           return row.customer || "";
//         case "phone":
//           return row.phone || "";
//         case "reference_no":
//           return row.reference_no || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "status":
//           return getAgingStatusText(row);
//       }
//     },
//     []
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(details, AGING_TEXT_COLS, extractTextCol),
//     [details, extractTextCol]
//   );

//   const displayedDetails = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = details.filter((row) => {
//       const statusText = getAgingStatusText(row);

//       if (q !== "") {
//         const haystack = [
//           row.customer,
//           row.phone || "",
//           row.reference_no,
//           statusText,
//           new Date(row.due_date).toLocaleDateString("id-ID"),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.customer, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(row.phone, columnFilters.phone))
//         return false;
//       if (
//         !matchesTextColumnFilter(row.reference_no, columnFilters.reference_no)
//       )
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [details, search, columnFilters, sortConfig, extractTextCol]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const pct = (val: number) =>
//     totalPiutang > 0 ? (val / totalPiutang) * 100 : 0;

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-48" />
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <PieChart className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             Laporan Umur Piutang
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             Account Receivable (AR) Aging - Ringkasan Tagihan Pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 print:hidden transition-colors"
//         >
//           <Printer className="w-4 h-4" /> Cetak Laporan Penagihan
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-emerald-800 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
//             Belum Jatuh Tempo
//           </h4>
//           <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
//             {formatRp(agingData.belum_jatuh_tempo)}
//           </p>
//         </div>
//         <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase mb-1">
//             Menunggak 1-30 Hari
//           </h4>
//           <p className="text-lg font-black text-amber-600 dark:text-amber-400">
//             {formatRp(agingData["1_30_hari"])}
//           </p>
//         </div>
//         <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-orange-800 dark:text-orange-400 font-bold text-xs uppercase mb-1">
//             Menunggak 31-60 Hari
//           </h4>
//           <p className="text-lg font-black text-orange-600 dark:text-orange-400">
//             {formatRp(agingData["31_60_hari"])}
//           </p>
//         </div>
//         <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-rose-800 dark:text-rose-400 font-bold text-xs uppercase mb-1">
//             Menunggak 61-90 Hari
//           </h4>
//           <p className="text-lg font-black text-rose-600 dark:text-rose-400">
//             {formatRp(agingData["61_90_hari"])}
//           </p>
//         </div>
//         <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-red-900 dark:text-red-400 font-bold text-xs uppercase mb-1">
//             Macet &gt; 90 Hari
//           </h4>
//           <p className="text-lg font-black text-red-700 dark:text-red-400">
//             {formatRp(agingData.lebih_90_hari)}
//           </p>
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm print:hidden transition-colors">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200">
//             Rasio Kesehatan Piutang Usaha (AR Health)
//           </h3>
//           <span className="font-black text-indigo-700 dark:text-indigo-400 text-lg">
//             Total: {formatRp(totalPiutang)}
//           </span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
//           {totalPiutang > 0 ? (
//             <>
//               <div
//                 style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }}
//                 className="bg-emerald-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["1_30_hari"])}%` }}
//                 className="bg-amber-400 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["31_60_hari"])}%` }}
//                 className="bg-orange-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["61_90_hari"])}%` }}
//                 className="bg-rose-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData.lebih_90_hari)}%` }}
//                 className="bg-red-700 h-full"
//               />
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 dark:bg-slate-700 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               SELURUH PIUTANG TELAH LUNAS
//             </div>
//           )}
//         </div>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 print:hidden transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Cari pelanggan, telepon, no. SO, produk, atau status tunggakan (real-time)..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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

//         <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//           <span>
//             Menampilkan{" "}
//             <b className="text-slate-800 dark:text-white">
//               {displayedDetails.length}
//             </b>{" "}
//             dari{" "}
//             <b className="text-slate-800 dark:text-white">{details.length}</b>{" "}
//             tagihan piutang
//           </span>

//           {hasAnyFilterOrSort && (
//             <div className="flex flex-wrap items-center gap-1.5">
//               {AGING_TEXT_COLS.map((col) => {
//                 const f = columnFilters[col];
//                 if (!f.text.trim() && !f.firstLetter) return null;
//                 return (
//                   <span
//                     key={col}
//                     className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                   >
//                     {AGING_COL_LABELS[col]}:
//                     {f.firstLetter && ` Awal "${f.firstLetter}"`}
//                     {f.firstLetter && f.text.trim() && " +"}
//                     {f.text.trim() && ` "${f.text.trim()}"`}
//                     <button
//                       type="button"
//                       onClick={() => resetColumnFilter(col)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 );
//               })}
//               {sortConfig && (
//                 <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                   Urut: {AGING_COL_LABELS[sortConfig.key]} (
//                   {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                   <button
//                     type="button"
//                     onClick={() => setSortConfig(null)}
//                     className="hover:text-red-500"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white">
//           Daftar Tagihan Belum Lunas (Prioritas Penagihan)
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Pelanggan"
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="Telepon"
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label="No. Referensi (SO)"
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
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
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label="Jatuh Tempo"
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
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
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label="Sisa Tagihan (Rp)"
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {displayedDetails.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-bold"
//                   >
//                     {hasAnyFilterOrSort
//                       ? "Tidak ada data piutang yang cocok dengan pencarian atau filter."
//                       : "Tidak ada piutang yang belum tertagih saat ini."}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedDetails.map((row) => (
//                   <tr
//                     key={row.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors"
//                   >
//                     <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
//                       {row.customer}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {row.phone || "Tidak ada nomor"}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {row.reference_no}
//                     </td>
//                     <td className="p-4 text-xs max-w-[220px]">
//                       {row.items && row.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {row.items[0].product?.name ||
//                               row.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {row.items[0].quantity}{" "}
//                             {row.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : row.items && row.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {row.items.map((it, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {it.product?.name || it.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
//                                 {it.quantity}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {new Date(row.due_date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold">
//                           Aman
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 font-black text-slate-800 dark:text-white text-right">
//                       {row.total.toLocaleString("id-ID")}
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
//         columnLabels={AGING_COL_LABELS}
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

// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import { PieChart, Printer, Search, X, RotateCcw } from "lucide-react";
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
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingRow = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone?: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
//   items?: {
//     product_sku: string;
//     quantity: number;
//     product?: { name: string; unit?: string };
//   }[];
// };

// type AgingCache = {
//   agingData: AgingData;
//   details: AgingRow[];
//   totalPiutang: number;
// };

// type AgingTextCol =
//   | "customer"
//   | "phone"
//   | "reference_no"
//   | "product"
//   | "status";
// type AgingSortCol = AgingTextCol | "due_date" | "total";

// const AGING_TEXT_COLS: readonly AgingTextCol[] = [
//   "customer",
//   "phone",
//   "reference_no",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_aging_v1";

// const EMPTY_AGING: AgingData = {
//   belum_jatuh_tempo: 0,
//   "1_30_hari": 0,
//   "31_60_hari": 0,
//   "61_90_hari": 0,
//   lebih_90_hari: 0,
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items?: AgingRow["items"]) =>
//   (items ?? [])
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items?: AgingRow["items"]) =>
//   items?.[0]?.product?.name || items?.[0]?.product_sku || "";

// export default function SalesAgingPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const getAgingStatusText = useCallback(
//     (row: AgingRow) =>
//       row.category === "belum_jatuh_tempo"
//         ? t("salesAging.statusSafeShort")
//         : t("salesAging.statusLate", { days: row.days_overdue }),
//     [t]
//   );

//   const colLabels = useMemo<Record<AgingSortCol, string>>(
//     () => ({
//       customer: t("salesAging.colCustomer"),
//       phone: t("salesAging.colPhone"),
//       reference_no: t("salesAging.colRefNo"),
//       product: t("salesAging.colProduct"),
//       due_date: t("salesAging.colDueDate"),
//       status: t("salesAging.colStatusOverdue"),
//       total: t("salesAging.colRemaining"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<AgingCache | null>(
//     readSwrCache<AgingCache>(CACHE_KEY)
//   );

//   const [agingData, setAgingData] = useState<AgingData>(
//     () => initialCacheRef.current?.agingData ?? EMPTY_AGING
//   );
//   const [details, setDetails] = useState<AgingRow[]>(
//     () => initialCacheRef.current?.details ?? []
//   );
//   const [totalPiutang, setTotalPiutang] = useState<number>(
//     () => initialCacheRef.current?.totalPiutang ?? 0
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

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
//   } = useTableColumnControls<AgingTextCol, AgingSortCol>(AGING_TEXT_COLS);

//   const fetchAging = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/aging", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AgingCache = {
//         agingData: d?.agingData ?? EMPTY_AGING,
//         details: d?.details ?? [],
//         totalPiutang: Number(d?.totalPiutang ?? 0),
//       };
//       setAgingData(fresh.agingData);
//       setDetails(fresh.details);
//       setTotalPiutang(fresh.totalPiutang);
//       writeSwrCache(CACHE_KEY, fresh);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAging(false);
//     const handleUpdated = () => fetchAging(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAging]);

//   const extractTextCol = useCallback(
//     (row: AgingRow, col: AgingTextCol): string => {
//       switch (col) {
//         case "customer":
//           return row.customer || "";
//         case "phone":
//           return row.phone || "";
//         case "reference_no":
//           return row.reference_no || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "status":
//           return getAgingStatusText(row);
//       }
//     },
//     [getAgingStatusText]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(details, AGING_TEXT_COLS, extractTextCol),
//     [details, extractTextCol]
//   );

//   const displayedDetails = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = details.filter((row) => {
//       const statusText = getAgingStatusText(row);

//       if (q !== "") {
//         const haystack = [
//           row.customer,
//           row.phone || "",
//           row.reference_no,
//           statusText,
//           new Date(row.due_date).toLocaleDateString(dateLocale),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.customer, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(row.phone, columnFilters.phone))
//         return false;
//       if (
//         !matchesTextColumnFilter(row.reference_no, columnFilters.reference_no)
//       )
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     details,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     getAgingStatusText,
//     dateLocale,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const pct = (val: number) =>
//     totalPiutang > 0 ? (val / totalPiutang) * 100 : 0;

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-48" />
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <PieChart className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesAging.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesAging.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 print:hidden transition-colors"
//         >
//           <Printer className="w-4 h-4" /> {t("salesAging.printBtn")}
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-emerald-800 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.notDue")}
//           </h4>
//           <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
//             {formatRp(agingData.belum_jatuh_tempo)}
//           </p>
//         </div>
//         <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue1_30")}
//           </h4>
//           <p className="text-lg font-black text-amber-600 dark:text-amber-400">
//             {formatRp(agingData["1_30_hari"])}
//           </p>
//         </div>
//         <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-orange-800 dark:text-orange-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue31_60")}
//           </h4>
//           <p className="text-lg font-black text-orange-600 dark:text-orange-400">
//             {formatRp(agingData["31_60_hari"])}
//           </p>
//         </div>
//         <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-rose-800 dark:text-rose-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue61_90")}
//           </h4>
//           <p className="text-lg font-black text-rose-600 dark:text-rose-400">
//             {formatRp(agingData["61_90_hari"])}
//           </p>
//         </div>
//         <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-red-900 dark:text-red-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue90Plus")}
//           </h4>
//           <p className="text-lg font-black text-red-700 dark:text-red-400">
//             {formatRp(agingData.lebih_90_hari)}
//           </p>
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm print:hidden transition-colors">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200">
//             {t("salesAging.healthTitle")}
//           </h3>
//           <span className="font-black text-indigo-700 dark:text-indigo-400 text-lg">
//             {t("salesAging.totalLabel")} {formatRp(totalPiutang)}
//           </span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
//           {totalPiutang > 0 ? (
//             <>
//               <div
//                 style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }}
//                 className="bg-emerald-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["1_30_hari"])}%` }}
//                 className="bg-amber-400 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["31_60_hari"])}%` }}
//                 className="bg-orange-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["61_90_hari"])}%` }}
//                 className="bg-rose-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData.lebih_90_hari)}%` }}
//                 className="bg-red-700 h-full"
//               />
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 dark:bg-slate-700 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               {t("salesAging.allPaid")}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* LIVE SEARCH 0ms + CHIP FILTER */}
//       <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-3 print:hidden transition-colors">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder={t("salesAging.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div>

//         <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//           <span>
//             {t("table.showingOf", {
//               shown: displayedDetails.length,
//               total: details.length,
//             })}{" "}
//             {t("salesAging.docUnit")}
//           </span>

//           {hasAnyFilterOrSort && (
//             <div className="flex flex-wrap items-center gap-1.5">
//               {AGING_TEXT_COLS.map((col) => {
//                 const f = columnFilters[col];
//                 if (!f.text.trim() && !f.firstLetter) return null;
//                 return (
//                   <span
//                     key={col}
//                     className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                   >
//                     {colLabels[col]}:
//                     {f.firstLetter &&
//                       ` ${t("table.startsWith")} "${f.firstLetter}"`}
//                     {f.firstLetter && f.text.trim() && " +"}
//                     {f.text.trim() && ` "${f.text.trim()}"`}
//                     <button
//                       type="button"
//                       onClick={() => resetColumnFilter(col)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 );
//               })}
//               {sortConfig && (
//                 <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                   {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
//                   {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                   <button
//                     type="button"
//                     onClick={() => setSortConfig(null)}
//                     className="hover:text-red-500"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white">
//           {t("salesAging.tableTitle")}
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.customer}
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.phone}
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reference_no}
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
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
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.due_date}
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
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
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.total}
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {displayedDetails.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-bold"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesAging.emptyFiltered")
//                       : t("salesAging.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedDetails.map((row) => (
//                   <tr
//                     key={row.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors"
//                   >
//                     <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
//                       {row.customer}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {row.phone || t("salesAging.noPhone")}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {row.reference_no}
//                     </td>
//                     <td className="p-4 text-xs max-w-[220px]">
//                       {row.items && row.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {row.items[0].product?.name ||
//                               row.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {row.items[0].quantity}{" "}
//                             {row.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : row.items && row.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {row.items.map((it, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 • {it.product?.name || it.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
//                                 {it.quantity}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {new Date(row.due_date).toLocaleDateString(dateLocale)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold">
//                           {t("salesAging.statusSafeShort")}
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold">
//                           {t("salesAging.statusLate", {
//                             days: row.days_overdue,
//                           })}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 font-black text-slate-800 dark:text-white text-right">
//                       {row.total.toLocaleString("id-ID")}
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

// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState, useCallback, useMemo, useRef } from "react";
// import { PieChart, Printer, Search, X, RotateCcw } from "lucide-react";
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
//   compareDateStrings,
// } from "../components/TableColumnTools";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingRow = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone?: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
//   items?: {
//     product_sku: string;
//     quantity: number;
//     product?: { name: string; unit?: string };
//   }[];
// };

// type AgingCache = {
//   agingData: AgingData;
//   details: AgingRow[];
//   totalPiutang: number;
// };

// type AgingTextCol =
//   | "customer"
//   | "phone"
//   | "reference_no"
//   | "product"
//   | "status";
// type AgingSortCol = AgingTextCol | "due_date" | "total";

// const AGING_TEXT_COLS: readonly AgingTextCol[] = [
//   "customer",
//   "phone",
//   "reference_no",
//   "product",
//   "status",
// ];

// const CACHE_KEY = "bmp_sales_aging_v1";

// const EMPTY_AGING: AgingData = {
//   belum_jatuh_tempo: 0,
//   "1_30_hari": 0,
//   "31_60_hari": 0,
//   "61_90_hari": 0,
//   lebih_90_hari: 0,
// };

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// const getItemsSummary = (items?: AgingRow["items"]) =>
//   (items ?? [])
//     .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
//     .join(", ");

// const getFirstProductName = (items?: AgingRow["items"]) =>
//   items?.[0]?.product?.name || items?.[0]?.product_sku || "";

// const escapeHtml = (str?: string | null): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// const buildSalesAgingHtml = (params: {
//   title: string;
//   subtitle: string;
//   tableTitle: string;
//   totalLabel: string;
//   emptyLabel: string;
//   noPhoneLabel: string;
//   metricLabels: {
//     notDue: string;
//     d1_30: string;
//     d31_60: string;
//     d61_90: string;
//     d90Plus: string;
//   };
//   colLabels: Record<AgingSortCol, string>;
//   agingData: AgingData;
//   totalPiutang: number;
//   rows: AgingRow[];
//   dateLocale: string;
//   getStatusText: (row: AgingRow) => string;
// }): string => {
//   const {
//     title,
//     subtitle,
//     tableTitle,
//     totalLabel,
//     emptyLabel,
//     noPhoneLabel,
//     metricLabels,
//     colLabels,
//     agingData,
//     totalPiutang,
//     rows,
//     dateLocale,
//     getStatusText,
//   } = params;

//   const printedAt = new Date().toLocaleString(dateLocale, {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   const displayedTotal = rows.reduce((s, r) => s + Number(r.total ?? 0), 0);

//   const rowsHtml =
//     rows.length === 0
//       ? `<tr><td colspan="7" class="center text-muted" style="padding: 16px;">${escapeHtml(
//           emptyLabel
//         )}</td></tr>`
//       : rows
//           .map((row) => {
//             const isSafe = row.category === "belum_jatuh_tempo";
//             const statusText = getStatusText(row);
//             const itemsHtml =
//               row.items && row.items.length > 0
//                 ? row.items
//                     .map(
//                       (it) =>
//                         `<div class="item-line">&bull; ${escapeHtml(
//                           it.product?.name || it.product_sku
//                         )} <span class="item-qty">(${Number(
//                           it.quantity ?? 0
//                         ).toLocaleString("id-ID")} ${escapeHtml(
//                           it.product?.unit || "Unit"
//                         )})</span></div>`
//                     )
//                     .join("")
//                 : "-";

//             return `
//               <tr>
//                 <td class="bold">${escapeHtml(row.customer)}</td>
//                 <td>${escapeHtml(row.phone || noPhoneLabel)}</td>
//                 <td class="bold font-mono text-indigo">${escapeHtml(
//                   row.reference_no
//                 )}</td>
//                 <td class="items-cell">${itemsHtml}</td>
//                 <td class="center">${escapeHtml(
//                   new Date(row.due_date).toLocaleDateString(dateLocale)
//                 )}</td>
//                 <td class="center">
//                   <span class="badge ${isSafe ? "badge-safe" : "badge-late"}">${escapeHtml(
//               statusText
//             )}</span>
//                 </td>
//                 <td class="right bold">${escapeHtml(
//                   formatRp(Number(row.total ?? 0))
//                 )}</td>
//               </tr>`;
//           })
//           .join("");

//   return `<!DOCTYPE html>
// <html lang="${dateLocale.startsWith("en") ? "en" : "id"}">
// <head>
//   <meta charset="UTF-8" />
//   <title>${escapeHtml(title)}</title>
//   <style>
//     @page { size: A4 landscape; margin: 12mm; }
//     * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//     body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
//     .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #312e81; padding-bottom: 8px; margin-bottom: 12px; }
//     .company-name { font-size: 16px; font-weight: bold; color: #312e81; }
//     .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
//     .header-right { text-align: right; }
//     .doc-title { font-size: 14px; font-weight: bold; color: #0f172a; }
//     .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
//     .metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 12px; }
//     .card { border-radius: 6px; padding: 8px; text-align: center; border: 1px solid #cbd5e1; }
//     .card-title { font-size: 8.5px; font-weight: bold; text-transform: uppercase; margin-bottom: 4px; }
//     .card-val { font-size: 12px; font-weight: bold; }
//     .c-emerald { background: #ecfdf5; border-color: #a7f3d0; color: #047857; }
//     .c-amber { background: #fffbeb; border-color: #fde68a; color: #b45309; }
//     .c-orange { background: #fff7ed; border-color: #fed7aa; color: #c2410c; }
//     .c-rose { background: #fff1f2; border-color: #fecdd3; color: #be123c; }
//     .c-red { background: #fef2f2; border-color: #fecaca; color: #b91c1c; }
//     .summary-bar { display: flex; justify-content: space-between; align-items: center; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 10px; margin-bottom: 10px; font-weight: bold; }
//     table { width: 100%; border-collapse: collapse; }
//     thead { display: table-header-group; }
//     tfoot { display: table-row-group; }
//     tr { page-break-inside: avoid; }
//     th, td { border: 1px solid #cbd5e1; padding: 6px 7px; vertical-align: top; }
//     thead th { background-color: #312e81; color: #ffffff; font-size: 9.5px; text-transform: uppercase; font-weight: bold; }
//     tfoot tr { background-color: #f1f5f9; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     .left { text-align: left; }
//     .bold { font-weight: bold; }
//     .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 9.5px; }
//     .text-indigo { color: #4338ca; }
//     .text-muted { color: #64748b; }
//     .items-cell { font-size: 9.5px; }
//     .item-line { margin-bottom: 2px; }
//     .item-qty { color: #4338ca; font-weight: bold; }
//     .badge { display: inline-block; padding: 2px 7px; border-radius: 999px; font-size: 9px; font-weight: bold; white-space: nowrap; }
//     .badge-safe { background: #d1fae5; color: #047857; }
//     .badge-late { background: #ffe4e6; color: #be123c; }
//   </style>
// </head>
// <body>
//   <div class="header">
//     <div>
//       <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
//       <div class="company-sub">${escapeHtml(subtitle)}</div>
//     </div>
//     <div class="header-right">
//       <div class="doc-title">${escapeHtml(title)}</div>
//       <div class="print-meta">${escapeHtml(printedAt)}</div>
//     </div>
//   </div>

//   <div class="metrics">
//     <div class="card c-emerald">
//       <div class="card-title">${escapeHtml(metricLabels.notDue)}</div>
//       <div class="card-val">${escapeHtml(formatRp(agingData.belum_jatuh_tempo))}</div>
//     </div>
//     <div class="card c-amber">
//       <div class="card-title">${escapeHtml(metricLabels.d1_30)}</div>
//       <div class="card-val">${escapeHtml(formatRp(agingData["1_30_hari"]))}</div>
//     </div>
//     <div class="card c-orange">
//       <div class="card-title">${escapeHtml(metricLabels.d31_60)}</div>
//       <div class="card-val">${escapeHtml(formatRp(agingData["31_60_hari"]))}</div>
//     </div>
//     <div class="card c-rose">
//       <div class="card-title">${escapeHtml(metricLabels.d61_90)}</div>
//       <div class="card-val">${escapeHtml(formatRp(agingData["61_90_hari"]))}</div>
//     </div>
//     <div class="card c-red">
//       <div class="card-title">${escapeHtml(metricLabels.d90Plus)}</div>
//       <div class="card-val">${escapeHtml(formatRp(agingData.lebih_90_hari))}</div>
//     </div>
//   </div>

//   <div class="summary-bar">
//     <span>${escapeHtml(tableTitle)}</span>
//     <span class="text-indigo">${escapeHtml(totalLabel)} ${escapeHtml(
//     formatRp(totalPiutang)
//   )}</span>
//   </div>

//   <table>
//     <thead>
//       <tr>
//         <th class="left" style="width: 17%;">${escapeHtml(colLabels.customer)}</th>
//         <th class="left" style="width: 12%;">${escapeHtml(colLabels.phone)}</th>
//         <th class="left" style="width: 15%;">${escapeHtml(colLabels.reference_no)}</th>
//         <th class="left" style="width: 24%;">${escapeHtml(colLabels.product)}</th>
//         <th class="center" style="width: 10%;">${escapeHtml(colLabels.due_date)}</th>
//         <th class="center" style="width: 10%;">${escapeHtml(colLabels.status)}</th>
//         <th class="right" style="width: 12%;">${escapeHtml(colLabels.total)}</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${rowsHtml}
//     </tbody>
//     <tfoot>
//       <tr>
//         <td colspan="6" class="right">${escapeHtml(totalLabel)}</td>
//         <td class="right text-indigo">${escapeHtml(formatRp(displayedTotal))}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
// };

// const printSalesAgingDirect = (
//   html: string,
//   docTitle: string
// ) => {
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
//   document.title = docTitle;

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

// export default function SalesAgingPage() {
//   const { t, locale } = useLanguage();
//   const dateLocale = locale === "en" ? "en-US" : "id-ID";

//   const getAgingStatusText = useCallback(
//     (row: AgingRow) =>
//       row.category === "belum_jatuh_tempo"
//         ? t("salesAging.statusSafeShort")
//         : t("salesAging.statusLate", { days: row.days_overdue }),
//     [t]
//   );

//   const colLabels = useMemo<Record<AgingSortCol, string>>(
//     () => ({
//       customer: t("salesAging.colCustomer"),
//       phone: t("salesAging.colPhone"),
//       reference_no: t("salesAging.colRefNo"),
//       product: t("salesAging.colProduct"),
//       due_date: t("salesAging.colDueDate"),
//       status: t("salesAging.colStatusOverdue"),
//       total: t("salesAging.colRemaining"),
//     }),
//     [t]
//   );

//   const initialCacheRef = useRef<AgingCache | null>(
//     readSwrCache<AgingCache>(CACHE_KEY)
//   );

//   const [agingData, setAgingData] = useState<AgingData>(
//     () => initialCacheRef.current?.agingData ?? EMPTY_AGING
//   );
//   const [details, setDetails] = useState<AgingRow[]>(
//     () => initialCacheRef.current?.details ?? []
//   );
//   const [totalPiutang, setTotalPiutang] = useState<number>(
//     () => initialCacheRef.current?.totalPiutang ?? 0
//   );
//   const [loading, setLoading] = useState<boolean>(
//     () => initialCacheRef.current === null
//   );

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
//   } = useTableColumnControls<AgingTextCol, AgingSortCol>(AGING_TEXT_COLS);

//   const fetchAging = useCallback(async (forceRefresh = false) => {
//     try {
//       const res = await api.get("/sales/aging", {
//         params: forceRefresh ? { refresh: 1 } : undefined,
//       });
//       const d = res.data?.data;
//       const fresh: AgingCache = {
//         agingData: d?.agingData ?? EMPTY_AGING,
//         details: d?.details ?? [],
//         totalPiutang: Number(d?.totalPiutang ?? 0),
//       };
//       setAgingData(fresh.agingData);
//       setDetails(fresh.details);
//       setTotalPiutang(fresh.totalPiutang);
//       writeSwrCache(CACHE_KEY, fresh);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAging(false);
//     const handleUpdated = () => fetchAging(true);
//     window.addEventListener("finance-updated", handleUpdated);
//     return () => window.removeEventListener("finance-updated", handleUpdated);
//   }, [fetchAging]);

//   const extractTextCol = useCallback(
//     (row: AgingRow, col: AgingTextCol): string => {
//       switch (col) {
//         case "customer":
//           return row.customer || "";
//         case "phone":
//           return row.phone || "";
//         case "reference_no":
//           return row.reference_no || "";
//         case "product":
//           return getFirstProductName(row.items);
//         case "status":
//           return getAgingStatusText(row);
//       }
//     },
//     [getAgingStatusText]
//   );

//   const availableLetters = useMemo(
//     () => collectFirstLetters(details, AGING_TEXT_COLS, extractTextCol),
//     [details, extractTextCol]
//   );

//   const displayedDetails = useMemo(() => {
//     const q = search.trim().toLowerCase();

//     const filtered = details.filter((row) => {
//       const statusText = getAgingStatusText(row);

//       if (q !== "") {
//         const haystack = [
//           row.customer,
//           row.phone || "",
//           row.reference_no,
//           statusText,
//           new Date(row.due_date).toLocaleDateString(dateLocale),
//           getItemsSummary(row.items),
//         ]
//           .join(" ")
//           .toLowerCase();
//         if (!haystack.includes(q)) return false;
//       }

//       if (!matchesTextColumnFilter(row.customer, columnFilters.customer))
//         return false;
//       if (!matchesTextColumnFilter(row.phone, columnFilters.phone))
//         return false;
//       if (
//         !matchesTextColumnFilter(row.reference_no, columnFilters.reference_no)
//       )
//         return false;
//       if (!matchesTextColumnFilter(statusText, columnFilters.status))
//         return false;

//       const prodFilter = columnFilters.product;
//       if (prodFilter.text.trim() || prodFilter.firstLetter) {
//         const allNames = getItemsSummary(row.items).toLowerCase();
//         if (
//           prodFilter.text.trim() &&
//           !allNames.includes(prodFilter.text.trim().toLowerCase())
//         ) {
//           return false;
//         }
//         if (
//           prodFilter.firstLetter &&
//           !matchesTextColumnFilter(getFirstProductName(row.items), {
//             text: "",
//             firstLetter: prodFilter.firstLetter,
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
//       if (key === "total") {
//         cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
//       } else if (key === "due_date") {
//         cmp = compareDateStrings(a.due_date, b.due_date);
//       } else {
//         cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
//       }
//       return direction === "asc" ? cmp : -cmp;
//     });
//   }, [
//     details,
//     search,
//     columnFilters,
//     sortConfig,
//     extractTextCol,
//     getAgingStatusText,
//     dateLocale,
//   ]);

//   const hasAnyFilterOrSort =
//     search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

//   const pct = (val: number) =>
//     totalPiutang > 0 ? (val / totalPiutang) * 100 : 0;

//   const handlePrint = () => {
//     const html = buildSalesAgingHtml({
//       title: t("salesAging.title"),
//       subtitle: t("salesAging.subtitle"),
//       tableTitle: t("salesAging.tableTitle"),
//       totalLabel: t("salesAging.totalLabel"),
//       emptyLabel: hasAnyFilterOrSort
//         ? t("salesAging.emptyFiltered")
//         : t("salesAging.empty"),
//       noPhoneLabel: t("salesAging.noPhone"),
//       metricLabels: {
//         notDue: t("salesAging.notDue"),
//         d1_30: t("salesAging.overdue1_30"),
//         d31_60: t("salesAging.overdue31_60"),
//         d61_90: t("salesAging.overdue61_90"),
//         d90Plus: t("salesAging.overdue90Plus"),
//       },
//       colLabels,
//       agingData,
//       totalPiutang,
//       rows: displayedDetails,
//       dateLocale,
//       getStatusText: getAgingStatusText,
//     });
//     printSalesAgingDirect(html, t("salesAging.title"));
//   };

//   if (loading) {
//     return (
//       <div className="space-y-6 pb-10 animate-pulse">
//         <div className="flex justify-between items-center">
//           <div className="space-y-2">
//             <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
//             <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
//           </div>
//           <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-48" />
//         </div>
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//           {Array.from({ length: 5 }).map((_, i) => (
//             <div
//               key={i}
//               className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
//             />
//           ))}
//         </div>
//         <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
//             <PieChart className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
//             {t("salesAging.title")}
//           </h1>
//           <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
//             {t("salesAging.subtitle")}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={handlePrint}
//           className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
//         >
//           <Printer className="w-4 h-4" /> {t("salesAging.printBtn")}
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-emerald-800 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.notDue")}
//           </h4>
//           <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
//             {formatRp(agingData.belum_jatuh_tempo)}
//           </p>
//         </div>
//         <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue1_30")}
//           </h4>
//           <p className="text-lg font-black text-amber-600 dark:text-amber-400">
//             {formatRp(agingData["1_30_hari"])}
//           </p>
//         </div>
//         <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-orange-800 dark:text-orange-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue31_60")}
//           </h4>
//           <p className="text-lg font-black text-orange-600 dark:text-orange-400">
//             {formatRp(agingData["31_60_hari"])}
//           </p>
//         </div>
//         <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-rose-800 dark:text-rose-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue61_90")}
//           </h4>
//           <p className="text-lg font-black text-rose-600 dark:text-rose-400">
//             {formatRp(agingData["61_90_hari"])}
//           </p>
//         </div>
//         <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 p-4 rounded-xl text-center transition-colors">
//           <h4 className="text-red-900 dark:text-red-400 font-bold text-xs uppercase mb-1">
//             {t("salesAging.overdue90Plus")}
//           </h4>
//           <p className="text-lg font-black text-red-700 dark:text-red-400">
//             {formatRp(agingData.lebih_90_hari)}
//           </p>
//         </div>
//       </div>

//       {/* PROGRESS BAR */}
//       <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700 dark:text-slate-200">
//             {t("salesAging.healthTitle")}
//           </h3>
//           <span className="font-black text-indigo-700 dark:text-indigo-400 text-lg">
//             {t("salesAging.totalLabel")} {formatRp(totalPiutang)}
//           </span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
//           {totalPiutang > 0 ? (
//             <>
//               <div
//                 style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }}
//                 className="bg-emerald-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["1_30_hari"])}%` }}
//                 className="bg-amber-400 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["31_60_hari"])}%` }}
//                 className="bg-orange-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData["61_90_hari"])}%` }}
//                 className="bg-rose-500 h-full"
//               />
//               <div
//                 style={{ width: `${pct(agingData.lebih_90_hari)}%` }}
//                 className="bg-red-700 h-full"
//               />
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 dark:bg-slate-700 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               {t("salesAging.allPaid")}
//             </div>
//           )}
//         </div>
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
//               placeholder={t("salesAging.searchPlaceholder")}
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
//               <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
//             </button>
//           )}
//         </div>

//         <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
//           <span>
//             {t("table.showingOf", {
//               shown: displayedDetails.length,
//               total: details.length,
//             })}{" "}
//             {t("salesAging.docUnit")}
//           </span>

//           {hasAnyFilterOrSort && (
//             <div className="flex flex-wrap items-center gap-1.5">
//               {AGING_TEXT_COLS.map((col) => {
//                 const f = columnFilters[col];
//                 if (!f.text.trim() && !f.firstLetter) return null;
//                 return (
//                   <span
//                     key={col}
//                     className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
//                   >
//                     {colLabels[col]}:
//                     {f.firstLetter &&
//                       ` ${t("table.startsWith")} "${f.firstLetter}"`}
//                     {f.firstLetter && f.text.trim() && " +"}
//                     {f.text.trim() && ` "${f.text.trim()}"`}
//                     <button
//                       type="button"
//                       onClick={() => resetColumnFilter(col)}
//                       className="hover:text-red-500"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 );
//               })}
//               {sortConfig && (
//                 <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
//                   {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
//                   {sortConfig.direction === "asc" ? "Asc" : "Desc"})
//                   <button
//                     type="button"
//                     onClick={() => setSortConfig(null)}
//                     className="hover:text-red-500"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </span>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
//         <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white">
//           {t("salesAging.tableTitle")}
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
//               <tr>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.customer}
//                     colKey="customer"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.customer}
//                     isOpen={openFilterCol?.key === "customer"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.phone}
//                     colKey="phone"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.phone}
//                     isOpen={openFilterCol?.key === "phone"}
//                     onToggleSort={toggleSort}
//                     onOpenPopover={openPopover}
//                   />
//                 </th>
//                 <th className="p-4">
//                   <TextColumnHeader
//                     label={colLabels.reference_no}
//                     colKey="reference_no"
//                     sortConfig={sortConfig}
//                     filter={columnFilters.reference_no}
//                     isOpen={openFilterCol?.key === "reference_no"}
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
//                 <th className="p-4">
//                   <NumericColumnHeader
//                     label={colLabels.due_date}
//                     colKey="due_date"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="left"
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
//                 <th className="p-4 text-right">
//                   <NumericColumnHeader
//                     label={colLabels.total}
//                     colKey="total"
//                     sortConfig={sortConfig}
//                     onToggleSort={toggleSort}
//                     align="right"
//                   />
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {displayedDetails.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={7}
//                     className="p-10 text-center text-slate-500 dark:text-slate-400 font-bold"
//                   >
//                     {hasAnyFilterOrSort
//                       ? t("salesAging.emptyFiltered")
//                       : t("salesAging.empty")}
//                   </td>
//                 </tr>
//               ) : (
//                 displayedDetails.map((row) => (
//                   <tr
//                     key={row.id}
//                     className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors"
//                   >
//                     <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
//                       {row.customer}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {row.phone || t("salesAging.noPhone")}
//                     </td>
//                     <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400">
//                       {row.reference_no}
//                     </td>
//                     <td className="p-4 text-xs max-w-[220px]">
//                       {row.items && row.items.length === 1 ? (
//                         <div>
//                           <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
//                             {row.items[0].product?.name ||
//                               row.items[0].product_sku}
//                           </div>
//                           <span className="text-[11px] text-slate-500 dark:text-slate-400">
//                             {row.items[0].quantity}{" "}
//                             {row.items[0].product?.unit || "Unit"}
//                           </span>
//                         </div>
//                       ) : row.items && row.items.length > 1 ? (
//                         <ul className="space-y-1">
//                           {row.items.map((it, i) => (
//                             <li
//                               key={i}
//                               className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-600/50"
//                             >
//                               <span className="truncate text-slate-700 dark:text-slate-200">
//                                 &bull; {it.product?.name || it.product_sku}
//                               </span>
//                               <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
//                                 {it.quantity}
//                               </span>
//                             </li>
//                           ))}
//                         </ul>
//                       ) : (
//                         <span className="text-slate-400">-</span>
//                       )}
//                     </td>
//                     <td className="p-4 text-slate-600 dark:text-slate-400">
//                       {new Date(row.due_date).toLocaleDateString(dateLocale)}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold">
//                           {t("salesAging.statusSafeShort")}
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold">
//                           {t("salesAging.statusLate", {
//                             days: row.days_overdue,
//                           })}
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 font-black text-slate-800 dark:text-white text-right">
//                       {row.total.toLocaleString("id-ID")}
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

// src/pages/SalesAgingPage.tsx
import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import {
  PieChart,
  Printer,
  Search,
  X,
  RotateCcw,
  MessageCircle,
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

type AgingData = {
  belum_jatuh_tempo: number;
  "1_30_hari": number;
  "31_60_hari": number;
  "61_90_hari": number;
  lebih_90_hari: number;
};

type AgingRow = {
  id: number;
  reference_no: string;
  customer: string;
  phone?: string;
  due_date: string;
  total: number;
  category: string;
  days_overdue: number;
  items?: {
    product_sku: string;
    quantity: number;
    product?: { name: string; unit?: string };
  }[];
};

type AgingCache = {
  agingData: AgingData;
  details: AgingRow[];
  totalPiutang: number;
};

type AgingTextCol =
  | "customer"
  | "phone"
  | "reference_no"
  | "product"
  | "status";
type AgingSortCol = AgingTextCol | "due_date" | "total";

const AGING_TEXT_COLS: readonly AgingTextCol[] = [
  "customer",
  "phone",
  "reference_no",
  "product",
  "status",
];

const CACHE_KEY = "bmp_sales_aging_v1";

const EMPTY_AGING: AgingData = {
  belum_jatuh_tempo: 0,
  "1_30_hari": 0,
  "31_60_hari": 0,
  "61_90_hari": 0,
  lebih_90_hari: 0,
};

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const getItemsSummary = (items?: AgingRow["items"]) =>
  (items ?? [])
    .map((it) => `${it.product?.name || it.product_sku} (${it.product_sku})`)
    .join(", ");

const getFirstProductName = (items?: AgingRow["items"]) =>
  items?.[0]?.product?.name || items?.[0]?.product_sku || "";

const normalizeWaPhone = (phone?: string): string => {
  if (!phone) return "";
  let clean = phone.replace(/[^0-9]/g, "");
  if (clean.startsWith("0")) {
    clean = "62" + clean.slice(1);
  } else if (clean.startsWith("8")) {
    clean = "62" + clean;
  }
  return clean.length >= 8 ? clean : "";
};

const buildWhatsAppBillingUrl = (
  row: AgingRow,
  locale: string,
  dateLocale: string
): string | null => {
  const waPhone = normalizeWaPhone(row.phone);
  if (!waPhone) return null;

  const dueDateStr = new Date(row.due_date).toLocaleDateString(dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const amountStr = formatRp(Number(row.total ?? 0));
  const isOverdue =
    row.category !== "belum_jatuh_tempo" && Number(row.days_overdue ?? 0) > 0;

  let message: string;

  if (locale === "en") {
    message = isOverdue
      ? [
          `Hello *${row.customer}*,`,
          "",
          "This is a polite payment reminder from *PT. Berlian Mandiri Perkasa* regarding your overdue invoice:",
          "",
          `• Invoice No.: *${row.reference_no}*`,
          `• Due Date: ${dueDateStr} (${row.days_overdue} days overdue)`,
          `• Remaining Balance: *${amountStr}*`,
          "",
          "We kindly request you to settle this payment at your earliest convenience. If payment has already been made, please disregard this message and share your payment receipt.",
          "",
          "Thank you for your cooperation.",
        ].join("\n")
      : [
          `Hello *${row.customer}*,`,
          "",
          "This is a friendly payment reminder from *PT. Berlian Mandiri Perkasa* regarding your upcoming invoice:",
          "",
          `• Invoice No.: *${row.reference_no}*`,
          `• Due Date: ${dueDateStr}`,
          `• Remaining Balance: *${amountStr}*`,
          "",
          "Kindly arrange payment on or before the due date. If payment has already been made, please disregard this message.",
          "",
          "Thank you for your cooperation.",
        ].join("\n");
  } else {
    message = isOverdue
      ? [
          `Halo *${row.customer}*,`,
          "",
          "Kami dari *PT. Berlian Mandiri Perkasa* ingin mengingatkan bahwa tagihan berikut telah melewati tanggal jatuh tempo:",
          "",
          `• No. Invoice: *${row.reference_no}*`,
          `• Jatuh Tempo: ${dueDateStr} (Terlambat ${row.days_overdue} hari)`,
          `• Sisa Tagihan: *${amountStr}*`,
          "",
          "Mohon kesediaannya untuk segera melakukan pembayaran. Jika pembayaran sudah dilakukan, mohon abaikan pesan ini dan kirimkan bukti transfer.",
          "",
          "Terima kasih atas kerja samanya.",
        ].join("\n")
      : [
          `Halo *${row.customer}*,`,
          "",
          "Kami dari *PT. Berlian Mandiri Perkasa* ingin menginformasikan pengingat tagihan berikut:",
          "",
          `• No. Invoice: *${row.reference_no}*`,
          `• Jatuh Tempo: ${dueDateStr}`,
          `• Sisa Tagihan: *${amountStr}*`,
          "",
          "Mohon kesediaannya untuk melakukan pembayaran sebelum tanggal jatuh tempo. Jika pembayaran sudah dilakukan, mohon abaikan pesan ini.",
          "",
          "Terima kasih atas kerja samanya.",
        ].join("\n");
  }

  return `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
};

const escapeHtml = (str?: string | null): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildSalesAgingHtml = (params: {
  title: string;
  subtitle: string;
  tableTitle: string;
  totalLabel: string;
  emptyLabel: string;
  noPhoneLabel: string;
  metricLabels: {
    notDue: string;
    d1_30: string;
    d31_60: string;
    d61_90: string;
    d90Plus: string;
  };
  colLabels: Record<AgingSortCol, string>;
  agingData: AgingData;
  totalPiutang: number;
  rows: AgingRow[];
  dateLocale: string;
  getStatusText: (row: AgingRow) => string;
}): string => {
  const {
    title,
    subtitle,
    tableTitle,
    totalLabel,
    emptyLabel,
    noPhoneLabel,
    metricLabels,
    colLabels,
    agingData,
    totalPiutang,
    rows,
    dateLocale,
    getStatusText,
  } = params;

  const printedAt = new Date().toLocaleString(dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const displayedTotal = rows.reduce((s, r) => s + Number(r.total ?? 0), 0);

  const rowsHtml =
    rows.length === 0
      ? `<tr><td colspan="7" class="center text-muted" style="padding: 16px;">${escapeHtml(
          emptyLabel
        )}</td></tr>`
      : rows
          .map((row) => {
            const isSafe = row.category === "belum_jatuh_tempo";
            const statusText = getStatusText(row);
            const itemsHtml =
              row.items && row.items.length > 0
                ? row.items
                    .map(
                      (it) =>
                        `<div class="item-line">&bull; ${escapeHtml(
                          it.product?.name || it.product_sku
                        )} <span class="item-qty">(${Number(
                          it.quantity ?? 0
                        ).toLocaleString("id-ID")} ${escapeHtml(
                          it.product?.unit || "Unit"
                        )})</span></div>`
                    )
                    .join("")
                : "-";

            return `
              <tr>
                <td class="bold">${escapeHtml(row.customer)}</td>
                <td>${escapeHtml(row.phone || noPhoneLabel)}</td>
                <td class="bold font-mono text-indigo">${escapeHtml(
                  row.reference_no
                )}</td>
                <td class="items-cell">${itemsHtml}</td>
                <td class="center">${escapeHtml(
                  new Date(row.due_date).toLocaleDateString(dateLocale)
                )}</td>
                <td class="center">
                  <span class="badge ${isSafe ? "badge-safe" : "badge-late"}">${escapeHtml(
              statusText
            )}</span>
                </td>
                <td class="right bold">${escapeHtml(
                  formatRp(Number(row.total ?? 0))
                )}</td>
              </tr>`;
          })
          .join("");

  return `<!DOCTYPE html>
<html lang="${dateLocale.startsWith("en") ? "en" : "id"}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4 landscape; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #312e81; padding-bottom: 8px; margin-bottom: 12px; }
    .company-name { font-size: 16px; font-weight: bold; color: #312e81; }
    .company-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .header-right { text-align: right; }
    .doc-title { font-size: 14px; font-weight: bold; color: #0f172a; }
    .print-meta { font-size: 9.5px; color: #64748b; margin-top: 2px; }
    .metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 12px; }
    .card { border-radius: 6px; padding: 8px; text-align: center; border: 1px solid #cbd5e1; }
    .card-title { font-size: 8.5px; font-weight: bold; text-transform: uppercase; margin-bottom: 4px; }
    .card-val { font-size: 12px; font-weight: bold; }
    .c-emerald { background: #ecfdf5; border-color: #a7f3d0; color: #047857; }
    .c-amber { background: #fffbeb; border-color: #fde68a; color: #b45309; }
    .c-orange { background: #fff7ed; border-color: #fed7aa; color: #c2410c; }
    .c-rose { background: #fff1f2; border-color: #fecdd3; color: #be123c; }
    .c-red { background: #fef2f2; border-color: #fecaca; color: #b91c1c; }
    .summary-bar { display: flex; justify-content: space-between; align-items: center; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 10px; margin-bottom: 10px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tfoot { display: table-row-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 7px; vertical-align: top; }
    thead th { background-color: #312e81; color: #ffffff; font-size: 9.5px; text-transform: uppercase; font-weight: bold; }
    tfoot tr { background-color: #f1f5f9; font-weight: bold; }
    .center { text-align: center; }
    .right { text-align: right; }
    .left { text-align: left; }
    .bold { font-weight: bold; }
    .font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 9.5px; }
    .text-indigo { color: #4338ca; }
    .text-muted { color: #64748b; }
    .items-cell { font-size: 9.5px; }
    .item-line { margin-bottom: 2px; }
    .item-qty { color: #4338ca; font-weight: bold; }
    .badge { display: inline-block; padding: 2px 7px; border-radius: 999px; font-size: 9px; font-weight: bold; white-space: nowrap; }
    .badge-safe { background: #d1fae5; color: #047857; }
    .badge-late { background: #ffe4e6; color: #be123c; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>
      <div class="company-sub">${escapeHtml(subtitle)}</div>
    </div>
    <div class="header-right">
      <div class="doc-title">${escapeHtml(title)}</div>
      <div class="print-meta">${escapeHtml(printedAt)}</div>
    </div>
  </div>

  <div class="metrics">
    <div class="card c-emerald">
      <div class="card-title">${escapeHtml(metricLabels.notDue)}</div>
      <div class="card-val">${escapeHtml(formatRp(agingData.belum_jatuh_tempo))}</div>
    </div>
    <div class="card c-amber">
      <div class="card-title">${escapeHtml(metricLabels.d1_30)}</div>
      <div class="card-val">${escapeHtml(formatRp(agingData["1_30_hari"]))}</div>
    </div>
    <div class="card c-orange">
      <div class="card-title">${escapeHtml(metricLabels.d31_60)}</div>
      <div class="card-val">${escapeHtml(formatRp(agingData["31_60_hari"]))}</div>
    </div>
    <div class="card c-rose">
      <div class="card-title">${escapeHtml(metricLabels.d61_90)}</div>
      <div class="card-val">${escapeHtml(formatRp(agingData["61_90_hari"]))}</div>
    </div>
    <div class="card c-red">
      <div class="card-title">${escapeHtml(metricLabels.d90Plus)}</div>
      <div class="card-val">${escapeHtml(formatRp(agingData.lebih_90_hari))}</div>
    </div>
  </div>

  <div class="summary-bar">
    <span>${escapeHtml(tableTitle)}</span>
    <span class="text-indigo">${escapeHtml(totalLabel)} ${escapeHtml(
    formatRp(totalPiutang)
  )}</span>
  </div>

  <table>
    <thead>
      <tr>
        <th class="left" style="width: 17%;">${escapeHtml(colLabels.customer)}</th>
        <th class="left" style="width: 12%;">${escapeHtml(colLabels.phone)}</th>
        <th class="left" style="width: 15%;">${escapeHtml(colLabels.reference_no)}</th>
        <th class="left" style="width: 24%;">${escapeHtml(colLabels.product)}</th>
        <th class="center" style="width: 10%;">${escapeHtml(colLabels.due_date)}</th>
        <th class="center" style="width: 10%;">${escapeHtml(colLabels.status)}</th>
        <th class="right" style="width: 12%;">${escapeHtml(colLabels.total)}</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
    <tfoot>
      <tr>
        <td colspan="6" class="right">${escapeHtml(totalLabel)}</td>
        <td class="right text-indigo">${escapeHtml(formatRp(displayedTotal))}</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;
};

const printSalesAgingDirect = (html: string, docTitle: string) => {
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
  document.title = docTitle;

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

export default function SalesAgingPage() {
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const getAgingStatusText = useCallback(
    (row: AgingRow) =>
      row.category === "belum_jatuh_tempo"
        ? t("salesAging.statusSafeShort")
        : t("salesAging.statusLate", { days: row.days_overdue }),
    [t]
  );

  const colLabels = useMemo<Record<AgingSortCol, string>>(
    () => ({
      customer: t("salesAging.colCustomer"),
      phone: t("salesAging.colPhone"),
      reference_no: t("salesAging.colRefNo"),
      product: t("salesAging.colProduct"),
      due_date: t("salesAging.colDueDate"),
      status: t("salesAging.colStatusOverdue"),
      total: t("salesAging.colRemaining"),
    }),
    [t]
  );

  const initialCacheRef = useRef<AgingCache | null>(
    readSwrCache<AgingCache>(CACHE_KEY)
  );

  const [agingData, setAgingData] = useState<AgingData>(
    () => initialCacheRef.current?.agingData ?? EMPTY_AGING
  );
  const [details, setDetails] = useState<AgingRow[]>(
    () => initialCacheRef.current?.details ?? []
  );
  const [totalPiutang, setTotalPiutang] = useState<number>(
    () => initialCacheRef.current?.totalPiutang ?? 0
  );
  const [loading, setLoading] = useState<boolean>(
    () => initialCacheRef.current === null
  );

  // Real-time 0ms Search & Per-Column Filter/Sort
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
  } = useTableColumnControls<AgingTextCol, AgingSortCol>(AGING_TEXT_COLS);

  const fetchAging = useCallback(async (forceRefresh = false) => {
    try {
      const res = await api.get("/sales/aging", {
        params: forceRefresh ? { refresh: 1 } : undefined,
      });
      const d = res.data?.data;
      const fresh: AgingCache = {
        agingData: d?.agingData ?? EMPTY_AGING,
        details: d?.details ?? [],
        totalPiutang: Number(d?.totalPiutang ?? 0),
      };
      setAgingData(fresh.agingData);
      setDetails(fresh.details);
      setTotalPiutang(fresh.totalPiutang);
      writeSwrCache(CACHE_KEY, fresh);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAging(false);
    const handleUpdated = () => fetchAging(true);
    window.addEventListener("finance-updated", handleUpdated);
    return () => window.removeEventListener("finance-updated", handleUpdated);
  }, [fetchAging]);

  const extractTextCol = useCallback(
    (row: AgingRow, col: AgingTextCol): string => {
      switch (col) {
        case "customer":
          return row.customer || "";
        case "phone":
          return row.phone || "";
        case "reference_no":
          return row.reference_no || "";
        case "product":
          return getFirstProductName(row.items);
        case "status":
          return getAgingStatusText(row);
      }
    },
    [getAgingStatusText]
  );

  const availableLetters = useMemo(
    () => collectFirstLetters(details, AGING_TEXT_COLS, extractTextCol),
    [details, extractTextCol]
  );

  const displayedDetails = useMemo(() => {
    const q = search.trim().toLowerCase();

    const filtered = details.filter((row) => {
      const statusText = getAgingStatusText(row);

      if (q !== "") {
        const haystack = [
          row.customer,
          row.phone || "",
          row.reference_no,
          statusText,
          new Date(row.due_date).toLocaleDateString(dateLocale),
          getItemsSummary(row.items),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!matchesTextColumnFilter(row.customer, columnFilters.customer))
        return false;
      if (!matchesTextColumnFilter(row.phone, columnFilters.phone))
        return false;
      if (
        !matchesTextColumnFilter(row.reference_no, columnFilters.reference_no)
      )
        return false;
      if (!matchesTextColumnFilter(statusText, columnFilters.status))
        return false;

      const prodFilter = columnFilters.product;
      if (prodFilter.text.trim() || prodFilter.firstLetter) {
        const allNames = getItemsSummary(row.items).toLowerCase();
        if (
          prodFilter.text.trim() &&
          !allNames.includes(prodFilter.text.trim().toLowerCase())
        ) {
          return false;
        }
        if (
          prodFilter.firstLetter &&
          !matchesTextColumnFilter(getFirstProductName(row.items), {
            text: "",
            firstLetter: prodFilter.firstLetter,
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
      if (key === "total") {
        cmp = Number(a.total ?? 0) - Number(b.total ?? 0);
      } else if (key === "due_date") {
        cmp = compareDateStrings(a.due_date, b.due_date);
      } else {
        cmp = compareStringsId(extractTextCol(a, key), extractTextCol(b, key));
      }
      return direction === "asc" ? cmp : -cmp;
    });
  }, [
    details,
    search,
    columnFilters,
    sortConfig,
    extractTextCol,
    getAgingStatusText,
    dateLocale,
  ]);

  const hasAnyFilterOrSort =
    search.trim() !== "" || hasActiveColumnFilters || sortConfig !== null;

  const pct = (val: number) =>
    totalPiutang > 0 ? (val / totalPiutang) * 100 : 0;

  const handlePrint = () => {
    const html = buildSalesAgingHtml({
      title: t("salesAging.title"),
      subtitle: t("salesAging.subtitle"),
      tableTitle: t("salesAging.tableTitle"),
      totalLabel: t("salesAging.totalLabel"),
      emptyLabel: hasAnyFilterOrSort
        ? t("salesAging.emptyFiltered")
        : t("salesAging.empty"),
      noPhoneLabel: t("salesAging.noPhone"),
      metricLabels: {
        notDue: t("salesAging.notDue"),
        d1_30: t("salesAging.overdue1_30"),
        d31_60: t("salesAging.overdue31_60"),
        d61_90: t("salesAging.overdue61_90"),
        d90Plus: t("salesAging.overdue90Plus"),
      },
      colLabels,
      agingData,
      totalPiutang,
      rows: displayedDetails,
      dateLocale,
      getStatusText: getAgingStatusText,
    });
    printSalesAgingDirect(html, t("salesAging.title"));
  };

  if (loading) {
    return (
      <div className="space-y-6 pb-10 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-lg w-64" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-80" />
          </div>
          <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg w-48" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
        <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 text-slate-800 dark:text-slate-200 transition-colors">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-3 transition-colors">
            <PieChart className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />{" "}
            {t("salesAging.title")}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
            {t("salesAging.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
        >
          <Printer className="w-4 h-4" /> {t("salesAging.printBtn")}
        </button>
      </div>

      {/* 5 KOTAK METRIK */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/40 p-4 rounded-xl text-center transition-colors">
          <h4 className="text-emerald-800 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
            {t("salesAging.notDue")}
          </h4>
          <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
            {formatRp(agingData.belum_jatuh_tempo)}
          </p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 p-4 rounded-xl text-center transition-colors">
          <h4 className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase mb-1">
            {t("salesAging.overdue1_30")}
          </h4>
          <p className="text-lg font-black text-amber-600 dark:text-amber-400">
            {formatRp(agingData["1_30_hari"])}
          </p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-900/40 p-4 rounded-xl text-center transition-colors">
          <h4 className="text-orange-800 dark:text-orange-400 font-bold text-xs uppercase mb-1">
            {t("salesAging.overdue31_60")}
          </h4>
          <p className="text-lg font-black text-orange-600 dark:text-orange-400">
            {formatRp(agingData["31_60_hari"])}
          </p>
        </div>
        <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 p-4 rounded-xl text-center transition-colors">
          <h4 className="text-rose-800 dark:text-rose-400 font-bold text-xs uppercase mb-1">
            {t("salesAging.overdue61_90")}
          </h4>
          <p className="text-lg font-black text-rose-600 dark:text-rose-400">
            {formatRp(agingData["61_90_hari"])}
          </p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 p-4 rounded-xl text-center transition-colors">
          <h4 className="text-red-900 dark:text-red-400 font-bold text-xs uppercase mb-1">
            {t("salesAging.overdue90Plus")}
          </h4>
          <p className="text-lg font-black text-red-700 dark:text-red-400">
            {formatRp(agingData.lebih_90_hari)}
          </p>
        </div>
      </div>

      {/* PROGRESS BAR */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-slate-700 dark:text-slate-200">
            {t("salesAging.healthTitle")}
          </h3>
          <span className="font-black text-indigo-700 dark:text-indigo-400 text-lg">
            {t("salesAging.totalLabel")} {formatRp(totalPiutang)}
          </span>
        </div>
        <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
          {totalPiutang > 0 ? (
            <>
              <div
                style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }}
                className="bg-emerald-500 h-full"
              />
              <div
                style={{ width: `${pct(agingData["1_30_hari"])}%` }}
                className="bg-amber-400 h-full"
              />
              <div
                style={{ width: `${pct(agingData["31_60_hari"])}%` }}
                className="bg-orange-500 h-full"
              />
              <div
                style={{ width: `${pct(agingData["61_90_hari"])}%` }}
                className="bg-rose-500 h-full"
              />
              <div
                style={{ width: `${pct(agingData.lebih_90_hari)}%` }}
                className="bg-red-700 h-full"
              />
            </>
          ) : (
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-full flex items-center justify-center text-xs font-bold text-slate-400">
              {t("salesAging.allPaid")}
            </div>
          )}
        </div>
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
              placeholder={t("salesAging.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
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
              <RotateCcw className="w-3.5 h-3.5" /> {t("table.resetFilter")}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {t("table.showingOf", {
              shown: displayedDetails.length,
              total: details.length,
            })}{" "}
            {t("salesAging.docUnit")}
          </span>

          {hasAnyFilterOrSort && (
            <div className="flex flex-wrap items-center gap-1.5">
              {AGING_TEXT_COLS.map((col) => {
                const f = columnFilters[col];
                if (!f.text.trim() && !f.firstLetter) return null;
                return (
                  <span
                    key={col}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold"
                  >
                    {colLabels[col]}:
                    {f.firstLetter &&
                      ` ${t("table.startsWith")} "${f.firstLetter}"`}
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
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold">
                  {t("table.sortPrefix")} {colLabels[sortConfig.key]} (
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
      </div>

      {/* TABEL RINCIAN */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-800 dark:text-white">
          {t("salesAging.tableTitle")}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.customer}
                    colKey="customer"
                    sortConfig={sortConfig}
                    filter={columnFilters.customer}
                    isOpen={openFilterCol?.key === "customer"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.phone}
                    colKey="phone"
                    sortConfig={sortConfig}
                    filter={columnFilters.phone}
                    isOpen={openFilterCol?.key === "phone"}
                    onToggleSort={toggleSort}
                    onOpenPopover={openPopover}
                  />
                </th>
                <th className="p-4">
                  <TextColumnHeader
                    label={colLabels.reference_no}
                    colKey="reference_no"
                    sortConfig={sortConfig}
                    filter={columnFilters.reference_no}
                    isOpen={openFilterCol?.key === "reference_no"}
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
                <th className="p-4">
                  <NumericColumnHeader
                    label={colLabels.due_date}
                    colKey="due_date"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="left"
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
                <th className="p-4 text-right">
                  <NumericColumnHeader
                    label={colLabels.total}
                    colKey="total"
                    sortConfig={sortConfig}
                    onToggleSort={toggleSort}
                    align="right"
                  />
                </th>
                <th className="p-4 text-center font-semibold w-32">
                  {t("salesAging.colAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {displayedDetails.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="p-10 text-center text-slate-500 dark:text-slate-400 font-bold"
                  >
                    {hasAnyFilterOrSort
                      ? t("salesAging.emptyFiltered")
                      : t("salesAging.empty")}
                  </td>
                </tr>
              ) : (
                displayedDetails.map((row) => {
                  const waUrl = buildWhatsAppBillingUrl(
                    row,
                    locale,
                    dateLocale
                  );

                  return (
                    <tr
                      key={row.id}
                      className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors"
                    >
                      <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
                        {row.customer}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {row.phone || t("salesAging.noPhone")}
                      </td>
                      <td className="p-4 font-bold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                        {row.reference_no}
                      </td>
                      <td className="p-4 text-xs max-w-[220px]">
                        {row.items && row.items.length === 1 ? (
                          <div>
                            <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                              {row.items[0].product?.name ||
                                row.items[0].product_sku}
                            </div>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {row.items[0].quantity}{" "}
                              {row.items[0].product?.unit || "Unit"}
                            </span>
                          </div>
                        ) : row.items && row.items.length > 1 ? (
                          <ul className="space-y-1">
                            {row.items.map((it, i) => (
                              <li
                                key={i}
                                className="flex justify-between gap-2 bg-slate-50 dark:bg-slate-700/50 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-600/50"
                              >
                                <span className="truncate text-slate-700 dark:text-slate-200">
                                  &bull; {it.product?.name || it.product_sku}
                                </span>
                                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                                  {it.quantity}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {new Date(row.due_date).toLocaleDateString(dateLocale)}
                      </td>
                      <td className="p-4 text-center whitespace-nowrap">
                        {row.category === "belum_jatuh_tempo" ? (
                          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold">
                            {t("salesAging.statusSafeShort")}
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 rounded-full text-xs font-bold">
                            {t("salesAging.statusLate", {
                              days: row.days_overdue,
                            })}
                          </span>
                        )}
                      </td>
                      <td className="p-4 font-black text-slate-800 dark:text-white text-right whitespace-nowrap">
                        {row.total.toLocaleString("id-ID")}
                      </td>
                      <td className="p-4 text-center whitespace-nowrap">
                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={t("salesAging.waTooltip")}
                            className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{t("salesAging.waBtn")}</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            title={t("salesAging.waNoPhoneTooltip")}
                            className="inline-flex items-center justify-center gap-1.5 bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold cursor-not-allowed"
                          >
                            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{t("salesAging.waBtn")}</span>
                          </button>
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