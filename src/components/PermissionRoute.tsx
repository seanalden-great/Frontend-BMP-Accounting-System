// src/components/PermissionRoute.tsx
import { Link, Outlet } from "react-router-dom";
import { ShieldAlert, ArrowLeft, HelpCircle } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { canAccessMenu, type ActionKey } from "../lib/permissions";

type PermissionRouteProps = {
  permissionKey?: string;
  action?: ActionKey;
  allowedRoles?: string[];
};

export default function PermissionRoute({
  permissionKey,
  action = "R",
  allowedRoles,
}: PermissionRouteProps) {
  const { user } = useAuth();

  const allowed = canAccessMenu(user, {
    permissionKey,
    action,
    allowedRoles,
  });

  if (!allowed) {
    const canSeeDashboard = canAccessMenu(user, { permissionKey: "Dashboard" });

    return (
      <div className="min-h-[65vh] flex items-center justify-center p-6">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm max-w-md w-full p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              Akses Ditolak (403)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Role <b>{user?.role || "Anda"}</b> tidak memiliki izin akses untuk
              membuka modul <b>{permissionKey || "ini"}</b>. Hubungi Admin atau
              Direktur untuk mengatur Matriks Hak Akses.
            </p>
          </div>
          <div className="pt-2 flex justify-center gap-3">
            {canSeeDashboard ? (
              <Link
                to="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
              </Link>
            ) : (
              <Link
                to="/faq"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <HelpCircle className="w-4 h-4" /> Buka Bantuan / FAQ
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return <Outlet />;
}