// // src/lib/permissions.ts
// export type ActionKey = "C" | "R" | "U" | "D";
// export type RolePermissions =
//   | Record<string, string[]>
//   | Record<string, Record<string, string[]>>;

// export type AuthUserLike = {
//   role?: string | null;
//   role_permissions?: unknown;
// } | null | undefined;

// const FULL_ACCESS_FALLBACK_ROLES = ["Admin", "Direktur", "Developer"];

// const normRole = (s: string) => s.replace(/\s+/g, "").toUpperCase();

// export function parseRolePermissions(raw: unknown): RolePermissions | null {
//   if (!raw) return null;
//   if (typeof raw === "string") {
//     try {
//       const parsed = JSON.parse(raw);
//       return parsed && typeof parsed === "object" ? parsed : null;
//     } catch {
//       return null;
//     }
//   }
//   return typeof raw === "object" ? (raw as RolePermissions) : null;
// }

// export function canAccessMenu(
//   user: AuthUserLike,
//   options: {
//     permissionKey?: string;
//     action?: ActionKey;
//     allowedRoles?: string[];
//   }
// ): boolean {
//   const userRole = user?.role || "Staff";

//   // 1. Cek pembatasan khusus berbasis role (contoh: Activity Log)
//   if (options.allowedRoles && options.allowedRoles.length > 0) {
//     return options.allowedRoles.some((r) => normRole(r) === normRole(userRole));
//   }

//   const menuName = options.permissionKey;
//   if (!menuName) return true;

//   const rolePermissions = parseRolePermissions(user?.role_permissions);

//   // Fallback jika matriks belum pernah disimpan di DB
//   if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
//     return FULL_ACCESS_FALLBACK_ROLES.some(
//       (r) => normRole(r) === normRole(userRole)
//     );
//   }

//   const matchedKey = Object.keys(rolePermissions).find(
//     (k) => normRole(k) === normRole(userRole)
//   );
//   const roleData = matchedKey ? rolePermissions[matchedKey] : undefined;
//   if (!roleData) return false;

//   // Format lama 1D: ["Dashboard", "Penjualan", ...]
//   if (Array.isArray(roleData)) {
//     return roleData.includes(menuName);
//   }

//   // Format baru 2D CRUD: { Dashboard: ["C", "R", "U", "D"], ... }
//   const requiredAction = options.action ?? "R";
//   const menuActions = roleData[menuName];
//   return Array.isArray(menuActions)
//     ? menuActions.includes(requiredAction)
//     : false;
// }

// src/lib/permissions.ts
export type ActionKey = "C" | "R" | "U" | "D";

export type RolePermissions =
  | Record<string, string[]>
  | Record<string, Record<string, string[]>>;

export type ModulePermissions = {
  canCreate: boolean;
  canRead: boolean;
  canUpdate: boolean;
  canDelete: boolean;
};

export type AuthUserLike = {
  role?: string | null;
  role_permissions?: unknown;
} | null | undefined;

export type AccessibleRouteFallback = {
  path: string;
  labelId: string;
  labelEn: string;
};

const FULL_ACCESS_FALLBACK_ROLES = ["Admin", "Direktur", "Developer"];

const normKey = (s: string) => s.replace(/\s+/g, "").toUpperCase();

const FALLBACK_ROUTE_CANDIDATES: {
  permissionKey: string;
  path: string;
  labelId: string;
  labelEn: string;
}[] = [
  {
    permissionKey: "Dashboard",
    path: "/",
    labelId: "Kembali ke Beranda",
    labelEn: "Back to Dashboard",
  },
  {
    permissionKey: "Workspace",
    path: "/workspace",
    labelId: "Buka Workspace & Arsip",
    labelEn: "Open Workspace & Archive",
  },
  {
    permissionKey: "Persetujuan",
    path: "/approvals",
    labelId: "Buka Pusat Persetujuan",
    labelEn: "Open Approval Center",
  },
  {
    permissionKey: "Penjualan",
    path: "/sales/order",
    labelId: "Buka Pesanan Penjualan",
    labelEn: "Open Sales Orders",
  },
  {
    permissionKey: "Pembelian",
    path: "/purchase/order",
    labelId: "Buka Pesanan Pembelian",
    labelEn: "Open Purchase Orders",
  },
  {
    permissionKey: "Biaya",
    path: "/expenses",
    labelId: "Buka Pengeluaran Biaya",
    labelEn: "Open Expenses",
  },
  {
    permissionKey: "Produk",
    path: "/produk",
    labelId: "Buka Daftar Produk",
    labelEn: "Open Products",
  },
  {
    permissionKey: "Inventori",
    path: "/inventory/dashboard",
    labelId: "Buka Dashboard Inventori",
    labelEn: "Open Inventory Dashboard",
  },
  {
    permissionKey: "Kas & Bank",
    path: "/journals",
    labelId: "Buka Kas & Bank",
    labelEn: "Open Cash & Bank",
  },
  {
    permissionKey: "Akun CoA",
    path: "/accounts",
    labelId: "Buka Akun CoA",
    labelEn: "Open Chart of Accounts",
  },
  {
    permissionKey: "Kontak",
    path: "/contacts",
    labelId: "Buka Kontak",
    labelEn: "Open Contacts",
  },
  {
    permissionKey: "Aset Tetap",
    path: "/fixed-assets",
    labelId: "Buka Aset Tetap",
    labelEn: "Open Fixed Assets",
  },
  {
    permissionKey: "Laporan Keuangan",
    path: "/reports/profit-loss",
    labelId: "Buka Laporan Keuangan",
    labelEn: "Open Financial Reports",
  },
  {
    permissionKey: "Penggajian",
    path: "/payroll",
    labelId: "Buka Penggajian",
    labelEn: "Open Payroll",
  },
  {
    permissionKey: "Pengaturan",
    path: "/settings",
    labelId: "Buka Pengaturan",
    labelEn: "Open Settings",
  },
  {
    permissionKey: "FAQ",
    path: "/faq",
    labelId: "Buka Bantuan / FAQ",
    labelEn: "Open Help / FAQ",
  },
];

export function parseRolePermissions(raw: unknown): RolePermissions | null {
  if (!raw) return null;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as RolePermissions)
        : null;
    } catch {
      return null;
    }
  }
  return typeof raw === "object" && !Array.isArray(raw)
    ? (raw as RolePermissions)
    : null;
}

export function canAccessMenu(
  user: AuthUserLike,
  options: {
    permissionKey?: string;
    action?: ActionKey;
    allowedRoles?: string[];
  }
): boolean {
  const userRole = user?.role || "Staff";
  const normalizedUserRole = normKey(userRole);

  // 1. Pembatasan khusus berbasis role (contoh: Activity Log)
  if (options.allowedRoles && options.allowedRoles.length > 0) {
    const roleMatched = options.allowedRoles.some(
      (r) => normKey(r) === normalizedUserRole
    );
    if (!roleMatched) return false;
    if (!options.permissionKey) return true;
  }

  const menuName = options.permissionKey;
  if (!menuName) return true;

  const normalizedMenu = normKey(menuName);
  const requiredAction = options.action ?? "R";

  // 2. Anti-Lockout: Developer selalu memiliki akses penuh pada modul Pengaturan
  if (normalizedUserRole === "DEVELOPER" && normalizedMenu === "PENGATURAN") {
    return true;
  }

  const rolePermissions = parseRolePermissions(user?.role_permissions);

  // Fallback jika matriks belum pernah disimpan di DB
  if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
    return FULL_ACCESS_FALLBACK_ROLES.some(
      (r) => normKey(r) === normalizedUserRole
    );
  }

  const matchedRoleKey = Object.keys(rolePermissions).find(
    (k) => normKey(k) === normalizedUserRole
  );
  const roleData = matchedRoleKey ? rolePermissions[matchedRoleKey] : undefined;
  if (!roleData) return false;

  // Format lama 1D: ["Dashboard", "Penjualan", ...]
  if (Array.isArray(roleData)) {
    return roleData.some((m) => normKey(String(m)) === normalizedMenu);
  }

  // Format baru 2D CRUD: { Dashboard: ["R"], Penjualan: ["C", "R", "U", "D"], ... }
  const matchedMenuKey = Object.keys(roleData).find(
    (k) => normKey(k) === normalizedMenu
  );
  const menuActions = matchedMenuKey ? roleData[matchedMenuKey] : undefined;
  if (!Array.isArray(menuActions) || menuActions.length === 0) {
    return false;
  }

  const normalizedActions = menuActions.map((a) => String(a).toUpperCase());

  // Dependensi CRUD: kepemilikan C / U / D secara otomatis mencakup izin Baca (R)
  if (requiredAction === "R") {
    return (
      normalizedActions.includes("R") ||
      normalizedActions.includes("C") ||
      normalizedActions.includes("U") ||
      normalizedActions.includes("D")
    );
  }

  return normalizedActions.includes(requiredAction);
}

/**
 * Helper singkat untuk mengecek 1 aksi spesifik (C / R / U / D) pada suatu modul.
 */
export function canAction(
  user: AuthUserLike,
  permissionKey: string,
  action: ActionKey
): boolean {
  return canAccessMenu(user, { permissionKey, action });
}

/**
 * Mengembalikan seluruh flag izin CRUD untuk sebuah modul (siap pakai di komponen halaman).
 */
export function getModulePermissions(
  user: AuthUserLike,
  permissionKey: string
): ModulePermissions {
  return {
    canCreate: canAccessMenu(user, { permissionKey, action: "C" }),
    canRead: canAccessMenu(user, { permissionKey, action: "R" }),
    canUpdate: canAccessMenu(user, { permissionKey, action: "U" }),
    canDelete: canAccessMenu(user, { permissionKey, action: "D" }),
  };
}

/**
 * Mencari rute pertama yang diizinkan untuk user agar tombol kembali pada halaman 403
 * tidak pernah mengarah ke halaman terlarang lain. Fallback terakhir adalah /profile.
 */
export function getFirstAccessibleRoute(
  user: AuthUserLike,
  excludePermissionKey?: string
): AccessibleRouteFallback {
  const excluded = excludePermissionKey ? normKey(excludePermissionKey) : "";

  for (const candidate of FALLBACK_ROUTE_CANDIDATES) {
    if (excluded && normKey(candidate.permissionKey) === excluded) {
      continue;
    }
    if (canAccessMenu(user, { permissionKey: candidate.permissionKey })) {
      return {
        path: candidate.path,
        labelId: candidate.labelId,
        labelEn: candidate.labelEn,
      };
    }
  }

  return {
    path: "/profile",
    labelId: "Buka Profil Saya",
    labelEn: "Open My Profile",
  };
}