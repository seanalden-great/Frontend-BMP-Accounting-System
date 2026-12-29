// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

// // src/App.tsx
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Layout from "./components/Layout";
// import Dashboard from "./pages/Dashboard";
// // import Accounts from "./pages/Accounts";
// import Journals from "./pages/Journals";
// import Products from "./pages/Products"; // 1. Impor komponen Products
// import CategoryPage from "./pages/CategoryPage";
// import ContactPage from "./pages/ContactPage";
// import PurchaseOrderPage from "./pages/PurchaseOrderPage";
// import PurchaseDeliveryPage from "./pages/PurchaseDeliveryPage";
// import PurchaseBillPage from "./pages/PurchaseBillPage";
// import SalesOrderPage from "./pages/SalesOrderPage";
// import SalesDeliveryPage from "./pages/SalesDeliveryPage";
// import SalesBillPage from "./pages/SalesBillPage";
// import FinancialReportPage from "./pages/FinancialReportPage";
// import ExpensePage from "./pages/ExpensePage";
// import InventoryPage from "./pages/InventoryPage";
// import SettingPage from "./pages/SettingPage";
// import FixedAssetPage from "./pages/FixedAssetPage";
// import FAQPage from "./pages/FAQPage";
// import { AuthProvider } from "../contexts/AuthContext";
// import LoginPage from "./pages/auth/LoginPage";
// import ProtectedRoute from "./components/ProtectedRoute";
// import RegisterPage from "./pages/auth/RegisterPage";
// import AccountPage from "./pages/AccountPage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         {/* <Routes>
//           <Route path="/" element={<Layout />}>
//             <Route index element={<Dashboard />} />
//             <Route path="accounts" element={<Accounts />} />
//             <Route path="journals" element={<Journals />} />
//             <Route path="produk" element={<Products />} />
//             <Route path="categories" element={<CategoryPage />} />
//             <Route path="contacts" element={<ContactPage />} />
//             <Route path="purchase/order" element={<PurchaseOrderPage />} />
//             <Route path="purchase/delivery" element={<PurchaseDeliveryPage />} />
//             <Route path="purchase/bill" element={<PurchaseBillPage />} />
//             <Route path="sales/order" element={<SalesOrderPage />} />
//             <Route path="sales/delivery" element={<SalesDeliveryPage />} />
//             <Route path="sales/bill" element={<SalesBillPage />} />
//             <Route path="/reports/profit-loss" element={<FinancialReportPage />} />
//             <Route path="/reports/balance-sheet" element={<FinancialReportPage />} />
//             <Route path="/expenses" element={<ExpensePage />} />
//             <Route path="/inventory" element={<InventoryPage />} />
//             <Route path="/settings" element={<SettingPage />} />
//             <Route path="/fixed-assets" element={<FixedAssetPage />} />
//             <Route path="/faq" element={<FAQPage />} />
//           </Route>
//         </Routes> */}
//         <Routes>
//           {/* Rute Publik: Siapapun bisa akses */}
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<RegisterPage />} /> {/* <--- 2. TAMBAHKAN RUTE INI */}

//           {/* Rute Terproteksi: Hanya yang punya Token JWT yang bisa masuk */}
//           {/* <Route element={<ProtectedRoute />}> */}
//             <Route path="/" element={<Layout />}>
//               <Route index element={<Dashboard />} />
//               <Route path="accounts" element={<AccountPage />} />
//               <Route path="journals" element={<Journals />} />
//               <Route path="produk" element={<Products />} />
//               <Route path="categories" element={<CategoryPage />} />
//               <Route path="contacts" element={<ContactPage />} />
//               <Route path="purchase/order" element={<PurchaseOrderPage />} />
//               <Route path="purchase/delivery" element={<PurchaseDeliveryPage />} />
//               <Route path="purchase/bill" element={<PurchaseBillPage />} />
//               <Route path="sales/order" element={<SalesOrderPage />} />
//               <Route path="sales/delivery" element={<SalesDeliveryPage />} />
//               <Route path="sales/bill" element={<SalesBillPage />} />
//               <Route path="reports/profit-loss" element={<FinancialReportPage />} />
//               <Route path="reports/balance-sheet" element={<FinancialReportPage />} />
//               <Route path="expenses" element={<ExpensePage />} />
//               <Route path="inventory" element={<InventoryPage />} />
//               <Route path="settings" element={<SettingPage />} />
//               <Route path="fixed-assets" element={<FixedAssetPage />} />
//               <Route path="faq" element={<FAQPage />} />
//             </Route>
//           {/* </Route> */}
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

// // src/App.tsx
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Layout from "./components/Layout";
// import ProtectedRoute from "./components/ProtectedRoute";
// import { AuthProvider } from "../contexts/AuthContext";

// // Auth
// import LoginPage from "./pages/auth/LoginPage";
// import RegisterPage from "./pages/auth/RegisterPage";

// // Master & Core
// import Dashboard from "./pages/Dashboard";
// import AccountPage from "./pages/AccountPage";
// import Journals from "./pages/Journals";
// // import Products from "./pages/Products";
// import CategoryPage from "./pages/CategoryPage";
// import ContactPage from "./pages/ContactPage";
// import ExpensePage from "./pages/ExpensePage";
// import InventoryPage from "./pages/InventoryPage";
// import FixedAssetPage from "./pages/FixedAssetPage";
// import FinancialReportPage from "./pages/FinancialReportPage";
// import SettingPage from "./pages/SettingPage";
// import FAQPage from "./pages/FAQPage";

// // Purchase
// import PurchaseOverviewPage from "./pages/PurchaseOverviewPage";
// import PurchaseOrderPage from "./pages/PurchaseOrderPage";
// import PurchaseDeliveryPage from "./pages/PurchaseDeliveryPage";
// import PurchaseBillPage from "./pages/PurchaseBillPage";
// import PurchaseAgingPage from "./pages/PurchaseAgingPage";

// // Sales
// import SalesOverviewPage from "./pages/SalesOverviewPage";
// import SalesOrderPage from "./pages/SalesOrderPage";
// import SalesDeliveryPage from "./pages/SalesDeliveryPage";
// import SalesInvoicePage from "./pages/SalesInvoicePage"; // Ganti ke SalesBillPage jika tetap pakai file lama
// import SalesAgingPage from "./pages/SalesAgingPage";

// // Print Pages (Tanpa Layout Sidebar/Header)
// import PrintPurchaseQuotationPage from "./pages/PrintPurchaseQuotationPage";
// import PrintSaleQuotationPage from "./pages/PrintSaleQuotationPage";
// import PrintDeliveryNotePage from "./pages/PrintDeliveryNotePage";

// import ApprovalsPage from "./pages/ApprovalsPage";
// import ProductPage from "./pages/ProductPage";
// import ProductDetailPage from "./pages/ProductDetailPage";
// import WarehousesPage from "./pages/WarehousesPage";
// import JournalsPage from "./pages/Journals";
// import JournalLedgerPage from "./pages/JournalLedgerPage";
// import BankReconciliationPage from "./pages/BankReconciliationPage";
// import PayrollPage from "./pages/PayrollPage";
// import RolePermissionsPage from "./pages/RolePermissionPage";
// import UsersManagementPage from "./pages/UsersManagementPage";
// import ProfilePage from "./pages/ProfilePage";

// import { LanguageProvider } from "../contexts/LanguageContext";

// export default function App() {
//   return (
//     <BrowserRouter>
//     <LanguageProvider>
//       <AuthProvider>
//         <Routes>
//           {/* Rute Publik */}
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<RegisterPage />} />

//           {/* Rute Terproteksi JWT (Uncomment <Route element={<ProtectedRoute />}> jika siap dipakai) */}
//           <Route element={<ProtectedRoute />}>
//             {/* Halaman Cetak (Di luar Layout agar bersih tanpa Sidebar/Header) */}
//             <Route path="/purchase/print-quotation/:id" element={<PrintPurchaseQuotationPage />} />
//             <Route path="/sales/print-quotation/:id" element={<PrintSaleQuotationPage />} />
//             <Route path="/sales/print-delivery-note/:id" element={<PrintDeliveryNotePage />} />

//             {/* Halaman Utama dengan Layout */}
//             <Route path="/" element={<Layout />}>
//               <Route index element={<Dashboard />} />
//               <Route path="accounts" element={<AccountPage />} />
//               {/* <Route path="journals" element={<Journals />} /> */}
//               <Route path="produk" element={<ProductPage />} />
//               <Route path="produk/:id" element={<ProductDetailPage />} />
//               <Route path="categories" element={<CategoryPage />} />
//               {/* <Route path="categories" element={<CategoryPage />} /> */}
//               <Route path="contacts" element={<ContactPage />} />

//               {/* Pembelian */}
//               <Route path="purchase/overview" element={<PurchaseOverviewPage />} />
//               <Route path="purchase/order" element={<PurchaseOrderPage />} />
//               <Route path="purchase/delivery" element={<PurchaseDeliveryPage />} />
//               <Route path="purchase/bill" element={<PurchaseBillPage />} />
//               <Route path="purchase/aging" element={<PurchaseAgingPage />} />

//               {/* Penjualan */}
//               <Route path="sales/overview" element={<SalesOverviewPage />} />
//               <Route path="sales/order" element={<SalesOrderPage />} />
//               <Route path="sales/delivery" element={<SalesDeliveryPage />} />
//               <Route path="sales/bill" element={<SalesInvoicePage />} />
//               <Route path="sales/aging" element={<SalesAgingPage />} />

//               {/* Laporan Keuangan */}
//               {/* <Route path="reports/profit-loss" element={<FinancialReportPage />} />
//               <Route path="reports/balance-sheet" element={<FinancialReportPage />} />
//               <Route path="reports/cash-flow" element={<FinancialReportPage />} /> */}

//               {/* Operasional & Pengaturan */}
//               <Route path="expenses" element={<ExpensePage />} />
//               <Route path="inventory" element={<InventoryPage />} />
//               <Route path="warehouses" element={<WarehousesPage />} />
//               <Route path="fixed-assets" element={<FixedAssetPage />} />
//               {/* <Route path="settings" element={<SettingPage />} /> */}
//               <Route path="faq" element={<FAQPage />} />

//               <Route path="approvals" element={<ApprovalsPage />} />

//               {/* TODO: Aktifkan setelah halaman-halaman berikut dibuat:
//               <Route path="approvals" element={<ApprovalsPage />} />
//               <Route path="warehouses" element={<WarehousePage />} />
//               <Route path="journals/ledger" element={<LedgerPage />} />
//               <Route path="journals/reconciliation" element={<ReconciliationPage />} />
//               <Route path="payroll" element={<PayrollPage />} />
//               <Route path="profile" element={<ProfilePage />} />
//               */}

//               <Route path="/journals" element={<JournalsPage />} />
//               <Route path="/journals/ledger" element={<JournalLedgerPage />} />
//               <Route path="/journals/reconciliation" element={<BankReconciliationPage />} />
//               <Route path="/payroll" element={<PayrollPage />} />

//               <Route path="/reports/profit-loss" element={<FinancialReportPage />} />
//               <Route path="/reports/balance-sheet" element={<FinancialReportPage />} />
//               <Route path="/reports/cash-flow" element={<FinancialReportPage />} />

//               <Route path="/settings" element={<SettingPage />} />
//               <Route path="/settings/roles" element={<RolePermissionsPage />} />
//               <Route path="/settings/users" element={<UsersManagementPage />} />

//               <Route path="/profile" element={<ProfilePage />} />
//             </Route>
//           </Route>

//           {/* Fallback jika URL tidak ditemukan */}
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </AuthProvider>
//       </LanguageProvider>
//     </BrowserRouter>
//   );
// }

// // src/App.tsx
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Layout from "./components/Layout";
// import ProtectedRoute from "./components/ProtectedRoute";
// import { AuthProvider } from "../contexts/AuthContext";
// import { LanguageProvider } from "../contexts/LanguageContext";

// // Auth
// import LoginPage from "./pages/auth/LoginPage";
// import RegisterPage from "./pages/auth/RegisterPage";

// // Core & Master
// import Dashboard from "./pages/Dashboard";
// import ApprovalsPage from "./pages/ApprovalsPage";
// import AccountPage from "./pages/AccountPage";
// import ProductPage from "./pages/ProductPage";
// import ProductDetailPage from "./pages/ProductDetailPage";
// import CategoryPage from "./pages/CategoryPage";
// import ContactPage from "./pages/ContactPage";
// import ExpensePage from "./pages/ExpensePage";
// import FixedAssetPage from "./pages/FixedAssetPage";
// import FinancialReportPage from "./pages/FinancialReportPage";
// import SettingPage from "./pages/SettingPage";
// import RolePermissionsPage from "./pages/RolePermissionPage";
// import UsersManagementPage from "./pages/UsersManagementPage";
// import ProfilePage from "./pages/ProfilePage";
// import FAQPage from "./pages/FAQPage";

// // Inventori & Gudang (Sesuaikan path jika file disimpan di ./pages/inventory/...)
// import InventoryDashboardPage from "./pages/InventoryDashboardPage";
// import WarehousesPage from "./pages/WarehousesPage";
// import StockInPage from "./pages/StockInPage";
// import StockOutPage from "./pages/StockOutPage";
// import InventoryPage from "./pages/InventoryPage";
// import InventoryReportPage from "./pages/InventoryReportPage";

// // Pembelian (Purchase)
// import PurchaseOverviewPage from "./pages/PurchaseOverviewPage";
// import PurchaseOrderPage from "./pages/PurchaseOrderPage";
// import PurchaseDeliveryPage from "./pages/PurchaseDeliveryPage";
// import PurchaseBillPage from "./pages/PurchaseBillPage";
// import PurchaseAgingPage from "./pages/PurchaseAgingPage";

// // Penjualan (Sales)
// import SalesOverviewPage from "./pages/SalesOverviewPage";
// import SalesOrderPage from "./pages/SalesOrderPage";
// import SalesDeliveryPage from "./pages/SalesDeliveryPage";
// import SalesInvoicePage from "./pages/SalesInvoicePage";
// import SalesAgingPage from "./pages/SalesAgingPage";

// // Kas, Bank & Payroll
// import JournalsPage from "./pages/Journals";
// import JournalLedgerPage from "./pages/JournalLedgerPage";
// import BankReconciliationPage from "./pages/BankReconciliationPage";
// import PayrollPage from "./pages/PayrollPage";

// // Print Pages (Tanpa Layout Sidebar/Header)
// import PrintPurchaseQuotationPage from "./pages/PrintPurchaseQuotationPage";
// import PrintSaleQuotationPage from "./pages/PrintSaleQuotationPage";
// import PrintDeliveryNotePage from "./pages/PrintDeliveryNotePage";
// import AuditLogPage from "./pages/AuditLogPage";

// // TODO: Uncomment setelah halaman Activity Log selesai dibuat
// // import AuditLogPage from "./pages/AuditLogPage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <LanguageProvider>
//         <AuthProvider>
//           <Routes>
//             {/* Rute Publik */}
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/register" element={<RegisterPage />} />

//             {/* Rute Terproteksi */}
//             <Route element={<ProtectedRoute />}>
//               {/* Halaman Cetak (Di luar Layout agar bersih tanpa Sidebar/Header) */}
//               <Route
//                 path="/purchase/print-quotation/:id"
//                 element={<PrintPurchaseQuotationPage />}
//               />
//               <Route
//                 path="/sales/print-quotation/:id"
//                 element={<PrintSaleQuotationPage />}
//               />
//               <Route
//                 path="/sales/print-delivery-note/:id"
//                 element={<PrintDeliveryNotePage />}
//               />

//               {/* Halaman Utama dengan Layout */}
//               <Route path="/" element={<Layout />}>
//                 <Route index element={<Dashboard />} />
//                 <Route path="approvals" element={<ApprovalsPage />} />

//                 {/* Penjualan */}
//                 <Route path="sales/overview" element={<SalesOverviewPage />} />
//                 <Route path="sales/order" element={<SalesOrderPage />} />
//                 <Route path="sales/delivery" element={<SalesDeliveryPage />} />
//                 <Route path="sales/bill" element={<SalesInvoicePage />} />
//                 <Route path="sales/aging" element={<SalesAgingPage />} />

//                 {/* Pembelian */}
//                 <Route
//                   path="purchase/overview"
//                   element={<PurchaseOverviewPage />}
//                 />
//                 <Route path="purchase/order" element={<PurchaseOrderPage />} />
//                 <Route
//                   path="purchase/delivery"
//                   element={<PurchaseDeliveryPage />}
//                 />
//                 <Route path="purchase/bill" element={<PurchaseBillPage />} />
//                 <Route path="purchase/aging" element={<PurchaseAgingPage />} />

//                 {/* Biaya & Master Produk */}
//                 <Route path="expenses" element={<ExpensePage />} />
//                 <Route path="produk" element={<ProductPage />} />
//                 <Route path="produk/:id" element={<ProductDetailPage />} />
//                 <Route path="categories" element={<CategoryPage />} />

//                 {/* Inventori & Gudang */}
//                 <Route
//                   path="inventory/dashboard"
//                   element={<InventoryDashboardPage />}
//                 />
//                 <Route path="warehouses" element={<WarehousesPage />} />
//                 <Route path="inventory/stock-in" element={<StockInPage />} />
//                 <Route path="inventory/stock-out" element={<StockOutPage />} />
//                 <Route path="inventory" element={<InventoryPage />} />
//                 <Route
//                   path="inventory/report"
//                   element={<InventoryReportPage />}
//                 />

//                 {/* Aset Tetap, Kas & Bank, CoA, Kontak, Payroll */}
//                 <Route path="fixed-assets" element={<FixedAssetPage />} />
//                 <Route path="journals" element={<JournalsPage />} />
//                 <Route path="journals/ledger" element={<JournalLedgerPage />} />
//                 <Route
//                   path="journals/reconciliation"
//                   element={<BankReconciliationPage />}
//                 />
//                 <Route path="accounts" element={<AccountPage />} />
//                 <Route path="contacts" element={<ContactPage />} />
//                 <Route path="payroll" element={<PayrollPage />} />

//                 {/* Laporan Keuangan */}
//                 <Route
//                   path="reports/profit-loss"
//                   element={<FinancialReportPage />}
//                 />
//                 <Route
//                   path="reports/balance-sheet"
//                   element={<FinancialReportPage />}
//                 />
//                 <Route
//                   path="reports/cash-flow"
//                   element={<FinancialReportPage />}
//                 />

//                 {/* Activity Log (Aktifkan setelah AuditLogPage dibuat) */}
//                 <Route path="audit-logs" element={<AuditLogPage />} />

//                 {/* Pengaturan, Profil & Bantuan */}
//                 <Route path="settings" element={<SettingPage />} />
//                 <Route
//                   path="settings/roles"
//                   element={<RolePermissionsPage />}
//                 />
//                 <Route
//                   path="settings/users"
//                   element={<UsersManagementPage />}
//                 />
//                 <Route path="profile" element={<ProfilePage />} />
//                 <Route path="faq" element={<FAQPage />} />
//               </Route>
//             </Route>

//             {/* Fallback jika URL tidak ditemukan */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </AuthProvider>
//       </LanguageProvider>
//     </BrowserRouter>
//   );
// }

// // src/App.tsx
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Layout from "./components/Layout";
// import ProtectedRoute from "./components/ProtectedRoute";
// import PermissionRoute from "./components/PermissionRoute";
// import { AuthProvider } from "../contexts/AuthContext";
// import { LanguageProvider } from "../contexts/LanguageContext";

// // Auth
// import LoginPage from "./pages/auth/LoginPage";
// import RegisterPage from "./pages/auth/RegisterPage";

// // Core & Master
// import Dashboard from "./pages/Dashboard";
// import ApprovalsPage from "./pages/ApprovalsPage";
// import AccountPage from "./pages/AccountPage";
// import ProductPage from "./pages/ProductPage";
// import ProductDetailPage from "./pages/ProductDetailPage";
// import CategoryPage from "./pages/CategoryPage";
// import ContactPage from "./pages/ContactPage";
// import ExpensePage from "./pages/ExpensePage";
// import FixedAssetPage from "./pages/FixedAssetPage";
// import FinancialReportPage from "./pages/FinancialReportPage";
// import SettingPage from "./pages/SettingPage";
// import RolePermissionsPage from "./pages/RolePermissionPage";
// import UsersManagementPage from "./pages/UsersManagementPage";
// import ProfilePage from "./pages/ProfilePage";
// import FAQPage from "./pages/FAQPage";
// import AuditLogPage from "./pages/AuditLogPage";

// // Inventori & Gudang
// import InventoryDashboardPage from "./pages/InventoryDashboardPage";
// import WarehousesPage from "./pages/WarehousesPage";
// import StockInPage from "./pages/StockInPage";
// import StockOutPage from "./pages/StockOutPage";
// import InventoryPage from "./pages/InventoryPage";
// import InventoryReportPage from "./pages/InventoryReportPage";

// // Pembelian (Purchase)
// import PurchaseOverviewPage from "./pages/PurchaseOverviewPage";
// import PurchaseOrderPage from "./pages/PurchaseOrderPage";
// import PurchaseDeliveryPage from "./pages/PurchaseDeliveryPage";
// import PurchaseBillPage from "./pages/PurchaseBillPage";
// import PurchaseAgingPage from "./pages/PurchaseAgingPage";

// // Penjualan (Sales)
// import SalesOverviewPage from "./pages/SalesOverviewPage";
// import SalesOrderPage from "./pages/SalesOrderPage";
// import SalesDeliveryPage from "./pages/SalesDeliveryPage";
// import SalesInvoicePage from "./pages/SalesInvoicePage";
// import SalesAgingPage from "./pages/SalesAgingPage";

// // Kas, Bank & Payroll
// import JournalsPage from "./pages/Journals";
// import JournalLedgerPage from "./pages/JournalLedgerPage";
// import BankReconciliationPage from "./pages/BankReconciliationPage";
// import PayrollPage from "./pages/PayrollPage";

// // Print Pages (Tanpa Layout Sidebar/Header)
// import PrintPurchaseQuotationPage from "./pages/PrintPurchaseQuotationPage";
// import PrintSaleQuotationPage from "./pages/PrintSaleQuotationPage";
// import PrintDeliveryNotePage from "./pages/PrintDeliveryNotePage";

// import WorkspaceBoardPage from "./pages/WorkspaceBoardPage";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <LanguageProvider>
//         <AuthProvider>
//           <Routes>
//             {/* Rute Publik */}
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="/register" element={<RegisterPage />} />

//             {/* Rute Terproteksi Login */}
//             <Route element={<ProtectedRoute />}>
//               {/* Halaman Cetak (Di luar Layout, tetap diproteksi per modul) */}
//               <Route element={<PermissionRoute permissionKey="Pembelian" />}>
//                 <Route
//                   path="/purchase/print-quotation/:id"
//                   element={<PrintPurchaseQuotationPage />}
//                 />
//               </Route>
//               <Route element={<PermissionRoute permissionKey="Penjualan" />}>
//                 <Route
//                   path="/sales/print-quotation/:id"
//                   element={<PrintSaleQuotationPage />}
//                 />
//                 <Route
//                   path="/sales/print-delivery-note/:id"
//                   element={<PrintDeliveryNotePage />}
//                 />
//               </Route>

//               <Route path="/workspace" element={<WorkspaceBoardPage />} />

//               {/* Halaman Utama dengan Layout */}
//               <Route path="/" element={<Layout />}>
//                 <Route element={<PermissionRoute permissionKey="Dashboard" />}>
//                   <Route index element={<Dashboard />} />
//                 </Route>

//                 <Route
//                   element={<PermissionRoute permissionKey="Persetujuan" />}
//                 >
//                   <Route path="approvals" element={<ApprovalsPage />} />
//                 </Route>

//                 {/* Penjualan */}
//                 <Route element={<PermissionRoute permissionKey="Penjualan" />}>
//                   <Route
//                     path="sales/overview"
//                     element={<SalesOverviewPage />}
//                   />
//                   <Route path="sales/order" element={<SalesOrderPage />} />
//                   <Route
//                     path="sales/delivery"
//                     element={<SalesDeliveryPage />}
//                   />
//                   <Route path="sales/bill" element={<SalesInvoicePage />} />
//                   <Route path="sales/aging" element={<SalesAgingPage />} />
//                 </Route>

//                 {/* Pembelian */}
//                 <Route element={<PermissionRoute permissionKey="Pembelian" />}>
//                   <Route
//                     path="purchase/overview"
//                     element={<PurchaseOverviewPage />}
//                   />
//                   <Route
//                     path="purchase/order"
//                     element={<PurchaseOrderPage />}
//                   />
//                   <Route
//                     path="purchase/delivery"
//                     element={<PurchaseDeliveryPage />}
//                   />
//                   <Route path="purchase/bill" element={<PurchaseBillPage />} />
//                   <Route
//                     path="purchase/aging"
//                     element={<PurchaseAgingPage />}
//                   />
//                 </Route>

//                 {/* Biaya */}
//                 <Route element={<PermissionRoute permissionKey="Biaya" />}>
//                   <Route path="expenses" element={<ExpensePage />} />
//                 </Route>

//                 {/* Master Produk & Kategori */}
//                 <Route element={<PermissionRoute permissionKey="Produk" />}>
//                   <Route path="produk" element={<ProductPage />} />
//                   <Route path="produk/:id" element={<ProductDetailPage />} />
//                   <Route path="categories" element={<CategoryPage />} />
//                 </Route>

//                 {/* Inventori & Gudang */}
//                 <Route element={<PermissionRoute permissionKey="Inventori" />}>
//                   <Route
//                     path="inventory/dashboard"
//                     element={<InventoryDashboardPage />}
//                   />
//                   <Route path="warehouses" element={<WarehousesPage />} />
//                   <Route path="inventory/stock-in" element={<StockInPage />} />
//                   <Route
//                     path="inventory/stock-out"
//                     element={<StockOutPage />}
//                   />
//                   <Route path="inventory" element={<InventoryPage />} />
//                   <Route
//                     path="inventory/report"
//                     element={<InventoryReportPage />}
//                   />
//                 </Route>

//                 {/* Aset Tetap */}
//                 <Route element={<PermissionRoute permissionKey="Aset Tetap" />}>
//                   <Route path="fixed-assets" element={<FixedAssetPage />} />
//                 </Route>

//                 {/* Kas & Bank */}
//                 <Route element={<PermissionRoute permissionKey="Kas & Bank" />}>
//                   <Route path="journals" element={<JournalsPage />} />
//                   <Route
//                     path="journals/ledger"
//                     element={<JournalLedgerPage />}
//                   />
//                   <Route
//                     path="journals/reconciliation"
//                     element={<BankReconciliationPage />}
//                   />
//                 </Route>

//                 {/* Akun CoA */}
//                 <Route element={<PermissionRoute permissionKey="Akun CoA" />}>
//                   <Route path="accounts" element={<AccountPage />} />
//                 </Route>

//                 {/* Kontak */}
//                 <Route element={<PermissionRoute permissionKey="Kontak" />}>
//                   <Route path="contacts" element={<ContactPage />} />
//                 </Route>

//                 {/* Penggajian */}
//                 <Route element={<PermissionRoute permissionKey="Penggajian" />}>
//                   <Route path="payroll" element={<PayrollPage />} />
//                 </Route>

//                 {/* Laporan Keuangan */}
//                 <Route
//                   element={<PermissionRoute permissionKey="Laporan Keuangan" />}
//                 >
//                   <Route
//                     path="reports/profit-loss"
//                     element={<FinancialReportPage />}
//                   />
//                   <Route
//                     path="reports/balance-sheet"
//                     element={<FinancialReportPage />}
//                   />
//                   <Route
//                     path="reports/cash-flow"
//                     element={<FinancialReportPage />}
//                   />
//                 </Route>

//                 {/* Activity Log */}
//                 <Route
//                   element={
//                     <PermissionRoute
//                       allowedRoles={[
//                         "Direktur",
//                         "Developer",
//                         "Admin",
//                         "HEAD/SPV",
//                       ]}
//                     />
//                   }
//                 >
//                   <Route path="audit-logs" element={<AuditLogPage />} />
//                 </Route>

//                 {/* Pengaturan */}
//                 <Route element={<PermissionRoute permissionKey="Pengaturan" />}>
//                   <Route path="settings" element={<SettingPage />} />
//                   <Route
//                     path="settings/roles"
//                     element={<RolePermissionsPage />}
//                   />
//                   <Route
//                     path="settings/users"
//                     element={<UsersManagementPage />}
//                   />
//                 </Route>

//                 {/* Profil & Bantuan (Terbuka untuk semua user login) */}
//                 <Route path="profile" element={<ProfilePage />} />
//                 <Route path="faq" element={<FAQPage />} />
//               </Route>
//             </Route>

//             {/* Fallback jika URL tidak ditemukan */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </AuthProvider>
//       </LanguageProvider>
//     </BrowserRouter>
//   );
// }

// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import PermissionRoute from "./components/PermissionRoute";
import { AuthProvider } from "../contexts/AuthContext";
import { LanguageProvider } from "../contexts/LanguageContext";

// Auth
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

// Core & Master
import Dashboard from "./pages/Dashboard";
import ApprovalsPage from "./pages/ApprovalsPage";
import AccountPage from "./pages/AccountPage";
import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CategoryPage from "./pages/CategoryPage";
import ContactPage from "./pages/ContactPage";
import ExpensePage from "./pages/ExpensePage";
import FixedAssetPage from "./pages/FixedAssetPage";
import FinancialReportPage from "./pages/FinancialReportPage";
import SettingPage from "./pages/SettingPage";
import RolePermissionsPage from "./pages/RolePermissionPage";
import UsersManagementPage from "./pages/UsersManagementPage";
import ProfilePage from "./pages/ProfilePage";
import FAQPage from "./pages/FAQPage";
import AuditLogPage from "./pages/AuditLogPage";

// Inventori & Gudang
import InventoryDashboardPage from "./pages/InventoryDashboardPage";
import WarehousesPage from "./pages/WarehousesPage";
import StockInPage from "./pages/StockInPage";
import StockOutPage from "./pages/StockOutPage";
import InventoryPage from "./pages/InventoryPage";
import InventoryReportPage from "./pages/InventoryReportPage";

// Pembelian (Purchase)
import PurchaseOverviewPage from "./pages/PurchaseOverviewPage";
import PurchaseOrderPage from "./pages/PurchaseOrderPage";
import PurchaseDeliveryPage from "./pages/PurchaseDeliveryPage";
import PurchaseBillPage from "./pages/PurchaseBillPage";
import PurchaseAgingPage from "./pages/PurchaseAgingPage";

// Penjualan (Sales)
import SalesOverviewPage from "./pages/SalesOverviewPage";
import SalesOrderPage from "./pages/SalesOrderPage";
import SalesDeliveryPage from "./pages/SalesDeliveryPage";
import SalesInvoicePage from "./pages/SalesInvoicePage";
import SalesAgingPage from "./pages/SalesAgingPage";

// Kas, Bank & Payroll
import JournalsPage from "./pages/Journals";
import JournalLedgerPage from "./pages/JournalLedgerPage";
import BankReconciliationPage from "./pages/BankReconciliationPage";
import PayrollPage from "./pages/PayrollPage";

// Print Pages & Full-Screen Workspace (Tanpa Layout Sidebar/Header)
import PrintPurchaseQuotationPage from "./pages/PrintPurchaseQuotationPage";
import PrintSaleQuotationPage from "./pages/PrintSaleQuotationPage";
import PrintDeliveryNotePage from "./pages/PrintDeliveryNotePage";
import WorkspaceBoardPage from "./pages/WorkspaceBoardPage";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <Routes>
            {/* Rute Publik */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Rute Terproteksi Login */}
            <Route element={<ProtectedRoute />}>
              {/* Halaman Cetak (Di luar Layout, tetap diproteksi per modul) */}
              <Route element={<PermissionRoute permissionKey="Pembelian" />}>
                <Route
                  path="/purchase/print-quotation/:id"
                  element={<PrintPurchaseQuotationPage />}
                />
              </Route>
              <Route element={<PermissionRoute permissionKey="Penjualan" />}>
                <Route
                  path="/sales/print-quotation/:id"
                  element={<PrintSaleQuotationPage />}
                />
                <Route
                  path="/sales/print-delivery-note/:id"
                  element={<PrintDeliveryNotePage />}
                />
              </Route>

              {/* Workspace Layar Penuh (Terproteksi modul Workspace) */}
              <Route element={<PermissionRoute permissionKey="Workspace" />}>
                <Route path="/workspace" element={<WorkspaceBoardPage />} />
              </Route>

              {/* Halaman Utama dengan Layout */}
              <Route path="/" element={<Layout />}>
                <Route element={<PermissionRoute permissionKey="Dashboard" />}>
                  <Route index element={<Dashboard />} />
                </Route>

                <Route
                  element={<PermissionRoute permissionKey="Persetujuan" />}
                >
                  {/* <Route path="approvals" element={<ApprovalsPage />} /> */}
                  <Route path="/approvals" element={<ApprovalsPage moduleFilter="all" />} />
                  <Route path="/sales/approvals" element={<ApprovalsPage moduleFilter="sale" />} />
                  <Route path="/purchase/approvals" element={<ApprovalsPage moduleFilter="purchase" />} />
                </Route>

                {/* Penjualan */}
                <Route element={<PermissionRoute permissionKey="Penjualan" />}>
                  <Route
                    path="sales/overview"
                    element={<SalesOverviewPage />}
                  />
                  <Route path="sales/order" element={<SalesOrderPage />} />
                  <Route
                    path="sales/delivery"
                    element={<SalesDeliveryPage />}
                  />
                  <Route path="sales/bill" element={<SalesInvoicePage />} />
                  <Route path="sales/aging" element={<SalesAgingPage />} />
                </Route>

                {/* Pembelian */}
                <Route element={<PermissionRoute permissionKey="Pembelian" />}>
                  <Route
                    path="purchase/overview"
                    element={<PurchaseOverviewPage />}
                  />
                  <Route
                    path="purchase/order"
                    element={<PurchaseOrderPage />}
                  />
                  <Route
                    path="purchase/delivery"
                    element={<PurchaseDeliveryPage />}
                  />
                  <Route path="purchase/bill" element={<PurchaseBillPage />} />
                  <Route
                    path="purchase/aging"
                    element={<PurchaseAgingPage />}
                  />
                </Route>

                {/* Biaya */}
                <Route element={<PermissionRoute permissionKey="Biaya" />}>
                  <Route path="expenses" element={<ExpensePage />} />
                </Route>

                {/* Master Produk & Kategori */}
                <Route element={<PermissionRoute permissionKey="Produk" />}>
                  <Route path="produk" element={<ProductPage />} />
                  <Route path="produk/:id" element={<ProductDetailPage />} />
                  <Route path="categories" element={<CategoryPage />} />
                </Route>

                {/* Inventori & Gudang */}
                <Route element={<PermissionRoute permissionKey="Inventori" />}>
                  <Route
                    path="inventory/dashboard"
                    element={<InventoryDashboardPage />}
                  />
                  <Route path="warehouses" element={<WarehousesPage />} />
                  <Route path="inventory/stock-in" element={<StockInPage />} />
                  <Route
                    path="inventory/stock-out"
                    element={<StockOutPage />}
                  />
                  <Route path="inventory" element={<InventoryPage />} />
                  <Route
                    path="inventory/report"
                    element={<InventoryReportPage />}
                  />
                </Route>

                {/* Aset Tetap */}
                <Route element={<PermissionRoute permissionKey="Aset Tetap" />}>
                  <Route path="fixed-assets" element={<FixedAssetPage />} />
                </Route>

                {/* Kas & Bank */}
                <Route element={<PermissionRoute permissionKey="Kas & Bank" />}>
                  <Route path="journals" element={<JournalsPage />} />
                  <Route
                    path="journals/ledger"
                    element={<JournalLedgerPage />}
                  />
                  <Route
                    path="journals/reconciliation"
                    element={<BankReconciliationPage />}
                  />
                </Route>

                {/* Akun CoA */}
                <Route element={<PermissionRoute permissionKey="Akun CoA" />}>
                  <Route path="accounts" element={<AccountPage />} />
                </Route>

                {/* Kontak */}
                <Route element={<PermissionRoute permissionKey="Kontak" />}>
                  <Route path="contacts" element={<ContactPage />} />
                </Route>

                {/* Penggajian */}
                <Route element={<PermissionRoute permissionKey="Penggajian" />}>
                  <Route path="payroll" element={<PayrollPage />} />
                </Route>

                {/* Laporan Keuangan */}
                <Route
                  element={<PermissionRoute permissionKey="Laporan Keuangan" />}
                >
                  <Route
                    path="reports/profit-loss"
                    element={<FinancialReportPage />}
                  />
                  <Route
                    path="reports/balance-sheet"
                    element={<FinancialReportPage />}
                  />
                  <Route
                    path="reports/cash-flow"
                    element={<FinancialReportPage />}
                  />
                </Route>

                {/* Activity Log */}
                <Route
                  element={
                    <PermissionRoute
                      allowedRoles={[
                        "Direktur",
                        "Developer",
                        "Admin",
                        "HEAD/SPV",
                      ]}
                    />
                  }
                >
                  <Route path="audit-logs" element={<AuditLogPage />} />
                </Route>

                {/* Pengaturan */}
                <Route element={<PermissionRoute permissionKey="Pengaturan" />}>
                  <Route path="settings" element={<SettingPage />} />
                  <Route
                    path="settings/roles"
                    element={<RolePermissionsPage />}
                  />
                  <Route
                    path="settings/users"
                    element={<UsersManagementPage />}
                  />
                </Route>

                {/* Bantuan / FAQ */}
                <Route element={<PermissionRoute permissionKey="FAQ" />}>
                  <Route path="faq" element={<FAQPage />} />
                </Route>

                {/* Profil Akun (Terbuka untuk semua user login) */}
                <Route path="profile" element={<ProfilePage />} />
              </Route>
            </Route>

            {/* Fallback jika URL tidak ditemukan */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}