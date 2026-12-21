// src/components/SearchableContactSelect.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Search, X, ChevronDown, Check } from "lucide-react";

export type ContactOption = {
  id: number;
  name: string;
};

type SearchableContactSelectProps = {
  contacts: ContactOption[];
  value: string;
  onChange: (id: string) => void;
  placeholder: string;
  searchPlaceholder?: string;
  accentColor?: "indigo" | "orange";
  isEn?: boolean;
};

type MenuPosition = {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
};

export default function SearchableContactSelect({
  contacts,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  accentColor = "indigo",
  isEn = false,
}: SearchableContactSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);

  const triggerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedContact = useMemo(
    () => contacts.find((c) => String(c.id) === String(value)) ?? null,
    [contacts, value]
  );

  const filteredContacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) => c.name.toLowerCase().includes(q));
  }, [contacts, query]);

  const updateMenuPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 240), window.innerWidth - 16);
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
    const rafId = requestAnimationFrame(() => inputRef.current?.focus());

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
      if (
        menuRef.current &&
        e.target instanceof Node &&
        menuRef.current.contains(e.target)
      ) {
        return;
      }
      updateMenuPosition();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      cancelAnimationFrame(rafId);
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

  const handleSelect = (id: number) => {
    onChange(String(id));
    setQuery("");
    setIsOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredContacts.length > 0) {
        setHighlightedIdx((prev) => (prev + 1) % filteredContacts.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredContacts.length > 0) {
        setHighlightedIdx(
          (prev) =>
            (prev - 1 + filteredContacts.length) % filteredContacts.length
        );
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredContacts[highlightedIdx];
      if (target) handleSelect(target.id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setQuery("");
    }
  };

  const isOrange = accentColor === "orange";
  const triggerOpenClass = isOrange
    ? "border-orange-500 ring-2 ring-orange-500/30"
    : "border-indigo-500 ring-2 ring-indigo-500/30";
  const triggerClosedClass = isOrange
    ? "border-slate-300 dark:border-slate-600 hover:border-orange-400"
    : "border-slate-300 dark:border-slate-600 hover:border-indigo-400";
  const searchFocusClass = isOrange
    ? "focus:ring-orange-500 focus:border-orange-500"
    : "focus:ring-indigo-500 focus:border-indigo-500";
  const accentTextClass = isOrange
    ? "text-orange-600 dark:text-orange-400"
    : "text-indigo-600 dark:text-indigo-400";
  const selectedRowClass = isOrange
    ? "bg-orange-50 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 font-bold"
    : "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold";

  return (
    <div ref={triggerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setIsOpen((prev) => !prev);
        }}
        className={`w-full flex items-center justify-between gap-2 border rounded-lg p-2.5 text-left text-sm bg-white dark:bg-slate-700 transition-colors ${
          isOpen ? triggerOpenClass : triggerClosedClass
        }`}
      >
        <span
          className={`truncate ${
            selectedContact
              ? "text-slate-800 dark:text-white font-semibold"
              : "text-slate-400 dark:text-slate-400 font-normal"
          }`}
        >
          {selectedContact ? selectedContact.name : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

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
            className="z-[95] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-2xl overflow-hidden"
          >
            {/* SEARCH BAR DI ATAS DROPDOWN */}
            <div className="p-2 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-700">
              <div className="relative">
                <Search
                  className={`w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${accentTextClass}`}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    searchPlaceholder ||
                    (isEn ? "Type name to search..." : "Ketik nama untuk mencari...")
                  }
                  className={`w-full pl-8 pr-7 py-1.5 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 ${searchFocusClass}`}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                    title={isEn ? "Clear" : "Hapus"}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="mt-1.5 px-1 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>
                  {query.trim()
                    ? isEn
                      ? `Showing ${filteredContacts.length} of ${contacts.length}`
                      : `Menampilkan ${filteredContacts.length} dari ${contacts.length}`
                    : isEn
                    ? `Total: ${contacts.length}`
                    : `Total: ${contacts.length}`}
                </span>
                <span className="text-[10px] text-slate-400">↑↓ Enter</span>
              </div>
            </div>

            {/* LIST OPSI */}
            <div className="max-h-60 overflow-y-auto py-1">
              {filteredContacts.length === 0 ? (
                <div className="px-4 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
                  {isEn
                    ? `No match for "${query}"`
                    : `Tidak ditemukan hasil untuk "${query}"`}
                </div>
              ) : (
                filteredContacts.map((contact, idx) => {
                  const isSelected = String(contact.id) === String(value);
                  const isHighlighted = idx === highlightedIdx;
                  return (
                    <button
                      key={contact.id}
                      ref={(el) => {
                        optionRefs.current[idx] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setHighlightedIdx(idx)}
                      onClick={() => handleSelect(contact.id)}
                      className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-2 transition-colors ${
                        isSelected
                          ? selectedRowClass
                          : isHighlighted
                          ? "bg-slate-100 dark:bg-slate-700/70 text-slate-900 dark:text-white"
                          : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/40"
                      }`}
                    >
                      <span className="truncate">{contact.name}</span>
                      {isSelected && (
                        <Check className={`w-4 h-4 shrink-0 ${accentTextClass}`} />
                      )}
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