// // src/components/PermissionRoute.tsx
// import { Link, Outlet } from "react-router-dom";
// import { ShieldAlert, ArrowLeft, HelpCircle } from "lucide-react";
// import { useAuth } from "../../contexts/AuthContext";
// import { canAccessMenu, type ActionKey } from "../lib/permissions";

// type PermissionRouteProps = {
//   permissionKey?: string;
//   action?: ActionKey;
//   allowedRoles?: string[];
// };

// export default function PermissionRoute({
//   permissionKey,
//   action = "R",
//   allowedRoles,
// }: PermissionRouteProps) {
//   const { user } = useAuth();

//   const allowed = canAccessMenu(user, {
//     permissionKey,
//     action,
//     allowedRoles,
//   });

//   if (!allowed) {
//     const canSeeDashboard = canAccessMenu(user, { permissionKey: "Dashboard" });

//     return (
//       <div className="min-h-[65vh] flex items-center justify-center p-6">
//         <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm max-w-md w-full p-8 text-center space-y-4">
//           <div className="w-14 h-14 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
//             <ShieldAlert className="w-7 h-7" />
//           </div>
//           <div>
//             <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//               Akses Ditolak (403)
//             </h2>
//             <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
//               Role <b>{user?.role || "Anda"}</b> tidak memiliki izin akses untuk
//               membuka modul <b>{permissionKey || "ini"}</b>. Hubungi Admin atau
//               Direktur untuk mengatur Matriks Hak Akses.
//             </p>
//           </div>
//           <div className="pt-2 flex justify-center gap-3">
//             {canSeeDashboard ? (
//               <Link
//                 to="/"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 transition-colors"
//               >
//                 <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
//               </Link>
//             ) : (
//               <Link
//                 to="/faq"
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 transition-colors"
//               >
//                 <HelpCircle className="w-4 h-4" /> Buka Bantuan / FAQ
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return <Outlet />;
// }

// src/components/PermissionRoute.tsx
import { Link, Outlet, useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowLeft, Undo2 } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  canAccessMenu,
  getFirstAccessibleRoute,
  type ActionKey,
} from "../lib/permissions";

type PermissionRouteProps = {
  permissionKey?: string;
  action?: ActionKey;
  allowedRoles?: string[];
};

const ACTION_LABELS: Record<ActionKey, { id: string; en: string }> = {
  C: { id: "Tambah (C)", en: "Create (C)" },
  R: { id: "Lihat (R)", en: "Read (R)" },
  U: { id: "Ubah (U)", en: "Update (U)" },
  D: { id: "Hapus (D)", en: "Delete (D)" },
};

export default function PermissionRoute({
  permissionKey,
  action = "R",
  allowedRoles,
}: PermissionRouteProps) {
  const { user } = useAuth();
  const { locale } = useLanguage();
  const navigate = useNavigate();
  const isEn = locale === "en";

  const allowed = canAccessMenu(user, {
    permissionKey,
    action,
    allowedRoles,
  });

  if (!allowed) {
    const fallback = getFirstAccessibleRoute(user, permissionKey);
    const actionLabel = isEn
      ? ACTION_LABELS[action].en
      : ACTION_LABELS[action].id;

    return (
      <div className="min-h-[70vh] w-full flex items-center justify-center p-6">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm max-w-md w-full p-8 text-center space-y-4 transition-colors">
          <div className="w-14 h-14 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              {isEn ? "Access Denied (403)" : "Akses Ditolak (403)"}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              {isEn ? (
                <>
                  Role <b className="text-slate-700 dark:text-slate-200">{user?.role || "Your account"}</b> does not have{" "}
                  <b>{actionLabel}</b> permission for module{" "}
                  <b className="text-slate-700 dark:text-slate-200">{permissionKey || "this page"}</b>. Contact an Admin or Director to update the Role Access Matrix.
                </>
              ) : (
                <>
                  Role <b className="text-slate-700 dark:text-slate-200">{user?.role || "Anda"}</b> tidak memiliki izin{" "}
                  <b>{actionLabel}</b> pada modul{" "}
                  <b className="text-slate-700 dark:text-slate-200">{permissionKey || "ini"}</b>. Hubungi Admin atau Direktur untuk mengatur Matriks Hak Akses.
                </>
              )}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2.5 rounded-lg text-sm font-bold border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 transition-colors"
            >
              <Undo2 className="w-4 h-4" />
              {isEn ? "Go Back" : "Kembali"}
            </button>

            <Link
              to={fallback.path}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              {isEn ? fallback.labelEn : fallback.labelId}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <Outlet />;
}