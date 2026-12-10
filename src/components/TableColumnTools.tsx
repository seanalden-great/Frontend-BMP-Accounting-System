// // src/components/TableColumnTools.tsx
// import { useEffect, useRef, useState } from "react";
// import {
//   ArrowUpDown,
//   ArrowUp,
//   ArrowDown,
//   Filter,
//   Search,
//   X,
// } from "lucide-react";

// export type SortDirection = "asc" | "desc";

// export type SortConfig<K extends string = string> = {
//   key: K;
//   direction: SortDirection;
// } | null;

// export type TextColumnFilter = {
//   text: string;
//   firstLetter: string; // "" | "A".."Z" | "0-9"
// };

// export type TextColumnFiltersMap<T extends string> = Record<T, TextColumnFilter>;

// export type OpenPopoverState<T extends string> = {
//   key: T;
//   top: number;
//   left: number;
// } | null;

// export const ALPHABET_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// export function createEmptyTextFilters<T extends string>(
//   keys: readonly T[]
// ): TextColumnFiltersMap<T> {
//   const out = {} as TextColumnFiltersMap<T>;
//   for (const k of keys) {
//     out[k] = { text: "", firstLetter: "" };
//   }
//   return out;
// }

// export function matchesTextColumnFilter(
//   rawValue: string | null | undefined,
//   filter?: TextColumnFilter
// ): boolean {
//   if (!filter) return true;
//   const textQ = filter.text.trim().toLowerCase();
//   const letterQ = filter.firstLetter;
//   if (!textQ && !letterQ) return true;

//   const val = String(rawValue ?? "").trim();
//   if (textQ && !val.toLowerCase().includes(textQ)) {
//     return false;
//   }
//   if (letterQ) {
//     if (!val) return false;
//     const first = val.charAt(0).toUpperCase();
//     if (letterQ === "0-9") {
//       if (first < "0" || first > "9") return false;
//     } else if (first !== letterQ) {
//       return false;
//     }
//   }
//   return true;
// }

// export function collectFirstLetters<Row, T extends string>(
//   rows: readonly Row[],
//   keys: readonly T[],
//   extractor: (row: Row, key: T) => string
// ): Record<T, Set<string>> {
//   const map = {} as Record<T, Set<string>>;
//   for (const k of keys) {
//     map[k] = new Set<string>();
//   }
//   for (const row of rows) {
//     for (const k of keys) {
//       const val = extractor(row, k).trim();
//       if (!val) continue;
//       const first = val.charAt(0).toUpperCase();
//       if (first >= "A" && first <= "Z") {
//         map[k].add(first);
//       } else if (first >= "0" && first <= "9") {
//         map[k].add("0-9");
//       }
//     }
//   }
//   return map;
// }

// export function compareStringsId(a: string, b: string): number {
//   return a.localeCompare(b, "id", { numeric: true, sensitivity: "base" });
// }

// export function compareDateStrings(
//   a?: string | null,
//   b?: string | null
// ): number {
//   const tA = a ? new Date(a).getTime() : 0;
//   const tB = b ? new Date(b).getTime() : 0;
//   const safeA = Number.isNaN(tA) ? 0 : tA;
//   const safeB = Number.isNaN(tB) ? 0 : tB;
//   return safeA - safeB;
// }

// export function useTableColumnControls<
//   TText extends TSort,
//   TSort extends string
// >(textKeys: readonly TText[]) {
//   const [columnFilters, setColumnFilters] = useState<
//     TextColumnFiltersMap<TText>
//   >(() => createEmptyTextFilters(textKeys));
//   const [sortConfig, setSortConfig] = useState<SortConfig<TSort>>(null);
//   const [openFilterCol, setOpenFilterCol] =
//     useState<OpenPopoverState<TText>>(null);

//   const toggleSort = (key: TSort) => {
//     setSortConfig((prev) => {
//       if (!prev || prev.key !== key) return { key, direction: "asc" };
//       if (prev.direction === "asc") return { key, direction: "desc" };
//       return null;
//     });
//   };

//   const setExplicitSort = (key: TSort, direction: SortDirection) => {
//     setSortConfig((prev) =>
//       prev?.key === key && prev.direction === direction
//         ? null
//         : { key, direction }
//     );
//   };

//   const openPopover = (key: TText, buttonEl: HTMLButtonElement) => {
//     if (openFilterCol?.key === key) {
//       setOpenFilterCol(null);
//       return;
//     }
//     const rect = buttonEl.getBoundingClientRect();
//     const popoverWidth = 272;
//     const clampedLeft = Math.min(
//       Math.max(12, rect.left),
//       window.innerWidth - popoverWidth - 12
//     );
//     const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
//     setOpenFilterCol({ key, top, left: clampedLeft });
//   };

//   const updateColumnFilter = (
//     key: TText,
//     patch: Partial<TextColumnFilter>
//   ) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { ...prev[key], ...patch },
//     }));
//   };

//   const resetColumnFilter = (key: TText) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: { text: "", firstLetter: "" },
//     }));
//     setSortConfig((prev) => (prev?.key === key ? null : prev));
//   };

//   const resetAllColumnControls = () => {
//     setColumnFilters(createEmptyTextFilters(textKeys));
//     setSortConfig(null);
//     setOpenFilterCol(null);
//   };

//   const hasActiveColumnFilters = textKeys.some(
//     (k) =>
//       columnFilters[k].text.trim() !== "" ||
//       columnFilters[k].firstLetter !== ""
//   );

//   return {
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
//   };
// }

// function SortIcon<TSort extends string>({
//   colKey,
//   sortConfig,
// }: {
//   colKey: TSort;
//   sortConfig: SortConfig<TSort>;
// }) {
//   if (sortConfig?.key !== colKey) {
//     return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
//   }
//   return sortConfig.direction === "asc" ? (
//     <ArrowUp className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
//   ) : (
//     <ArrowDown className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
//   );
// }

// export function TextColumnHeader<
//   TText extends TSort,
//   TSort extends string
// >({
//   label,
//   colKey,
//   sortConfig,
//   filter,
//   isOpen,
//   onToggleSort,
//   onOpenPopover,
//   align = "left",
// }: {
//   label: string;
//   colKey: TText;
//   sortConfig: SortConfig<TSort>;
//   filter?: TextColumnFilter;
//   isOpen: boolean;
//   onToggleSort: (key: TSort) => void;
//   onOpenPopover: (key: TText, el: HTMLButtonElement) => void;
//   align?: "left" | "center";
// }) {
//   const isFilterActive = Boolean(
//     filter && (filter.text.trim() !== "" || filter.firstLetter !== "")
//   );
//   const isSorted = sortConfig?.key === colKey;

//   return (
//     <div
//       className={`flex items-center gap-1.5 select-none ${
//         align === "center" ? "justify-center" : "justify-between"
//       }`}
//     >
//       <button
//         type="button"
//         onClick={() => onToggleSort(colKey)}
//         title={`Urutkan ${label} (A-Z / Z-A)`}
//         className={`inline-flex items-center gap-1 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
//           isSorted ? "text-indigo-600 dark:text-indigo-400" : ""
//         }`}
//       >
//         <span>{label}</span>
//         <SortIcon colKey={colKey} sortConfig={sortConfig} />
//       </button>

//       <button
//         type="button"
//         onClick={(e) => onOpenPopover(colKey, e.currentTarget)}
//         title={`Filter ${label} (Nama & Alfabet)`}
//         className={`p-1 rounded transition-colors ${
//           isFilterActive || isOpen
//             ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400"
//             : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
//         }`}
//       >
//         <Filter className="w-3.5 h-3.5" />
//       </button>
//     </div>
//   );
// }

// export function NumericColumnHeader<TSort extends string>({
//   label,
//   colKey,
//   sortConfig,
//   onToggleSort,
//   align = "right",
// }: {
//   label: string;
//   colKey: TSort;
//   sortConfig: SortConfig<TSort>;
//   onToggleSort: (key: TSort) => void;
//   align?: "left" | "center" | "right";
// }) {
//   const isSorted = sortConfig?.key === colKey;
//   const alignClass =
//     align === "right"
//       ? "justify-end"
//       : align === "center"
//       ? "justify-center"
//       : "justify-start";

//   return (
//     <button
//       type="button"
//       onClick={() => onToggleSort(colKey)}
//       title={`Urutkan ${label} (Ascending / Descending)`}
//       className={`w-full inline-flex items-center gap-1 font-semibold select-none hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${alignClass} ${
//         isSorted ? "text-indigo-600 dark:text-indigo-400" : ""
//       }`}
//     >
//       <span>{label}</span>
//       <SortIcon colKey={colKey} sortConfig={sortConfig} />
//     </button>
//   );
// }

// export function ColumnFilterPopover<
//   TText extends TSort,
//   TSort extends string
// >({
//   openFilterCol,
//   columnLabels,
//   columnFilters,
//   availableLetters,
//   sortConfig,
//   onClose,
//   onExplicitSort,
//   onUpdateFilter,
//   onResetColumn,
// }: {
//   openFilterCol: OpenPopoverState<TText>;
//   columnLabels: Record<TText, string>;
//   columnFilters: TextColumnFiltersMap<TText>;
//   availableLetters: Record<TText, Set<string>>;
//   sortConfig: SortConfig<TSort>;
//   onClose: () => void;
//   onExplicitSort: (key: TSort, direction: SortDirection) => void;
//   onUpdateFilter: (key: TText, patch: Partial<TextColumnFilter>) => void;
//   onResetColumn: (key: TText) => void;
// }) {
//   const popoverRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     if (!openFilterCol) return;

//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         popoverRef.current &&
//         !popoverRef.current.contains(e.target as Node)
//       ) {
//         onClose();
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     window.addEventListener("resize", onClose);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       window.removeEventListener("resize", onClose);
//     };
//   }, [openFilterCol, onClose]);

//   if (!openFilterCol) return null;

//   const activeKey = openFilterCol.key;
//   const activeFilter = columnFilters[activeKey];
//   const lettersSet = availableLetters[activeKey];

//   return (
//     <div
//       ref={popoverRef}
//       style={{ top: openFilterCol.top, left: openFilterCol.left }}
//       className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3 print:hidden"
//     >
//       <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
//         <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
//           Filter {columnLabels[activeKey]}
//         </span>
//         <button
//           type="button"
//           onClick={onClose}
//           className="text-slate-400 hover:text-red-500 p-0.5 rounded"
//         >
//           <X className="w-3.5 h-3.5" />
//         </button>
//       </div>

//       {/* 1. Sortir Alfabet */}
//       <div>
//         <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//           Urutkan Alfabet
//         </p>
//         <div className="grid grid-cols-2 gap-1.5">
//           <button
//             type="button"
//             onClick={() => onExplicitSort(activeKey, "asc")}
//             className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//               sortConfig?.key === activeKey && sortConfig.direction === "asc"
//                 ? "bg-indigo-600 text-white border-indigo-600"
//                 : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//             }`}
//           >
//             <ArrowUp className="w-3 h-3" /> A → Z (Asc)
//           </button>
//           <button
//             type="button"
//             onClick={() => onExplicitSort(activeKey, "desc")}
//             className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
//               sortConfig?.key === activeKey && sortConfig.direction === "desc"
//                 ? "bg-indigo-600 text-white border-indigo-600"
//                 : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
//             }`}
//           >
//             <ArrowDown className="w-3 h-3" /> Z → A (Desc)
//           </button>
//         </div>
//       </div>

//       {/* 2. Filter Kata / Nama (Real-time 0ms) */}
//       <div>
//         <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
//           Filter Kata / Nama
//         </p>
//         <div className="relative">
//           <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
//           <input
//             type="text"
//             autoFocus
//             value={activeFilter.text}
//             onChange={(e) =>
//               onUpdateFilter(activeKey, { text: e.target.value })
//             }
//             placeholder={`Cari ${columnLabels[activeKey].toLowerCase()}...`}
//             className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
//           />
//           {activeFilter.text && (
//             <button
//               type="button"
//               onClick={() => onUpdateFilter(activeKey, { text: "" })}
//               className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
//             >
//               <X className="w-3 h-3" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* 3. Filter Huruf Pertama */}
//       <div>
//         <div className="flex items-center justify-between mb-1.5">
//           <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
//             Huruf Pertama
//           </p>
//           {activeFilter.firstLetter && (
//             <button
//               type="button"
//               onClick={() => onUpdateFilter(activeKey, { firstLetter: "" })}
//               className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
//             >
//               Semua
//             </button>
//           )}
//         </div>
//         <div className="grid grid-cols-7 gap-1">
//           {[...ALPHABET_CHARS, "0-9"].map((letter) => {
//             const isSelected = activeFilter.firstLetter === letter;
//             const hasMatch = lettersSet?.has(letter) ?? false;

//             return (
//               <button
//                 key={letter}
//                 type="button"
//                 onClick={() =>
//                   onUpdateFilter(activeKey, {
//                     firstLetter: isSelected ? "" : letter,
//                   })
//                 }
//                 className={`h-6 rounded text-[10px] font-bold transition-colors ${
//                   letter === "0-9" ? "col-span-2" : ""
//                 } ${
//                   isSelected
//                     ? "bg-indigo-600 text-white shadow-sm"
//                     : hasMatch
//                     ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/40"
//                     : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
//                 }`}
//               >
//                 {letter}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
//         <button
//           type="button"
//           onClick={() => onResetColumn(activeKey)}
//           className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
//         >
//           Reset Kolom
//         </button>
//         <button
//           type="button"
//           onClick={onClose}
//           className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
//         >
//           Selesai
//         </button>
//       </div>
//     </div>
//   );
// }

// src/components/TableColumnTools.tsx
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Filter,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export type SortDirection = "asc" | "desc";

export type SortConfig<K extends string = string> = {
  key: K;
  direction: SortDirection;
} | null;

export type TextColumnFilter = {
  text: string;
  firstLetter: string; // "" | "A".."Z" | "0-9"
};

export type TextColumnFiltersMap<T extends string> = Record<T, TextColumnFilter>;

export type OpenPopoverState<T extends string> = {
  key: T;
  top: number;
  left: number;
} | null;

export const ALPHABET_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function createEmptyTextFilters<T extends string>(
  keys: readonly T[]
): TextColumnFiltersMap<T> {
  const out = {} as TextColumnFiltersMap<T>;
  for (const k of keys) {
    out[k] = { text: "", firstLetter: "" };
  }
  return out;
}

export function matchesTextColumnFilter(
  rawValue: string | null | undefined,
  filter?: TextColumnFilter
): boolean {
  if (!filter) return true;
  const textQ = filter.text.trim().toLowerCase();
  const letterQ = filter.firstLetter;
  if (!textQ && !letterQ) return true;

  const val = String(rawValue ?? "").trim();
  if (textQ && !val.toLowerCase().includes(textQ)) {
    return false;
  }
  if (letterQ) {
    if (!val) return false;
    const first = val.charAt(0).toUpperCase();
    if (letterQ === "0-9") {
      if (first < "0" || first > "9") return false;
    } else if (first !== letterQ) {
      return false;
    }
  }
  return true;
}

export function collectFirstLetters<Row, T extends string>(
  rows: readonly Row[],
  keys: readonly T[],
  extractor: (row: Row, key: T) => string
): Record<T, Set<string>> {
  const map = {} as Record<T, Set<string>>;
  for (const k of keys) {
    map[k] = new Set<string>();
  }
  for (const row of rows) {
    for (const k of keys) {
      const val = extractor(row, k).trim();
      if (!val) continue;
      const first = val.charAt(0).toUpperCase();
      if (first >= "A" && first <= "Z") {
        map[k].add(first);
      } else if (first >= "0" && first <= "9") {
        map[k].add("0-9");
      }
    }
  }
  return map;
}

export function compareStringsId(a: string, b: string): number {
  return a.localeCompare(b, "id", { numeric: true, sensitivity: "base" });
}

export function compareDateStrings(
  a?: string | null,
  b?: string | null
): number {
  const tA = a ? new Date(a).getTime() : 0;
  const tB = b ? new Date(b).getTime() : 0;
  const safeA = Number.isNaN(tA) ? 0 : tA;
  const safeB = Number.isNaN(tB) ? 0 : tB;
  return safeA - safeB;
}

export function useTableColumnControls<
  TText extends TSort,
  TSort extends string
>(textKeys: readonly TText[]) {
  const [columnFilters, setColumnFilters] = useState<
    TextColumnFiltersMap<TText>
  >(() => createEmptyTextFilters(textKeys));
  const [sortConfig, setSortConfig] = useState<SortConfig<TSort>>(null);
  const [openFilterCol, setOpenFilterCol] =
    useState<OpenPopoverState<TText>>(null);

  const toggleSort = (key: TSort) => {
    setSortConfig((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return null;
    });
  };

  const setExplicitSort = (key: TSort, direction: SortDirection) => {
    setSortConfig((prev) =>
      prev?.key === key && prev.direction === direction
        ? null
        : { key, direction }
    );
  };

  const openPopover = (key: TText, buttonEl: HTMLButtonElement) => {
    if (openFilterCol?.key === key) {
      setOpenFilterCol(null);
      return;
    }
    const rect = buttonEl.getBoundingClientRect();
    const popoverWidth = 272;
    const clampedLeft = Math.min(
      Math.max(12, rect.left),
      window.innerWidth - popoverWidth - 12
    );
    const top = Math.min(rect.bottom + 6, window.innerHeight - 320);
    setOpenFilterCol({ key, top, left: clampedLeft });
  };

  const updateColumnFilter = (
    key: TText,
    patch: Partial<TextColumnFilter>
  ) => {
    setColumnFilters((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }));
  };

  const resetColumnFilter = (key: TText) => {
    setColumnFilters((prev) => ({
      ...prev,
      [key]: { text: "", firstLetter: "" },
    }));
    setSortConfig((prev) => (prev?.key === key ? null : prev));
  };

  const resetAllColumnControls = () => {
    setColumnFilters(createEmptyTextFilters(textKeys));
    setSortConfig(null);
    setOpenFilterCol(null);
  };

  const hasActiveColumnFilters = textKeys.some(
    (k) =>
      columnFilters[k].text.trim() !== "" ||
      columnFilters[k].firstLetter !== ""
  );

  return {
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
  };
}

function SortIcon<TSort extends string>({
  colKey,
  sortConfig,
}: {
  colKey: TSort;
  sortConfig: SortConfig<TSort>;
}) {
  if (sortConfig?.key !== colKey) {
    return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
  }
  return sortConfig.direction === "asc" ? (
    <ArrowUp className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
  ) : (
    <ArrowDown className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
  );
}

export function TextColumnHeader<
  TText extends TSort,
  TSort extends string
>({
  label,
  colKey,
  sortConfig,
  filter,
  isOpen,
  onToggleSort,
  onOpenPopover,
  align = "left",
}: {
  label: string;
  colKey: TText;
  sortConfig: SortConfig<TSort>;
  filter?: TextColumnFilter;
  isOpen: boolean;
  onToggleSort: (key: TSort) => void;
  onOpenPopover: (key: TText, el: HTMLButtonElement) => void;
  align?: "left" | "center";
}) {
  const { t } = useLanguage();
  const isFilterActive = Boolean(
    filter && (filter.text.trim() !== "" || filter.firstLetter !== "")
  );
  const isSorted = sortConfig?.key === colKey;

  return (
    <div
      className={`flex items-center gap-1.5 select-none ${
        align === "center" ? "justify-center" : "justify-between"
      }`}
    >
      <button
        type="button"
        onClick={() => onToggleSort(colKey)}
        title={t("table.sortTextTooltip", { label })}
        className={`inline-flex items-center gap-1 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
          isSorted ? "text-indigo-600 dark:text-indigo-400" : ""
        }`}
      >
        <span>{label}</span>
        <SortIcon colKey={colKey} sortConfig={sortConfig} />
      </button>

      <button
        type="button"
        onClick={(e) => onOpenPopover(colKey, e.currentTarget)}
        title={t("table.filterTextTooltip", { label })}
        className={`p-1 rounded transition-colors ${
          isFilterActive || isOpen
            ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400"
            : "text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-200"
        }`}
      >
        <Filter className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function NumericColumnHeader<TSort extends string>({
  label,
  colKey,
  sortConfig,
  onToggleSort,
  align = "right",
}: {
  label: string;
  colKey: TSort;
  sortConfig: SortConfig<TSort>;
  onToggleSort: (key: TSort) => void;
  align?: "left" | "center" | "right";
}) {
  const { t } = useLanguage();
  const isSorted = sortConfig?.key === colKey;
  const alignClass =
    align === "right"
      ? "justify-end"
      : align === "center"
      ? "justify-center"
      : "justify-start";

  return (
    <button
      type="button"
      onClick={() => onToggleSort(colKey)}
      title={t("table.sortNumTooltip", { label })}
      className={`w-full inline-flex items-center gap-1 font-semibold select-none hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${alignClass} ${
        isSorted ? "text-indigo-600 dark:text-indigo-400" : ""
      }`}
    >
      <span>{label}</span>
      <SortIcon colKey={colKey} sortConfig={sortConfig} />
    </button>
  );
}

export function ColumnFilterPopover<
  TText extends TSort,
  TSort extends string
>({
  openFilterCol,
  columnLabels,
  columnFilters,
  availableLetters,
  sortConfig,
  onClose,
  onExplicitSort,
  onUpdateFilter,
  onResetColumn,
}: {
  openFilterCol: OpenPopoverState<TText>;
  columnLabels: Record<TText, string>;
  columnFilters: TextColumnFiltersMap<TText>;
  availableLetters: Record<TText, Set<string>>;
  sortConfig: SortConfig<TSort>;
  onClose: () => void;
  onExplicitSort: (key: TSort, direction: SortDirection) => void;
  onUpdateFilter: (key: TText, patch: Partial<TextColumnFilter>) => void;
  onResetColumn: (key: TText) => void;
}) {
  const { t } = useLanguage();
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openFilterCol) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", onClose);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", onClose);
    };
  }, [openFilterCol, onClose]);

  if (!openFilterCol) return null;

  const activeKey = openFilterCol.key;
  const activeFilter = columnFilters[activeKey];
  const lettersSet = availableLetters[activeKey];

  return (
    <div
      ref={popoverRef}
      style={{ top: openFilterCol.top, left: openFilterCol.left }}
      className="fixed z-50 w-[272px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-3.5 space-y-3 print:hidden"
    >
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
          {t("table.filterPrefix")} {columnLabels[activeKey]}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-red-500 p-0.5 rounded"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 1. Sortir Alfabet */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
          {t("table.sortAlphabet")}
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onExplicitSort(activeKey, "asc")}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
              sortConfig?.key === activeKey && sortConfig.direction === "asc"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
            }`}
          >
            <ArrowUp className="w-3 h-3" /> A → Z (Asc)
          </button>
          <button
            type="button"
            onClick={() => onExplicitSort(activeKey, "desc")}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border flex items-center justify-center gap-1 transition-colors ${
              sortConfig?.key === activeKey && sortConfig.direction === "desc"
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600"
            }`}
          >
            <ArrowDown className="w-3 h-3" /> Z → A (Desc)
          </button>
        </div>
      </div>

      {/* 2. Filter Kata / Nama */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
          {t("table.filterWord")}
        </p>
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            autoFocus
            value={activeFilter.text}
            onChange={(e) =>
              onUpdateFilter(activeKey, { text: e.target.value })
            }
            placeholder={t("table.searchColPlaceholder", {
              col: columnLabels[activeKey].toLowerCase(),
            })}
            className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {activeFilter.text && (
            <button
              type="button"
              onClick={() => onUpdateFilter(activeKey, { text: "" })}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* 3. Filter Huruf Pertama */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {t("table.firstLetter")}
          </p>
          {activeFilter.firstLetter && (
            <button
              type="button"
              onClick={() => onUpdateFilter(activeKey, { firstLetter: "" })}
              className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {t("table.all")}
            </button>
          )}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {[...ALPHABET_CHARS, "0-9"].map((letter) => {
            const isSelected = activeFilter.firstLetter === letter;
            const hasMatch = lettersSet?.has(letter) ?? false;

            return (
              <button
                key={letter}
                type="button"
                onClick={() =>
                  onUpdateFilter(activeKey, {
                    firstLetter: isSelected ? "" : letter,
                  })
                }
                className={`h-6 rounded text-[10px] font-bold transition-colors ${
                  letter === "0-9" ? "col-span-2" : ""
                } ${
                  isSelected
                    ? "bg-indigo-600 text-white shadow-sm"
                    : hasMatch
                    ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/40"
                    : "bg-slate-50 dark:bg-slate-800/60 text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700/60"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
        <button
          type="button"
          onClick={() => onResetColumn(activeKey)}
          className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors"
        >
          {t("table.resetCol")}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-500 transition-colors"
        >
          {t("table.done")}
        </button>
      </div>
    </div>
  );
}