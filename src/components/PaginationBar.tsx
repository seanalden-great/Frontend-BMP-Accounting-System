// src/components/PaginationBar.tsx
import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PageSlot = number | "ellipsis-left" | "ellipsis-right";

export type PaginationBarProps = {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  pageSizeOptions?: readonly number[];
  itemUnit: string;
  accent?: "blue" | "rose" | "indigo" | "orange" | "purple" | "emerald";
  isEn: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const DEFAULT_PAGE_SIZES = [10, 20, 50, 100] as const;

const getPaginationSlots = (
  currentPage: number,
  totalPages: number
): PageSlot[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-right", totalPages];
  }
  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis-left",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
};

const ACCENT_CLASSES: Record<
  NonNullable<PaginationBarProps["accent"]>,
  { activeBtn: string; focusRing: string }
> = {
  blue: {
    activeBtn: "bg-blue-600 text-white border-blue-600 shadow-sm",
    focusRing: "focus:ring-blue-500",
  },
  rose: {
    activeBtn: "bg-rose-600 text-white border-rose-600 shadow-sm",
    focusRing: "focus:ring-rose-500",
  },
  indigo: {
    activeBtn: "bg-indigo-600 text-white border-indigo-600 shadow-sm",
    focusRing: "focus:ring-indigo-500",
  },
  orange: {
    activeBtn: "bg-orange-500 text-white border-orange-500 shadow-sm",
    focusRing: "focus:ring-orange-500",
  },
  purple: {
    activeBtn: "bg-purple-500 text-white border-orange-500 shadow-sm",
    focusRing: "focus:ring-purple-500"
  },
  emerald: {
    activeBtn: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
    focusRing: "focus:ring-emerald-500",
  },
};

export default function PaginationBar({
  currentPage,
  totalItems,
  pageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  itemUnit,
  accent = "blue",
  isEn,
  onPageChange,
  onPageSizeChange,
}: PaginationBarProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalItems);

  const slots = useMemo(
    () => getPaginationSlots(safePage, totalPages),
    [safePage, totalPages]
  );

  if (totalItems === 0) return null;

  const palette = ACCENT_CLASSES[accent];

  return (
    <div className="px-4 py-3.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      {/* Info Rentang Data & Pilih Jumlah Baris */}
      <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400">
        <span>
          {isEn ? "Showing" : "Menampilkan"}{" "}
          <b className="text-slate-800 dark:text-white">
            {startIdx.toLocaleString("id-ID")}–{endIdx.toLocaleString("id-ID")}
          </b>{" "}
          {isEn ? "of" : "dari"}{" "}
          <b className="text-slate-800 dark:text-white">
            {totalItems.toLocaleString("id-ID")}
          </b>{" "}
          {itemUnit}
        </span>

        <label className="inline-flex items-center gap-1.5">
          <span>{isEn ? "Per page:" : "Per halaman:"}</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className={`border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-md px-2 py-1 text-xs font-bold outline-none focus:ring-2 ${palette.focusRing}`}
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Tombol Navigasi (Prev + Maksimal 7 Kotak + Next) */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex items-center gap-1 flex-wrap justify-center select-none"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            title={isEn ? "Previous page" : "Halaman sebelumnya"}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {slots.map((slot) => {
            if (slot === "ellipsis-left" || slot === "ellipsis-right") {
              const jumpTarget =
                slot === "ellipsis-left"
                  ? Math.max(1, safePage - 5)
                  : Math.min(totalPages, safePage + 5);
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onPageChange(jumpTarget)}
                  title={
                    isEn
                      ? `Jump to page ${jumpTarget}`
                      : `Lompat ke halaman ${jumpTarget}`
                  }
                  className="h-8 min-w-[32px] px-1.5 inline-flex items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold tracking-widest transition-colors"
                >
                  &hellip;
                </button>
              );
            }

            const isActive = slot === safePage;
            return (
              <button
                key={slot}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onPageChange(slot)}
                className={`h-8 min-w-[32px] px-2 inline-flex items-center justify-center rounded-lg border font-bold transition-colors ${
                  isActive
                    ? palette.activeBtn
                    : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                {slot}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            title={isEn ? "Next page" : "Halaman berikutnya"}
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      )}
    </div>
  );
}