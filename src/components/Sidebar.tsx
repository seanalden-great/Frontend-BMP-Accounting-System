// // src/components/Sidebar.tsx
// import { Link } from "react-router-dom"; // Pastikan menggunakan react-router-dom
// import { LayoutDashboard, BookOpen, FileText, PieChart } from "lucide-react";

// export default function Sidebar() {
//   return (
//     <>
//     {/* Perubahan ada di baris bawah ini: min-h-screen diganti menjadi h-screen sticky top-0 */}
//     <aside className="w-64 bg-slate-900 text-white h-screen sticky top-0 p-4 flex flex-col">
//       <div className="mb-8 p-2 border-b border-slate-700">
//         <h1 className="text-2xl font-bold text-orange-400">PT Berlianmandiri Perkasa</h1>
//         <p className="text-xs text-slate-400 mt-1">v0.1.0 MVP Demo</p>
//       </div>

//       <nav className="flex-1 space-y-2">
//         <Link to="/" className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg transition-colors">
//           <LayoutDashboard size={20} /> Dashboard
//         </Link>
//         <Link to="/accounts" className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg transition-colors">
//           <BookOpen size={20} /> Chart of Accounts
//         </Link>
//         <Link to="/journals" className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg transition-colors">
//           <FileText size={20} /> Jurnal Umum
//         </Link>
//         <Link to="#" className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg transition-colors text-slate-400">
//           <PieChart size={20} /> Laporan
//         </Link>
//       </nav>
//     </aside>
//     </>
//   );
// }

// // src/components/Sidebar.tsx
// import { Link, useLocation } from "react-router-dom";
// import { 
//   Home, ShoppingBag, ShoppingCart, Receipt, Package, Warehouse, 
//   LineChart, Wallet, Book, Building2, Users, Store, Settings, 
//   HelpCircle, Search, ChevronDown, LogOut, PanelLeftClose, Star
// } from "lucide-react";

// export default function Sidebar() {
//   const location = useLocation();

//   // Daftar menu sesuai struktur Kledo
//   const menuItems = [
//     { name: "Beranda", icon: Home, path: "/" },
//     { name: "Penjualan", icon: ShoppingBag, path: "/penjualan", hasSub: true },
//     { name: "Pembelian", icon: ShoppingCart, path: "/pembelian", hasSub: true },
//     { name: "Biaya", icon: Receipt, path: "/biaya" },
//     { name: "Produk", icon: Package, path: "/produk" },
//     { name: "Inventori", icon: Warehouse, path: "/inventori" },
//     { name: "Laporan", icon: LineChart, path: "/laporan" },
//     { name: "Kas & Bank", icon: Wallet, path: "/journals" },
//     { name: "Akun", icon: Book, path: "/accounts" },
//     { name: "Aset Tetap", icon: Building2, path: "/aset" },
//     { name: "Kontak", icon: Users, path: "/kontak" },
//     { name: "Marketplace", icon: Store, path: "/marketplace", badge: true },
//     { name: "Pengaturan", icon: Settings, path: "/pengaturan" },
//     { name: "FAQ", icon: HelpCircle, path: "/faq" },
//   ];

//   return (
//     <aside className="w-[260px] bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col font-sans">
//       {/* Header Logo */}
//       <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100 shrink-0">
//         <div className="flex items-center gap-2">
//           <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
//             K
//           </div>
//           <div>
//             <h1 className="text-sm font-bold text-slate-800 leading-tight">PT Berlianmandi...</h1>
//             <p className="text-[10px] text-slate-400">Elite</p>
//           </div>
//         </div>
//         <button className="text-slate-400 hover:text-slate-600">
//           <PanelLeftClose size={18} />
//         </button>
//       </div>

//       {/* Search Menu */}
//       <div className="p-4 shrink-0">
//         <div className="relative">
//           <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//           <input 
//             type="text" 
//             placeholder="Cari menu" 
//             className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-slate-600 transition-all"
//           />
//         </div>
//       </div>

//       {/* Menu List */}
//       <nav className="flex-1 overflow-y-auto px-3 space-y-0.5 custom-scrollbar pb-4">
//         {menuItems.map((item, index) => {
//           const isActive = location.pathname === item.path;
//           return (
//             <Link 
//               key={index} 
//               to={item.path} 
//               className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
//                 isActive 
//                   ? "bg-blue-50 text-blue-600 font-medium" 
//                   : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
//               }`}
//             >
//               <div className="flex items-center gap-3">
//                 <item.icon size={18} className={isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"} />
//                 <span className="text-sm">{item.name}</span>
//               </div>

//               {/* Indikator Dropdown atau Badge */}
//               {item.hasSub && (
//                 <ChevronDown size={14} className="text-slate-400" />
//               )}
//               {item.badge && (
//                 <Star size={12} className="text-yellow-400 fill-yellow-400" />
//               )}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* User Profile Footer */}
//       <div className="border-t border-slate-200 p-4 shrink-0 flex items-center justify-between bg-white">
//         <div className="flex items-center gap-3">
//           <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
//             N
//           </div>
//           <div className="overflow-hidden">
//             <p className="text-sm font-bold text-slate-800 truncate">Nita</p>
//             <p className="text-[10px] text-slate-500 truncate w-32">PT Berlianmandiri Perkasa</p>
//           </div>
//         </div>
//         <button className="text-red-400 hover:text-red-600 p-1">
//           <LogOut size={16} />
//         </button>
//       </div>
//     </aside>
//   );
// }

// // src/components/Sidebar.tsx
// import { Link, useLocation } from "react-router-dom";
// import { 
//   Home, Package, Wallet, Book, Search, Users, ChevronDown, LogOut, PanelLeftClose, ShoppingCart, Star,
//   type LucideIcon // 1. Impor LucideIcon untuk keperluan tipe data
//  // 1. Impor LucideIcon untuk keperluan tipe data
// } from "lucide-react";

// // 2. Definisikan tipe data eksplisit agar TypeScript mengenali properti opsional
// type MenuItem = {
//   name: string;
//   icon: LucideIcon;
//   path: string;
//   hasSub?: boolean; // Tanda '?' berarti opsional (boleh ada, boleh tidak)
//   badge?: boolean;  // Tanda '?' berarti opsional
// };

// export default function Sidebar() {
//   const location = useLocation();

//   // 3. Pasang tipe MenuItem[] ke variabel ini
//   const menuItems: MenuItem[] = [
//     { name: "Beranda", icon: Home, path: "/" },
//     // { name: "Penjualan", icon: ShoppingBag, path: "/penjualan", hasSub: true },
//     { name: "Pembelian", icon: ShoppingCart, path: "/pembelian", hasSub: true },
//     // { name: "Biaya", icon: Receipt, path: "/biaya" },
//     { name: "Produk", icon: Package, path: "/produk" },
//     // { name: "Inventori", icon: Warehouse, path: "/inventori" },
//     // { name: "Laporan", icon: LineChart, path: "/laporan" },
//     { name: "Kas & Bank", icon: Wallet, path: "/journals" },
//     { name: "Akun", icon: Book, path: "/accounts" },
//     // { name: "Aset Tetap", icon: Building2, path: "/aset" },
//     { name: "Kontak", icon: Users, path: "/contacts" },
//     // { name: "Marketplace", icon: Store, path: "/marketplace", badge: true },
//     // { name: "Pengaturan", icon: Settings, path: "/pengaturan" },
//     // { name: "FAQ", icon: HelpCircle, path: "/faq" },
//   ];

//   return (
//     <aside className="w-[260px] bg-slate-900 text-white border-r border-slate-800 h-screen sticky top-0 flex flex-col font-sans">
//       {/* Header Logo */}
//       <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 shrink-0">
//         <div className="flex items-center gap-2">
//           <div>
//             <h1 className="text-sm font-bold text-orange-400 leading-tight">PT Berlianmandiri Perkasa</h1>
//           </div>
//         </div>
//         <button className="text-slate-400 hover:text-white transition-colors">
//           <PanelLeftClose size={18} />
//         </button>
//       </div>

//       {/* Menu List */}
//       <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4">
//         {menuItems.map((item, index) => {
//           const isActive = location.pathname === item.path;
//           return (
//             <Link 
//               key={index} 
//               to={item.path} 
//               className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
//                 isActive 
//                   ? "bg-slate-800 text-blue-400 font-medium" 
//                   : "text-slate-300 hover:bg-slate-800 hover:text-white"
//               }`}
//             >
//               <div className="flex items-center gap-3">
//                 <item.icon size={18} className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-white transition-colors"} />
//                 <span className="text-sm">{item.name}</span>
//               </div>

//               {/* Indikator Dropdown atau Badge */}
//               {item.hasSub && (
//                 <ChevronDown size={14} className="text-slate-500 group-hover:text-slate-300" />
//               )}
//               {item.badge && (
//                 <Star size={12} className="text-yellow-400 fill-yellow-400" />
//               )}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* User Profile Footer */}
//       <div className="border-t border-slate-800 p-4 shrink-0 flex items-center justify-between bg-slate-900">
//         <div className="flex items-center gap-3">
//           <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
//             U
//           </div>
//           <div className="overflow-hidden">
//             <p className="text-sm font-bold text-white truncate">User</p>
//             <p className="text-[10px] text-slate-400 truncate w-32">PT Berlianmandiri Perkasa</p>
//           </div>
//         </div>
//         <button className="text-red-400 hover:text-red-500 p-1 transition-colors">
//           <LogOut size={16} />
//         </button>
//       </div>
//     </aside>
//   );
// }

// // src/components/Sidebar.tsx
// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { 
//   Home, Package, Wallet, Book, Users, ChevronDown, ChevronRight, LogOut, PanelLeftClose, ShoppingCart, ShoppingBag, Star,
//   type LucideIcon 
// } from "lucide-react";

// // Definisikan tipe untuk sub-menu
// type SubMenuItem = {
//   name: string;
//   path: string;
// };

// // Perbarui tipe data MenuItem
// type MenuItem = {
//   name: string;
//   icon: LucideIcon;
//   path?: string; // Dibuat opsional karena menu induk dengan submenu mungkin tidak punya path langsung
//   hasSub?: boolean;
//   badge?: boolean;
//   subItems?: SubMenuItem[]; // Array untuk menampung sub-menu
// };

// export default function Sidebar() {
//   const location = useLocation();

//   // State untuk melacak menu dropdown mana yang sedang terbuka
//   const [openMenus, setOpenMenus] = useState<string[]>([]);

//   // Fungsi untuk toggle (buka/tutup) dropdown menu
//   const toggleMenu = (menuName: string) => {
//     setOpenMenus((prev) => 
//       prev.includes(menuName) 
//         ? prev.filter((name) => name !== menuName) // Tutup jika sudah terbuka
//         : [...prev, menuName] // Buka jika masih tertutup
//     );
//   };

//   const menuItems: MenuItem[] = [
//     { name: "Beranda", icon: Home, path: "/" },
//     { 
//       name: "Penjualan", 
//       icon: ShoppingBag, 
//       hasSub: true,
//       subItems: [
//         { name: "Pesanan Penjualan", path: "/sales/order" },
//         { name: "Pengiriman Penjualan", path: "/sales/delivery" },
//         { name: "Tagihan Penjualan", path: "/sales/bill" },
//       ]
//     },
//     { 
//       name: "Pembelian", 
//       icon: ShoppingCart, 
//       hasSub: true,
//       subItems: [
//         { name: "Pesanan Pembelian", path: "/purchase/order" },
//         { name: "Pengiriman Pembelian", path: "/purchase/delivery" },
//         { name: "Tagihan Pembelian", path: "/purchase/bill" },
//       ]
//     },
//     { name: "Produk", icon: Package, path: "/produk" },
//     { name: "Kas & Bank", icon: Wallet, path: "/journals" },
//     { name: "Akun", icon: Book, path: "/accounts" },
//     { name: "Kontak", icon: Users, path: "/contacts" },
//   ];

//   // Helper untuk mengecek apakah path saat ini merupakan bagian dari menu induk
//   const isParentActive = (item: MenuItem) => {
//     if (item.path && location.pathname === item.path) return true;
//     if (item.subItems) {
//       return item.subItems.some(sub => location.pathname.startsWith(sub.path));
//     }
//     return false;
//   };

//   return (
//     <aside className="w-[260px] bg-slate-900 text-white border-r border-slate-800 h-screen sticky top-0 flex flex-col font-sans">
//       {/* Header Logo */}
//       <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 shrink-0">
//         <div className="flex items-center gap-2">
//           <div>
//             <h1 className="text-sm font-bold text-orange-400 leading-tight">PT Berlianmandiri Perkasa</h1>
//           </div>
//         </div>
//         <button className="text-slate-400 hover:text-white transition-colors">
//           <PanelLeftClose size={18} />
//         </button>
//       </div>

//       {/* Menu List */}
//       <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
//         {menuItems.map((item, index) => {
//           const isActive = isParentActive(item);
//           const isOpen = openMenus.includes(item.name) || isActive; // Otomatis buka dropdown jika sub-menunya sedang aktif

//           return (
//             <div key={index}>
//               {/* Menu Induk (Bisa berupa Link atau Button Toggle) */}
//               {item.hasSub ? (
//                 <button 
//                   onClick={() => toggleMenu(item.name)}
//                   className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
//                     isActive ? "bg-slate-800 text-blue-400 font-medium" : "text-slate-300 hover:bg-slate-800 hover:text-white"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <item.icon size={18} className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-white transition-colors"} />
//                     <span className="text-sm">{item.name}</span>
//                   </div>
//                   {isOpen ? <ChevronDown size={14} className="text-slate-400" /> : <ChevronRight size={14} className="text-slate-500" />}
//                 </button>
//               ) : (
//                 <Link 
//                   to={item.path || "#"} 
//                   className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
//                     isActive ? "bg-slate-800 text-blue-400 font-medium" : "text-slate-300 hover:bg-slate-800 hover:text-white"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <item.icon size={18} className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-white transition-colors"} />
//                     <span className="text-sm">{item.name}</span>
//                   </div>
//                   {item.badge && <Star size={12} className="text-yellow-400 fill-yellow-400" />}
//                 </Link>
//               )}

//               {/* Sub Menu List (Render jika menu memiliki subItems dan statusnya Open) */}
//               {item.hasSub && isOpen && item.subItems && (
//                 <div className="mt-1 mb-2 ml-4 pl-4 border-l border-slate-700 space-y-1">
//                   {item.subItems.map((sub, subIndex) => {
//                     const isSubActive = location.pathname === sub.path;
//                     return (
//                       <Link 
//                         key={subIndex}
//                         to={sub.path}
//                         className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
//                           isSubActive 
//                             ? "bg-slate-800 text-blue-400 font-medium" 
//                             : "text-slate-400 hover:bg-slate-800 hover:text-white"
//                         }`}
//                       >
//                         {sub.name}
//                       </Link>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </nav>

//       {/* User Profile Footer */}
//       <div className="border-t border-slate-800 p-4 shrink-0 flex items-center justify-between bg-slate-900">
//         <div className="flex items-center gap-3">
//           <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
//             U
//           </div>
//           <div className="overflow-hidden">
//             <p className="text-sm font-bold text-white truncate">User</p>
//             <p className="text-[10px] text-slate-400 truncate w-32">PT Berlianmandiri Perkasa</p>
//           </div>
//         </div>
//         <button className="text-red-400 hover:text-red-500 p-1 transition-colors">
//           <LogOut size={16} />
//         </button>
//       </div>
//     </aside>
//   );
// }

// src/components/Sidebar.tsx
// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { 
//   Home, Package, HelpCircle, Receipt, Briefcase, Settings, Archive, Wallet, Book, Users, ChevronDown, ChevronRight, LogOut, PanelLeftClose, ShoppingCart, ShoppingBag, Star, LineChart,
//   type LucideIcon 
// } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";

// type SubMenuItem = { name: string; path: string; };

// type MenuItem = {
//   name: string;
//   icon: LucideIcon;
//   path?: string; 
//   hasSub?: boolean;
//   badge?: boolean;
//   subItems?: SubMenuItem[]; 
// };

// export default function Sidebar() {
//   const location = useLocation();
//   const [openMenus, setOpenMenus] = useState<string[]>([]);

//   // Panggil user data dan fungsi logout
//   const { user, logout } = useAuth();

//   const toggleMenu = (menuName: string) => {
//     setOpenMenus((prev) => 
//       prev.includes(menuName) ? prev.filter((name) => name !== menuName) : [...prev, menuName]
//     );
//   };

//   // const menuItems: MenuItem[] = [
//   //   { name: "Beranda", icon: Home, path: "/" },
//   //   { 
//   //     name: "Penjualan", icon: ShoppingBag, hasSub: true,
//   //     subItems: [
//   //       { name: "Pesanan Penjualan", path: "/sales/order" },
//   //       { name: "Pengiriman Penjualan", path: "/sales/delivery" },
//   //       { name: "Tagihan Penjualan", path: "/sales/bill" },
//   //     ]
//   //   },
//   //   { 
//   //     name: "Pembelian", icon: ShoppingCart, hasSub: true,
//   //     subItems: [
//   //       { name: "Pesanan Pembelian", path: "/purchase/order" },
//   //       { name: "Pengiriman Pembelian", path: "/purchase/delivery" },
//   //       { name: "Tagihan Pembelian", path: "/purchase/bill" },
//   //     ]
//   //   },
//   //   { name: "Biaya", icon: Receipt, path: "/expenses" }, // <--- TAMBAHKAN MENU BIAYA DISINI
//   //   { name: "Produk", icon: Package, path: "/produk" },
//   //   { name: "Inventori", icon: Archive, path: "/inventory" }, // <--- TAMBAHKAN MENU INVENTORI
//   //   { name: "Kas & Bank", icon: Wallet, path: "/journals" },
//   //   { name: "Akun", icon: Book, path: "/accounts" },
//   //   { name: "Kontak", icon: Users, path: "/contacts" },
//   //   { 
//   //     name: "Laporan", icon: LineChart, hasSub: true,
//   //     subItems: [
//   //       { name: "Laba Rugi", path: "/reports/profit-loss" },
//   //       { name: "Neraca", path: "/reports/balance-sheet" },
//   //     ]
//   //   },
//   // ];

//   const menuItems: MenuItem[] = [
//     { name: "Beranda", icon: Home, path: "/" },
//     { 
//       name: "Penjualan", icon: ShoppingBag, hasSub: true,
//       subItems: [
//         { name: "Pesanan Penjualan", path: "/sales/order" },
//         { name: "Pengiriman Penjualan", path: "/sales/delivery" },
//         { name: "Tagihan Penjualan", path: "/sales/bill" },
//       ]
//     },
//     { 
//       name: "Pembelian", icon: ShoppingCart, hasSub: true,
//       subItems: [
//         { name: "Pesanan Pembelian", path: "/purchase/order" },
//         { name: "Pengiriman Pembelian", path: "/purchase/delivery" },
//         { name: "Tagihan Pembelian", path: "/purchase/bill" },
//       ]
//     },
//     { name: "Biaya", icon: Receipt, path: "/expenses" },
//     { name: "Produk", icon: Package, path: "/produk" },
//     { name: "Inventori", icon: Archive, path: "/inventory" },
//     { name: "Aset Tetap", icon: Briefcase, path: "/fixed-assets" },
//     { name: "Kas & Bank", icon: Wallet, path: "/journals" },
//     { name: "Akun", icon: Book, path: "/accounts" },
//     { name: "Kontak", icon: Users, path: "/contacts" },
//     { 
//       name: "Laporan", icon: LineChart, hasSub: true,
//       subItems: [
//         { name: "Laba Rugi", path: "/reports/profit-loss" },
//         { name: "Neraca", path: "/reports/balance-sheet" },
//       ]
//     },
//     { name: "Pengaturan", icon: Settings, path: "/settings" },
//     { name: "FAQ", icon: HelpCircle, path: "/faq" },
//   ];

//   const isParentActive = (item: MenuItem) => {
//     if (item.path && location.pathname === item.path) return true;
//     if (item.subItems) return item.subItems.some(sub => location.pathname.startsWith(sub.path));
//     return false;
//   };

//   return (
//     <aside className="w-[260px] bg-slate-900 text-white border-r border-slate-800 h-screen sticky top-0 flex flex-col font-sans">
//       <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 shrink-0">
//         <div className="flex items-center gap-2">
//           <div><h1 className="text-sm font-bold text-red-500 leading-tight">PT Berlian Mandiri Perkasa</h1></div>
//         </div>
//         {/* <button className="text-slate-400 hover:text-white transition-colors"><PanelLeftClose size={18} /></button> */}
//       </div>

//       <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
//         {menuItems.map((item, index) => {
//           const isActive = isParentActive(item);
//           const isOpen = openMenus.includes(item.name) || isActive; 

//           return (
//             <div key={index}>
//               {item.hasSub ? (
//                 <button 
//                   onClick={() => toggleMenu(item.name)}
//                   className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
//                     isActive ? "bg-slate-800 text-blue-400 font-medium" : "text-slate-300 hover:bg-slate-800 hover:text-white"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <item.icon size={18} className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-white transition-colors"} />
//                     <span className="text-sm">{item.name}</span>
//                   </div>
//                   {isOpen ? <ChevronDown size={14} className="text-slate-400" /> : <ChevronRight size={14} className="text-slate-500" />}
//                 </button>
//               ) : (
//                 <Link 
//                   to={item.path || "#"} 
//                   className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
//                     isActive ? "bg-slate-800 text-blue-400 font-medium" : "text-slate-300 hover:bg-slate-800 hover:text-white"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <item.icon size={18} className={isActive ? "text-blue-400" : "text-slate-400 group-hover:text-white transition-colors"} />
//                     <span className="text-sm">{item.name}</span>
//                   </div>
//                   {item.badge && <Star size={12} className="text-yellow-400 fill-yellow-400" />}
//                 </Link>
//               )}

//               {item.hasSub && isOpen && item.subItems && (
//                 <div className="mt-1 mb-2 ml-4 pl-4 border-l border-slate-700 space-y-1">
//                   {item.subItems.map((sub, subIndex) => {
//                     const isSubActive = location.pathname === sub.path;
//                     return (
//                       <Link 
//                         key={subIndex} to={sub.path}
//                         className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
//                           isSubActive ? "bg-slate-800 text-blue-400 font-medium" : "text-slate-400 hover:bg-slate-800 hover:text-white"
//                         }`}
//                       >
//                         {sub.name}
//                       </Link>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </nav>

//       {/* <div className="border-t border-slate-800 p-4 shrink-0 flex items-center justify-between bg-slate-900">
//         <div className="flex items-center gap-3">
//           <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">U</div>
//           <div className="overflow-hidden">
//             <p className="text-sm font-bold text-white truncate">User</p>
//             <p className="text-[10px] text-slate-400 truncate w-32">PT Berlianmandiri Perkasa</p>
//           </div>
//         </div>
//         <button className="text-red-400 hover:text-red-500 p-1 transition-colors"><LogOut size={16} /></button>
//       </div> */}
//       <div className="border-t border-slate-800 p-4 shrink-0 flex items-center justify-between bg-slate-900">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
//             {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
//           </div>
//           <div className="overflow-hidden">
//             <p className="text-sm font-bold text-white truncate">{user?.full_name || 'User Admin'}</p>
//             <p className="text-[10px] text-slate-400 font-medium truncate w-32 px-1.5 py-0.5 bg-slate-800 rounded mt-0.5 inline-block">
//               Role: {user?.role || 'Staff'}
//             </p>
//           </div>
//         </div>
//         <button 
//           onClick={logout} 
//           title="Keluar dari Sistem"
//           className="text-red-400 hover:text-red-500 hover:bg-red-400/10 p-2 rounded-lg transition-colors"
//         >
//           <LogOut size={18} />
//         </button>
//       </div>
//     </aside>
//   );
// }

// // src/components/Sidebar.tsx
// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   Home,
//   CheckSquare,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Package,
//   Archive,
//   Briefcase,
//   DollarSign,
//   Book,
//   BookOpen,
//   Users,
//   CreditCard,
//   TrendingUp,
//   Settings,
//   HelpCircle,
//   ChevronDown,
//   ChevronRight,
//   LogOut,
//   Menu,
//   BarChart2,
//   PieChart,
//   AlertTriangle,
//   type LucideIcon,
// } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";

// type SubMenuItem = {
//   name: string;
//   path: string;
//   icon?: LucideIcon;
//   accentClass?: string;
//   hasTopBorder?: boolean;
// };

// type MenuItem = {
//   name: string;
//   permissionKey?: string;
//   icon: LucideIcon;
//   path?: string;
//   hasSub?: boolean;
//   activeColorClass?: string;
//   labelClass?: string;
//   subItems?: SubMenuItem[];
// };

// type RolePermissions =
//   | Record<string, string[]>
//   | Record<string, Record<string, string[]>>;

// export default function Sidebar() {
//   const location = useLocation();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [openMenus, setOpenMenus] = useState<string[]>([]);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   const { user, logout } = useAuth();

//   // ==============================================================
//   // LOGIKA RBAC (Sama seperti app.blade.php)
//   // ==============================================================
//   const userRole: string = user?.role || "Staff";
//   const rolePermissions: RolePermissions | undefined = (
//     user as { role_permissions?: RolePermissions } | null
//   )?.role_permissions;

//   const hasAccess = (menuName?: string): boolean => {
//     if (!menuName) return true;
//     // Jika backend belum mengirim role_permissions, izinkan default tampil agar menu tidak hilang
//     if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
//       return true;
//     }
//     const roleData = rolePermissions[userRole];
//     if (!roleData) return false;
//     if (Array.isArray(roleData)) {
//       return roleData.includes(menuName);
//     }
//     return Boolean(roleData[menuName] && roleData[menuName].includes("R"));
//   };

//   // --- FUNGSI TOGGLE SIDEBAR (COLLAPSE / EXPAND) ---
//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => {
//       const next = !prev;
//       if (next) {
//         setOpenMenus([]);
//       }
//       return next;
//     });
//   };

//   // --- FUNGSI KLIK MENU DENGAN SUB-MENU ---
//   const handleMenuClick = (menuName: string) => {
//     if (isCollapsed) {
//       setIsCollapsed(false);
//       setOpenMenus((prev) =>
//         prev.includes(menuName) ? prev : [...prev, menuName]
//       );
//     } else {
//       setOpenMenus((prev) =>
//         prev.includes(menuName)
//           ? prev.filter((name) => name !== menuName)
//           : [...prev, menuName]
//       );
//     }
//   };

//   const menuItems: MenuItem[] = [
//     {
//       name: "Beranda",
//       permissionKey: "Dashboard",
//       icon: Home,
//       path: "/",
//     },
//     {
//       name: "Pusat Persetujuan",
//       permissionKey: "Persetujuan",
//       icon: CheckSquare,
//       path: "/approvals",
//       activeColorClass: "text-emerald-600 dark:text-emerald-400 font-bold",
//     },
//     {
//       name: "Penjualan",
//       permissionKey: "Penjualan",
//       icon: ShoppingBag,
//       hasSub: true,
//       subItems: [
//         {
//           name: "Overview Analitik",
//           path: "/sales/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-600 dark:text-indigo-400",
//         },
//         { name: "Pesanan Penjualan", path: "/sales/order" },
//         { name: "Pengiriman Penjualan", path: "/sales/delivery" },
//         { name: "Tagihan Penjualan", path: "/sales/bill" },
//         {
//           name: "Umur Piutang (AR)",
//           path: "/sales/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-rose-600 dark:text-rose-400",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       name: "Pembelian",
//       permissionKey: "Pembelian",
//       icon: ShoppingCart,
//       hasSub: true,
//       subItems: [
//         {
//           name: "Overview Analitik",
//           path: "/purchase/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-600 dark:text-indigo-400",
//         },
//         { name: "Pesanan Pembelian", path: "/purchase/order" },
//         { name: "Penerimaan Pembelian", path: "/purchase/delivery" },
//         { name: "Tagihan Pembelian", path: "/purchase/bill" },
//         {
//           name: "Umur Hutang (AP)",
//           path: "/purchase/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-orange-600 dark:text-orange-400",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       name: "Biaya",
//       permissionKey: "Biaya",
//       icon: FileText,
//       path: "/expenses",
//     },
//     {
//       name: "Produk",
//       permissionKey: "Produk",
//       icon: Package,
//       path: "/produk",
//     },
//     {
//       name: "Inventori",
//       permissionKey: "Inventori",
//       icon: Archive,
//       hasSub: true,
//       subItems: [
//         { name: "Data Gudang", path: "/warehouses" },
//         { name: "Stok & Penyesuaian", path: "/inventory" },
//       ],
//     },
//     {
//       name: "Aset Tetap",
//       permissionKey: "Aset Tetap",
//       icon: Briefcase,
//       path: "/fixed-assets",
//     },
//     {
//       name: "Kas & Bank",
//       permissionKey: "Kas & Bank",
//       icon: DollarSign,
//       hasSub: true,
//       subItems: [
//         { name: "Buku Jurnal Umum", path: "/journals" },
//         {
//           name: "Buku Besar (Ledger)",
//           path: "/journals/ledger",
//           icon: BookOpen,
//           accentClass: "font-bold text-indigo-600 dark:text-indigo-400",
//         },
//         {
//           name: "Rekonsiliasi Bank",
//           path: "/journals/reconciliation",
//           icon: CheckSquare,
//           accentClass: "font-bold text-teal-600 dark:text-teal-400",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       name: "Akun CoA",
//       permissionKey: "Akun CoA",
//       icon: Book,
//       path: "/accounts",
//     },
//     {
//       name: "Kontak",
//       permissionKey: "Kontak",
//       icon: Users,
//       path: "/contacts",
//     },
//     {
//       name: "Payroll",
//       permissionKey: "Penggajian",
//       icon: CreditCard,
//       path: "/payroll",
//       labelClass: "font-semibold",
//     },
//     {
//       name: "Laporan Keuangan",
//       permissionKey: "Laporan Keuangan",
//       icon: TrendingUp,
//       hasSub: true,
//       subItems: [
//         { name: "Laba Rugi", path: "/reports/profit-loss" },
//         { name: "Neraca", path: "/reports/balance-sheet" },
//         { name: "Arus Kas (Cash Flow)", path: "/reports/cash-flow" },
//       ],
//     },
//     {
//       name: "Pengaturan",
//       permissionKey: "Pengaturan",
//       icon: Settings,
//       path: "/settings",
//     },
//     {
//       name: "Bantuan / FAQ",
//       icon: HelpCircle,
//       path: "/faq",
//     },
//   ];

//   const isParentActive = (item: MenuItem) => {
//     if (item.path && location.pathname === item.path) return true;
//     if (item.subItems) {
//       return item.subItems.some((sub) =>
//         location.pathname.startsWith(sub.path)
//       );
//     }
//     return false;
//   };

//   const displayName = user?.full_name || "User Admin";

//   return (
//     <>
//       {/* WARNA DIBALIK: Terang di mode default (bg-white), Gelap saat dark mode (dark:bg-slate-900) */}
//       <aside
//         className={`${
//           isCollapsed ? "w-[72px]" : "w-[260px]"
//         } bg-white dark:bg-slate-900 text-slate-800 dark:text-white border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 flex flex-col shrink-0 font-sans transition-all duration-300 overflow-x-hidden`}
//       >
//         {/* HEADER SIDEBAR */}
//         <div
//           className={`h-16 flex items-center border-b border-slate-200 dark:border-slate-800 shrink-0 ${
//             isCollapsed ? "justify-center px-0" : "justify-between px-4"
//           }`}
//         >
//           {!isCollapsed && (
//             <h1 className="text-[13px] font-bold text-red-600 dark:text-red-500 leading-snug w-full whitespace-normal pr-2">
//               PT Berlian Mandiri Perkasa
//             </h1>
//           )}
//           <button
//             type="button"
//             onClick={toggleSidebar}
//             title={isCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
//             className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 focus:outline-none"
//           >
//             <Menu size={20} />
//           </button>
//         </div>

//         {/* NAVIGASI MENU */}
//         <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
//           {menuItems
//             .filter((item) => hasAccess(item.permissionKey))
//             .map((item, index) => {
//               const isActive = isParentActive(item);
//               const isOpen =
//                 !isCollapsed && (openMenus.includes(item.name) || isActive);

//               return (
//                 <div key={index} className="space-y-1">
//                   {item.hasSub ? (
//                     <button
//                       type="button"
//                       onClick={() => handleMenuClick(item.name)}
//                       title={isCollapsed ? item.name : undefined}
//                       className={`w-full flex items-center ${
//                         isCollapsed
//                           ? "justify-center px-0"
//                           : "justify-between px-3"
//                       } py-2.5 rounded-lg transition-colors group ${
//                         isActive
//                           ? "bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-medium"
//                           : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
//                       }`}
//                     >
//                       <div className="flex items-center gap-3 overflow-hidden">
//                         <item.icon
//                           size={20}
//                           className={`shrink-0 ${
//                             isActive
//                               ? "text-blue-600 dark:text-blue-400"
//                               : "text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
//                           }`}
//                         />
//                         {!isCollapsed && (
//                           <span className="text-sm whitespace-nowrap">
//                             {item.name}
//                           </span>
//                         )}
//                       </div>
//                       {!isCollapsed &&
//                         (isOpen ? (
//                           <ChevronDown
//                             size={16}
//                             className="shrink-0 text-slate-400"
//                           />
//                         ) : (
//                           <ChevronRight
//                             size={16}
//                             className="shrink-0 text-slate-400"
//                           />
//                         ))}
//                     </button>
//                   ) : (
//                     <Link
//                       to={item.path || "#"}
//                       title={isCollapsed ? item.name : undefined}
//                       className={`flex items-center ${
//                         isCollapsed ? "justify-center px-0" : "gap-3 px-3"
//                       } py-2.5 rounded-lg transition-colors group ${
//                         isActive
//                           ? `bg-slate-100 dark:bg-slate-800 ${
//                               item.activeColorClass ||
//                               "text-blue-600 dark:text-blue-400 font-medium"
//                             }`
//                           : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
//                       }`}
//                     >
//                       <item.icon
//                         size={20}
//                         className={`shrink-0 ${
//                           isActive
//                             ? ""
//                             : "text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
//                         }`}
//                       />
//                       {!isCollapsed && (
//                         <span
//                           className={`text-sm whitespace-nowrap ${
//                             item.labelClass || ""
//                           }`}
//                         >
//                           {item.name}
//                         </span>
//                       )}
//                     </Link>
//                   )}

//                   {/* SUB-MENU */}
//                   {item.hasSub && isOpen && item.subItems && (
//                     <div className="ml-4 pl-4 border-l border-slate-200 dark:border-slate-700 space-y-1 mb-2">
//                       {item.subItems.map((sub, subIndex) => {
//                         const isSubActive = location.pathname === sub.path;
//                         const SubIcon = sub.icon;
//                         return (
//                           <Link
//                             key={subIndex}
//                             to={sub.path}
//                             className={`block px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
//                               sub.hasTopBorder
//                                 ? "mt-1 border-t border-slate-200/80 dark:border-slate-700/50 pt-2"
//                                 : ""
//                             } ${
//                               isSubActive
//                                 ? "bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-medium"
//                                 : sub.accentClass
//                                 ? `${sub.accentClass} hover:bg-slate-100 dark:hover:bg-slate-800`
//                                 : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
//                             }`}
//                           >
//                             {SubIcon && (
//                               <SubIcon
//                                 size={12}
//                                 className="inline mr-1.5 -mt-0.5"
//                               />
//                             )}
//                             {sub.name}
//                           </Link>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//         </nav>

//         {/* PROFIL & LOGOUT FOOTER */}
//         <div
//           className={`border-t border-slate-200 dark:border-slate-800 p-4 shrink-0 flex items-center bg-white dark:bg-slate-900 ${
//             isCollapsed ? "justify-center px-0" : "justify-between"
//           }`}
//         >
//           {!isCollapsed && (
//             <div className="flex items-center gap-3 overflow-hidden">
//               <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 uppercase">
//                 {displayName.charAt(0)}
//               </div>
//               <div className="overflow-hidden">
//                 <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
//                   {displayName}
//                 </p>
//                 <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium truncate px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded mt-0.5 inline-block">
//                   Role: {userRole}
//                 </p>
//               </div>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={() => setShowLogoutModal(true)}
//             title="Keluar dari Sistem"
//             className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-400/10 p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
//           >
//             <LogOut size={20} />
//           </button>
//         </div>
//       </aside>

//       {/* MODAL KONFIRMASI LOGOUT (Pengganti Swal confirmLogout) */}
//       {showLogoutModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
//           <div className="bg-slate-900 dark:bg-white text-slate-100 dark:text-slate-800 rounded-xl w-full max-w-sm p-6 shadow-2xl border border-slate-700 dark:border-slate-200 text-center">
//             <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 dark:text-red-600 flex items-center justify-center mx-auto mb-3">
//               <AlertTriangle size={24} />
//             </div>
//             <h3 className="text-lg font-bold mb-1">Akhiri Sesi?</h3>
//             <p className="text-sm text-slate-400 dark:text-slate-600 mb-6">
//               Sesi kerja Anda saat ini akan diakhiri dan Anda akan keluar dari
//               sistem.
//             </p>
//             <div className="flex justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => setShowLogoutModal(false)}
//                 className="px-4 py-2 rounded-lg font-semibold bg-slate-700 dark:bg-slate-200 text-slate-200 dark:text-slate-700 hover:bg-slate-600 dark:hover:bg-slate-300 transition-colors"
//               >
//                 Batal
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowLogoutModal(false);
//                   logout();
//                 }}
//                 className="px-4 py-2 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors"
//               >
//                 <LogOut size={16} /> Ya, Logout!
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// // src/components/Sidebar.tsx
// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   Home,
//   CheckSquare,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Package,
//   Archive,
//   Briefcase,
//   DollarSign,
//   Book,
//   BookOpen,
//   Users,
//   CreditCard,
//   TrendingUp,
//   Settings,
//   HelpCircle,
//   ChevronDown,
//   ChevronRight,
//   LogOut,
//   Menu,
//   BarChart2,
//   PieChart,
//   AlertTriangle,
//   type LucideIcon,
// } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";

// type SubMenuItem = {
//   name: string;
//   path: string;
//   icon?: LucideIcon;
//   accentClass?: string;
//   hasTopBorder?: boolean;
// };

// type MenuItem = {
//   name: string;
//   permissionKey?: string;
//   icon: LucideIcon;
//   path?: string;
//   hasSub?: boolean;
//   activeColorClass?: string;
//   labelClass?: string;
//   subItems?: SubMenuItem[];
// };

// type RolePermissions =
//   | Record<string, string[]>
//   | Record<string, Record<string, string[]>>;

// export default function Sidebar() {
//   const location = useLocation();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [openMenus, setOpenMenus] = useState<string[]>([]);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   const { user, logout } = useAuth();

//   // ==============================================================
//   // LOGIKA RBAC (Sama seperti app.blade.php)
//   // ==============================================================
//   const userRole: string = user?.role || "Staff";
//   const rolePermissions: RolePermissions | undefined = (
//     user as { role_permissions?: RolePermissions } | null
//   )?.role_permissions;

//   const hasAccess = (menuName?: string): boolean => {
//     if (!menuName) return true;
//     // Jika backend belum mengirim role_permissions, izinkan default tampil agar menu tidak hilang
//     if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
//       return true;
//     }
//     const roleData = rolePermissions[userRole];
//     if (!roleData) return false;
//     if (Array.isArray(roleData)) {
//       return roleData.includes(menuName);
//     }
//     return Boolean(roleData[menuName] && roleData[menuName].includes("R"));
//   };

//   // --- FUNGSI TOGGLE SIDEBAR (COLLAPSE / EXPAND) ---
//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => {
//       const next = !prev;
//       if (next) {
//         setOpenMenus([]);
//       }
//       return next;
//     });
//   };

//   // --- FUNGSI KLIK MENU DENGAN SUB-MENU ---
//   const handleMenuClick = (menuName: string) => {
//     if (isCollapsed) {
//       setIsCollapsed(false);
//       setOpenMenus((prev) =>
//         prev.includes(menuName) ? prev : [...prev, menuName]
//       );
//     } else {
//       setOpenMenus((prev) =>
//         prev.includes(menuName)
//           ? prev.filter((name) => name !== menuName)
//           : [...prev, menuName]
//       );
//     }
//   };

//   const menuItems: MenuItem[] = [
//     {
//       name: "Beranda",
//       permissionKey: "Dashboard",
//       icon: Home,
//       path: "/",
//     },
//     {
//       name: "Pusat Persetujuan",
//       permissionKey: "Persetujuan",
//       icon: CheckSquare,
//       path: "/approvals",
//       activeColorClass: "text-emerald-600 font-bold",
//     },
//     {
//       name: "Penjualan",
//       permissionKey: "Penjualan",
//       icon: ShoppingBag,
//       hasSub: true,
//       subItems: [
//         {
//           name: "Overview Analitik",
//           path: "/sales/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-600",
//         },
//         { name: "Pesanan Penjualan", path: "/sales/order" },
//         { name: "Pengiriman Penjualan", path: "/sales/delivery" },
//         { name: "Tagihan Penjualan", path: "/sales/bill" },
//         {
//           name: "Umur Piutang (AR)",
//           path: "/sales/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-rose-600",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       name: "Pembelian",
//       permissionKey: "Pembelian",
//       icon: ShoppingCart,
//       hasSub: true,
//       subItems: [
//         {
//           name: "Overview Analitik",
//           path: "/purchase/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-600",
//         },
//         { name: "Pesanan Pembelian", path: "/purchase/order" },
//         { name: "Penerimaan Pembelian", path: "/purchase/delivery" },
//         { name: "Tagihan Pembelian", path: "/purchase/bill" },
//         {
//           name: "Umur Hutang (AP)",
//           path: "/purchase/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-orange-600",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       name: "Biaya",
//       permissionKey: "Biaya",
//       icon: FileText,
//       path: "/expenses",
//     },
//     {
//       name: "Produk",
//       permissionKey: "Produk",
//       icon: Package,
//       path: "/produk",
//     },
//     {
//       name: "Inventori",
//       permissionKey: "Inventori",
//       icon: Archive,
//       hasSub: true,
//       subItems: [
//         { name: "Data Gudang", path: "/warehouses" },
//         { name: "Stok & Penyesuaian", path: "/inventory" },
//       ],
//     },
//     {
//       name: "Aset Tetap",
//       permissionKey: "Aset Tetap",
//       icon: Briefcase,
//       path: "/fixed-assets",
//     },
//     {
//       name: "Kas & Bank",
//       permissionKey: "Kas & Bank",
//       icon: DollarSign,
//       hasSub: true,
//       subItems: [
//         { name: "Buku Jurnal Umum", path: "/journals" },
//         {
//           name: "Buku Besar (Ledger)",
//           path: "/journals/ledger",
//           icon: BookOpen,
//           accentClass: "font-bold text-indigo-600",
//         },
//         {
//           name: "Rekonsiliasi Bank",
//           path: "/journals/reconciliation",
//           icon: CheckSquare,
//           accentClass: "font-bold text-teal-600",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       name: "Akun CoA",
//       permissionKey: "Akun CoA",
//       icon: Book,
//       path: "/accounts",
//     },
//     {
//       name: "Kontak",
//       permissionKey: "Kontak",
//       icon: Users,
//       path: "/contacts",
//     },
//     {
//       name: "Payroll",
//       permissionKey: "Penggajian",
//       icon: CreditCard,
//       path: "/payroll",
//       labelClass: "font-semibold",
//     },
//     {
//       name: "Laporan Keuangan",
//       permissionKey: "Laporan Keuangan",
//       icon: TrendingUp,
//       hasSub: true,
//       subItems: [
//         { name: "Laba Rugi", path: "/reports/profit-loss" },
//         { name: "Neraca", path: "/reports/balance-sheet" },
//         { name: "Arus Kas (Cash Flow)", path: "/reports/cash-flow" },
//       ],
//     },
//     {
//       name: "Pengaturan",
//       permissionKey: "Pengaturan",
//       icon: Settings,
//       path: "/settings",
//     },
//     {
//       name: "Bantuan / FAQ",
//       icon: HelpCircle,
//       path: "/faq",
//     },
//   ];

//   const isParentActive = (item: MenuItem) => {
//     if (item.path && location.pathname === item.path) return true;
//     if (item.subItems) {
//       return item.subItems.some((sub) =>
//         location.pathname.startsWith(sub.path)
//       );
//     }
//     return false;
//   };

//   const displayName = user?.full_name || "User Admin";

//   return (
//     <>
//       <aside
//         className={`${
//           isCollapsed ? "w-[72px]" : "w-[260px]"
//         } bg-white text-slate-800 border-r border-slate-200 h-screen sticky top-0 flex flex-col shrink-0 font-sans transition-all duration-300 overflow-x-hidden`}
//       >
//         {/* HEADER SIDEBAR */}
//         <div
//           className={`h-16 flex items-center border-b border-slate-200 shrink-0 ${
//             isCollapsed ? "justify-center px-0" : "justify-between px-4"
//           }`}
//         >
//           {!isCollapsed && (
//             <h1 className="text-[13px] font-bold text-red-600 leading-snug w-full whitespace-normal pr-2">
//               PT Berlian Mandiri Perkasa
//             </h1>
//           )}
//           <button
//             type="button"
//             onClick={toggleSidebar}
//             title={isCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
//             className="text-slate-500 hover:text-slate-900 p-1.5 rounded-md hover:bg-slate-100 transition-colors shrink-0 focus:outline-none"
//           >
//             <Menu size={20} />
//           </button>
//         </div>

//         {/* NAVIGASI MENU */}
//         <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
//           {menuItems
//             .filter((item) => hasAccess(item.permissionKey))
//             .map((item, index) => {
//               const isActive = isParentActive(item);
//               const isOpen =
//                 !isCollapsed && (openMenus.includes(item.name) || isActive);

//               return (
//                 <div key={index} className="space-y-1">
//                   {item.hasSub ? (
//                     <button
//                       type="button"
//                       onClick={() => handleMenuClick(item.name)}
//                       title={isCollapsed ? item.name : undefined}
//                       className={`w-full flex items-center ${
//                         isCollapsed
//                           ? "justify-center px-0"
//                           : "justify-between px-3"
//                       } py-2.5 rounded-lg transition-colors group ${
//                         isActive
//                           ? "bg-slate-100 text-blue-600 font-medium"
//                           : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//                       }`}
//                     >
//                       <div className="flex items-center gap-3 overflow-hidden">
//                         <item.icon
//                           size={20}
//                           className={`shrink-0 ${
//                             isActive
//                               ? "text-blue-600"
//                               : "text-slate-500 group-hover:text-slate-900 transition-colors"
//                           }`}
//                         />
//                         {!isCollapsed && (
//                           <span className="text-sm whitespace-nowrap">
//                             {item.name}
//                           </span>
//                         )}
//                       </div>
//                       {!isCollapsed &&
//                         (isOpen ? (
//                           <ChevronDown
//                             size={16}
//                             className="shrink-0 text-slate-400"
//                           />
//                         ) : (
//                           <ChevronRight
//                             size={16}
//                             className="shrink-0 text-slate-400"
//                           />
//                         ))}
//                     </button>
//                   ) : (
//                     <Link
//                       to={item.path || "#"}
//                       title={isCollapsed ? item.name : undefined}
//                       className={`flex items-center ${
//                         isCollapsed ? "justify-center px-0" : "gap-3 px-3"
//                       } py-2.5 rounded-lg transition-colors group ${
//                         isActive
//                           ? `bg-slate-100 ${
//                               item.activeColorClass ||
//                               "text-blue-600 font-medium"
//                             }`
//                           : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//                       }`}
//                     >
//                       <item.icon
//                         size={20}
//                         className={`shrink-0 ${
//                           isActive
//                             ? ""
//                             : "text-slate-500 group-hover:text-slate-900 transition-colors"
//                         }`}
//                       />
//                       {!isCollapsed && (
//                         <span
//                           className={`text-sm whitespace-nowrap ${
//                             item.labelClass || ""
//                           }`}
//                         >
//                           {item.name}
//                         </span>
//                       )}
//                     </Link>
//                   )}

//                   {/* SUB-MENU */}
//                   {item.hasSub && isOpen && item.subItems && (
//                     <div className="ml-4 pl-4 border-l border-slate-200 space-y-1 mb-2">
//                       {item.subItems.map((sub, subIndex) => {
//                         const isSubActive = location.pathname === sub.path;
//                         const SubIcon = sub.icon;
//                         return (
//                           <Link
//                             key={subIndex}
//                             to={sub.path}
//                             className={`block px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
//                               sub.hasTopBorder
//                                 ? "mt-1 border-t border-slate-200/80 pt-2"
//                                 : ""
//                             } ${
//                               isSubActive
//                                 ? "bg-slate-100 text-blue-600 font-medium"
//                                 : sub.accentClass
//                                 ? `${sub.accentClass} hover:bg-slate-100`
//                                 : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
//                             }`}
//                           >
//                             {SubIcon && (
//                               <SubIcon
//                                 size={12}
//                                 className="inline mr-1.5 -mt-0.5"
//                               />
//                             )}
//                             {sub.name}
//                           </Link>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//         </nav>

//         {/* PROFIL & LOGOUT FOOTER */}
//         <div
//           className={`border-t border-slate-200 p-4 shrink-0 flex items-center bg-white ${
//             isCollapsed ? "justify-center px-0" : "justify-between"
//           }`}
//         >
//           {!isCollapsed && (
//             <div className="flex items-center gap-3 overflow-hidden">
//               <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 uppercase">
//                 {displayName.charAt(0)}
//               </div>
//               <div className="overflow-hidden">
//                 <p className="text-sm font-bold text-slate-800 truncate">
//                   {displayName}
//                 </p>
//                 <p className="text-[10px] text-slate-600 font-medium truncate px-1.5 py-0.5 bg-slate-100 rounded mt-0.5 inline-block">
//                   Role: {userRole}
//                 </p>
//               </div>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={() => setShowLogoutModal(true)}
//             title="Keluar dari Sistem"
//             className="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
//           >
//             <LogOut size={20} />
//           </button>
//         </div>
//       </aside>

//       {/* MODAL KONFIRMASI LOGOUT */}
//       {showLogoutModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
//           <div className="bg-white text-slate-800 rounded-xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 text-center">
//             <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
//               <AlertTriangle size={24} />
//             </div>
//             <h3 className="text-lg font-bold mb-1">Akhiri Sesi?</h3>
//             <p className="text-sm text-slate-600 mb-6">
//               Sesi kerja Anda saat ini akan diakhiri dan Anda akan keluar dari
//               sistem.
//             </p>
//             <div className="flex justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => setShowLogoutModal(false)}
//                 className="px-4 py-2 rounded-lg font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors"
//               >
//                 Batal
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowLogoutModal(false);
//                   logout();
//                 }}
//                 className="px-4 py-2 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors"
//               >
//                 <LogOut size={16} /> Ya, Logout!
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// // src/components/Sidebar.tsx
// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   Home,
//   CheckSquare,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Package,
//   Archive,
//   Briefcase,
//   DollarSign,
//   Book,
//   BookOpen,
//   Users,
//   CreditCard,
//   TrendingUp,
//   Settings,
//   HelpCircle,
//   ChevronDown,
//   ChevronRight,
//   LogOut,
//   Menu,
//   BarChart2,
//   PieChart,
//   AlertTriangle,
//   type LucideIcon,
// } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";

// type SubMenuItem = {
//   labelKey: string;
//   path: string;
//   icon?: LucideIcon;
//   accentClass?: string;
//   hasTopBorder?: boolean;
// };

// type MenuItem = {
//   labelKey: string;
//   permissionKey?: string;
//   icon: LucideIcon;
//   path?: string;
//   hasSub?: boolean;
//   activeColorClass?: string;
//   labelClass?: string;
//   subItems?: SubMenuItem[];
// };

// type RolePermissions =
//   | Record<string, string[]>
//   | Record<string, Record<string, string[]>>;

// export default function Sidebar() {
//   const location = useLocation();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [openMenus, setOpenMenus] = useState<string[]>([]);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   const { user, logout } = useAuth();
//   const { t } = useLanguage();

//   // ==============================================================
//   // LOGIKA RBAC (Tetap memakai permissionKey asli sesuai backend)
//   // ==============================================================
//   const userRole: string = user?.role || "Staff";
//   const rolePermissions: RolePermissions | undefined = (
//     user as { role_permissions?: RolePermissions } | null
//   )?.role_permissions;

//   const hasAccess = (menuName?: string): boolean => {
//     if (!menuName) return true;
//     if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
//       return true;
//     }
//     const roleData = rolePermissions[userRole];
//     if (!roleData) return false;
//     if (Array.isArray(roleData)) {
//       return roleData.includes(menuName);
//     }
//     return Boolean(roleData[menuName] && roleData[menuName].includes("R"));
//   };

//   // --- FUNGSI TOGGLE SIDEBAR (COLLAPSE / EXPAND) ---
//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => {
//       const next = !prev;
//       if (next) {
//         setOpenMenus([]);
//       }
//       return next;
//     });
//   };

//   // --- FUNGSI KLIK MENU DENGAN SUB-MENU ---
//   const handleMenuClick = (menuKey: string) => {
//     if (isCollapsed) {
//       setIsCollapsed(false);
//       setOpenMenus((prev) =>
//         prev.includes(menuKey) ? prev : [...prev, menuKey]
//       );
//     } else {
//       setOpenMenus((prev) =>
//         prev.includes(menuKey)
//           ? prev.filter((key) => key !== menuKey)
//           : [...prev, menuKey]
//       );
//     }
//   };

//   const menuItems: MenuItem[] = [
//     {
//       labelKey: "sidebar.home",
//       permissionKey: "Dashboard",
//       icon: Home,
//       path: "/",
//     },
//     {
//       labelKey: "sidebar.approvals",
//       permissionKey: "Persetujuan",
//       icon: CheckSquare,
//       path: "/approvals",
//       activeColorClass: "text-emerald-600 font-bold",
//     },
//     {
//       labelKey: "sidebar.sales",
//       permissionKey: "Penjualan",
//       icon: ShoppingBag,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.analyticsOverview",
//           path: "/sales/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-600",
//         },
//         { labelKey: "sidebar.salesOrder", path: "/sales/order" },
//         { labelKey: "sidebar.salesDelivery", path: "/sales/delivery" },
//         { labelKey: "sidebar.salesBill", path: "/sales/bill" },
//         {
//           labelKey: "sidebar.salesAging",
//           path: "/sales/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-rose-600",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.purchases",
//       permissionKey: "Pembelian",
//       icon: ShoppingCart,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.analyticsOverview",
//           path: "/purchase/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-600",
//         },
//         { labelKey: "sidebar.purchaseOrder", path: "/purchase/order" },
//         { labelKey: "sidebar.purchaseDelivery", path: "/purchase/delivery" },
//         { labelKey: "sidebar.purchaseBill", path: "/purchase/bill" },
//         {
//           labelKey: "sidebar.purchaseAging",
//           path: "/purchase/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-orange-600",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.expenses",
//       permissionKey: "Biaya",
//       icon: FileText,
//       path: "/expenses",
//     },
//     {
//       labelKey: "sidebar.products",
//       permissionKey: "Produk",
//       icon: Package,
//       path: "/produk",
//     },
//     {
//       labelKey: "sidebar.inventory",
//       permissionKey: "Inventori",
//       icon: Archive,
//       hasSub: true,
//       subItems: [
//         { labelKey: "sidebar.warehouses", path: "/warehouses" },
//         { labelKey: "sidebar.stockAdjustments", path: "/inventory" },
//       ],
//     },
//     {
//       labelKey: "sidebar.fixedAssets",
//       permissionKey: "Aset Tetap",
//       icon: Briefcase,
//       path: "/fixed-assets",
//     },
//     {
//       labelKey: "sidebar.cashBank",
//       permissionKey: "Kas & Bank",
//       icon: DollarSign,
//       hasSub: true,
//       subItems: [
//         { labelKey: "sidebar.generalJournal", path: "/journals" },
//         {
//           labelKey: "sidebar.generalLedger",
//           path: "/journals/ledger",
//           icon: BookOpen,
//           accentClass: "font-bold text-indigo-600",
//         },
//         {
//           labelKey: "sidebar.bankReconciliation",
//           path: "/journals/reconciliation",
//           icon: CheckSquare,
//           accentClass: "font-bold text-teal-600",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.coa",
//       permissionKey: "Akun CoA",
//       icon: Book,
//       path: "/accounts",
//     },
//     {
//       labelKey: "sidebar.contacts",
//       permissionKey: "Kontak",
//       icon: Users,
//       path: "/contacts",
//     },
//     {
//       labelKey: "sidebar.payroll",
//       permissionKey: "Penggajian",
//       icon: CreditCard,
//       path: "/payroll",
//       labelClass: "font-semibold",
//     },
//     {
//       labelKey: "sidebar.financialReports",
//       permissionKey: "Laporan Keuangan",
//       icon: TrendingUp,
//       hasSub: true,
//       subItems: [
//         { labelKey: "sidebar.profitLoss", path: "/reports/profit-loss" },
//         { labelKey: "sidebar.balanceSheet", path: "/reports/balance-sheet" },
//         { labelKey: "sidebar.cashFlow", path: "/reports/cash-flow" },
//       ],
//     },
//     {
//       labelKey: "sidebar.settings",
//       permissionKey: "Pengaturan",
//       icon: Settings,
//       path: "/settings",
//     },
//     {
//       labelKey: "sidebar.faq",
//       icon: HelpCircle,
//       path: "/faq",
//     },
//   ];

//   const isParentActive = (item: MenuItem) => {
//     if (item.path && location.pathname === item.path) return true;
//     if (item.subItems) {
//       return item.subItems.some((sub) =>
//         location.pathname.startsWith(sub.path)
//       );
//     }
//     return false;
//   };

//   const displayName = user?.full_name || "User Admin";

//   return (
//     <>
//       <aside
//         className={`${
//           isCollapsed ? "w-[72px]" : "w-[260px]"
//         } bg-white text-slate-800 border-r border-slate-200 h-screen sticky top-0 flex flex-col shrink-0 font-sans transition-all duration-300 overflow-x-hidden`}
//       >
//         {/* HEADER SIDEBAR */}
//         <div
//           className={`h-16 flex items-center border-b border-slate-200 shrink-0 ${
//             isCollapsed ? "justify-center px-0" : "justify-between px-4"
//           }`}
//         >
//           {!isCollapsed && (
//             <h1 className="text-[13px] font-bold text-orange-400 leading-snug w-full whitespace-normal pr-2">
//               PT Berlian Mandiri Perkasa
//             </h1>
//           )}
//           <button
//             type="button"
//             onClick={toggleSidebar}
//             title={isCollapsed ? t("sidebar.expand") : t("sidebar.collapse")}
//             className="text-slate-500 hover:text-slate-900 p-1.5 rounded-md hover:bg-slate-100 transition-colors shrink-0 focus:outline-none"
//           >
//             <Menu size={20} />
//           </button>
//         </div>

//         {/* NAVIGASI MENU */}
//         <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
//           {menuItems
//             .filter((item) => hasAccess(item.permissionKey))
//             .map((item) => {
//               const label = t(item.labelKey);
//               const isActive = isParentActive(item);
//               const isOpen =
//                 !isCollapsed &&
//                 (openMenus.includes(item.labelKey) || isActive);

//               return (
//                 <div key={item.labelKey} className="space-y-1">
//                   {item.hasSub ? (
//                     <button
//                       type="button"
//                       onClick={() => handleMenuClick(item.labelKey)}
//                       title={isCollapsed ? label : undefined}
//                       className={`w-full flex items-center ${
//                         isCollapsed
//                           ? "justify-center px-0"
//                           : "justify-between px-3"
//                       } py-2.5 rounded-lg transition-colors group ${
//                         isActive
//                           ? "bg-slate-100 text-blue-600 font-medium"
//                           : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//                       }`}
//                     >
//                       <div className="flex items-center gap-3 overflow-hidden">
//                         <item.icon
//                           size={20}
//                           className={`shrink-0 ${
//                             isActive
//                               ? "text-blue-600"
//                               : "text-slate-500 group-hover:text-slate-900 transition-colors"
//                           }`}
//                         />
//                         {!isCollapsed && (
//                           <span className="text-sm whitespace-nowrap">
//                             {label}
//                           </span>
//                         )}
//                       </div>
//                       {!isCollapsed &&
//                         (isOpen ? (
//                           <ChevronDown
//                             size={16}
//                             className="shrink-0 text-slate-400"
//                           />
//                         ) : (
//                           <ChevronRight
//                             size={16}
//                             className="shrink-0 text-slate-400"
//                           />
//                         ))}
//                     </button>
//                   ) : (
//                     <Link
//                       to={item.path || "#"}
//                       title={isCollapsed ? label : undefined}
//                       className={`flex items-center ${
//                         isCollapsed ? "justify-center px-0" : "gap-3 px-3"
//                       } py-2.5 rounded-lg transition-colors group ${
//                         isActive
//                           ? `bg-slate-100 ${
//                               item.activeColorClass ||
//                               "text-blue-600 font-medium"
//                             }`
//                           : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//                       }`}
//                     >
//                       <item.icon
//                         size={20}
//                         className={`shrink-0 ${
//                           isActive
//                             ? ""
//                             : "text-slate-500 group-hover:text-slate-900 transition-colors"
//                         }`}
//                       />
//                       {!isCollapsed && (
//                         <span
//                           className={`text-sm whitespace-nowrap ${
//                             item.labelClass || ""
//                           }`}
//                         >
//                           {label}
//                         </span>
//                       )}
//                     </Link>
//                   )}

//                   {/* SUB-MENU */}
//                   {item.hasSub && isOpen && item.subItems && (
//                     <div className="ml-4 pl-4 border-l border-slate-200 space-y-1 mb-2">
//                       {item.subItems.map((sub) => {
//                         const isSubActive = location.pathname === sub.path;
//                         const SubIcon = sub.icon;
//                         return (
//                           <Link
//                             key={sub.path}
//                             to={sub.path}
//                             className={`block px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
//                               sub.hasTopBorder
//                                 ? "mt-1 border-t border-slate-200/80 pt-2"
//                                 : ""
//                             } ${
//                               isSubActive
//                                 ? "bg-slate-100 text-blue-600 font-medium"
//                                 : sub.accentClass
//                                 ? `${sub.accentClass} hover:bg-slate-100`
//                                 : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
//                             }`}
//                           >
//                             {SubIcon && (
//                               <SubIcon
//                                 size={12}
//                                 className="inline mr-1.5 -mt-0.5"
//                               />
//                             )}
//                             {t(sub.labelKey)}
//                           </Link>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//         </nav>

//         {/* PROFIL & LOGOUT FOOTER */}
//         <div
//           className={`border-t border-slate-200 p-4 shrink-0 flex items-center bg-white ${
//             isCollapsed ? "justify-center px-0" : "justify-between"
//           }`}
//         >
//           {!isCollapsed && (
//             <div className="flex items-center gap-3 overflow-hidden">
//               <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 uppercase">
//                 {displayName.charAt(0)}
//               </div>
//               <div className="overflow-hidden">
//                 <p className="text-sm font-bold text-slate-800 truncate">
//                   {displayName}
//                 </p>
//                 <p className="text-[10px] text-slate-600 font-medium truncate px-1.5 py-0.5 bg-slate-100 rounded mt-0.5 inline-block">
//                   {t("sidebar.rolePrefix")} {userRole}
//                 </p>
//               </div>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={() => setShowLogoutModal(true)}
//             title={t("sidebar.logoutTitle")}
//             className="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
//           >
//             <LogOut size={20} />
//           </button>
//         </div>
//       </aside>

//       {/* MODAL KONFIRMASI LOGOUT */}
//       {showLogoutModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
//           <div className="bg-white text-slate-800 rounded-xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 text-center">
//             <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
//               <AlertTriangle size={24} />
//             </div>
//             <h3 className="text-lg font-bold mb-1">
//               {t("sidebar.logoutModalTitle")}
//             </h3>
//             <p className="text-sm text-slate-600 mb-6">
//               {t("sidebar.logoutModalDesc")}
//             </p>
//             <div className="flex justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => setShowLogoutModal(false)}
//                 className="px-4 py-2 rounded-lg font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors"
//               >
//                 {t("sidebar.cancel")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowLogoutModal(false);
//                   logout();
//                 }}
//                 className="px-4 py-2 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors"
//               >
//                 <LogOut size={16} /> {t("sidebar.confirmLogout")}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// // src/components/Sidebar.tsx
// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   Home,
//   CheckSquare,
//   ShoppingBag,
//   ShoppingCart,
//   FileText,
//   Package,
//   Archive,
//   Briefcase,
//   DollarSign,
//   Book,
//   BookOpen,
//   Users,
//   CreditCard,
//   TrendingUp,
//   Shield,
//   Settings,
//   HelpCircle,
//   ChevronDown,
//   ChevronRight,
//   LogOut,
//   Menu,
//   BarChart2,
//   PieChart,
//   ArrowDownCircle,
//   ArrowUpCircle,
//   AlertTriangle,
//   LayoutGrid,
//   type LucideIcon,
// } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";
// import { useLanguage } from "../../contexts/LanguageContext";
// import { canAccessMenu } from "../lib/permissions";

// type SubMenuItem = {
//   labelKey: string;
//   fallbackLabel: string;
//   path: string;
//   icon?: LucideIcon;
//   accentClass?: string;
//   activeAccentClass?: string;
//   hasTopBorder?: boolean;
// };

// type MenuItem = {
//   labelKey: string;
//   fallbackLabel: string;
//   permissionKey?: string;
//   allowedRoles?: string[];
//   icon: LucideIcon;
//   path?: string;
//   hasSub?: boolean;
//   activeColorClass?: string;
//   labelClass?: string;
//   subItems?: SubMenuItem[];
// };

// // type RolePermissions =
// //   | Record<string, string[]>
// //   | Record<string, Record<string, string[]>>;

// export default function Sidebar() {
//   const location = useLocation();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [openMenus, setOpenMenus] = useState<string[]>([]);
//   const [showLogoutModal, setShowLogoutModal] = useState(false);

//   const { user, logout } = useAuth();
//   const { t } = useLanguage();

//   // Fallback jika key belum terdaftar di LanguageContext
//   const tr = (key: string, fallback: string) => {
//     const translated = t(key);
//     return translated === key ? fallback : translated;
//   };

//   // ==============================================================
//   // LOGIKA RBAC (Sesuai app.blade.php)
//   // ==============================================================
//   const userRole: string = user?.role || "Staff";
//   // const parseRolePermissions = (): RolePermissions | null => {
//   //   const raw = user?.role_permissions;
//   //   if (!raw) return null;
//   //   if (typeof raw === "string") {
//   //     try {
//   //       const parsed = JSON.parse(raw);
//   //       return parsed && typeof parsed === "object" ? parsed : null;
//   //     } catch {
//   //       return null;
//   //     }
//   //   }
//   //   return typeof raw === "object" ? (raw as RolePermissions) : null;
//   // };

//   // const rolePermissions = parseRolePermissions();

//   // const hasAccess = (item: MenuItem): boolean => {
//   //   // Filter khusus berbasis role (contoh: Activity Log)
//   //   if (item.allowedRoles && item.allowedRoles.length > 0) {
//   //     return item.allowedRoles.includes(userRole);
//   //   }

//   //   const menuName = item.permissionKey;
//   //   if (!menuName) return true;

//   //   if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
//   //     return ["Admin", "Direktur", "Developer"].includes(userRole);
//   //   }

//   //   // Cocokkan nama role secara toleran terhadap spasi & huruf besar/kecil
//   //   const norm = (s: string) => s.replace(/\s+/g, "").toUpperCase();
//   //   const matchedKey = Object.keys(rolePermissions).find(
//   //     (k) => norm(k) === norm(userRole)
//   //   );
//   //   const roleData = matchedKey ? rolePermissions[matchedKey] : undefined;
//   //   if (!roleData) return false;

//   //   if (Array.isArray(roleData)) {
//   //     return roleData.includes(menuName);
//   //   }

//   //   const menuActions = roleData[menuName];
//   //   return Array.isArray(menuActions) ? menuActions.includes("R") : false;
//   // };

//   const hasAccess = (item: MenuItem): boolean =>
//     canAccessMenu(user, {
//       permissionKey: item.permissionKey,
//       allowedRoles: item.allowedRoles,
//     });
//   // --- FUNGSI TOGGLE SIDEBAR (COLLAPSE / EXPAND) ---
//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => {
//       const next = !prev;
//       if (next) {
//         setOpenMenus([]);
//       }
//       return next;
//     });
//   };

//   // --- FUNGSI KLIK MENU DENGAN SUB-MENU ---
//   const handleMenuClick = (menuKey: string) => {
//     if (isCollapsed) {
//       setIsCollapsed(false);
//       setOpenMenus((prev) =>
//         prev.includes(menuKey) ? prev : [...prev, menuKey]
//       );
//     } else {
//       setOpenMenus((prev) =>
//         prev.includes(menuKey)
//           ? prev.filter((key) => key !== menuKey)
//           : [...prev, menuKey]
//       );
//     }
//   };

//   const menuItems: MenuItem[] = [
//     {
//       labelKey: "sidebar.home",
//       fallbackLabel: "Beranda",
//       permissionKey: "Dashboard",
//       icon: Home,
//       path: "/",
//       activeColorClass: "text-blue-400 font-medium",
//     },
//     {
//       labelKey: "sidebar.approvals",
//       fallbackLabel: "Pusat Persetujuan",
//       permissionKey: "Persetujuan",
//       icon: CheckSquare,
//       path: "/approvals",
//       activeColorClass: "text-emerald-400 font-bold",
//     },
//     {
//       labelKey: "sidebar.workspace",
//       fallbackLabel: "Workspace & Arsip",
//       icon: LayoutGrid,
//       path: "/workspace",
//       activeColorClass: "text-sky-400 font-bold",
//     },
//     {
//       labelKey: "sidebar.sales",
//       fallbackLabel: "Penjualan",
//       permissionKey: "Penjualan",
//       icon: ShoppingBag,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.analyticsOverview",
//           fallbackLabel: "Overview Analitik",
//           path: "/sales/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-400",
//         },
//         {
//           labelKey: "sidebar.salesOrder",
//           fallbackLabel: "Pesanan Penjualan",
//           path: "/sales/order",
//         },
//         {
//           labelKey: "sidebar.salesDelivery",
//           fallbackLabel: "Pengiriman Penjualan",
//           path: "/sales/delivery",
//         },
//         {
//           labelKey: "sidebar.salesBill",
//           fallbackLabel: "Tagihan Penjualan",
//           path: "/sales/bill",
//         },
//         {
//           labelKey: "sidebar.salesAging",
//           fallbackLabel: "Umur Piutang (AR)",
//           path: "/sales/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-rose-400",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.purchases",
//       fallbackLabel: "Pembelian",
//       permissionKey: "Pembelian",
//       icon: ShoppingCart,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.analyticsOverview",
//           fallbackLabel: "Overview Analitik",
//           path: "/purchase/overview",
//           icon: BarChart2,
//           accentClass: "font-bold text-indigo-400",
//         },
//         {
//           labelKey: "sidebar.purchaseOrder",
//           fallbackLabel: "Pesanan Pembelian",
//           path: "/purchase/order",
//         },
//         {
//           labelKey: "sidebar.purchaseDelivery",
//           fallbackLabel: "Penerimaan Pembelian",
//           path: "/purchase/delivery",
//         },
//         {
//           labelKey: "sidebar.purchaseBill",
//           fallbackLabel: "Tagihan Pembelian",
//           path: "/purchase/bill",
//         },
//         {
//           labelKey: "sidebar.purchaseAging",
//           fallbackLabel: "Umur Hutang (AP)",
//           path: "/purchase/aging",
//           icon: PieChart,
//           accentClass: "font-bold text-orange-400",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.expenses",
//       fallbackLabel: "Biaya",
//       permissionKey: "Biaya",
//       icon: FileText,
//       path: "/expenses",
//     },
//     {
//       labelKey: "sidebar.products",
//       fallbackLabel: "Produk",
//       permissionKey: "Produk",
//       icon: Package,
//       path: "/produk",
//     },
//     {
//       labelKey: "sidebar.inventory",
//       fallbackLabel: "Inventori",
//       permissionKey: "Inventori",
//       icon: Archive,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.inventoryDashboard",
//           fallbackLabel: "Dashboard Inventory",
//           path: "/inventory/dashboard",
//           icon: BarChart2,
//           accentClass: "font-bold text-teal-400",
//           activeAccentClass: "bg-slate-800 text-teal-300 font-bold",
//         },
//         {
//           labelKey: "sidebar.warehouses",
//           fallbackLabel: "Data Gudang",
//           path: "/warehouses",
//         },
//         {
//           labelKey: "sidebar.stockIn",
//           fallbackLabel: "Barang Masuk",
//           path: "/inventory/stock-in",
//           icon: ArrowDownCircle,
//           accentClass: "text-emerald-400",
//           activeAccentClass: "bg-slate-800 text-emerald-300 font-semibold",
//         },
//         {
//           labelKey: "sidebar.stockOut",
//           fallbackLabel: "Barang Keluar",
//           path: "/inventory/stock-out",
//           icon: ArrowUpCircle,
//           accentClass: "text-rose-400",
//           activeAccentClass: "bg-slate-800 text-rose-300 font-semibold",
//         },
//         {
//           labelKey: "sidebar.stockAdjustments",
//           fallbackLabel: "Stok & Penyesuaian",
//           path: "/inventory",
//         },
//         {
//           labelKey: "sidebar.inventoryReport",
//           fallbackLabel: "Laporan Stok & Gula",
//           path: "/inventory/report",
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.fixedAssets",
//       fallbackLabel: "Aset Tetap",
//       permissionKey: "Aset Tetap",
//       icon: Briefcase,
//       path: "/fixed-assets",
//     },
//     {
//       labelKey: "sidebar.cashBank",
//       fallbackLabel: "Kas & Bank",
//       permissionKey: "Kas & Bank",
//       icon: DollarSign,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.generalJournal",
//           fallbackLabel: "Buku Jurnal Umum",
//           path: "/journals",
//         },
//         {
//           labelKey: "sidebar.generalLedger",
//           fallbackLabel: "Buku Besar (Ledger)",
//           path: "/journals/ledger",
//           icon: BookOpen,
//           accentClass: "font-bold text-indigo-400",
//         },
//         {
//           labelKey: "sidebar.bankReconciliation",
//           fallbackLabel: "Rekonsiliasi Bank",
//           path: "/journals/reconciliation",
//           icon: CheckSquare,
//           accentClass: "font-bold text-teal-400",
//           hasTopBorder: true,
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.coa",
//       fallbackLabel: "Akun CoA",
//       permissionKey: "Akun CoA",
//       icon: Book,
//       path: "/accounts",
//     },
//     {
//       labelKey: "sidebar.contacts",
//       fallbackLabel: "Kontak",
//       permissionKey: "Kontak",
//       icon: Users,
//       path: "/contacts",
//     },
//     {
//       labelKey: "sidebar.payroll",
//       fallbackLabel: "Payroll",
//       permissionKey: "Penggajian",
//       icon: CreditCard,
//       path: "/payroll",
//       labelClass: "font-semibold",
//     },
//     {
//       labelKey: "sidebar.financialReports",
//       fallbackLabel: "Laporan Keuangan",
//       permissionKey: "Laporan Keuangan",
//       icon: TrendingUp,
//       hasSub: true,
//       subItems: [
//         {
//           labelKey: "sidebar.profitLoss",
//           fallbackLabel: "Laba Rugi",
//           path: "/reports/profit-loss",
//         },
//         {
//           labelKey: "sidebar.balanceSheet",
//           fallbackLabel: "Neraca",
//           path: "/reports/balance-sheet",
//         },
//         {
//           labelKey: "sidebar.cashFlow",
//           fallbackLabel: "Arus Kas (Cash Flow)",
//           path: "/reports/cash-flow",
//         },
//       ],
//     },
//     {
//       labelKey: "sidebar.auditLogs",
//       fallbackLabel: "Activity Log",
//       allowedRoles: ["Direktur", "Developer", "Admin", "HEAD/SPV"],
//       icon: Shield,
//       path: "/audit-logs",
//       activeColorClass: "text-indigo-400 font-bold",
//     },
//     {
//       labelKey: "sidebar.settings",
//       fallbackLabel: "Pengaturan",
//       permissionKey: "Pengaturan",
//       icon: Settings,
//       path: "/settings",
//     },
//     {
//       labelKey: "sidebar.faq",
//       fallbackLabel: "Bantuan / FAQ",
//       icon: HelpCircle,
//       path: "/faq",
//     },
//   ];

//   const isParentActive = (item: MenuItem) => {
//     if (item.path && location.pathname === item.path) return true;
//     if (item.subItems) {
//       return item.subItems.some((sub) => location.pathname === sub.path);
//     }
//     return false;
//   };

//   const displayName =
//     user?.full_name ||
//     (user as { name?: string } | null)?.name ||
//     user?.username ||
//     "Admin";

//   return (
//     <>
//       <aside
//         id="main-sidebar"
//         className={`${isCollapsed ? "w-[72px]" : "w-[260px]"
//           } bg-slate-900 text-white border-r border-slate-800 h-screen sticky top-0 z-30 flex flex-col shrink-0 font-sans transition-all duration-300 overflow-x-hidden`}
//       >
//         {/* HEADER SIDEBAR */}
//         <div
//           className={`h-16 flex items-center border-b border-slate-800 shrink-0 ${isCollapsed ? "justify-center px-0" : "justify-between px-4"
//             }`}
//         >
//           {!isCollapsed && (
//             <h1 className="text-[13px] font-bold text-orange-400 leading-snug w-full whitespace-normal pr-2">
//               PT Berlian Mandiri Perkasa
//             </h1>
//           )}
//           <button
//             type="button"
//             onClick={toggleSidebar}
//             title={
//               isCollapsed
//                 ? tr("sidebar.expand", "Perluas Menu")
//                 : tr("sidebar.collapse", "Ciutkan Menu")
//             }
//             className="text-slate-400 hover:text-white p-1.5 rounded-md hover:bg-slate-800 transition-colors shrink-0 focus:outline-none"
//           >
//             <Menu size={20} />
//           </button>
//         </div>

//         {/* NAVIGASI MENU */}
//         <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
//           {menuItems.filter(hasAccess).map((item) => {
//             const label = tr(item.labelKey, item.fallbackLabel);
//             const isActive = isParentActive(item);
//             const isOpen =
//               !isCollapsed && (openMenus.includes(item.labelKey) || isActive);

//             return (
//               <div key={item.labelKey} className="space-y-1">
//                 {item.hasSub ? (
//                   <button
//                     type="button"
//                     onClick={() => handleMenuClick(item.labelKey)}
//                     title={isCollapsed ? label : undefined}
//                     className={`w-full flex items-center ${isCollapsed
//                       ? "justify-center px-0"
//                       : "justify-between px-3"
//                       } py-2.5 rounded-lg transition-colors ${isActive
//                         ? "bg-slate-800 text-white font-medium"
//                         : "text-slate-300 hover:bg-slate-800 hover:text-white"
//                       }`}
//                   >
//                     <div className="flex items-center gap-3 overflow-hidden">
//                       <item.icon size={20} className="shrink-0" />
//                       {!isCollapsed && (
//                         <span className="text-sm whitespace-nowrap">
//                           {label}
//                         </span>
//                       )}
//                     </div>
//                     {!isCollapsed &&
//                       (isOpen ? (
//                         <ChevronDown
//                           size={16}
//                           className="shrink-0 text-slate-400"
//                         />
//                       ) : (
//                         <ChevronRight
//                           size={16}
//                           className="shrink-0 text-slate-400"
//                         />
//                       ))}
//                   </button>
//                 ) : (
//                   <Link
//                     to={item.path || "#"}
//                     title={isCollapsed ? label : undefined}
//                     className={`flex items-center ${isCollapsed ? "justify-center px-0" : "gap-3 px-3"
//                       } py-2.5 rounded-lg transition-colors ${isActive
//                         ? `bg-slate-800 ${item.activeColorClass ||
//                         "text-blue-400 font-medium"
//                         }`
//                         : "text-slate-300 hover:bg-slate-800 hover:text-white"
//                       }`}
//                   >
//                     <item.icon size={20} className="shrink-0" />
//                     {!isCollapsed && (
//                       <span
//                         className={`text-sm whitespace-nowrap ${item.labelClass || ""
//                           }`}
//                       >
//                         {label}
//                       </span>
//                     )}
//                   </Link>
//                 )}

//                 {/* SUB-MENU */}
//                 {item.hasSub && isOpen && item.subItems && (
//                   <div className="ml-4 pl-4 border-l border-slate-700 space-y-1 mb-2">
//                     {item.subItems.map((sub) => {
//                       const isSubActive = location.pathname === sub.path;
//                       const SubIcon = sub.icon;
//                       return (
//                         <Link
//                           key={sub.path}
//                           to={sub.path}
//                           className={`block px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${sub.hasTopBorder
//                             ? "mt-1 border-t border-slate-700/50 pt-2"
//                             : ""
//                             } ${isSubActive
//                               ? sub.activeAccentClass ||
//                               "bg-slate-800 text-white font-semibold"
//                               : sub.accentClass
//                                 ? `${sub.accentClass} hover:bg-slate-800 hover:text-white`
//                                 : "text-slate-400 hover:bg-slate-800 hover:text-white"
//                             }`}
//                         >
//                           {SubIcon && (
//                             <SubIcon
//                               size={12}
//                               className="inline mr-1.5 -mt-0.5"
//                             />
//                           )}
//                           {tr(sub.labelKey, sub.fallbackLabel)}
//                         </Link>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </nav>

//         {/* PROFIL & LOGOUT FOOTER */}
//         <div
//           className={`border-t border-slate-800 p-4 shrink-0 flex items-center bg-slate-900 ${isCollapsed ? "justify-center px-0" : "justify-between"
//             }`}
//         >
//           {!isCollapsed && (
//             <div className="flex items-center gap-3 overflow-hidden">
//               <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 uppercase">
//                 {displayName.charAt(0)}
//               </div>
//               <div className="overflow-hidden">
//                 <p className="text-sm font-bold text-white truncate">
//                   {displayName}
//                 </p>
//                 <p className="text-[10px] text-slate-400 font-medium truncate px-1.5 py-0.5 bg-slate-800 rounded mt-0.5 inline-block">
//                   {tr("sidebar.rolePrefix", "Role:")} {userRole}
//                 </p>
//               </div>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={() => setShowLogoutModal(true)}
//             title={tr("sidebar.logoutTitle", "Keluar")}
//             className="text-red-400 hover:text-red-500 hover:bg-red-400/10 p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
//           >
//             <LogOut size={20} />
//           </button>
//         </div>
//       </aside>

//       {/* MODAL KONFIRMASI LOGOUT */}
//       {showLogoutModal && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
//           <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 dark:border-slate-700 text-center">
//             <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-3">
//               <AlertTriangle size={24} />
//             </div>
//             <h3 className="text-lg font-bold mb-1 dark:text-white">
//               {tr("sidebar.logoutModalTitle", "Akhiri Sesi?")}
//             </h3>
//             <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
//               {tr(
//                 "sidebar.logoutModalDesc",
//                 "Sesi kerja Anda saat ini akan diakhiri dan Anda akan keluar dari sistem."
//               )}
//             </p>
//             <div className="flex justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => setShowLogoutModal(false)}
//                 className="px-4 py-2 rounded-lg font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
//               >
//                 {tr("sidebar.cancel", "Batal")}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowLogoutModal(false);
//                   logout();
//                 }}
//                 className="px-4 py-2 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors"
//               >
//                 <LogOut size={16} />{" "}
//                 {tr("sidebar.confirmLogout", "Ya, Logout!")}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// src/components/Sidebar.tsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  CheckSquare,
  ShoppingBag,
  ShoppingCart,
  FileText,
  Package,
  Archive,
  Briefcase,
  DollarSign,
  Book,
  BookOpen,
  Users,
  CreditCard,
  TrendingUp,
  Shield,
  Settings,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  BarChart2,
  PieChart,
  ArrowDownCircle,
  ArrowUpCircle,
  AlertTriangle,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { canAccessMenu } from "../lib/permissions";

type SubMenuItem = {
  labelKey: string;
  fallbackLabel: string;
  path: string;
  permissionKey?: string;
  allowedRoles?: string[];
  icon?: LucideIcon;
  accentClass?: string;
  activeAccentClass?: string;
  hasTopBorder?: boolean;
};

type MenuItem = {
  labelKey: string;
  fallbackLabel: string;
  permissionKey?: string;
  allowedRoles?: string[];
  icon: LucideIcon;
  path?: string;
  hasSub?: boolean;
  activeColorClass?: string;
  labelClass?: string;
  subItems?: SubMenuItem[];
};

export default function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const tr = (key: string, fallback: string) => {
    const translated = t(key);
    return translated === key ? fallback : translated;
  };

  const userRole: string = user?.role || "Staff";

  // ==============================================================
  // LOGIKA RBAC (Tersinkron dengan Matriks Hak Akses SettingController)
  // ==============================================================
  const hasAccess = (item: Pick<MenuItem, "permissionKey" | "allowedRoles">): boolean =>
    canAccessMenu(user, {
      permissionKey: item.permissionKey,
      allowedRoles: item.allowedRoles,
    });

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      if (next) {
        setOpenMenus([]);
      }
      return next;
    });
  };

  const handleMenuClick = (menuKey: string) => {
    if (isCollapsed) {
      setIsCollapsed(false);
      setOpenMenus((prev) =>
        prev.includes(menuKey) ? prev : [...prev, menuKey]
      );
    } else {
      setOpenMenus((prev) =>
        prev.includes(menuKey)
          ? prev.filter((key) => key !== menuKey)
          : [...prev, menuKey]
      );
    }
  };

  const menuItems: MenuItem[] = [
    {
      labelKey: "sidebar.home",
      fallbackLabel: "Beranda",
      permissionKey: "Dashboard",
      icon: Home,
      path: "/",
      activeColorClass: "text-blue-400 font-medium",
    },
    // {
    //   labelKey: "sidebar.approvals",
    //   fallbackLabel: "Pusat Persetujuan",
    //   permissionKey: "Persetujuan",
    //   icon: CheckSquare,
    //   path: "/approvals",
    //   activeColorClass: "text-emerald-400 font-bold",
    // },
    {
      labelKey: "sidebar.workspace",
      fallbackLabel: "Workspace & Arsip",
      permissionKey: "Workspace",
      icon: LayoutGrid,
      path: "/workspace",
      activeColorClass: "text-sky-400 font-bold",
    },
    {
      labelKey: "sidebar.sales",
      fallbackLabel: "Penjualan",
      permissionKey: "Penjualan",
      icon: ShoppingBag,
      hasSub: true,
      // subItems: [
      //   {
      //     labelKey: "sidebar.analyticsOverview",
      //     fallbackLabel: "Overview Analitik",
      //     path: "/sales/overview",
      //     icon: BarChart2,
      //     accentClass: "font-bold text-indigo-400",
      //   },
      //   {
      //     labelKey: "sidebar.salesOrder",
      //     fallbackLabel: "Pesanan Penjualan",
      //     path: "/sales/order",
      //   },
      //   {
      //     labelKey: "sidebar.salesDelivery",
      //     fallbackLabel: "Pengiriman Penjualan",
      //     path: "/sales/delivery",
      //   },
      //   {
      //     labelKey: "sidebar.salesBill",
      //     fallbackLabel: "Tagihan Penjualan",
      //     path: "/sales/bill",
      //   },
      //   {
      //     labelKey: "sidebar.salesAging",
      //     fallbackLabel: "Umur Piutang (AR)",
      //     path: "/sales/aging",
      //     icon: PieChart,
      //     accentClass: "font-bold text-rose-400",
      //     hasTopBorder: true,
      //   },
      // ],

      subItems: [
        {
          labelKey: "sidebar.analyticsOverview",
          fallbackLabel: "Overview Analitik",
          path: "/sales/overview",
          icon: BarChart2,
          accentClass: "font-bold text-indigo-400",
        },
        {
          labelKey: "sidebar.salesOrder",
          fallbackLabel: "Pesanan Penjualan",
          path: "/sales/order",
        },
        {
          labelKey: "sidebar.salesDelivery",
          fallbackLabel: "Pengiriman Penjualan",
          path: "/sales/delivery",
        },
        {
          labelKey: "sidebar.salesBill",
          fallbackLabel: "Tagihan Penjualan",
          path: "/sales/bill",
        },
        {
          labelKey: "sidebar.salesApprovals",
          fallbackLabel: "Persetujuan Penjualan",
          path: "/sales/approvals",
          permissionKey: "Persetujuan",
          icon: CheckSquare,
          accentClass: "font-bold text-emerald-400",
        },
        {
          labelKey: "sidebar.salesAging",
          fallbackLabel: "Umur Piutang (AR)",
          path: "/sales/aging",
          icon: PieChart,
          accentClass: "font-bold text-rose-400",
          hasTopBorder: true,
        },
      ],
    },
    {
      labelKey: "sidebar.purchases",
      fallbackLabel: "Pembelian",
      permissionKey: "Pembelian",
      icon: ShoppingCart,
      hasSub: true,
      // subItems: [
      //   {
      //     labelKey: "sidebar.analyticsOverview",
      //     fallbackLabel: "Overview Analitik",
      //     path: "/purchase/overview",
      //     icon: BarChart2,
      //     accentClass: "font-bold text-indigo-400",
      //   },
      //   {
      //     labelKey: "sidebar.purchaseOrder",
      //     fallbackLabel: "Pesanan Pembelian",
      //     path: "/purchase/order",
      //   },
      //   {
      //     labelKey: "sidebar.purchaseDelivery",
      //     fallbackLabel: "Penerimaan Pembelian",
      //     path: "/purchase/delivery",
      //   },
      //   {
      //     labelKey: "sidebar.purchaseBill",
      //     fallbackLabel: "Tagihan Pembelian",
      //     path: "/purchase/bill",
      //   },
      //   {
      //     labelKey: "sidebar.purchaseAging",
      //     fallbackLabel: "Umur Hutang (AP)",
      //     path: "/purchase/aging",
      //     icon: PieChart,
      //     accentClass: "font-bold text-orange-400",
      //     hasTopBorder: true,
      //   },
      // ],
      subItems: [
        {
          labelKey: "sidebar.analyticsOverview",
          fallbackLabel: "Overview Analitik",
          path: "/purchase/overview",
          icon: BarChart2,
          accentClass: "font-bold text-indigo-400",
        },
        {
          labelKey: "sidebar.purchaseOrder",
          fallbackLabel: "Pesanan Pembelian",
          path: "/purchase/order",
        },
        {
          labelKey: "sidebar.purchaseDelivery",
          fallbackLabel: "Penerimaan Pembelian",
          path: "/purchase/delivery",
        },
        {
          labelKey: "sidebar.purchaseBill",
          fallbackLabel: "Tagihan Pembelian",
          path: "/purchase/bill",
        },
        {
          labelKey: "sidebar.purchaseApprovals",
          fallbackLabel: "Persetujuan Pembelian",
          path: "/purchase/approvals",
          permissionKey: "Persetujuan",
          icon: CheckSquare,
          accentClass: "font-bold text-emerald-400",
        },
        {
          labelKey: "sidebar.purchaseAging",
          fallbackLabel: "Umur Hutang (AP)",
          path: "/purchase/aging",
          icon: PieChart,
          accentClass: "font-bold text-orange-400",
          hasTopBorder: true,
        },
      ],
    },
    {
      labelKey: "sidebar.expenses",
      fallbackLabel: "Biaya",
      permissionKey: "Biaya",
      icon: FileText,
      path: "/expenses",
    },
    {
      labelKey: "sidebar.products",
      fallbackLabel: "Produk",
      permissionKey: "Produk",
      icon: Package,
      path: "/produk",
    },
    {
      labelKey: "sidebar.inventory",
      fallbackLabel: "Inventori",
      permissionKey: "Inventori",
      icon: Archive,
      hasSub: true,
      subItems: [
        {
          labelKey: "sidebar.inventoryDashboard",
          fallbackLabel: "Dashboard Inventory",
          path: "/inventory/dashboard",
          icon: BarChart2,
          accentClass: "font-bold text-teal-400",
          activeAccentClass: "bg-slate-800 text-teal-300 font-bold",
        },
        {
          labelKey: "sidebar.warehouses",
          fallbackLabel: "Data Gudang",
          path: "/warehouses",
        },
        {
          labelKey: "sidebar.stockIn",
          fallbackLabel: "Barang Masuk",
          path: "/inventory/stock-in",
          icon: ArrowDownCircle,
          accentClass: "text-emerald-400",
          activeAccentClass: "bg-slate-800 text-emerald-300 font-semibold",
        },
        {
          labelKey: "sidebar.stockOut",
          fallbackLabel: "Barang Keluar",
          path: "/inventory/stock-out",
          icon: ArrowUpCircle,
          accentClass: "text-rose-400",
          activeAccentClass: "bg-slate-800 text-rose-300 font-semibold",
        },
        {
          labelKey: "sidebar.stockAdjustments",
          fallbackLabel: "Stok & Penyesuaian",
          path: "/inventory",
        },
        {
          labelKey: "sidebar.inventoryReport",
          fallbackLabel: "Laporan Stok & Gula",
          path: "/inventory/report",
        },
      ],
    },
    {
      labelKey: "sidebar.fixedAssets",
      fallbackLabel: "Aset Tetap",
      permissionKey: "Aset Tetap",
      icon: Briefcase,
      path: "/fixed-assets",
    },
    {
      labelKey: "sidebar.cashBank",
      fallbackLabel: "Kas & Bank",
      permissionKey: "Kas & Bank",
      icon: DollarSign,
      hasSub: true,
      subItems: [
        {
          labelKey: "sidebar.generalJournal",
          fallbackLabel: "Buku Jurnal Umum",
          path: "/journals",
        },
        {
          labelKey: "sidebar.generalLedger",
          fallbackLabel: "Buku Besar (Ledger)",
          path: "/journals/ledger",
          icon: BookOpen,
          accentClass: "font-bold text-indigo-400",
        },
        {
          labelKey: "sidebar.bankReconciliation",
          fallbackLabel: "Rekonsiliasi Bank",
          path: "/journals/reconciliation",
          icon: CheckSquare,
          accentClass: "font-bold text-teal-400",
          hasTopBorder: true,
        },
      ],
    },
    {
      labelKey: "sidebar.coa",
      fallbackLabel: "Akun CoA",
      permissionKey: "Akun CoA",
      icon: Book,
      path: "/accounts",
    },
    {
      labelKey: "sidebar.contacts",
      fallbackLabel: "Kontak",
      permissionKey: "Kontak",
      icon: Users,
      path: "/contacts",
    },
    {
      labelKey: "sidebar.payroll",
      fallbackLabel: "Payroll",
      permissionKey: "Penggajian",
      icon: CreditCard,
      path: "/payroll",
      labelClass: "font-semibold",
    },
    {
      labelKey: "sidebar.financialReports",
      fallbackLabel: "Laporan Keuangan",
      permissionKey: "Laporan Keuangan",
      icon: TrendingUp,
      hasSub: true,
      subItems: [
        {
          labelKey: "sidebar.profitLoss",
          fallbackLabel: "Laba Rugi",
          path: "/reports/profit-loss",
        },
        {
          labelKey: "sidebar.balanceSheet",
          fallbackLabel: "Neraca",
          path: "/reports/balance-sheet",
        },
        {
          labelKey: "sidebar.cashFlow",
          fallbackLabel: "Arus Kas (Cash Flow)",
          path: "/reports/cash-flow",
        },
      ],
    },
    {
      labelKey: "sidebar.auditLogs",
      fallbackLabel: "Activity Log",
      allowedRoles: ["Direktur", "Developer", "Admin", "HEAD/SPV"],
      icon: Shield,
      path: "/audit-logs",
      activeColorClass: "text-indigo-400 font-bold",
    },
    {
      labelKey: "sidebar.settings",
      fallbackLabel: "Pengaturan",
      permissionKey: "Pengaturan",
      icon: Settings,
      path: "/settings",
    },
    {
      labelKey: "sidebar.faq",
      fallbackLabel: "Bantuan / FAQ",
      permissionKey: "FAQ",
      icon: HelpCircle,
      path: "/faq",
    },
  ];

  const getVisibleSubItems = (item: MenuItem): SubMenuItem[] => {
    if (!item.subItems) return [];
    return item.subItems.filter((sub) =>
      sub.permissionKey || sub.allowedRoles
        ? hasAccess({
            permissionKey: sub.permissionKey,
            allowedRoles: sub.allowedRoles,
          })
        : true
    );
  };

  const isParentActive = (item: MenuItem, visibleSubItems: SubMenuItem[]) => {
    if (item.path) {
      if (item.path === "/") {
        return location.pathname === "/";
      }
      if (
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
      ) {
        return true;
      }
    }
    if (visibleSubItems.length > 0) {
      return visibleSubItems.some((sub) => location.pathname === sub.path);
    }
    return false;
  };

  const displayName =
    user?.full_name ||
    (user as { name?: string } | null)?.name ||
    user?.username ||
    "Admin";

  return (
    <>
      <aside
        id="main-sidebar"
        className={`${
          isCollapsed ? "w-[72px]" : "w-[260px]"
        } bg-slate-900 text-white border-r border-slate-800 h-screen sticky top-0 z-30 flex flex-col shrink-0 font-sans transition-all duration-300 overflow-x-hidden`}
      >
        {/* HEADER SIDEBAR */}
        <div
          className={`h-16 flex items-center border-b border-slate-800 shrink-0 ${
            isCollapsed ? "justify-center px-0" : "justify-between px-4"
          }`}
        >
          {!isCollapsed && (
            <h1 className="text-[13px] font-bold text-orange-400 leading-snug w-full whitespace-normal pr-2">
              PT Berlian Mandiri Perkasa
            </h1>
          )}
          <button
            type="button"
            onClick={toggleSidebar}
            title={
              isCollapsed
                ? tr("sidebar.expand", "Perluas Menu")
                : tr("sidebar.collapse", "Ciutkan Menu")
            }
            className="text-slate-400 hover:text-white p-1.5 rounded-md hover:bg-slate-800 transition-colors shrink-0 focus:outline-none"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* NAVIGASI MENU */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-1 custom-scrollbar pb-4 pt-4">
          {menuItems
            .filter(hasAccess)
            .map((item) => {
              const visibleSubItems = getVisibleSubItems(item);
              if (item.hasSub && visibleSubItems.length === 0) {
                return null;
              }

              const label = tr(item.labelKey, item.fallbackLabel);
              const isActive = isParentActive(item, visibleSubItems);
              const isOpen =
                !isCollapsed && (openMenus.includes(item.labelKey) || isActive);

              return (
                <div key={item.labelKey} className="space-y-1">
                  {item.hasSub ? (
                    <button
                      type="button"
                      onClick={() => handleMenuClick(item.labelKey)}
                      title={isCollapsed ? label : undefined}
                      className={`w-full flex items-center ${
                        isCollapsed
                          ? "justify-center px-0"
                          : "justify-between px-3"
                      } py-2.5 rounded-lg transition-colors ${
                        isActive
                          ? "bg-slate-800 text-white font-medium"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <item.icon size={20} className="shrink-0" />
                        {!isCollapsed && (
                          <span className="text-sm whitespace-nowrap">
                            {label}
                          </span>
                        )}
                      </div>
                      {!isCollapsed &&
                        (isOpen ? (
                          <ChevronDown
                            size={16}
                            className="shrink-0 text-slate-400"
                          />
                        ) : (
                          <ChevronRight
                            size={16}
                            className="shrink-0 text-slate-400"
                          />
                        ))}
                    </button>
                  ) : (
                    <Link
                      to={item.path || "#"}
                      title={isCollapsed ? label : undefined}
                      className={`flex items-center ${
                        isCollapsed ? "justify-center px-0" : "gap-3 px-3"
                      } py-2.5 rounded-lg transition-colors ${
                        isActive
                          ? `bg-slate-800 ${
                              item.activeColorClass ||
                              "text-blue-400 font-medium"
                            }`
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <item.icon size={20} className="shrink-0" />
                      {!isCollapsed && (
                        <span
                          className={`text-sm whitespace-nowrap ${
                            item.labelClass || ""
                          }`}
                        >
                          {label}
                        </span>
                      )}
                    </Link>
                  )}

                  {/* SUB-MENU */}
                  {item.hasSub && isOpen && visibleSubItems.length > 0 && (
                    <div className="ml-4 pl-4 border-l border-slate-700 space-y-1 mb-2">
                      {visibleSubItems.map((sub) => {
                        const isSubActive = location.pathname === sub.path;
                        const SubIcon = sub.icon;
                        return (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            className={`block px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                              sub.hasTopBorder
                                ? "mt-1 border-t border-slate-700/50 pt-2"
                                : ""
                            } ${
                              isSubActive
                                ? sub.activeAccentClass ||
                                  "bg-slate-800 text-white font-semibold"
                                : sub.accentClass
                                ? `${sub.accentClass} hover:bg-slate-800 hover:text-white`
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            }`}
                          >
                            {SubIcon && (
                              <SubIcon
                                size={12}
                                className="inline mr-1.5 -mt-0.5"
                              />
                            )}
                            {tr(sub.labelKey, sub.fallbackLabel)}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
        </nav>

        {/* PROFIL & LOGOUT FOOTER */}
        <div
          className={`border-t border-slate-800 p-4 shrink-0 flex items-center bg-slate-900 ${
            isCollapsed ? "justify-center px-0" : "justify-between"
          }`}
        >
          {!isCollapsed && (
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 uppercase">
                {displayName.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">
                  {displayName}
                </p>
                <p className="text-[10px] text-slate-400 font-medium truncate px-1.5 py-0.5 bg-slate-800 rounded mt-0.5 inline-block">
                  {tr("sidebar.rolePrefix", "Role:")} {userRole}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            title={tr("sidebar.logoutTitle", "Keluar")}
            className="text-red-400 hover:text-red-500 hover:bg-red-400/10 p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
          >
            <LogOut size={20} />
          </button>
        </div>
      </aside>

      {/* MODAL KONFIRMASI LOGOUT */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 dark:border-slate-700 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-3">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-lg font-bold mb-1 dark:text-white">
              {tr("sidebar.logoutModalTitle", "Akhiri Sesi?")}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              {tr(
                "sidebar.logoutModalDesc",
                "Sesi kerja Anda saat ini akan diakhiri dan Anda akan keluar dari sistem."
              )}
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-lg font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              >
                {tr("sidebar.cancel", "Batal")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLogoutModal(false);
                  logout();
                }}
                className="px-4 py-2 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors"
              >
                <LogOut size={16} />{" "}
                {tr("sidebar.confirmLogout", "Ya, Logout!")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}