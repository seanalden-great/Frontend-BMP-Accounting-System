// src/lib/swal.ts
import Swal, { type SweetAlertIcon, type SweetAlertOptions } from "sweetalert2";

type AlertVariant = "danger" | "warning" | "primary" | "success";

export type SwalNotifyOptions = {
  title?: string;
  isEn?: boolean;
  timer?: number;
  confirmButtonColor?: string;
};

export type SwalConfirmOptions = {
  title?: string;
  text: string;
  html?: string;
  icon?: SweetAlertIcon;
  confirmText?: string;
  cancelText?: string;
  variant?: AlertVariant;
  isEn?: boolean;
};

export type SwalDeleteOptions = {
  title?: string;
  text: string;
  confirmText?: string;
  cancelText?: string;
  isEn?: boolean;
};

const VARIANT_COLORS: Record<AlertVariant, string> = {
  danger: "#dc2626",  // red-600
  warning: "#d97706", // amber-600
  primary: "#2563eb", // blue-600
  success: "#059669", // emerald-600
};

export const getSwalTheme = (): Pick<
  SweetAlertOptions,
  "background" | "color"
> => {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");

  return {
    background: isDark ? "#1e293b" : "#ffffff",
    color: isDark ? "#f1f5f9" : "#0f172a",
  };
};

/** Pop-up sukses (otomatis tertutup setelah 2.2 detik) */
export const swalSuccess = (
  text: string,
  options: SwalNotifyOptions = {}
) => {
  const { title, isEn = false, timer = 2200, confirmButtonColor } = options;
  return Swal.fire({
    icon: "success",
    title: title ?? (isEn ? "Success" : "Berhasil"),
    text,
    confirmButtonColor: confirmButtonColor ?? VARIANT_COLORS.primary,
    timer,
    timerProgressBar: timer > 0,
    ...getSwalTheme(),
  });
};

/** Pop-up error */
export const swalError = (text: string, options: SwalNotifyOptions = {}) => {
  const { title, isEn = false, confirmButtonColor } = options;
  return Swal.fire({
    icon: "error",
    title: title ?? (isEn ? "Failed" : "Gagal"),
    text,
    confirmButtonColor: confirmButtonColor ?? VARIANT_COLORS.danger,
    ...getSwalTheme(),
  });
};

/** Pop-up informasi atau peringatan */
export const swalInfo = (
  text: string,
  options: SwalNotifyOptions & { icon?: "info" | "warning" } = {}
) => {
  const {
    title,
    isEn = false,
    icon = "info",
    confirmButtonColor = VARIANT_COLORS.primary,
  } = options;
  return Swal.fire({
    icon,
    title:
      title ??
      (icon === "warning"
        ? isEn
          ? "Warning"
          : "Perhatian"
        : isEn
        ? "Information"
        : "Informasi"),
    text,
    confirmButtonColor,
    ...getSwalTheme(),
  });
};

/** Notifikasi toast ringkas di pojok kanan atas */
export const swalToast = (
  icon: SweetAlertIcon,
  title: string,
  timer = 2800
) => {
  return Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer,
    timerProgressBar: true,
    ...getSwalTheme(),
  });
};

/** Modal konfirmasi Ya / Tidak umum (approve, pembayaran, abaikan akun, dll.) */
export const swalConfirm = async (
  options: SwalConfirmOptions
): Promise<boolean> => {
  const {
    title,
    text,
    html,
    icon = "question",
    confirmText,
    cancelText,
    variant = "primary",
    isEn = false,
  } = options;

  const result = await Swal.fire({
    icon,
    title: title ?? (isEn ? "Confirmation" : "Konfirmasi"),
    ...(html ? { html } : { text }),
    showCancelButton: true,
    confirmButtonColor: VARIANT_COLORS[variant],
    cancelButtonColor: "#64748b",
    confirmButtonText: confirmText ?? (isEn ? "Yes" : "Ya"),
    cancelButtonText: cancelText ?? (isEn ? "No" : "Tidak"),
    reverseButtons: true,
    ...getSwalTheme(),
  });

  return result.isConfirmed;
};

/** Modal konfirmasi khusus hapus data */
export const swalConfirmDelete = async (
  options: SwalDeleteOptions
): Promise<boolean> => {
  const { title, text, confirmText, cancelText, isEn = false } = options;

  return swalConfirm({
    icon: "warning",
    variant: "danger",
    title: title ?? (isEn ? "Delete Data?" : "Hapus Data?"),
    text,
    confirmText: confirmText ?? (isEn ? "Yes, Delete" : "Ya, Hapus"),
    cancelText: cancelText ?? (isEn ? "Cancel" : "Batal"),
    isEn,
  });
};