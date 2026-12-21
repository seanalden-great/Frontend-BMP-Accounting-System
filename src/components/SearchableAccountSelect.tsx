// src/components/SearchableAccountSelect.tsx
import {
    useEffect,
    useState,
    useCallback,
    useMemo,
    useRef,
    type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Search, ChevronDown, X, Check } from "lucide-react";

export type AccountSelectOption = {
    code: string;
    name: string;
};

type SearchableAccountSelectProps = {
    accounts: AccountSelectOption[];
    value: string;
    onChange: (code: string) => void;
    placeholder: string;
    accentColor?: "orange" | "emerald" | "rose" | "purple";
    compact?: boolean;
    isEn?: boolean;
};

type MenuPosition = {
    top?: number;
    bottom?: number;
    left: number;
    width: number;
};

export default function SearchableAccountSelect({
    accounts,
    value,
    onChange,
    placeholder,
    accentColor = "orange",
    compact = false,
    isEn = false,
}: SearchableAccountSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [highlightedIdx, setHighlightedIdx] = useState(0);
    const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);

    const triggerRef = useRef<HTMLDivElement | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const selectedAccount = useMemo(
        () => accounts.find((a) => a.code === value) ?? null,
        [accounts, value]
    );

    const filteredAccounts = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return accounts;
        return accounts.filter((a) =>
            `[${a.code}] ${a.code}${a.name}`.toLowerCase().includes(q)
        );
    }, [accounts, query]);

    const updateMenuPosition = useCallback(() => {
        const el = triggerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const width = Math.min(Math.max(rect.width, 280), window.innerWidth - 16);
        const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        const openUpward = spaceBelow < 220 && spaceAbove > spaceBelow;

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

    const handleSelect = (code: string) => {
        onChange(code);
        setQuery("");
        setIsOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            if (filteredAccounts.length > 0) {
                setHighlightedIdx((prev) => (prev + 1) % filteredAccounts.length);
            }
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (filteredAccounts.length > 0) {
                setHighlightedIdx(
                    (prev) =>
                        (prev - 1 + filteredAccounts.length) % filteredAccounts.length
                );
            }
        } else if (e.key === "Enter") {
            e.preventDefault();
            const target = filteredAccounts[highlightedIdx];
            if (target) {
                handleSelect(target.code);
            }
        } else if (e.key === "Escape") {
            e.preventDefault();
            setIsOpen(false);
            setQuery("");
        }
    };

    const openBorderClass =
        accentColor === "emerald"
            ? "border-emerald-500 ring-2 ring-emerald-500/30"
            : accentColor === "rose"
                ? "border-rose-500 ring-2 ring-rose-500/30"
                : accentColor === "purple"
                    ? "border-purple-500 ring-2 ring-purple-500/30"
                    : "border-orange-500 ring-2 ring-orange-500/30";

    const closedBorderClass =
        accentColor === "emerald"
            ? "border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-400"
            : accentColor === "rose"
                ? "border-rose-200 dark:border-rose-800/60 hover:border-rose-400"
                : accentColor === "purple"
                    ? "border-purple-200 dark:border-purple-800/60 hover:border-purple-400"
                    : "border-orange-200 dark:border-orange-800/50 hover:border-orange-400";

    const accentTextClass =
        accentColor === "emerald"
            ? "text-emerald-600 dark:text-emerald-400"
            : accentColor === "rose"
                ? "text-rose-600 dark:text-rose-400"
                : accentColor === "purple"
                    ? "text-purple-600 dark:text-purple-400"
                    : "text-orange-600 dark:text-orange-400";

    const selectedRowClass =
        accentColor === "emerald"
            ? "bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold"
            : accentColor === "rose"
                ? "bg-rose-50 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 font-bold"
                : accentColor === "purple"
                    ? "bg-purple-50 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 font-bold"
                    : "bg-orange-50 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 font-bold";

    const padY = compact ? "py-1.5" : "py-2.5";
    const textSize = compact ? "text-xs" : "text-sm";

    return (
        <div ref={triggerRef} className="relative w-full">
            {isOpen ? (
                <div
                    className={`flex items-center w-full border rounded-lg bg-white dark:bg-slate-700 transition-colors ${openBorderClass}`} > <Search className={`w-3.5 h-3.5 ml-2.5 shrink-0 pointer-events-none ${accentTextClass}`}
                    />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            selectedAccount
                                ? `[${selectedAccount.code}]${selectedAccount.name}`
                                : isEn
                                    ? "Type account code or name..."
                                    : "Ketik kode atau nama akun..."
                        }
                        className={`w-full bg-transparent text-slate-800 dark:text-white px-2 ${padY}${textSize} font-semibold outline-none placeholder:text-slate-400`}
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
                        className={`pr-2.5 pl-1 ${padY} text-slate-400 hover:text-slate-600 dark:hover:text-slate-200`}
                        aria-label="Close account dropdown"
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
                    className={`w-full flex items-center justify-between gap-2 border rounded-lg px-2.5 ${padY} text-left${textSize} bg-white dark:bg-slate-700 transition-colors ${closedBorderClass}`} > <span className={`truncate ${selectedAccount
                            ? "text-slate-800 dark:text-white font-semibold"
                            : "text-slate-400 dark:text-slate-400 font-normal"
                            }`}
                    >
                        {selectedAccount
                            ? `[${selectedAccount.code}]${selectedAccount.name}`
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
                        className="z-[95] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl shadow-2xl overflow-hidden"
                    >
                        <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            <span>
                                {query.trim()
                                    ? isEn
                                        ? `Showing ${filteredAccounts.length} of${accounts.length} accounts`
                                        : `Menampilkan ${filteredAccounts.length} dari${accounts.length} akun`
                                    : isEn
                                        ? `All Accounts (${accounts.length})`
                                        : `Semua Akun (${accounts.length})`}
                            </span>
                            <span className="text-[10px] text-slate-400">↑↓ Enter</span>
                        </div>

                        <div className="max-h-60 overflow-y-auto py-1">
                            {filteredAccounts.length === 0 ? (
                                <div className="px-4 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
                                    {isEn
                                        ? `No accounts matching "${query}"`
                                        : `Tidak ada akun yang cocok dengan "${query}"`}
                                </div>
                            ) : (
                                filteredAccounts.map((acc, idx) => {
                                    const isSelected = acc.code === value;
                                    const isHighlighted = idx === highlightedIdx;
                                    return (
                                        <button
                                            key={acc.code}
                                            ref={(el) => {
                                                optionRefs.current[idx] = el;
                                            }}
                                            type="button"
                                            onMouseEnter={() => setHighlightedIdx(idx)}
                                            onClick={() => handleSelect(acc.code)}
                                            className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-2 transition-colors ${isSelected
                                                ? selectedRowClass
                                                : isHighlighted
                                                    ? "bg-slate-100 dark:bg-slate-700/70 text-slate-900 dark:text-white"
                                                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/40"
                                                }`}
                                        >
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span
                                                    className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 shrink-0 ${accentTextClass}`}
                                                >
                                                    {acc.code}
                                                </span>
                                                <span className="truncate">{acc.name}</span>
                                            </div>
                                            {isSelected && (
                                                <Check className={`w-4 h-4 shrink-0 ${accentTextClass}`} /> )} </button> ); }) )} </div> </div>, document.body )} </div> ); } ```  ---  ### 6. Komponen Baru: `src/components/ReimbursementExpenseModal.tsx`  Modal input Reimbursement **multi-judul (beberapa bagian)** dan **multi-item** dalam sekali simpan, mendukung PPN/PPh (`Rp` / `\%`), pemilihan akun pajak, dan tombol **Simpan & Cetak KBD**.  ```tsx // src/components/ReimbursementExpenseModal.tsx import { useState, useMemo, type FormEvent } from "react"; import { X, Plus, Trash2, Layers, Save, Printer, FolderPlus, AlertCircle, } from "lucide-react"; import api, { extractApiError } from "../lib/api"; import SearchableAccountSelect, { type AccountSelectOption, } from "./SearchableAccountSelect";  type TaxMode = "nominal" \vert{} "percent";  type ReimbItemDraft = { id: string; date: string; account_code: string; description: string; amount: number; ppn_amount: number; ppn_mode: TaxMode; ppn_percent: string; ppn_account_code: string; pph_amount: number; pph_mode: TaxMode; pph_percent: string; pph_account_code: string; pph_account_manual: boolean; };  type ReimbSectionDraft = { id: string; title: string; items: ReimbItemDraft[]; };  type Props = { expenseAccounts: AccountSelectOption[]; ppnAccounts: AccountSelectOption[]; pphAccounts: AccountSelectOption[]; existingKbdList: string[]; canCreateCoa: boolean; isEn: boolean; onOpenQuickCoa: () => void; onClose: () => void; onSaved: (kbdNo: string, shouldPrint: boolean, message: string) => void; };  const todayStr = () => new Date().toISOString().split("T")[0]; const formatRp = (val: number) => `Rp ${Math.round(val).toLocaleString("id-ID")}`;

const formatPercentStr = (val: number): string => {
    if (!Number.isFinite(val) || val <= 0) return "";
    const rounded = Math.round(val * 100) / 100;
    return rounded > 0 ? String(rounded) : "";
};

const suggestPpnCode = (ppnAccounts: AccountSelectOption[]): string => {
    if (ppnAccounts.length === 0) return "";
    const masukan = ppnAccounts.find((a) =>
        a.name.toLowerCase().includes("ppn masukan")
    );
    return masukan?.code ?? ppnAccounts[0].code;
};

const suggestPphCode = (
    pphAccounts: AccountSelectOption[],
    expenseAccountCode: string,
    description: string
): string => {
    if (pphAccounts.length === 0) return "";
    const descLower = description.toLowerCase();
    const expCode = expenseAccountCode.trim();

    let preferredCodes: string[];
    if (
        ["721", "722", "723", "725"].includes(expCode) ||
        descLower.includes("komisi") ||
        descLower.includes("gaji") ||
        descLower.includes("lembur") ||
        descLower.includes("pph 21")
    ) {
        preferredCodes = ["321", "323"];
    } else if (
        ["741", "742"].includes(expCode) ||
        descLower.includes("sewa") ||
        descLower.includes("4(2)") ||
        descLower.includes("4 (2)")
    ) {
        preferredCodes = ["326", "323"];
    } else {
        preferredCodes = ["323", "321"];
    }

    for (const pref of preferredCodes) {
        const found = pphAccounts.find((a) => a.code === pref);
        if (found) return found.code;
    }
    return pphAccounts[0].code;
};

const uid = (prefix: string) =>
    `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;  const createEmptyItem = (defaultDate: string): ReimbItemDraft => ({ id: uid("item"), date: defaultDate, account_code: "", description: "", amount: 0, ppn_amount: 0, ppn_mode: "nominal", ppn_percent: "", ppn_account_code: "", pph_amount: 0, pph_mode: "nominal", pph_percent: "", pph_account_code: "", pph_account_manual: false, });  const createEmptySection = (defaultDate: string): ReimbSectionDraft => ({ id: uid("sec"), title: "", items: [createEmptyItem(defaultDate)], });  const calcItemNet = (item: ReimbItemDraft): number => Math.max(0, item.amount + item.ppn_amount - item.pph_amount);  export default function ReimbursementExpenseModal({ expenseAccounts, ppnAccounts, pphAccounts, existingKbdList, canCreateCoa, isEn, onOpenQuickCoa, onClose, onSaved, }: Props) { const [docDate, setDocDate] = useState(todayStr()); const [kbdNo, setKbdNo] = useState(""); const [refNo, setRefNo] = useState(""); const [sections, setSections] = useState<ReimbSectionDraft[]>(() => [ createEmptySection(todayStr()), ]); const [submitting, setSubmitting] = useState(false); const [submitAction, setSubmitAction] = useState<"save" \vert{} "print">("save"); const [errorMsg, setErrorMsg] = useState("");  const summary = useMemo(() => { let totalItems = 0; let grandTotal = 0; for (const sec of sections) { totalItems += sec.items.length; for (const it of sec.items) { grandTotal += calcItemNet(it); } } return { sectionCount: sections.length, totalItems, grandTotal }; }, [sections]);  const addSection = () => { setSections((prev) => [...prev, createEmptySection(docDate)]); };  const removeSection = (secId: string) => { setSections((prev) => prev.length <= 1 ? prev : prev.filter((s) => s.id !== secId) ); };  const updateSectionTitle = (secId: string, title: string) => { setSections((prev) => prev.map((s) => (s.id === secId ? { ...s, title } : s)) ); };  const addItemToSection = (secId: string) => { setSections((prev) => prev.map((s) => s.id === secId ? { ...s, items: [...s.items, createEmptyItem(docDate)] } : s ) ); };  const removeItemFromSection = (secId: string, itemId: string) => { setSections((prev) => prev.map((s) => { if (s.id !== secId \vert{}\vert{} s.items.length <= 1) return s; return { ...s, items: s.items.filter((i) => i.id !== itemId) }; }) ); };  const mutateItem = ( secId: string, itemId: string, updater: (item: ReimbItemDraft) => ReimbItemDraft ) => { setSections((prev) => prev.map((s) => { if (s.id !== secId) return s; return { ...s, items: s.items.map((it) => (it.id === itemId ? updater(it) : it)), }; }) ); };  const handleItemAmountChange = ( secId: string, itemId: string, rawVal: string ) => { const nextAmt = Math.max(0, Number(rawVal) \vert{}\vert{} 0); mutateItem(secId, itemId, (it) => { let nextPpn = it.ppn_amount; let nextPpnPct = it.ppn_percent; if (it.ppn_mode === "percent") { const pct = Math.max(0, parseFloat(it.ppn_percent) \vert{}\vert{} 0); nextPpn = nextAmt > 0 && pct > 0 ? Math.round((nextAmt * pct) / 100) : 0; } else { nextPpnPct = nextAmt > 0 && it.ppn_amount > 0 ? formatPercentStr((it.ppn_amount / nextAmt) * 100) : ""; }  let nextPph = it.pph_amount; let nextPphPct = it.pph_percent; if (it.pph_mode === "percent") { const pct = Math.max(0, parseFloat(it.pph_percent) \vert{}\vert{} 0); nextPph = nextAmt > 0 && pct > 0 ? Math.round((nextAmt * pct) / 100) : 0; } else { nextPphPct = nextAmt > 0 && it.pph_amount > 0 ? formatPercentStr((it.pph_amount / nextAmt) * 100) : ""; }  return { ...it, amount: nextAmt, ppn_amount: nextPpn, ppn_percent: nextPpnPct, ppn_account_code: nextPpn > 0 ? it.ppn_account_code \vert{}\vert{} suggestPpnCode(ppnAccounts) : it.ppn_account_code, pph_amount: nextPph, pph_percent: nextPphPct, pph_account_code: nextPph > 0 ? it.pph_account_code \vert{}\vert{} suggestPphCode(pphAccounts, it.account_code, it.description) : it.pph_account_code, }; }); };  const handleItemPpnChange = ( secId: string, itemId: string, rawVal: string ) => { mutateItem(secId, itemId, (it) => { if (it.ppn_mode === "nominal") { const nextPpn = Math.max(0, Number(rawVal) \vert{}\vert{} 0); return { ...it, ppn_amount: nextPpn, ppn_percent: it.amount > 0 && nextPpn > 0 ? formatPercentStr((nextPpn / it.amount) * 100) : "", ppn_account_code: nextPpn > 0 ? it.ppn_account_code \vert{}\vert{} suggestPpnCode(ppnAccounts) : it.ppn_account_code, }; }  if (rawVal === "") { return { ...it, ppn_percent: "", ppn_amount: 0 }; } const parsed = parseFloat(rawVal); if (Number.isNaN(parsed) \vert{}\vert{} parsed < 0) return it; const clamped = Math.min(100, parsed); const nextPpn = it.amount > 0 && clamped > 0 ? Math.round((it.amount * clamped) / 100) : 0; return { ...it, ppn_percent: parsed > 100 ? "100" : rawVal, ppn_amount: nextPpn, ppn_account_code: nextPpn > 0 ? it.ppn_account_code \vert{}\vert{} suggestPpnCode(ppnAccounts) : it.ppn_account_code, }; }); };  const handleItemPphChange = ( secId: string, itemId: string, rawVal: string ) => { mutateItem(secId, itemId, (it) => { if (it.pph_mode === "nominal") { const nextPph = Math.max(0, Number(rawVal) \vert{}\vert{} 0); return { ...it, pph_amount: nextPph, pph_percent: it.amount > 0 && nextPph > 0 ? formatPercentStr((nextPph / it.amount) * 100) : "", pph_account_code: nextPph > 0 ? it.pph_account_code \vert{}\vert{} suggestPphCode(pphAccounts, it.account_code, it.description) : it.pph_account_code, }; }  if (rawVal === "") { return { ...it, pph_percent: "", pph_amount: 0 }; } const parsed = parseFloat(rawVal); if (Number.isNaN(parsed) \vert{}\vert{} parsed < 0) return it; const clamped = Math.min(100, parsed); const nextPph = it.amount > 0 && clamped > 0 ? Math.round((it.amount * clamped) / 100) : 0; return { ...it, pph_percent: parsed > 100 ? "100" : rawVal, pph_amount: nextPph, pph_account_code: nextPph > 0 ? it.pph_account_code \vert{}\vert{} suggestPphCode(pphAccounts, it.account_code, it.description) : it.pph_account_code, }; }); };  const handleSubmit = async (e: FormEvent, shouldPrint: boolean) => { e.preventDefault(); setErrorMsg("");  for (let sIdx = 0; sIdx < sections.length; sIdx++) { const sec = sections[sIdx]; const secLetter = String.fromCharCode(65 + (sIdx \% 26)); if (!sec.title.trim()) { setErrorMsg( isEn ? `Section ${secLetter} title is required.`
                        : `Judul Bagian ${secLetter} wajib diisi.`
                );
                return;
            }
            if (sec.items.length === 0) {
                setErrorMsg(
                    isEn
                        ? `Section "${sec.title}" must have at least 1 item.`
                        : `Bagian "${sec.title}" minimal harus memiliki 1 pengeluaran.`
                );
                return;
            }

            for (let iIdx = 0; iIdx < sec.items.length; iIdx++) {
                const it = sec.items[iIdx];
                if (!it.account_code) {
                    setErrorMsg(
                        isEn
                            ? `Select Expense Account (Debit) on Section "${sec.title}" item #${iIdx + 1}.`
                            : `Pilih Akun Biaya (Debit) pada Bagian "${sec.title}" baris #${iIdx + 1}.`
                    );
                    return;
                }
                if (!it.description.trim()) {
                    setErrorMsg(
                        isEn
                            ? `Enter description on Section "${sec.title}" item #${iIdx + 1}.`
                            : `Isi keterangan/uraian pada Bagian "${sec.title}" baris #${iIdx + 1}.`
                    );
                    return;
                }
                if (it.amount <= 0) {
                    setErrorMsg(
                        isEn
                            ? `Amount must be greater than 0 on Section "${sec.title}" item #${iIdx + 1}.`
                            : `Nominal DPP harus lebih dari 0 pada Bagian "${sec.title}" baris #${iIdx + 1}.`
                    );
                    return;
                }
                if (it.amount + it.ppn_amount - it.pph_amount < 0) {
                    setErrorMsg(
                        isEn
                            ? `PPh exceeds Base + PPN on Section "${sec.title}" item #${iIdx + 1}.`
                            : `Potongan PPh melebihi DPP + PPN pada Bagian "${sec.title}" baris #${iIdx + 1}.`
                    );
                    return;
                }
            }
        }

        setSubmitAction(shouldPrint ? "print" : "save");
        setSubmitting(true);

        try {
            const payload = {
                date: docDate,
                kbd_no: kbdNo.trim() || null,
                reference_no: refNo.trim() || null,
                sections: sections.map((sec) => ({
                    title: sec.title.trim(),
                    items: sec.items.map((it) => ({
                        date: it.date || docDate,
                        account_code: it.account_code,
                        description: it.description.trim(),
                        amount: it.amount,
                        ppn_amount: it.ppn_amount || 0,
                        ppn_account_code:
                            it.ppn_amount > 0 ? it.ppn_account_code || null : null,
                        pph_amount: it.pph_amount || 0,
                        pph_account_code:
                            it.pph_amount > 0 ? it.pph_account_code || null : null,
                    })),
                })),
            };

            const res = await api.post("/expenses/reimbursement", payload);
            const createdKbdNo: string = res.data?.data?.kbdNo ?? kbdNo.trim();
            const successMsg: string =
                res.data?.message ||
                (isEn
                    ? `Reimbursement KBD ${createdKbdNo} saved successfully!`
                    : `Reimbursement KBD ${createdKbdNo} berhasil dicatat!`);

            onSaved(createdKbdNo, shouldPrint, successMsg);
        } catch (err) {
            setErrorMsg(
                extractApiError(
                    err,
                    isEn
                        ? "Failed to save reimbursement."
                        : "Gagal menyimpan pengajuan reimbursement."
                )
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-3 sm:p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col border-t-4 border-purple-600 transition-colors"
                onClick={(e) => e.stopPropagation()}
            >
                {/* HEADER */}
                <div className="flex justify-between items-center px-5 py-4 border-b border-slate-200 dark:border-slate-700 bg-purple-50/70 dark:bg-purple-900/20 shrink-0">
                    <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            <Layers className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            {isEn
                                ? "Record Reimbursement (Multi-Section KBD)"
                                : "Catat Biaya Reimbursement (KBD Multi-Judul)"}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {isEn
                                ? "Add multiple group titles and multiple expense items in a single KBD Reimbursement document."
                                : "Tambahkan beberapa judul kelompok dan banyak pengeluaran sekaligus dalam 1 dokumen KBD Reimbursement."}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-500 bg-white dark:bg-slate-700 rounded-full p-1.5 shadow-sm transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* BODY */}
                <form
                    onSubmit={(e) => handleSubmit(e, false)}
                    className="flex flex-col flex-1 overflow-hidden"
                >
                    <div className="p-5 overflow-y-auto space-y-5 flex-1">
                        {errorMsg && (
                            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                    <span>{errorMsg}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setErrorMsg("")}
                                    className="p-0.5 hover:opacity-70"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        )}

                        {/* INFO HEADER KBD REIMBURSEMENT */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {isEn ? "Submission Date *" : "Tanggal Pengajuan *"}
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={docDate}
                                    onChange={(e) => setDocDate(e.target.value)}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 dark:[color-scheme:dark]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                                    {isEn
                                        ? "KBD Number (Auto if empty)"
                                        : "No. KBD (Otomatis jika kosong)"}
                                </label>
                                <input
                                    type="text"
                                    list="reimb-kbd-list"
                                    value={kbdNo}
                                    onChange={(e) => setKbdNo(e.target.value)}
                                    placeholder={
                                        isEn
                                            ? "Leave blank for auto-number"
                                            : "Kosongkan untuk nomor otomatis..."
                                    }
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm font-mono outline-none focus:ring-2 focus:ring-purple-500"
                                />
                                <datalist id="reimb-kbd-list">
                                    {existingKbdList.map((k) => (
                                        <option key={k} value={k} />
                                    ))}
                                </datalist>
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-1">
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                                        {isEn ? "General Reference" : "No. Referensi (Opsional)"}
                                    </label>
                                    {canCreateCoa && (
                                        <button
                                            type="button"
                                            onClick={onOpenQuickCoa}
                                            className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
                                        >
                                            <Plus className="w-3 h-3" />{" "}
                                            {isEn ? "New CoA" : "Tambah Akun"}
                                        </button>
                                    )}
                                </div>
                                <input
                                    type="text"
                                    value={refNo}
                                    onChange={(e) => setRefNo(e.target.value)}
                                    placeholder={isEn ? "e.g., REIMB-DEC" : "Misal: REIMB-DES"}
                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>
                        </div>

                        {/* DAFTAR JUDUL KELOMPOK (SECTIONS) */}
                        <div className="space-y-4">
                            {sections.map((sec, sIdx) => {
                                const secLetter = String.fromCharCode(65 + (sIdx % 26));
                                const secSubtotal = sec.items.reduce(
                                    (sum, it) => sum + calcItemNet(it),
                                    0
                                );

                                return (
                                    <div
                                        key={sec.id}
                                        className="rounded-xl border-2 border-purple-200 dark:border-purple-800/60 bg-white dark:bg-slate-800/80 overflow-hidden shadow-sm"
                                    >
                                        {/* HEADER JUDUL BAGIAN */}
                                        <div className="px-4 py-3 bg-purple-50 dark:bg-purple-900/25 border-b border-purple-200 dark:border-purple-800/60 flex flex-col sm:flex-row sm:items-center gap-2.5">
                                            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-black shrink-0 self-start sm:self-center">
                                                {isEn ? `Group ${secLetter}` : `Judul ${secLetter}`}
                                            </span>
                                            <input
                                                type="text"
                                                required
                                                value={sec.title}
                                                onChange={(e) =>
                                                    updateSectionTitle(sec.id, e.target.value)
                                                }
                                                placeholder={
                                                    isEn
                                                        ? "Enter group title (e.g., Sales Trip Surabaya, Office Pantry Reimbursement)..."
                                                        : "Tulis judul kelompok (misal: Reimburse Perjalanan Dinas, Reimburse Operasional Gudang)..."
                                                }
                                                className="flex-1 border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-purple-500"
                                            />
                                            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                                                <span className="text-xs font-black text-purple-800 dark:text-purple-300 bg-white dark:bg-slate-800 border border-purple-200 dark:border-purple-700 px-2.5 py-1.5 rounded-lg">
                                                    {isEn ? "Subtotal:" : "Subtotal:"}{" "}
                                                    {formatRp(secSubtotal)}
                                                </span>
                                                <button
                                                    type="button"
                                                    disabled={sections.length <= 1}
                                                    onClick={() => removeSection(sec.id)}
                                                    title={
                                                        isEn ? "Remove group" : "Hapus judul kelompok ini"
                                                    }
                                                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* LIST ITEM DI DALAM JUDUL BAGIAN INI */}
                                        <div className="p-4 space-y-3">
                                            {sec.items.map((item, iIdx) => {
                                                const itemNet = calcItemNet(item);
                                                return (
                                                    <div
                                                        key={item.id}
                                                        className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 space-y-3"
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                                                                {isEn
                                                                    ? `Item #${iIdx + 1}` : `Pengeluaran #${iIdx + 1}`}
                                                            </span>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-xs font-black text-purple-700 dark:text-purple-400">
                                                                    Netto: {formatRp(itemNet)}
                                                                </span>
                                                                <button
                                                                    type="button"
                                                                    disabled={sec.items.length <= 1}
                                                                    onClick={() =>
                                                                        removeItemFromSection(sec.id, item.id)
                                                                    }
                                                                    title={isEn ? "Remove item" : "Hapus baris"}
                                                                    className="p-1 text-slate-400 hover:text-rose-500 disabled:opacity-30 disabled:cursor-not-allowed rounded"
                                                                >
                                                                    <Trash2 className="w-3.5 h-3.5" />
                                                                </button>
                                                            </div>
                                                        </div>

                                                        {/* Baris 1: Tanggal + Akun Biaya + Uraian */}
                                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
                                                            <div className="md:col-span-2">
                                                                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                                                                    {isEn ? "Date" : "Tanggal"}
                                                                </label>
                                                                <input
                                                                    type="date"
                                                                    value={item.date}
                                                                    onChange={(e) =>
                                                                        mutateItem(sec.id, item.id, (cur) => ({
                                                                            ...cur,
                                                                            date: e.target.value,
                                                                        }))
                                                                    }
                                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-2 py-1.5 text-xs outline-none focus:ring-2 focus:ring-purple-500 dark:[color-scheme:dark]"
                                                                />
                                                            </div>

                                                            <div className="md:col-span-4">
                                                                <label className="block text-[11px] font-bold text-orange-700 dark:text-orange-400 mb-1">
                                                                    {isEn
                                                                        ? "Expense Account (Debit) *"
                                                                        : "Akun Biaya (Debit) *"}
                                                                </label>
                                                                <SearchableAccountSelect
                                                                    accounts={expenseAccounts}
                                                                    value={item.account_code}
                                                                    onChange={(code) =>
                                                                        mutateItem(sec.id, item.id, (cur) => ({
                                                                            ...cur,
                                                                            account_code: code,
                                                                            pph_account_code:
                                                                                cur.pph_amount > 0 &&
                                                                                !cur.pph_account_manual
                                                                                    ? suggestPphCode(
                                                                                          pphAccounts,
                                                                                          code,
                                                                                          cur.description
                                                                                      )
                                                                                    : cur.pph_account_code,
                                                                        }))
                                                                    }
                                                                    placeholder={
                                                                        isEn
                                                                            ? "Select expense account..."
                                                                            : "Pilih akun biaya..."
                                                                    }
                                                                    accentColor="purple"
                                                                    compact
                                                                    isEn={isEn}
                                                                />
                                                            </div>

                                                            <div className="md:col-span-6">
                                                                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                                                                    {isEn
                                                                        ? "Description / Purpose *"
                                                                        : "Keterangan / Keperluan *"}
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    required
                                                                    value={item.description}
                                                                    onChange={(e) => {
                                                                        const desc = e.target.value;
                                                                        mutateItem(sec.id, item.id, (cur) => ({
                                                                            ...cur,
                                                                            description: desc,
                                                                            pph_account_code:
                                                                                cur.pph_amount > 0 &&
                                                                                !cur.pph_account_manual
                                                                                    ? suggestPphCode(
                                                                                          pphAccounts,
                                                                                          cur.account_code,
                                                                                          desc
                                                                                      )
                                                                                    : cur.pph_account_code,
                                                                        }));
                                                                    }}
                                                                    placeholder={
                                                                        isEn
                                                                            ? "e.g., Toll & Fuel Surabaya-Malang"
                                                                            : "Misal: Tol & BBM Surabaya–Malang, Pembelian ATK..."
                                                                    }
                                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs font-medium outline-none focus:ring-2 focus:ring-purple-500"
                                                                />
                                                            </div>
                                                        </div>

                                                        {/* Baris 2: DPP + PPN (Rp/%) + PPh (Rp/%) */}
                                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                            <div>
                                                                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                                                                    {isEn ? "Base Amount (Rp) *" : "Nominal DPP (Rp) *"}
                                                                </label>
                                                                <input
                                                                    type="number"
                                                                    required
                                                                    min={1}
                                                                    value={item.amount || ""}
                                                                    onChange={(e) =>
                                                                        handleItemAmountChange(
                                                                            sec.id,
                                                                            item.id,
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                    placeholder="0"
                                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs text-right font-bold outline-none focus:ring-2 focus:ring-purple-500"
                                                                />
                                                            </div>

                                                            {/* PPN */}
                                                            <div>
                                                                <div className="flex items-center justify-between mb-1">
                                                                    <label className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                                                                        PPN (+)
                                                                    </label>
                                                                    <div className="inline-flex rounded border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-900/20 p-0.5 text-[10px] font-bold">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                mutateItem(sec.id, item.id, (cur) => ({
                                                                                    ...cur,
                                                                                    ppn_mode: "nominal",
                                                                                }))
                                                                            }
                                                                            className={`px-1.5 rounded ${ item.ppn_mode === "nominal" ? "bg-emerald-600 text-white" : "text-emerald-700 dark:text-emerald-300" }`} > Rp </button> <button type="button" onClick={() => mutateItem(sec.id, item.id, (cur) => ({ ...cur, ppn_mode: "percent", })) } className={`px-1.5 rounded ${
                                                                                item.ppn_mode === "percent"
                                                                                    ? "bg-emerald-600 text-white"
                                                                                    : "text-emerald-700 dark:text-emerald-300"
                                                                            }`}
                                                                        >
                                                                            %
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                                <input
                                                                    type="number"
                                                                    min={0}
                                                                    max={item.ppn_mode === "percent" ? 100 : undefined}
                                                                    step={item.ppn_mode === "percent" ? "any" : 1}
                                                                    value={
                                                                        item.ppn_mode === "nominal"
                                                                            ? item.ppn_amount || ""
                                                                            : item.ppn_percent
                                                                    }
                                                                    onChange={(e) =>
                                                                        handleItemPpnChange(
                                                                            sec.id,
                                                                            item.id,
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                    placeholder="0"
                                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-400 rounded-lg px-2.5 py-1.5 text-xs text-right font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                                                                />
                                                                {item.ppn_amount > 0 && (
                                                                    <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 text-right mt-0.5">
                                                                        {item.ppn_mode === "nominal"
                                                                            ? `= ${item.ppn_percent \vert{}\vert{} "0"}\%` : `= ${formatRp(item.ppn_amount)}`}
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* PPh */}
                                                            <div>
                                                                <div className="flex items-center justify-between mb-1">
                                                                    <label className="text-[11px] font-bold text-rose-700 dark:text-rose-400">
                                                                        PPh (-)
                                                                    </label>
                                                                    <div className="inline-flex rounded border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-900/20 p-0.5 text-[10px] font-bold">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                mutateItem(sec.id, item.id, (cur) => ({
                                                                                    ...cur,
                                                                                    pph_mode: "nominal",
                                                                                }))
                                                                            }
                                                                            className={`px-1.5 rounded ${ item.pph_mode === "nominal" ? "bg-rose-600 text-white" : "text-rose-700 dark:text-rose-300" }`} > Rp </button> <button type="button" onClick={() => mutateItem(sec.id, item.id, (cur) => ({ ...cur, pph_mode: "percent", })) } className={`px-1.5 rounded ${
                                                                                item.pph_mode === "percent"
                                                                                    ? "bg-rose-600 text-white"
                                                                                    : "text-rose-700 dark:text-rose-300"
                                                                            }`}
                                                                        >
                                                                            %
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                                <input
                                                                    type="number"
                                                                    min={0}
                                                                    max={item.pph_mode === "percent" ? 100 : undefined}
                                                                    step={item.pph_mode === "percent" ? "any" : 1}
                                                                    value={
                                                                        item.pph_mode === "nominal"
                                                                            ? item.pph_amount || ""
                                                                            : item.pph_percent
                                                                    }
                                                                    onChange={(e) =>
                                                                        handleItemPphChange(
                                                                            sec.id,
                                                                            item.id,
                                                                            e.target.value
                                                                        )
                                                                    }
                                                                    placeholder="0"
                                                                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-rose-700 dark:text-rose-400 rounded-lg px-2.5 py-1.5 text-xs text-right font-bold outline-none focus:ring-2 focus:ring-rose-500"
                                                                />
                                                                {item.pph_amount > 0 && (
                                                                    <div className="text-[10px] font-semibold text-rose-600 dark:text-rose-400 text-right mt-0.5">
                                                                        {item.pph_mode === "nominal"
                                                                            ? `= ${item.pph_percent \vert{}\vert{} "0"}\%` : `= ${formatRp(item.pph_amount)}`}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>

                                                        {/* Baris 3 (Kondisional): Akun Pajak PPN / PPh */}
                                                        {(item.ppn_amount > 0 || item.pph_amount > 0) && (
                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                                                                {item.ppn_amount > 0 && (
                                                                    <div>
                                                                        <label className="block text-[10px] font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                                                                            {isEn
                                                                                ? "VAT Account (Debit)"
                                                                                : "Akun PPN (Debit)"}
                                                                        </label>
                                                                        <SearchableAccountSelect
                                                                            accounts={ppnAccounts}
                                                                            value={item.ppn_account_code}
                                                                            onChange={(code) =>
                                                                                mutateItem(sec.id, item.id, (cur) => ({
                                                                                    ...cur,
                                                                                    ppn_account_code: code,
                                                                                }))
                                                                            }
                                                                            placeholder={
                                                                                isEn
                                                                                    ? "Select PPN account..."
                                                                                    : "Pilih akun PPN..."
                                                                            }
                                                                            accentColor="emerald"
                                                                            compact
                                                                            isEn={isEn}
                                                                        />
                                                                    </div>
                                                                )}
                                                                {item.pph_amount > 0 && (
                                                                    <div>
                                                                        <label className="block text-[10px] font-bold text-rose-700 dark:text-rose-400 mb-1">
                                                                            {isEn
                                                                                ? "Hutang PPh Account (Credit)"
                                                                                : "Akun Hutang PPh (Kredit)"}
                                                                        </label>
                                                                        <SearchableAccountSelect
                                                                            accounts={pphAccounts}
                                                                            value={item.pph_account_code}
                                                                            onChange={(code) =>
                                                                                mutateItem(sec.id, item.id, (cur) => ({
                                                                                    ...cur,
                                                                                    pph_account_code: code,
                                                                                    pph_account_manual: true,
                                                                                }))
                                                                            }
                                                                            placeholder={
                                                                                isEn
                                                                                    ? "Select PPh account..."
                                                                                    : "Pilih akun Hutang PPh..."
                                                                            }
                                                                            accentColor="rose"
                                                                            compact
                                                                            isEn={isEn}
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}

                                            {/* TOMBOL TAMBAH ITEM DALAM JUDUL BAGIAN INI */}
                                            <button
                                                type="button"
                                                onClick={() => addItemToSection(sec.id)}
                                                className="w-full py-2 border border-dashed border-purple-300 dark:border-purple-700 hover:border-purple-500 hover:bg-purple-50/70 dark:hover:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                                {isEn
                                                    ? `Add Expense Item to Group ${secLetter}`
                                                    : `Tambah Pengeluaran di Judul ${secLetter}`} </button> </div> </div> ); })} </div>  {/* TOMBOL TAMBAH JUDUL KELOMPOK BARU */} <button type="button" onClick={addSection} className="w-full py-3 border-2 border-dashed border-indigo-300 dark:border-indigo-700 hover:border-indigo-500 hover:bg-indigo-50/60 dark:hover:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors" > <FolderPlus className="w-4 h-4" /> {isEn ? "Add Another Group Title (Section)" : "Tambah Judul / Bagian Baru dalam KBD Ini"} </button> </div>  {/* FOOTER GRAND TOTAL & TOMBOL SIMPAN */} <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0"> <div className="flex flex-wrap items-center gap-3 text-xs"> <span className="px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 font-bold"> {summary.sectionCount}{" "} {isEn ? "Groups" : "Judul Bagian"} • {summary.totalItems}{" "} {isEn ? "Items" : "Item"} </span> <div className="text-sm font-semibold text-slate-600 dark:text-slate-300"> {isEn ? "Grand Total:" : "Total Reimbursement:"}{" "} <span className="text-lg font-black text-purple-700 dark:text-purple-400"> {formatRp(summary.grandTotal)} </span> </div> </div>  <div className="flex flex-wrap items-center justify-end gap-2"> <button type="button" onClick={onClose} disabled={submitting} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-bold transition-colors" > {isEn ? "Cancel" : "Batal"} </button> <button type="submit" disabled={submitting} className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-sm inline-flex items-center gap-1.5 transition-colors" > <Save className="w-4 h-4" /> {submitting && submitAction === "save" ? isEn ? "Saving..." : "Menyimpan..." : isEn ? "Save Reimbursement" : "Simpan Reimbursement"} </button> <button type="button" disabled={submitting} onClick={(e) => handleSubmit(e, true)} className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-sm inline-flex items-center gap-1.5 transition-colors" > <Printer className="w-4 h-4" /> {submitting && submitAction === "print" ? isEn ? "Preparing..." : "Menyiapkan..." : isEn ? "Save & Print KBD" : "Simpan & Cetak KBD"} </button> </div> </div> </form> </div> </div> ); } ```  ---  ### 7. Halaman Utama: `src/pages/ExpensePage.tsx`  ```tsx // src/pages/ExpensePage.tsx import { Fragment, useEffect, useState, useCallback, useMemo, useRef, type FormEvent, type ChangeEvent, } from "react"; import { FileText, Printer, Download, Plus, Filter, X, Edit, Trash2, Save, ChevronDown, ChevronRight, Search, RotateCcw, Clock, CheckCircle, Wallet, Info, Layers, Upload, Paperclip, ExternalLink, ClipboardList, } from "lucide-react"; import api, { extractApiError } from "../lib/api"; import { useAuth } from "../../contexts/AuthContext"; import { useLanguage } from "../../contexts/LanguageContext"; import { canAction, getModulePermissions } from "../lib/permissions"; import { readSwrCache, writeSwrCache, clearSwrCacheByPrefix, } from "../lib/swrCache"; import { useTableColumnControls, TextColumnHeader, NumericColumnHeader, ColumnFilterPopover, matchesTextColumnFilter, collectFirstLetters, compareStringsId, compareDateStrings, } from "../components/TableColumnTools"; import SearchableAccountSelect, { type AccountSelectOption, } from "../components/SearchableAccountSelect"; import ReimbursementExpenseModal from "../components/ReimbursementExpenseModal";  type AccountOption = AccountSelectOption; type ExpenseStatus = "Belum Dibayar" \vert{} "Lunas"; type TaxInputMode = "nominal" \vert{} "percent"; type KbdType = "regular" \vert{} "reimbursement";  type ExpenseRow = { id: number; date: string; kbd_no?: string \vert{} null; kbd_type?: KbdType \vert{} string; reimbursement_title?: string \vert{} null; section_order?: number; reference_no?: string \vert{} null; contact_id?: number \vert{} null; account_code: string; payment_code?: string \vert{} null; ppn_account_code?: string \vert{} null; pph_account_code?: string \vert{} null; status?: ExpenseStatus \vert{} string; paid_at?: string \vert{} null; payment_proof?: string \vert{} null; payment_proof_url?: string \vert{} null; amount: number; ppn_amount?: number; pph_amount?: number; description: string; account?: AccountOption; payment_account?: AccountOption; ppn_account?: AccountOption \vert{} null; pph_account?: AccountOption \vert{} null; };  type KbdGroupSummary = { kbdNo: string; isReimbursement: boolean; unpaidItems: ExpenseRow[]; unpaidTotal: number; totalItems: number; };  type ProofUploadTarget = \vert{} { mode: "single"; expense: ExpenseRow; isReplace: boolean } \vert{} { mode: "kbd"; kbdNo: string; paidCount: number; isReplace: boolean };  type ViewingProofState = { url: string; title: string; uploadTarget: ProofUploadTarget; };  type TableEntry = \vert{} { type: "single"; expense: ExpenseRow } \vert{} { type: "group"; kbdNo: string; isReimbursement: boolean; sectionTitles: string[]; items: ExpenseRow[]; totalAmount: number; totalNet: number; hasTax: boolean; paidCount: number; unpaidItems: ExpenseRow[]; unpaidTotal: number; latestDate: string; proofUrl: string \vert{} null; };  type KbdPrintSection = { title: string; subtotal: number; items: ExpenseRow[]; };  type KbdPrintData = { expenses: ExpenseRow[]; sections?: KbdPrintSection[]; kbdType?: KbdType; kbdNo: string; total: number; dateStr: string; creatorName: string; reportTitle: string; };  type KbdPrintLabels = { lang: string; purpose: string; preparedBy: string; financeBy: string; acknowledgedBy: string; };  type ExpenseCache = { expenses: ExpenseRow[]; expenseAccounts: AccountOption[]; paymentAccounts: AccountOption[]; ppnAccounts: AccountOption[]; pphAccounts: AccountOption[]; };  type ExpTextCol = "kbd_no" \vert{} "description" \vert{} "status"; type ExpSortCol = ExpTextCol \vert{} "date" \vert{} "amount";  const EXP_TEXT_COLS: readonly ExpTextCol[] = [ "kbd_no", "description", "status", ];  const CACHE_PREFIX = "bmp_expenses_v5_"; const buildCacheKey = (sDate: string, eDate: string) => `${CACHE_PREFIX}${sDate \vert{}\vert{} "all"}_${eDate || "all"}`;

const formatRp = (val: number) =>
    `Rp ${Math.round(val).toLocaleString("id-ID")}`;  const formatPercentStr = (val: number): string => { if (!Number.isFinite(val) \vert{}\vert{} val <= 0) return ""; const rounded = Math.round(val * 100) / 100; return rounded > 0 ? String(rounded) : ""; };  const todayStr = () => new Date().toISOString().split("T")[0];  const isExpensePaid = (exp: ExpenseRow): boolean => exp.status === "Lunas" \vert{}\vert{} (!exp.status && Boolean(exp.payment_code));  const isExpenseReimbursement = (exp: ExpenseRow): boolean => exp.kbd_type === "reimbursement" \vert{}\vert{} Boolean((exp.reimbursement_title \vert{}\vert{} "").trim());  const calcExpenseNet = (exp: ExpenseRow): number => Math.max( 0, Number(exp.amount ?? 0) + Number(exp.ppn_amount ?? 0) - Number(exp.pph_amount ?? 0) );  const isImageUrl = (url?: string \vert{} null): boolean => { if (!url) return false; const clean = url.split("?")[0].toLowerCase(); return ( clean.endsWith(".jpg") \vert{}\vert{} clean.endsWith(".jpeg") \vert{}\vert{} clean.endsWith(".png") \vert{}\vert{} clean.endsWith(".webp") ); };  const escapeHtml = (str?: string \vert{} null): string => String(str ?? "") .replace(/&/g, "&amp;") .replace(/</g, "&lt;") .replace(/>/g, "&gt;") .replace(/"/g, "&quot;") .replace(/'/g, "&#039;");  const suggestDefaultPpnCode = (ppnAccounts: AccountOption[]): string => { if (ppnAccounts.length === 0) return ""; const masukan = ppnAccounts.find((a) => a.name.toLowerCase().includes("ppn masukan") ); return masukan?.code ?? ppnAccounts[0].code; };  const suggestDefaultPphCode = ( pphAccounts: AccountOption[], expenseAccountCode: string, description: string ): string => { if (pphAccounts.length === 0) return ""; const descLower = description.toLowerCase(); const expCode = expenseAccountCode.trim();  let preferredCodes: string[]; if ( ["721", "722", "723", "725"].includes(expCode) \vert{}\vert{} descLower.includes("komisi") \vert{}\vert{} descLower.includes("gaji") \vert{}\vert{} descLower.includes("lembur") \vert{}\vert{} descLower.includes("pph 21") ) { preferredCodes = ["321", "323"]; } else if ( ["741", "742"].includes(expCode) \vert{}\vert{} descLower.includes("sewa") \vert{}\vert{} descLower.includes("4(2)") \vert{}\vert{} descLower.includes("4 (2)") ) { preferredCodes = ["326", "323"]; } else { preferredCodes = ["323", "321"]; }  for (const pref of preferredCodes) { const found = pphAccounts.find((a) => a.code === pref); if (found) return found.code; }  return pphAccounts[0].code; };  const buildTaxSubHtml = (exp: ExpenseRow): string => { const amount = Number(exp.amount ?? 0); const ppn = Number(exp.ppn_amount ?? 0); const pph = Number(exp.pph_amount ?? 0); if (ppn <= 0 && pph <= 0) return "";  const parts: string[] = [`DPP: ${formatRp(amount)}`];
    if (ppn > 0) {
        parts.push(`<span style="color:#047857;">+ PPN: ${formatRp(ppn)}</span>`);
    }
    if (pph > 0) {
        parts.push(`<span style="color:#be123c;">- PPh: ${formatRp(pph)}</span>`);
    }
    return `<div class="tax-sub">(${parts.join(" | ")})</div>`;
};

// Template Cetak KBD Reguler (Anggaran Dana Biasa)
const buildRegularKbdHtml = (
    data: KbdPrintData,
    labels: KbdPrintLabels
): string => {
    const rowsHtml = data.expenses
        .map((exp, idx) => {
            const netPaid = calcExpenseNet(exp);
            return `
        <tr>
          <td class="col-no">${idx + 1}</td>
          <td class="col-desc">
            <div>${escapeHtml(exp.description)}</div>${buildTaxSubHtml(exp)}
          </td>
          <td class="col-rp">Rp</td>
          <td class="col-amt">${Math.round(netPaid).toLocaleString("id-ID")}</td>
        </tr>`;
        })
        .join("");

    return `<!DOCTYPE html>
<html lang="${escapeHtml(labels.lang)}">
<head>
  <meta charset="UTF-8" />
  <title>KBD - ${escapeHtml(data.kbdNo)}</title>
  <style>
    @page { size: A4 portrait; margin: 16mm 18mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 13px; color: #000; margin: 0; padding: 0; line-height: 1.45; }
    .company-name { font-size: 15px; font-weight: bold; margin-bottom: 24px; }
    .title-block { text-align: center; font-weight: bold; margin-bottom: 18px; }
    .report-title { font-size: 15px; }
    .kbd-no { font-size: 13px; margin-top: 4px; }
    .divider { border-top: 1.5px solid #000; margin-bottom: 12px; }
    .section-label { font-weight: bold; margin-bottom: 8px; }
    table.items { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
    table.items td { vertical-align: top; padding: 4px 2px; }
    .col-no { width: 32px; text-align: center; }
    .col-desc { width: 64%; }
    .col-rp { width: 32px; text-align: left; }
    .col-amt { width: 130px; text-align: right; }
    .tax-sub { font-size: 11px; color: #475569; margin-top: 2px; }
    .spacer-row td { height: 14px; }
    .total-row td { font-weight: bold; }
    .total-cell { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 2px !important; }
    .date-line { margin-top: 22px; margin-bottom: 18px; }
    table.signatures { width: 100%; border-collapse: collapse; margin-top: 20px; }
    table.signatures td { width: 33.33%; }
    .sig-left { text-align: left; }
    .sig-center { text-align: center; }
    .sig-right { text-align: right; }
    .sig-name { font-weight: bold; padding-top: 64px; }
  </style>
</head>
<body>
  <div class="company-name">PT. BERLIAN MANDIRI PERKASA</div>

  <div class="title-block">
    <div class="report-title">ANGGARAN DANA</div>
    <div class="kbd-no">No. ${escapeHtml(data.kbdNo)}</div>
  </div>

  <div class="divider"></div>

  <div class="section-label">${escapeHtml(labels.purpose)}</div>