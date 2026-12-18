// src/components/SearchableProductSelect.tsx
import {
  useState,
  useMemo,
  useRef,
  useEffect,
  useCallback,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Search, ChevronDown, X, Check } from "lucide-react";

export type SelectableProduct = {
  sku: string;
  name: string;
  unit?: string;
  total_stock?: number;
};

type Props = {
  products: SelectableProduct[];
  value: string;
  onChange: (sku: string) => void;
  placeholder: string;
  stockLabel: string;
  stockEmptyBadge?: string;
  highlightOutOfStock?: boolean;
  accentColor?: "indigo" | "orange";
  isEn?: boolean;
};

type MenuPosition = {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
};

export default function SearchableProductSelect({
  products,
  value,
  onChange,
  placeholder,
  stockLabel,
  stockEmptyBadge,
  highlightOutOfStock = false,
  accentColor = "indigo",
  isEn = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);

  const triggerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.sku === value) ?? null,
    [products, value]
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const hay = `[${p.sku}] ${p.sku} ${p.name} ${p.unit || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [products, query]);

  const updateMenuPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const minWidth = Math.max(rect.width, 320);
    const maxWidth = window.innerWidth - 16;
    const width = Math.min(minWidth, maxWidth);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const openUpward = spaceBelow < 240 && spaceAbove > spaceBelow;

    if (openUpward) {
      setMenuPos({
        bottom: window.innerHeight - rect.top + 4,
        left,
        width,
      });
    } else {
      setMenuPos({
        top: rect.bottom + 4,
        left,
        width,
      });
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updateMenuPosition();
    inputRef.current?.focus();

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
      setQuery("");
    };

    const handleScrollOrResize = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) {
        return;
      }
      updateMenuPosition();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen, updateMenuPosition]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    optionRefs.current[highlightedIdx]?.scrollIntoView({ block: "nearest" });
  }, [highlightedIdx, isOpen]);

  const handleSelect = (sku: string) => {
    onChange(sku);
    setQuery("");
    setIsOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredProducts.length > 0) {
        setHighlightedIdx((prev) => (prev + 1) % filteredProducts.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredProducts.length > 0) {
        setHighlightedIdx(
          (prev) =>
            (prev - 1 + filteredProducts.length) % filteredProducts.length
        );
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredProducts[highlightedIdx];
      if (target) {
        handleSelect(target.sku);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setQuery("");
    }
  };

  const isOrange = accentColor === "orange";
  const ringClass = isOrange
    ? "border-orange-500 ring-1 ring-orange-500/40"
    : "border-indigo-500 ring-1 ring-indigo-500/40";
  const iconAccentClass = isOrange
    ? "text-orange-500 dark:text-orange-400"
    : "text-indigo-500 dark:text-indigo-400";
  const selectedRowClass = isOrange
    ? "bg-orange-50 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 font-bold"
    : "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold";
  const skuBadgeClass = isOrange
    ? "text-orange-700 dark:text-orange-300"
    : "text-indigo-700 dark:text-indigo-300";

  const selectedStock = Number(selectedProduct?.total_stock ?? 0);

  return (
    <div ref={triggerRef} className="relative w-full">
      {isOpen ? (
        <div
          className={`flex items-center w-full border rounded-md bg-white dark:bg-slate-800 transition-colors ${ringClass}`}
        >
          <Search className={`w-3.5 h-3.5 ml-2 shrink-0 ${iconAccentClass}`} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              selectedProduct
                ? `[${selectedProduct.sku}] ${selectedProduct.name}`
                : isEn
                ? "Type product SKU or name..."
                : "Ketik SKU atau nama produk..."
            }
            className="w-full bg-transparent text-slate-800 dark:text-white px-2 py-1.5 text-sm font-medium outline-none placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="p-1 text-slate-400 hover:text-red-500 transition-colors"
              title={isEn ? "Clear" : "Hapus"}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setQuery("");
            }}
            className="pr-2 pl-0.5 py-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Close product dropdown"
          >
            <ChevronDown className="w-4 h-4 rotate-180 transition-transform" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setIsOpen(true);
          }}
          className="w-full flex items-center justify-between gap-2 px-2 py-1.5 text-left text-sm rounded-md hover:bg-slate-100/70 dark:hover:bg-slate-700/50 transition-colors"
        >
          <span
            className={`truncate ${
              selectedProduct
                ? "text-slate-800 dark:text-slate-100 font-medium"
                : "text-slate-400 dark:text-slate-400"
            }`}
          >
            {selectedProduct
              ? `[${selectedProduct.sku}] ${selectedProduct.name} (${stockLabel} ${selectedStock}${
                  highlightOutOfStock && selectedStock <= 0 && stockEmptyBadge
                    ? ` - ${stockEmptyBadge}`
                    : ""
                })`
              : placeholder}
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      )}

      {isOpen &&
        menuPos &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: menuPos.top,
              bottom: menuPos.bottom,
              left: menuPos.left,
              width: menuPos.width,
            }}
            className="z-[90] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span>
                {query.trim()
                  ? isEn
                    ? `Showing ${filteredProducts.length} of ${products.length} products`
                    : `Menampilkan ${filteredProducts.length} dari ${products.length} produk`
                  : isEn
                  ? `All Products (${products.length})`
                  : `Semua Produk (${products.length})`}
              </span>
              <span className="text-[10px] text-slate-400">↑↓ Enter</span>
            </div>

            <div className="max-h-64 overflow-y-auto py-1">
              {filteredProducts.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  {isEn
                    ? `No products matching "${query}"`
                    : `Tidak ada produk yang cocok dengan "${query}"`}
                </div>
              ) : (
                filteredProducts.map((p, idx) => {
                  const stk = Number(p.total_stock ?? 0);
                  const isSelected = p.sku === value;
                  const isHighlighted = idx === highlightedIdx;
                  const isOut = highlightOutOfStock && stk <= 0;

                  return (
                    <button
                      key={p.sku}
                      ref={(el) => {
                        optionRefs.current[idx] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setHighlightedIdx(idx)}
                      onClick={() => handleSelect(p.sku)}
                      className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-2 transition-colors ${
                        isSelected
                          ? selectedRowClass
                          : isHighlighted
                          ? "bg-slate-100 dark:bg-slate-700/70 text-slate-900 dark:text-white"
                          : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 shrink-0 ${skuBadgeClass}`}
                        >
                          {p.sku}
                        </span>
                        <span className="truncate">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                            isOut
                              ? "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300"
                              : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          {stockLabel} {stk.toLocaleString("id-ID")}
                          {p.unit ? ` ${p.unit}` : ""}
                          {isOut && stockEmptyBadge
                            ? ` - ${stockEmptyBadge}`
                            : ""}
                        </span>
                        {isSelected && (
                          <Check className={`w-4 h-4 ${iconAccentClass}`} />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}