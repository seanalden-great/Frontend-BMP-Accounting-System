// src/lib/permissions.ts
export type ActionKey = "C" | "R" | "U" | "D";
export type RolePermissions =
  | Record<string, string[]>
  | Record<string, Record<string, string[]>>;

export type AuthUserLike = {
  role?: string | null;
  role_permissions?: unknown;
} | null | undefined;

const FULL_ACCESS_FALLBACK_ROLES = ["Admin", "Direktur", "Developer"];

const normRole = (s: string) => s.replace(/\s+/g, "").toUpperCase();

export function parseRolePermissions(raw: unknown): RolePermissions | null {
  if (!raw) return null;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }
  return typeof raw === "object" ? (raw as RolePermissions) : null;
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

  // 1. Cek pembatasan khusus berbasis role (contoh: Activity Log)
  if (options.allowedRoles && options.allowedRoles.length > 0) {
    return options.allowedRoles.some((r) => normRole(r) === normRole(userRole));
  }

  const menuName = options.permissionKey;
  if (!menuName) return true;

  const rolePermissions = parseRolePermissions(user?.role_permissions);

  // Fallback jika matriks belum pernah disimpan di DB
  if (!rolePermissions || Object.keys(rolePermissions).length === 0) {
    return FULL_ACCESS_FALLBACK_ROLES.some(
      (r) => normRole(r) === normRole(userRole)
    );
  }

  const matchedKey = Object.keys(rolePermissions).find(
    (k) => normRole(k) === normRole(userRole)
  );
  const roleData = matchedKey ? rolePermissions[matchedKey] : undefined;
  if (!roleData) return false;

  // Format lama 1D: ["Dashboard", "Penjualan", ...]
  if (Array.isArray(roleData)) {
    return roleData.includes(menuName);
  }

  // Format baru 2D CRUD: { Dashboard: ["C", "R", "U", "D"], ... }
  const requiredAction = options.action ?? "R";
  const menuActions = roleData[menuName];
  return Array.isArray(menuActions)
    ? menuActions.includes(requiredAction)
    : false;
}