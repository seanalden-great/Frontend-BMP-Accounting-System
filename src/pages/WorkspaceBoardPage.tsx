// // src/pages/WorkspaceBoardPage.tsx
// import {
//     useEffect,
//     useState,
//     useCallback,
//     useMemo,
//     useRef,
//     type FormEvent,
//     type DragEvent,
//     type ChangeEvent,
// } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//     ArrowLeft,
//     Plus,
//     Search,
//     X,
//     Star,
//     Paperclip,
//     CheckSquare,
//     MessageSquare,
//     Calendar,
//     Tag,
//     Users,
//     Trash2,
//     Upload,
//     FileText,
//     Image as ImageIcon,
//     ExternalLink,
//     MoreHorizontal,
//     LayoutGrid,
//     FolderArchive,
//     Clock,
//     CheckCircle2,
//     Palette,
//     RefreshCw,
//     ArrowRightLeft,
//     Send,
//     ChevronLeft,
//     ChevronRight,
//     Download,
//     Filter,
//     Hash,
//     AlignLeft,
//     Layers,
//     Check,
//     GripVertical,
// } from "lucide-react";
// import api, { extractApiError } from "../lib/api";
// import { useLanguage } from "../../contexts/LanguageContext";

// type BoardSummary = {
//     id: number;
//     name: string;
//     description?: string;
//     theme: string;
//     is_starred: boolean;
// };

// type UserOption = {
//     id: number;
//     name: string;
//     full_name?: string | null;
//     role?: string;
// };

// type WorkspaceAttachment = {
//     id: number;
//     card_id: number;
//     file_name: string;
//     mime_type?: string | null;
//     file_size: number;
//     is_image: boolean;
//     url: string;
//     uploaded_by?: number | null;
//     uploader_name?: string;
//     created_at?: string | null;
// };

// type WorkspaceChecklist = {
//     id: number;
//     card_id: number;
//     title: string;
//     is_done: boolean;
//     position: number;
// };

// type WorkspaceComment = {
//     id: number;
//     card_id: number;
//     user_id?: number | null;
//     user_name: string;
//     body: string;
//     is_system: boolean;
//     created_at?: string | null;
// };

// type WorkspaceCard = {
//     id: number;
//     board_id: number;
//     list_id: number;
//     title: string;
//     description: string;
//     reference_code: string;
//     labels: string[];
//     assignee_ids: number[];
//     due_date?: string | null;
//     is_completed: boolean;
//     cover_attachment_id?: number | null;
//     cover_url?: string | null;
//     position: number;
//     created_by?: number | null;
//     created_at?: string | null;
//     updated_at?: string | null;
//     attachments: WorkspaceAttachment[];
//     checklists: WorkspaceChecklist[];
//     comments: WorkspaceComment[];
// };

// type WorkspaceList = {
//     id: number;
//     board_id: number;
//     title: string;
//     position: number;
//     cards: WorkspaceCard[];
// };

// type WorkspaceBoardDetail = BoardSummary & {
//     lists: WorkspaceList[];
// };

// type ViewMode = "board" | "planner" | "vault";

// type LabelDef = {
//     id: string;
//     name: string;
//     bgClass: string;
//     dotClass: string;
// };

// const LABEL_CATALOG: LabelDef[] = [
//     {
//         id: "kbd",
//         name: "KBD",
//         bgClass: "bg-orange-500 text-white",
//         dotClass: "bg-orange-500",
//     },
//     {
//         id: "estatement",
//         name: "E-Statement",
//         bgClass: "bg-sky-600 text-white",
//         dotClass: "bg-sky-600",
//     },
//     {
//         id: "urgent",
//         name: "Urgent",
//         bgClass: "bg-rose-600 text-white",
//         dotClass: "bg-rose-600",
//     },
//     {
//         id: "pajak",
//         name: "Pajak",
//         bgClass: "bg-purple-600 text-white",
//         dotClass: "bg-purple-600",
//     },
//     {
//         id: "memo",
//         name: "Memo Internal",
//         bgClass: "bg-amber-500 text-white",
//         dotClass: "bg-amber-500",
//     },
//     {
//         id: "lunas",
//         name: "Lunas / ACC",
//         bgClass: "bg-emerald-600 text-white",
//         dotClass: "bg-emerald-600",
//     },
// ];

// type ThemeDef = {
//     id: string;
//     label: string;
//     bgClass: string;
//     topBarClass: string;
//     subBarClass: string;
//     swatchClass: string;
// };

// const BOARD_THEMES: ThemeDef[] = [
//     {
//         id: "trello-blue",
//         label: "Trello Blue",
//         bgClass: "bg-gradient-to-br from-[#0052CC] via-[#0065FF] to-[#0079BF]",
//         topBarClass: "bg-[#003E99]/95",
//         subBarClass: "bg-[#004BB8]/70",
//         swatchClass: "bg-[#0065FF]",
//     },
//     {
//         id: "ocean-teal",
//         label: "Ocean Teal",
//         bgClass: "bg-gradient-to-br from-teal-700 via-cyan-700 to-sky-800",
//         topBarClass: "bg-teal-950/90",
//         subBarClass: "bg-teal-900/60",
//         swatchClass: "bg-teal-600",
//     },
//     {
//         id: "indigo-night",
//         label: "Indigo Night",
//         bgClass: "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800",
//         topBarClass: "bg-slate-950/95",
//         subBarClass: "bg-slate-900/75",
//         swatchClass: "bg-indigo-800",
//     },
//     {
//         id: "emerald-forest",
//         label: "Emerald",
//         bgClass: "bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800",
//         topBarClass: "bg-emerald-950/90",
//         subBarClass: "bg-emerald-900/60",
//         swatchClass: "bg-emerald-600",
//     },
//     {
//         id: "sunset-amber",
//         label: "Warm Amber",
//         bgClass: "bg-gradient-to-br from-orange-700 via-amber-700 to-rose-800",
//         topBarClass: "bg-orange-950/90",
//         subBarClass: "bg-orange-900/60",
//         swatchClass: "bg-orange-600",
//     },
// ];

// const AVATAR_COLORS = [
//     "bg-blue-600",
//     "bg-emerald-600",
//     "bg-orange-500",
//     "bg-purple-600",
//     "bg-rose-600",
//     "bg-teal-600",
//     "bg-indigo-600",
// ];

// const getInitials = (name?: string | null): string => {
//     const clean = (name || "U").trim();
//     const parts = clean.split(/\s+/);
//     if (parts.length >= 2) {
//         return (parts[0][0] + parts[1][0]).toUpperCase();
//     }
//     return clean.slice(0, 2).toUpperCase();
// };

// const getAvatarColor = (id: number) => AVATAR_COLORS[id % AVATAR_COLORS.length];

// const formatFileSize = (bytes: number): string => {
//     if (!bytes || bytes <= 0) return "0 B";
//     if (bytes < 1024) return `${bytes} B`;
//     if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
//     return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
// };

// const todayIso = () => new Date().toISOString().split("T")[0];

// export default function WorkspaceBoardPage() {
//     const navigate = useNavigate();
//     const { t, locale } = useLanguage();
//     const dateLocale = locale === "en" ? "en-US" : "id-ID";

//     const tr = useCallback(
//         (key: string, fallback: string) => {
//             const translated = t(key);
//             return translated === key ? fallback : translated;
//         },
//         [t]
//     );

//     const formatDate = useCallback(
//         (s?: string | null) => {
//             if (!s) return "-";
//             const d = new Date(s);
//             if (Number.isNaN(d.getTime())) return s;
//             return d.toLocaleDateString(dateLocale, {
//                 day: "2-digit",
//                 month: "short",
//                 year: "numeric",
//             });
//         },
//         [dateLocale]
//     );

//     // Core Data State
//     const [boards, setBoards] = useState<BoardSummary[]>([]);
//     const [activeBoard, setActiveBoard] = useState<WorkspaceBoardDetail | null>(
//         null
//     );
//     const [users, setUsers] = useState<UserOption[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [toast, setToast] = useState<{
//         type: "success" | "error";
//         msg: string;
//     } | null>(null);

//     // View & Filter State
//     const [viewMode, setViewMode] = useState<ViewMode>("board");
//     const [search, setSearch] = useState("");
//     const [filterLabel, setFilterLabel] = useState<string>("");
//     const [filterAssignee, setFilterAssignee] = useState<number | null>(null);
//     const [filterOnlyFiles, setFilterOnlyFiles] = useState(false);
//     const [showFilterMenu, setShowFilterMenu] = useState(false);
//     const [showThemeMenu, setShowThemeMenu] = useState(false);
//     const [showSwitchBoardModal, setShowSwitchBoardModal] = useState(false);

//     // Board Create / Rename State
//     const [showCreateBoardModal, setShowCreateBoardModal] = useState(false);
//     const [newBoardName, setNewBoardName] = useState("");
//     const [newBoardDesc, setNewBoardDesc] = useState("");
//     const [newBoardTheme, setNewBoardTheme] = useState("trello-blue");
//     const [newBoardPreset, setNewBoardPreset] = useState(true);
//     const [savingBoard, setSavingBoard] = useState(false);

//     const [editingBoardName, setEditingBoardName] = useState(false);
//     const [boardNameDraft, setBoardNameDraft] = useState("");

//     // List Create / Rename / Menu State
//     const [addingList, setAddingList] = useState(false);
//     const [newListTitle, setNewListTitle] = useState("");
//     const [editingListId, setEditingListId] = useState<number | null>(null);
//     const [editingListTitle, setEditingListTitle] = useState("");
//     const [openListMenuId, setOpenListMenuId] = useState<number | null>(null);

//     // Inline Add Card State
//     const [addingCardListId, setAddingCardListId] = useState<number | null>(null);
//     const [newCardTitle, setNewCardTitle] = useState("");
//     const [savingNewCard, setSavingNewCard] = useState(false);

//     // Drag & Drop State
//     //   const [draggedCard, setDraggedCard] = useState<{
//     //     cardId: number;
//     //     fromListId: number;
//     //   } | null>(null);
//     //   const [dragOverListId, setDragOverListId] = useState<number | null>(null);

//     // Drag & Drop State (Card & List terpisah agar tidak bentrok)
//     const [draggedCard, setDraggedCard] = useState<{
//         cardId: number;
//         fromListId: number;
//     } | null>(null);
//     const [dragOverListId, setDragOverListId] = useState<number | null>(null);
//     const [dragOverCard, setDragOverCard] = useState<{
//         listId: number;
//         insertIndex: number;
//     } | null>(null);

//     const [draggedListId, setDraggedListId] = useState<number | null>(null);
//     const [dragOverListDrop, setDragOverListDrop] = useState<{
//         listId: number;
//         position: "left" | "right";
//     } | null>(null);

//     const boardScrollRef = useRef<HTMLDivElement | null>(null);
//     const listRefs = useRef<Record<number, HTMLDivElement | null>>({});

//     // Card Detail Modal State
//     const [activeCard, setActiveCard] = useState<WorkspaceCard | null>(null);
//     const [cardTitleDraft, setCardTitleDraft] = useState("");
//     const [cardDescDraft, setCardDescDraft] = useState("");
//     const [cardRefDraft, setCardRefDraft] = useState("");
//     const [savingCardMeta, setSavingCardMeta] = useState(false);
//     const [uploadingFiles, setUploadingFiles] = useState(false);
//     const [isDraggingFiles, setIsDraggingFiles] = useState(false);
//     const [newChecklistText, setNewChecklistText] = useState("");
//     const [newCommentText, setNewCommentText] = useState("");
//     const [showSystemLogs, setShowSystemLogs] = useState(false);
//     const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

//     const fileInputRef = useRef<HTMLInputElement | null>(null);

//     const showToast = useCallback((type: "success" | "error", msg: string) => {
//         setToast({ type, msg });
//         window.setTimeout(() => {
//             setToast((prev) => (prev?.msg === msg ? null : prev));
//         }, 3500);
//     }, []);

//     const userMap = useMemo(() => {
//         const map: Record<number, UserOption> = {};
//         for (const u of users) map[u.id] = u;
//         return map;
//     }, [users]);

//     const currentTheme = useMemo(
//         () =>
//             BOARD_THEMES.find((th) => th.id === activeBoard?.theme) ??
//             BOARD_THEMES[0],
//         [activeBoard?.theme]
//     );

//     // ==================== FETCH WORKSPACE ====================
//     const fetchWorkspace = useCallback(
//         async (boardId?: number, silent = false) => {
//             if (silent) {
//                 setRefreshing(true);
//             } else {
//                 setLoading(true);
//             }
//             try {
//                 const res = await api.get("/workspace/boards", {
//                     params: boardId ? { board_id: boardId } : undefined,
//                 });
//                 const d = res.data?.data;
//                 const nextBoards: BoardSummary[] = d?.boards ?? [];
//                 const nextActive: WorkspaceBoardDetail | null = d?.activeBoard ?? null;
//                 setBoards(nextBoards);
//                 setActiveBoard(nextActive);
//                 setUsers(d?.users ?? []);

//                 if (nextActive && activeCard) {
//                     for (const l of nextActive.lists) {
//                         const found = l.cards.find((c) => c.id === activeCard.id);
//                         if (found) {
//                             setActiveCard(found);
//                             break;
//                         }
//                     }
//                 }
//             } catch (err) {
//                 showToast("error", extractApiError(err, tr("workspace.errLoad", "Gagal memuat data Workspace.")));
//             } finally {
//                 setLoading(false);
//                 setRefreshing(false);
//             }
//         },
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//         [showToast, tr]
//     );

//     useEffect(() => {
//         fetchWorkspace();
//     }, [fetchWorkspace]);

//     // Helper sinkronisasi 1 kartu yang baru diupdate ke state board & modal
//     const syncCardInState = useCallback((updated: WorkspaceCard) => {
//         setActiveBoard((prev) => {
//             if (!prev) return prev;
//             return {
//                 ...prev,
//                 lists: prev.lists.map((list) => {
//                     const without = list.cards.filter((c) => c.id !== updated.id);
//                     if (list.id === updated.list_id) {
//                         const nextCards = [...without, updated].sort(
//                             (a, b) => a.position - b.position || a.id - b.id
//                         );
//                         return { ...list, cards: nextCards };
//                     }
//                     return { ...list, cards: without };
//                 }),
//             };
//         });
//         setActiveCard((prev) => (prev && prev.id === updated.id ? updated : prev));
//     }, []);

//     // Buka detail kartu
//     const openCardDetail = (card: WorkspaceCard) => {
//         setActiveCard(card);
//         setCardTitleDraft(card.title);
//         setCardDescDraft(card.description || "");
//         setCardRefDraft(card.reference_code || "");
//         setNewChecklistText("");
//         setNewCommentText("");
//     };

//     // ==================== FILTERED BOARD & VAULT DATA ====================
//     const hasActiveFilter =
//         search.trim() !== "" ||
//         filterLabel !== "" ||
//         filterAssignee !== null ||
//         filterOnlyFiles;

//     const matchesCardFilters = useCallback(
//         (card: WorkspaceCard, listTitle: string): boolean => {
//             if (filterLabel && !card.labels.includes(filterLabel)) return false;
//             if (
//                 filterAssignee !== null &&
//                 !card.assignee_ids.includes(filterAssignee)
//             ) {
//                 return false;
//             }
//             if (filterOnlyFiles && card.attachments.length === 0) return false;

//             const q = search.trim().toLowerCase();
//             if (q !== "") {
//                 const haystack = [
//                     card.title,
//                     card.description,
//                     card.reference_code,
//                     listTitle,
//                     ...card.attachments.map((a) => a.file_name),
//                     ...card.checklists.map((ck) => ck.title),
//                 ]
//                     .join(" ")
//                     .toLowerCase();
//                 if (!haystack.includes(q)) return false;
//             }
//             return true;
//         },
//         [search, filterLabel, filterAssignee, filterOnlyFiles]
//     );

//     const boardStats = useMemo(() => {
//         if (!activeBoard) return { totalCards: 0, totalFiles: 0 };
//         let totalCards = 0;
//         let totalFiles = 0;
//         for (const list of activeBoard.lists) {
//             totalCards += list.cards.length;
//             for (const c of list.cards) totalFiles += c.attachments.length;
//         }
//         return { totalCards, totalFiles };
//     }, [activeBoard]);

//     // Daftar seluruh file untuk mode Arsip Dokumen (File Vault)
//     const vaultEntries = useMemo(() => {
//         if (!activeBoard) return [];
//         const rows: Array<{
//             attachment: WorkspaceAttachment;
//             card: WorkspaceCard;
//             listTitle: string;
//         }> = [];

//         for (const list of activeBoard.lists) {
//             for (const card of list.cards) {
//                 if (!matchesCardFilters(card, list.title)) continue;
//                 for (const att of card.attachments) {
//                     rows.push({ attachment: att, card, listTitle: list.title });
//                 }
//             }
//         }

//         return rows.sort((a, b) =>
//             (b.attachment.created_at || "").localeCompare(
//                 a.attachment.created_at || ""
//             )
//         );
//     }, [activeBoard, matchesCardFilters]);

//     // Pengelompokan Planner berdasarkan tenggat waktu
//     const plannerGroups = useMemo(() => {
//         const today = todayIso();
//         const overdue: Array<{ card: WorkspaceCard; listTitle: string }> = [];
//         const dueToday: Array<{ card: WorkspaceCard; listTitle: string }> = [];
//         const upcoming: Array<{ card: WorkspaceCard; listTitle: string }> = [];
//         const completed: Array<{ card: WorkspaceCard; listTitle: string }> = [];

//         if (!activeBoard) return { overdue, dueToday, upcoming, completed };

//         for (const list of activeBoard.lists) {
//             for (const card of list.cards) {
//                 if (!card.due_date) continue;
//                 if (!matchesCardFilters(card, list.title)) continue;
//                 const dStr = card.due_date.split("T")[0];
//                 if (card.is_completed) {
//                     completed.push({ card, listTitle: list.title });
//                 } else if (dStr < today) {
//                     overdue.push({ card, listTitle: list.title });
//                 } else if (dStr === today) {
//                     dueToday.push({ card, listTitle: list.title });
//                 } else {
//                     upcoming.push({ card, listTitle: list.title });
//                 }
//             }
//         }
//         return { overdue, dueToday, upcoming, completed };
//     }, [activeBoard, matchesCardFilters]);

//     // ==================== BOARD ACTIONS ====================
//     const handleCreateBoard = async (e: FormEvent) => {
//         e.preventDefault();
//         if (!newBoardName.trim()) return;
//         setSavingBoard(true);
//         try {
//             const res = await api.post("/workspace/boards", {
//                 name: newBoardName.trim(),
//                 description: newBoardDesc.trim(),
//                 theme: newBoardTheme,
//                 with_preset: newBoardPreset,
//             });
//             const created: WorkspaceBoardDetail | undefined = res.data?.data;
//             if (created) {
//                 setActiveBoard(created);
//                 setBoards((prev) => [
//                     ...prev,
//                     {
//                         id: created.id,
//                         name: created.name,
//                         description: created.description,
//                         theme: created.theme,
//                         is_starred: created.is_starred,
//                     },
//                 ]);
//             }
//             setShowCreateBoardModal(false);
//             setNewBoardName("");
//             setNewBoardDesc("");
//             showToast("success", res.data?.message || "Board baru berhasil dibuat.");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal membuat board."));
//         } finally {
//             setSavingBoard(false);
//         }
//     };

//     const handleUpdateBoard = async (patch: Partial<BoardSummary>) => {
//         if (!activeBoard) return;
//         try {
//             const res = await api.put(`/workspace/boards/${activeBoard.id}`, patch);
//             const updated: WorkspaceBoardDetail | undefined = res.data?.data;
//             if (updated) {
//                 setActiveBoard(updated);
//                 setBoards((prev) =>
//                     prev.map((b) =>
//                         b.id === updated.id
//                             ? {
//                                 ...b,
//                                 name: updated.name,
//                                 theme: updated.theme,
//                                 is_starred: updated.is_starred,
//                             }
//                             : b
//                     )
//                 );
//             }
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal memperbarui board."));
//         }
//     };

//     const handleDeleteBoard = async (boardId: number) => {
//         if (
//             !window.confirm(
//                 tr(
//                     "workspace.confirmDeleteBoard",
//                     "Hapus board ini beserta seluruh kolom, kartu, dan file di dalamnya?"
//                 )
//             )
//         ) {
//             return;
//         }
//         try {
//             const res = await api.delete(`/workspace/boards/${boardId}`);
//             showToast("success", res.data?.message || "Board dihapus.");
//             setShowSwitchBoardModal(false);
//             await fetchWorkspace();
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menghapus board."));
//         }
//     };

//     // ==================== LIST ACTIONS ====================
//     const handleAddList = async (e: FormEvent) => {
//         e.preventDefault();
//         if (!activeBoard || !newListTitle.trim()) return;
//         try {
//             const res = await api.post(`/workspace/boards/${activeBoard.id}/lists`, {
//                 title: newListTitle.trim(),
//             });
//             const created: WorkspaceList | undefined = res.data?.data;
//             if (created) {
//                 setActiveBoard((prev) =>
//                     prev ? { ...prev, lists: [...prev.lists, created] } : prev
//                 );
//             }
//             setNewListTitle("");
//             setAddingList(false);
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menambah kolom."));
//         }
//     };

//     const handleRenameList = async (listId: number) => {
//         const trimmed = editingListTitle.trim();
//         setEditingListId(null);
//         if (!trimmed) return;

//         setActiveBoard((prev) =>
//             prev
//                 ? {
//                     ...prev,
//                     lists: prev.lists.map((l) =>
//                         l.id === listId ? { ...l, title: trimmed } : l
//                     ),
//                 }
//                 : prev
//         );

//         try {
//             await api.put(`/workspace/lists/${listId}`, { title: trimmed });
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal mengubah nama kolom."));
//             fetchWorkspace(activeBoard?.id, true);
//         }
//     };

//     const handleShiftList = async (listId: number, direction: -1 | 1) => {
//         if (!activeBoard) return;
//         const idx = activeBoard.lists.findIndex((l) => l.id === listId);
//         const targetIdx = idx + direction;
//         if (idx < 0 || targetIdx < 0 || targetIdx >= activeBoard.lists.length) {
//             return;
//         }

//         const reordered = [...activeBoard.lists];
//         const [moved] = reordered.splice(idx, 1);
//         reordered.splice(targetIdx, 0, moved);

//         setActiveBoard({ ...activeBoard, lists: reordered });
//         setOpenListMenuId(null);

//         try {
//             await api.post("/workspace/lists/reorder", {
//                 board_id: activeBoard.id,
//                 list_ids: reordered.map((l) => l.id),
//             });
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal mengubah urutan kolom."));
//             fetchWorkspace(activeBoard.id, true);
//         }
//     };

//     const handleDeleteList = async (listId: number) => {
//         setOpenListMenuId(null);
//         if (
//             !window.confirm(
//                 tr(
//                     "workspace.confirmDeleteList",
//                     "Hapus kolom ini beserta seluruh kartu di dalamnya?"
//                 )
//             )
//         ) {
//             return;
//         }
//         try {
//             await api.delete(`/workspace/lists/${listId}`);
//             setActiveBoard((prev) =>
//                 prev
//                     ? { ...prev, lists: prev.lists.filter((l) => l.id !== listId) }
//                     : prev
//             );
//             showToast("success", "Kolom berhasil dihapus.");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menghapus kolom."));
//         }
//     };

//     // ==================== CARD CREATE, MOVE & UPDATE ====================
//     const handleAddCard = async (e: FormEvent, listId: number) => {
//         e.preventDefault();
//         if (!newCardTitle.trim() || savingNewCard) return;
//         setSavingNewCard(true);
//         try {
//             const res = await api.post(`/workspace/lists/${listId}/cards`, {
//                 title: newCardTitle.trim(),
//             });
//             const created: WorkspaceCard | undefined = res.data?.data;
//             if (created) {
//                 syncCardInState(created);
//             }
//             setNewCardTitle("");
//             setAddingCardListId(null);
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menambahkan kartu."));
//         } finally {
//             setSavingNewCard(false);
//         }
//     };

//     const handleMoveCard = async (
//         cardId: number,
//         targetListId: number,
//         targetPosition?: number
//     ) => {
//         if (!activeBoard) return;

//         let movingCard: WorkspaceCard | null = null;
//         for (const l of activeBoard.lists) {
//             const found = l.cards.find((c) => c.id === cardId);
//             if (found) {
//                 movingCard = found;
//                 break;
//             }
//         }
//         if (!movingCard) return;

//         const targetList = activeBoard.lists.find((l) => l.id === targetListId);
//         if (!targetList) return;

//         const finalPos =
//             targetPosition !== undefined ? targetPosition : targetList.cards.length;

//         // Optimistic update di UI agar Drag & Drop terasa instan
//         const prevBoard = activeBoard;
//         const optimisticCard: WorkspaceCard = {
//             ...movingCard,
//             list_id: targetListId,
//             position: finalPos,
//         };

//         const nextLists = activeBoard.lists.map((list) => {
//             const filtered = list.cards.filter((c) => c.id !== cardId);
//             if (list.id === targetListId) {
//                 const clampedPos = Math.min(finalPos, filtered.length);
//                 const inserted = [...filtered];
//                 inserted.splice(clampedPos, 0, optimisticCard);
//                 return {
//                     ...list,
//                     cards: inserted.map((c, idx) => ({ ...c, position: idx })),
//                 };
//             }
//             return {
//                 ...list,
//                 cards: filtered.map((c, idx) => ({ ...c, position: idx })),
//             };
//         });

//         setActiveBoard({ ...activeBoard, lists: nextLists });
//         if (activeCard?.id === cardId) {
//             setActiveCard(optimisticCard);
//         }

//         try {
//             const res = await api.post(`/workspace/cards/${cardId}/move`, {
//                 target_list_id: targetListId,
//                 target_position: finalPos,
//             });
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//         } catch (err) {
//             setActiveBoard(prevBoard);
//             showToast("error", extractApiError(err, "Gagal memindahkan kartu."));
//         }
//     };

//     const handleUpdateCardPatch = async (
//         cardId: number,
//         patch: Record<string, unknown>,
//         silent = true
//     ) => {
//         setSavingCardMeta(true);
//         try {
//             const res = await api.put(`/workspace/cards/${cardId}`, patch);
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//             if (!silent) {
//                 showToast("success", "Perubahan kartu tersimpan.");
//             }
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menyimpan perubahan kartu."));
//         } finally {
//             setSavingCardMeta(false);
//         }
//     };

//     const handleDeleteCard = async (cardId: number) => {
//         if (
//             !window.confirm(
//                 tr(
//                     "workspace.confirmDeleteCard",
//                     "Hapus kartu ini beserta seluruh lampirannya secara permanen?"
//                 )
//             )
//         ) {
//             return;
//         }
//         try {
//             await api.delete(`/workspace/cards/${cardId}`);
//             setActiveBoard((prev) =>
//                 prev
//                     ? {
//                         ...prev,
//                         lists: prev.lists.map((l) => ({
//                             ...l,
//                             cards: l.cards.filter((c) => c.id !== cardId),
//                         })),
//                     }
//                     : prev
//             );
//             setActiveCard(null);
//             showToast("success", "Kartu berhasil dihapus.");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menghapus kartu."));
//         }
//     };

//     // ==================== ATTACHMENTS, CHECKLISTS & COMMENTS ====================
//     const handleUploadFiles = async (cardId: number, fileList: FileList | null) => {
//         if (!fileList || fileList.length === 0) return;
//         setUploadingFiles(true);
//         try {
//             const fd = new FormData();
//             Array.from(fileList).forEach((f) => fd.append("files[]", f));

//             const res = await api.post(
//                 `/workspace/cards/${cardId}/attachments`,
//                 fd,
//                 { headers: { "Content-Type": "multipart/form-data" } }
//             );
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//             showToast("success", res.data?.message || "File berhasil diunggah.");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal mengunggah lampiran."));
//         } finally {
//             setUploadingFiles(false);
//             if (fileInputRef.current) fileInputRef.current.value = "";
//         }
//     };

//     const handleDeleteAttachment = async (attachmentId: number) => {
//         if (!window.confirm("Hapus file lampiran ini?")) return;
//         try {
//             const res = await api.delete(`/workspace/attachments/${attachmentId}`);
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//             showToast("success", "Lampiran dihapus.");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menghapus lampiran."));
//         }
//     };

//     const handleAddChecklist = async (e: FormEvent) => {
//         e.preventDefault();
//         if (!activeCard || !newChecklistText.trim()) return;
//         try {
//             const res = await api.post(
//                 `/workspace/cards/${activeCard.id}/checklists`,
//                 { title: newChecklistText.trim() }
//             );
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//             setNewChecklistText("");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menambah checklist."));
//         }
//     };

//     const handleToggleChecklist = async (item: WorkspaceChecklist) => {
//         try {
//             const res = await api.put(`/workspace/checklists/${item.id}`, {
//                 is_done: !item.is_done,
//             });
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal memperbarui checklist."));
//         }
//     };

//     const handleDeleteChecklist = async (id: number) => {
//         try {
//             const res = await api.delete(`/workspace/checklists/${id}`);
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menghapus checklist."));
//         }
//     };

//     const handleAddComment = async (e: FormEvent) => {
//         e.preventDefault();
//         if (!activeCard || !newCommentText.trim()) return;
//         try {
//             const res = await api.post(`/workspace/cards/${activeCard.id}/comments`, {
//                 body: newCommentText.trim(),
//             });
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//             setNewCommentText("");
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal mengirim komentar."));
//         }
//     };

//     const handleDeleteComment = async (id: number) => {
//         try {
//             const res = await api.delete(`/workspace/comments/${id}`);
//             if (res.data?.data) {
//                 syncCardInState(res.data.data);
//             }
//         } catch (err) {
//             showToast("error", extractApiError(err, "Gagal menghapus komentar."));
//         }
//     };

//     // ==================== DRAG & DROP HANDLERS ====================
//     //   const onCardDragStart = (
//     //     e: DragEvent,
//     //     cardId: number,
//     //     fromListId: number
//     //   ) => {
//     //     setDraggedCard({ cardId, fromListId });
//     //     e.dataTransfer.effectAllowed = "move";
//     //     e.dataTransfer.setData("text/plain", String(cardId));
//     //   };

//     //   const onListDragOver = (e: DragEvent, listId: number) => {
//     //     e.preventDefault();
//     //     e.dataTransfer.dropEffect = "move";
//     //     if (dragOverListId !== listId) setDragOverListId(listId);
//     //   };

//     //   const onListDrop = (e: DragEvent, targetListId: number, targetIdx?: number) => {
//     //     e.preventDefault();
//     //     e.stopPropagation();
//     //     setDragOverListId(null);
//     //     if (!draggedCard) return;
//     //     const { cardId } = draggedCard;
//     //     setDraggedCard(null);
//     //     void handleMoveCard(cardId, targetListId, targetIdx);
//     //   };

//     // ==================== DRAG & DROP HANDLERS (LIST & CARD) ====================
//     const resetAllDragStates = useCallback(() => {
//         setDraggedCard(null);
//         setDragOverListId(null);
//         setDragOverCard(null);
//         setDraggedListId(null);
//         setDragOverListDrop(null);
//     }, []);

//     // Auto-scroll horizontal halus saat menyeret mendekati tepi kiri/kanan board
//     const handleBoardDragOverAutoScroll = (e: DragEvent<HTMLDivElement>) => {
//         if (!draggedListId && !draggedCard) return;
//         const container = boardScrollRef.current;
//         if (!container) return;

//         const rect = container.getBoundingClientRect();
//         const edgeThreshold = 85;
//         const scrollStep = 18;

//         if (e.clientX - rect.left < edgeThreshold) {
//             container.scrollLeft -= scrollStep;
//         } else if (rect.right - e.clientX < edgeThreshold) {
//             container.scrollLeft += scrollStep;
//         }
//     };

//     // --- DRAG & DROP KOLOM (LIST) KIRI / KANAN ---
//     const handleReorderListDrop = async (
//         sourceListId: number,
//         targetListId: number,
//         position: "left" | "right"
//     ) => {
//         if (!activeBoard || sourceListId === targetListId) return;

//         const prevLists = activeBoard.lists;
//         const movingList = prevLists.find((l) => l.id === sourceListId);
//         if (!movingList) return;

//         const remaining = prevLists.filter((l) => l.id !== sourceListId);
//         const targetIdx = remaining.findIndex((l) => l.id === targetListId);
//         if (targetIdx < 0) return;

//         const insertIdx = position === "left" ? targetIdx : targetIdx + 1;
//         const reordered = [...remaining];
//         reordered.splice(insertIdx, 0, movingList);

//         // Lewati request API jika urutan tidak berubah
//         const isUnchanged = reordered.every((l, idx) => l.id === prevLists[idx]?.id);
//         if (isUnchanged) return;

//         const normalized = reordered.map((l, idx) => ({ ...l, position: idx }));
//         setActiveBoard({ ...activeBoard, lists: normalized });

//         try {
//             await api.post("/workspace/lists/reorder", {
//                 board_id: activeBoard.id,
//                 list_ids: normalized.map((l) => l.id),
//             });
//         } catch (err) {
//             setActiveBoard({ ...activeBoard, lists: prevLists });
//             showToast("error", extractApiError(err, "Gagal memindahkan urutan kolom."));
//         }
//     };

//     const onListHeaderDragStart = (e: DragEvent, listId: number) => {
//         setOpenListMenuId(null);
//         setDraggedCard(null);
//         setDragOverCard(null);
//         setDraggedListId(listId);
//         e.dataTransfer.effectAllowed = "move";
//         e.dataTransfer.setData("text/plain", `list:${listId}`);

//         // Tampilkan seluruh kolom sebagai bayangan drag (persis Trello)
//         const listEl = listRefs.current[listId];
//         if (listEl) {
//             const rect = listEl.getBoundingClientRect();
//             e.dataTransfer.setDragImage(
//                 listEl,
//                 Math.max(0, e.clientX - rect.left),
//                 Math.max(0, e.clientY - rect.top)
//             );
//         }
//     };

//     // --- DRAG & DROP KARTU (CARD) ---
//     const onCardDragStart = (
//         e: DragEvent,
//         cardId: number,
//         fromListId: number
//     ) => {
//         e.stopPropagation(); // Cegah event naik memicu drag kolom
//         setDraggedListId(null);
//         setDragOverListDrop(null);
//         setDraggedCard({ cardId, fromListId });
//         e.dataTransfer.effectAllowed = "move";
//         e.dataTransfer.setData("text/plain", `card:${cardId}`);
//     };

//     const onCardDragOver = (
//         e: DragEvent<HTMLDivElement>,
//         listId: number,
//         cardIdx: number
//     ) => {
//         // Jika yang diseret adalah Kolom, biarkan event naik ke wrapper kolom
//         if (draggedListId !== null) return;
//         if (!draggedCard) return;

//         e.preventDefault();
//         e.stopPropagation();
//         e.dataTransfer.dropEffect = "move";

//         const rect = e.currentTarget.getBoundingClientRect();
//         const isBottomHalf = e.clientY > rect.top + rect.height / 2;
//         const insertIndex = isBottomHalf ? cardIdx + 1 : cardIdx;

//         if (dragOverListId !== listId) setDragOverListId(listId);
//         if (
//             !dragOverCard ||
//             dragOverCard.listId !== listId ||
//             dragOverCard.insertIndex !== insertIndex
//         ) {
//             setDragOverCard({ listId, insertIndex });
//         }
//     };

//     const onCardDrop = (e: DragEvent, listId: number, cardIdx: number) => {
//         if (draggedListId !== null) return; // Biarkan drop ditangani oleh kolom
//         if (!draggedCard || !activeBoard) return;

//         e.preventDefault();
//         e.stopPropagation();

//         const { cardId, fromListId } = draggedCard;
//         const rawInsertPos =
//             dragOverCard && dragOverCard.listId === listId
//                 ? dragOverCard.insertIndex
//                 : cardIdx;

//         // Sesuaikan indeks jika berpindah dalam kolom yang sama (karena kartu asal dilepas dulu)
//         let adjustedPos = rawInsertPos;
//         if (fromListId === listId) {
//             const currentList = activeBoard.lists.find((l) => l.id === listId);
//             const fromIdx = currentList?.cards.findIndex((c) => c.id === cardId) ?? -1;
//             if (fromIdx >= 0 && fromIdx < rawInsertPos) {
//                 adjustedPos = Math.max(0, rawInsertPos - 1);
//             }
//         }

//         resetAllDragStates();
//         void handleMoveCard(cardId, listId, adjustedPos);
//     };

//     // --- CONTAINER KOLOM DRAG OVER & DROP (MENANGANI KOLOM & KARTU) ---
//     const onListContainerDragOver = (
//         e: DragEvent<HTMLDivElement>,
//         listId: number
//     ) => {
//         e.preventDefault();
//         e.dataTransfer.dropEffect = "move";

//         if (draggedListId !== null) {
//             if (draggedListId === listId) {
//                 if (dragOverListDrop !== null) setDragOverListDrop(null);
//                 return;
//             }
//             const rect = e.currentTarget.getBoundingClientRect();
//             const position: "left" | "right" =
//                 e.clientX < rect.left + rect.width / 2 ? "left" : "right";

//             if (
//                 !dragOverListDrop ||
//                 dragOverListDrop.listId !== listId ||
//                 dragOverListDrop.position !== position
//             ) {
//                 setDragOverListDrop({ listId, position });
//             }
//             return;
//         }

//         if (draggedCard !== null) {
//             if (dragOverListId !== listId) setDragOverListId(listId);
//         }
//     };

//     const onListContainerDrop = (e: DragEvent, targetListId: number) => {
//         e.preventDefault();
//         e.stopPropagation();

//         if (draggedListId !== null) {
//             const sourceId = draggedListId;
//             const dropPos =
//                 dragOverListDrop && dragOverListDrop.listId === targetListId
//                     ? dragOverListDrop.position
//                     : "right";
//             resetAllDragStates();
//             void handleReorderListDrop(sourceId, targetListId, dropPos);
//             return;
//         }

//         if (draggedCard !== null) {
//             const { cardId } = draggedCard;
//             resetAllDragStates();
//             void handleMoveCard(cardId, targetListId);
//         }
//     };

//     // ==================== RENDER CARD COMPONENT ====================
//     const renderKanbanCard = (card: WorkspaceCard, listId: number, idx: number) => {
//         const today = todayIso();
//         const dueStr = card.due_date ? card.due_date.split("T")[0] : "";
//         const isOverdue = Boolean(dueStr) && !card.is_completed && dueStr < today;
//         const isDueToday = Boolean(dueStr) && !card.is_completed && dueStr === today;

//         const totalChecklist = card.checklists.length;
//         const doneChecklist = card.checklists.filter((c) => c.is_done).length;
//         const userCommentsCount = card.comments.filter((c) => !c.is_system).length;

//         const showDropLineAbove =
//             draggedCard !== null &&
//             draggedCard.cardId !== card.id &&
//             dragOverCard?.listId === listId &&
//             dragOverCard.insertIndex === idx;

//         return (
//             // <div
//             //     key={card.id}
//             //     draggable
//             //     onDragStart={(e) => onCardDragStart(e, card.id, listId)}
//             //     onDragOver={(e) => {
//             //         e.preventDefault();
//             //         e.stopPropagation();
//             //     }}
//             //     onDrop={(e) => onListDrop(e, listId, idx)}
//             //     onClick={() => openCardDetail(card)}
//             //     className={`group bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200/90 dark:border-slate-700 hover:ring-2 hover:ring-blue-500 transition-all cursor-pointer overflow-hidden select-none ${draggedCard?.cardId === card.id ? "opacity-40" : ""
//             //         }`}
//             // >
//             <div key={card.id}>
//                 {showDropLineAbove && (
//                     <div className="h-1 bg-blue-500 rounded-full mb-1.5 shadow-sm" />
//                 )}
//                 <div
//                     draggable
//                     onDragStart={(e) => onCardDragStart(e, card.id, listId)}
//                     onDragEnd={resetAllDragStates}
//                     onDragOver={(e) => onCardDragOver(e, listId, idx)}
//                     onDrop={(e) => onCardDrop(e, listId, idx)}
//                     onClick={() => openCardDetail(card)}
//                     className={`group bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200/90 dark:border-slate-700 hover:ring-2 hover:ring-blue-500 transition-all cursor-grab active:cursor-grabbing overflow-hidden select-none ${draggedCard?.cardId === card.id ? "opacity-40 scale-[0.98]" : ""
//                         }`}
//                 >
//                     {/* Cover Thumbnail (persis screenshot Trello untuk bukti transfer / foto dokumen) */}
//                     {card.cover_url && (
//                         <div className="w-full max-h-40 overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700">
//                             <img
//                                 src={card.cover_url}
//                                 alt={card.title}
//                                 loading="lazy"
//                                 className="w-full h-36 object-cover group-hover:scale-[1.02] transition-transform duration-200"
//                             />
//                         </div>
//                     )}

//                     <div className="p-2.5 space-y-2">
//                         {/* Labels */}
//                         {card.labels.length > 0 && (
//                             <div className="flex flex-wrap gap-1">
//                                 {card.labels.map((lblId) => {
//                                     const def = LABEL_CATALOG.find((l) => l.id === lblId);
//                                     if (!def) return null;
//                                     return (
//                                         <span
//                                             key={lblId}
//                                             className={`px-2 py-0.5 rounded text-[10px] font-bold leading-tight ${def.bgClass}`}
//                                         >
//                                             {def.name}
//                                         </span>
//                                     );
//                                 })}
//                             </div>
//                         )}

//                         {/* Reference Code ERP (KBD / PO / SO) */}
//                         {card.reference_code && (
//                             <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 font-mono text-[10px] font-bold">
//                                 <Hash className="w-2.5 h-2.5" />
//                                 {card.reference_code}
//                             </div>
//                         )}

//                         {/* Judul Kartu */}
//                         <div className="flex items-start gap-1.5">
//                             {card.is_completed && (
//                                 <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
//                             )}
//                             <p
//                                 className={`text-[13px] font-semibold leading-snug break-words ${card.is_completed
//                                     ? "line-through text-slate-400 dark:text-slate-500"
//                                     : "text-slate-800 dark:text-slate-100"
//                                     }`}
//                             >
//                                 {card.title}
//                             </p>
//                         </div>

//                         {/* Badges Meta & Avatar PIC */}
//                         {(dueStr ||
//                             card.description ||
//                             card.attachments.length > 0 ||
//                             totalChecklist > 0 ||
//                             userCommentsCount > 0 ||
//                             card.assignee_ids.length > 0) && (
//                                 <div className="flex items-center justify-between gap-2 pt-0.5">
//                                     <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
//                                         {dueStr && (
//                                             <span
//                                                 className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-semibold ${card.is_completed
//                                                     ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
//                                                     : isOverdue
//                                                         ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300"
//                                                         : isDueToday
//                                                             ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
//                                                             : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
//                                                     }`}
//                                             >
//                                                 <Clock className="w-3 h-3" />
//                                                 {formatDate(dueStr)}
//                                             </span>
//                                         )}

//                                         {card.description && (
//                                             <span title="Ada deskripsi">
//                                                 <AlignLeft className="w-3.5 h-3.5" />
//                                             </span>
//                                         )}

//                                         {card.attachments.length > 0 && (
//                                             <span className="inline-flex items-center gap-0.5 font-semibold">
//                                                 <Paperclip className="w-3 h-3" />
//                                                 {card.attachments.length}
//                                             </span>
//                                         )}

//                                         {totalChecklist > 0 && (
//                                             <span
//                                                 className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-semibold ${doneChecklist === totalChecklist
//                                                     ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
//                                                     : ""
//                                                     }`}
//                                             >
//                                                 <CheckSquare className="w-3 h-3" />
//                                                 {doneChecklist}/{totalChecklist}
//                                             </span>
//                                         )}

//                                         {userCommentsCount > 0 && (
//                                             <span className="inline-flex items-center gap-0.5 font-semibold">
//                                                 <MessageSquare className="w-3 h-3" />
//                                                 {userCommentsCount}
//                                             </span>
//                                         )}
//                                     </div>

//                                     {card.assignee_ids.length > 0 && (
//                                         <div className="flex -space-x-1.5 shrink-0">
//                                             {card.assignee_ids.slice(0, 3).map((uid) => {
//                                                 const u = userMap[uid];
//                                                 const name = u?.full_name || u?.name || "U";
//                                                 return (
//                                                     <span
//                                                         key={uid}
//                                                         title={name}
//                                                         className={`w-6 h-6 rounded-full ${getAvatarColor(
//                                                             uid
//                                                         )} text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-800`}
//                                                     >
//                                                         {getInitials(name)}
//                                                     </span>
//                                                 );
//                                             })}
//                                         </div>
//                                     )}
//                                 </div>
//                             )}
//                     </div>
//                 </div>
//             </div>
//         );
//     };

//     return (
//         <div
//             className={`h-screen w-screen flex flex-col overflow-hidden ${currentTheme.bgClass} text-white font-sans select-none`}
//         >
//             {/* TOAST NOTIFICATION */}
//             {toast && (
//                 <div
//                     className={`fixed top-16 right-5 z-[120] px-4 py-2.5 rounded-lg shadow-2xl text-xs font-bold flex items-center gap-2 border ${toast.type === "success"
//                         ? "bg-emerald-600 text-white border-emerald-400"
//                         : "bg-rose-600 text-white border-rose-400"
//                         }`}
//                 >
//                     <span>{toast.msg}</span>
//                     <button
//                         type="button"
//                         onClick={() => setToast(null)}
//                         className="hover:opacity-75"
//                     >
//                         <X className="w-3.5 h-3.5" />
//                     </button>
//                 </div>
//             )}

//             {/* ==================== TOP BAR (FULL-SCREEN, ADA TOMBOL KEMBALI KE DASHBOARD) ==================== */}
//             <header
//                 className={`h-12 ${currentTheme.topBarClass} border-b border-white/15 px-3 flex items-center justify-between gap-3 shrink-0 backdrop-blur-md z-30`}
//             >
//                 {/* Kiri: Tombol Kembali ke Dashboard + Brand */}
//                 <div className="flex items-center gap-2.5 shrink-0">
//                     <button
//                         type="button"
//                         onClick={() => navigate("/")}
//                         className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border border-white/20 shadow-sm cursor-pointer"
//                         title="Kembali ke Dashboard ERP"
//                     >
//                         <ArrowLeft className="w-4 h-4" />
//                         <span>{tr("workspace.backToDashboard", "Kembali")}</span>
//                     </button>

//                     <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-white/20">
//                         <LayoutGrid className="w-4 h-4 text-sky-300" />
//                         <span className="font-bold text-sm tracking-tight text-white">
//                             BMP Workspace
//                         </span>
//                     </div>
//                 </div>

//                 {/* Tengah: Search Bar 0ms */}
//                 <div className="flex-1 max-w-xl">
//                     <div className="relative">
//                         <Search className="w-4 h-4 text-white/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
//                         <input
//                             type="text"
//                             value={search}
//                             onChange={(e) => setSearch(e.target.value)}
//                             placeholder={tr(
//                                 "workspace.searchPlaceholder",
//                                 "Cari kartu, no. KBD, rekening koran, atau nama file..."
//                             )}
//                             className="w-full pl-9 pr-8 py-1.5 bg-white/15 hover:bg-white/20 focus:bg-white focus:text-slate-900 placeholder-white/75 focus:placeholder-slate-400 text-white text-xs font-medium rounded-lg border border-white/20 outline-none transition-all"
//                         />
//                         {search && (
//                             <button
//                                 type="button"
//                                 onClick={() => setSearch("")}
//                                 className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"
//                             >
//                                 <X className="w-3.5 h-3.5" />
//                             </button>
//                         )}
//                     </div>
//                 </div>

//                 {/* Kanan: Tombol Buat Board & Refresh */}
//                 <div className="flex items-center gap-2 shrink-0">
//                     <button
//                         type="button"
//                         onClick={() => {
//                             setNewBoardName("");
//                             setNewBoardDesc("");
//                             setNewBoardTheme("trello-blue");
//                             setNewBoardPreset(true);
//                             setShowCreateBoardModal(true);
//                         }}
//                         className="inline-flex items-center gap-1 bg-sky-500 hover:bg-sky-400 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
//                     >
//                         <Plus className="w-3.5 h-3.5" />
//                         <span className="hidden sm:inline">
//                             {tr("workspace.newBoard", "Board Baru")}
//                         </span>
//                     </button>

//                     <button
//                         type="button"
//                         onClick={() => fetchWorkspace(activeBoard?.id, true)}
//                         disabled={refreshing}
//                         title="Segarkan Board"
//                         className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
//                     >
//                         <RefreshCw
//                             className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
//                         />
//                     </button>
//                 </div>
//             </header>

//             {/* ==================== SUB-HEADER BOARD (JUDUL, BINTANG, TEMA, FILTER, MEMBER) ==================== */}
//             <div
//                 className={`min-h-12 ${currentTheme.subBarClass} px-4 py-2 flex flex-wrap items-center justify-between gap-3 shrink-0 backdrop-blur-sm border-b border-white/10 z-20`}
//             >
//                 <div className="flex items-center gap-2.5 flex-wrap">
//                     {editingBoardName && activeBoard ? (
//                         <form
//                             onSubmit={(e) => {
//                                 e.preventDefault();
//                                 setEditingBoardName(false);
//                                 if (
//                                     boardNameDraft.trim() &&
//                                     boardNameDraft.trim() !== activeBoard.name
//                                 ) {
//                                     handleUpdateBoard({ name: boardNameDraft.trim() });
//                                 }
//                             }}
//                             className="flex items-center gap-1"
//                         >
//                             <input
//                                 type="text"
//                                 autoFocus
//                                 value={boardNameDraft}
//                                 onChange={(e) => setBoardNameDraft(e.target.value)}
//                                 onBlur={() => {
//                                     setEditingBoardName(false);
//                                     if (
//                                         boardNameDraft.trim() &&
//                                         boardNameDraft.trim() !== activeBoard.name
//                                     ) {
//                                         handleUpdateBoard({ name: boardNameDraft.trim() });
//                                     }
//                                 }}
//                                 className="px-2.5 py-1 rounded bg-white text-slate-900 font-bold text-sm outline-none"
//                             />
//                         </form>
//                     ) : (
//                         <button
//                             type="button"
//                             onClick={() => {
//                                 if (!activeBoard) return;
//                                 setBoardNameDraft(activeBoard.name);
//                                 setEditingBoardName(true);
//                             }}
//                             className="text-base font-extrabold text-white hover:bg-white/15 px-2.5 py-1 rounded-lg transition-colors"
//                             title="Klik untuk ubah nama board"
//                         >
//                             {activeBoard?.name || "PT BMP Accounting"}
//                         </button>
//                     )}

//                     {activeBoard && (
//                         <button
//                             type="button"
//                             onClick={() =>
//                                 handleUpdateBoard({ is_starred: !activeBoard.is_starred })
//                             }
//                             className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
//                             title="Favoritkan Board"
//                         >
//                             <Star
//                                 className={`w-4 h-4 ${activeBoard.is_starred
//                                     ? "fill-amber-400 text-amber-400"
//                                     : "text-white/80"
//                                     }`}
//                             />
//                         </button>
//                     )}

//                     <div className="hidden md:flex items-center gap-2 text-[11px] font-semibold bg-white/10 px-2.5 py-1 rounded-full text-white/90">
//                         <span>{boardStats.totalCards} kartu</span>
//                         <span>•</span>
//                         <span className="inline-flex items-center gap-1">
//                             <Paperclip className="w-3 h-3" /> {boardStats.totalFiles} file
//                         </span>
//                     </div>
//                 </div>

//                 {/* Kanan Sub-Header: Avatar Tim + Filter + Tema */}
//                 <div className="flex items-center gap-2">
//                     {/* Avatar Filter Cepat */}
//                     <div className="hidden lg:flex items-center -space-x-1.5 mr-1">
//                         {users.slice(0, 5).map((u) => {
//                             const name = u.full_name || u.name;
//                             const isSelected = filterAssignee === u.id;
//                             return (
//                                 <button
//                                     key={u.id}
//                                     type="button"
//                                     onClick={() =>
//                                         setFilterAssignee((prev) => (prev === u.id ? null : u.id))
//                                     }
//                                     title={`Filter PIC: ${name}`}
//                                     className={`w-7 h-7 rounded-full ${getAvatarColor(
//                                         u.id
//                                     )} text-white text-[10px] font-bold flex items-center justify-center transition-transform hover:scale-110 ${isSelected
//                                         ? "ring-2 ring-amber-300 scale-110 z-10"
//                                         : "ring-2 ring-white/40"
//                                         }`}
//                                 >
//                                     {getInitials(name)}
//                                 </button>
//                             );
//                         })}
//                     </div>

//                     {/* Popover Filter */}
//                     <div className="relative">
//                         <button
//                             type="button"
//                             onClick={() => {
//                                 setShowFilterMenu((prev) => !prev);
//                                 setShowThemeMenu(false);
//                             }}
//                             className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${hasActiveFilter
//                                 ? "bg-amber-400 text-slate-900"
//                                 : "bg-white/15 hover:bg-white/25 text-white"
//                                 }`}
//                         >
//                             <Filter className="w-3.5 h-3.5" />
//                             <span>{tr("workspace.filterLabel", "Filter")}</span>
//                         </button>

//                         {showFilterMenu && (
//                             <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-3 z-50">
//                                 <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-2">
//                                     <span className="font-bold text-xs uppercase text-slate-500">
//                                         Filter Kartu
//                                     </span>
//                                     <button
//                                         type="button"
//                                         onClick={() => setShowFilterMenu(false)}
//                                         className="text-slate-400 hover:text-rose-500"
//                                     >
//                                         <X className="w-4 h-4" />
//                                     </button>
//                                 </div>

//                                 <div>
//                                     <label className="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">
//                                         Label
//                                     </label>
//                                     <select
//                                         value={filterLabel}
//                                         onChange={(e) => setFilterLabel(e.target.value)}
//                                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs font-semibold"
//                                     >
//                                         <option value="">
//                                             {tr("workspace.allLabels", "Semua Label")}
//                                         </option>
//                                         {LABEL_CATALOG.map((l) => (
//                                             <option key={l.id} value={l.id}>
//                                                 {l.name}
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>

//                                 <div>
//                                     <label className="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">
//                                         Anggota / PIC
//                                     </label>
//                                     <select
//                                         value={filterAssignee ?? ""}
//                                         onChange={(e) =>
//                                             setFilterAssignee(
//                                                 e.target.value ? Number(e.target.value) : null
//                                             )
//                                         }
//                                         className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs font-semibold"
//                                     >
//                                         <option value="">
//                                             {tr("workspace.allMembers", "Semua Anggota")}
//                                         </option>
//                                         {users.map((u) => (
//                                             <option key={u.id} value={u.id}>
//                                                 {u.full_name || u.name} ({u.role || "Staff"})
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>

//                                 <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
//                                     <input
//                                         type="checkbox"
//                                         checked={filterOnlyFiles}
//                                         onChange={(e) => setFilterOnlyFiles(e.target.checked)}
//                                         className="w-4 h-4 rounded text-blue-600"
//                                     />
//                                     {tr("workspace.onlyWithFiles", "Hanya yang ada file")}
//                                 </label>

//                                 {hasActiveFilter && (
//                                     <button
//                                         type="button"
//                                         onClick={() => {
//                                             setSearch("");
//                                             setFilterLabel("");
//                                             setFilterAssignee(null);
//                                             setFilterOnlyFiles(false);
//                                         }}
//                                         className="w-full py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-xs font-bold"
//                                     >
//                                         {tr("workspace.clearFilter", "Reset Filter")}
//                                     </button>
//                                 )}
//                             </div>
//                         )}
//                     </div>

//                     {/* Popover Ganti Tema */}
//                     <div className="relative">
//                         <button
//                             type="button"
//                             onClick={() => {
//                                 setShowThemeMenu((prev) => !prev);
//                                 setShowFilterMenu(false);
//                             }}
//                             className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white/15 hover:bg-white/25 text-white transition-colors"
//                             title={tr("workspace.themeTitle", "Tema Board")}
//                         >
//                             <Palette className="w-3.5 h-3.5" />
//                         </button>

//                         {showThemeMenu && (
//                             <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-3 space-y-2 z-50">
//                                 <div className="text-xs font-bold text-slate-500 uppercase">
//                                     {tr("workspace.themeTitle", "Tema Board")}
//                                 </div>
//                                 <div className="space-y-1">
//                                     {BOARD_THEMES.map((th) => (
//                                         <button
//                                             key={th.id}
//                                             type="button"
//                                             onClick={() => {
//                                                 handleUpdateBoard({ theme: th.id });
//                                                 setShowThemeMenu(false);
//                                             }}
//                                             className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold"
//                                         >
//                                             <span className="flex items-center gap-2">
//                                                 <span
//                                                     className={`w-4 h-4 rounded-full ${th.swatchClass}`}
//                                                 />
//                                                 {th.label}
//                                             </span>
//                                             {activeBoard?.theme === th.id && (
//                                                 <Check className="w-3.5 h-3.5 text-blue-600" />
//                                             )}
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             {/* ==================== KONTEN UTAMA (BOARD / PLANNER / ARSIP FILE) ==================== */}
//             <div className="flex-1 overflow-hidden relative">
//                 {loading ? (
//                     <div className="h-full flex items-center justify-center">
//                         <div className="flex flex-col items-center gap-3">
//                             <div className="w-9 h-9 border-4 border-white border-t-transparent rounded-full animate-spin" />
//                             <span className="text-xs font-bold text-white/90">
//                                 Memuat papan kerja...
//                             </span>
//                         </div>
//                     </div>
//                 ) : viewMode === "board" && activeBoard ? (
//                     /* -------------------- MODE 1: KANBAN BOARD -------------------- */
//                     // <div className="h-full overflow-x-auto overflow-y-hidden px-3 pt-3 pb-20 flex items-start gap-3 custom-scrollbar">
//                     //     {activeBoard.lists.map((list, listIdx) => {
//                     //         const visibleCards = list.cards.filter((c) =>
//                     //             matchesCardFilters(c, list.title)
//                     //         );
//                     //         const isDropTarget = dragOverListId === list.id;

//                     //         return (
//                     //             <div
//                     //                 key={list.id}
//                     //                 onDragOver={(e) => onListDragOver(e, list.id)}
//                     //                 onDragLeave={() => {
//                     //                     if (dragOverListId === list.id) setDragOverListId(null);
//                     //                 }}
//                     //                 onDrop={(e) => onListDrop(e, list.id)}
//                     //                 className={`w-[280px] shrink-0 max-h-full flex flex-col rounded-xl shadow-md transition-all ${isDropTarget
//                     //                     ? "bg-sky-100 dark:bg-slate-800 ring-2 ring-amber-300"
//                     //                     : "bg-[#f1f2f4] dark:bg-slate-900/95"
//                     //                     }`}
//                     //             >
//                     //                 {/* Header Kolom */}
//                     //                 <div className="px-3 pt-2.5 pb-2 flex items-start justify-between gap-2 relative">
//                     //                     {editingListId === list.id ? (
//                     //                         <form
//                     //                             onSubmit={(e) => {
//                     //                                 e.preventDefault();
//                     //                                 handleRenameList(list.id);
//                     //                             }}
//                     //                             className="flex-1"
//                     //                         >
//                     //                             <input
//                     //                                 type="text"
//                     //                                 autoFocus
//                     //                                 value={editingListTitle}
//                     //                                 onChange={(e) => setEditingListTitle(e.target.value)}
//                     //                                 onBlur={() => handleRenameList(list.id)}
//                     //                                 className="w-full px-2 py-1 text-xs font-bold rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-blue-500 outline-none"
//                     //                             />
//                     //                         </form>
//                     //                     ) : (
//                     //                         <button
//                     //                             type="button"
//                     //                             onClick={() => {
//                     //                                 setEditingListId(list.id);
//                     //                                 setEditingListTitle(list.title);
//                     //                             }}
//                     //                             className="flex-1 text-left text-[13px] font-bold text-slate-800 dark:text-slate-100 leading-snug hover:bg-black/5 dark:hover:bg-white/5 px-1.5 py-0.5 rounded"
//                     //                         >
//                     //                             {list.title}
//                     //                         </button>
//                     //                     )}

//                     //                     <div className="flex items-center gap-1 shrink-0">
//                     //                         <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
//                     //                             {visibleCards.length}
//                     //                         </span>
//                     //                         <button
//                     //                             type="button"
//                     //                             onClick={() =>
//                     //                                 setOpenListMenuId((prev) =>
//                     //                                     prev === list.id ? null : list.id
//                     //                                 )
//                     //                             }
//                     //                             className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
//                     //                         >
//                     //                             <MoreHorizontal className="w-4 h-4" />
//                     //                         </button>
//                     //                     </div>

//                     //                     {/* Menu Opsi Kolom */}
//                     //                     {openListMenuId === list.id && (
//                     //                         <div className="absolute right-2 top-10 w-44 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-40 text-xs">
//                     //                             <button
//                     //                                 type="button"
//                     //                                 onClick={() => {
//                     //                                     setOpenListMenuId(null);
//                     //                                     setEditingListId(list.id);
//                     //                                     setEditingListTitle(list.title);
//                     //                                 }}
//                     //                                 className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold"
//                     //                             >
//                     //                                 Ubah Nama Kolom
//                     //                             </button>
//                     //                             {listIdx > 0 && (
//                     //                                 <button
//                     //                                     type="button"
//                     //                                     onClick={() => handleShiftList(list.id, -1)}
//                     //                                     className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold flex items-center gap-1.5"
//                     //                                 >
//                     //                                     <ChevronLeft className="w-3.5 h-3.5" /> Geser Kiri
//                     //                                 </button>
//                     //                             )}
//                     //                             {listIdx < activeBoard.lists.length - 1 && (
//                     //                                 <button
//                     //                                     type="button"
//                     //                                     onClick={() => handleShiftList(list.id, 1)}
//                     //                                     className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold flex items-center gap-1.5"
//                     //                                 >
//                     //                                     <ChevronRight className="w-3.5 h-3.5" /> Geser Kanan
//                     //                                 </button>
//                     //                             )}
//                     //                             <div className="border-t border-slate-200 dark:border-slate-700 my-1" />
//                     //                             <button
//                     //                                 type="button"
//                     //                                 onClick={() => handleDeleteList(list.id)}
//                     //                                 className="w-full text-left px-3 py-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1.5"
//                     //                             >
//                     //                                 <Trash2 className="w-3.5 h-3.5" /> Hapus Kolom
//                     //                             </button>
//                     //                         </div>
//                     //                     )}
//                     //                 </div>

//                     //                 {/* Daftar Kartu di dalam Kolom */}
//                     //                 <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-2 custom-scrollbar min-h-[24px]">
//                     //                     {visibleCards.map((card, idx) =>
//                     //                         renderKanbanCard(card, list.id, idx)
//                     //                     )}
//                     //                 </div>

//                     <div
//                         ref={boardScrollRef}
//                         onDragOver={handleBoardDragOverAutoScroll}
//                         className="h-full overflow-x-auto overflow-y-hidden px-3 pt-3 pb-20 flex items-start gap-3 custom-scrollbar"
//                     >
//                         {activeBoard.lists.map((list, listIdx) => {
//                             const visibleCards = list.cards.filter((c) =>
//                                 matchesCardFilters(c, list.title)
//                             );
//                             const isCardDropTarget =
//                                 draggedCard !== null && dragOverListId === list.id;
//                             const isListBeingDragged = draggedListId === list.id;
//                             const isListDropLeft =
//                                 draggedListId !== null &&
//                                 dragOverListDrop?.listId === list.id &&
//                                 dragOverListDrop.position === "left";
//                             const isListDropRight =
//                                 draggedListId !== null &&
//                                 dragOverListDrop?.listId === list.id &&
//                                 dragOverListDrop.position === "right";
//                             const showDropLineAtBottom =
//                                 draggedCard !== null &&
//                                 dragOverCard?.listId === list.id &&
//                                 dragOverCard.insertIndex >= visibleCards.length;

//                             return (
//                                 <div
//                                     key={list.id}
//                                     ref={(el) => {
//                                         listRefs.current[list.id] = el;
//                                     }}
//                                     onDragOver={(e) => onListContainerDragOver(e, list.id)}
//                                     onDragLeave={(e) => {
//                                         if (!e.currentTarget.contains(e.relatedTarget as Node)) {
//                                             if (dragOverListId === list.id) setDragOverListId(null);
//                                             if (dragOverListDrop?.listId === list.id) {
//                                                 setDragOverListDrop(null);
//                                             }
//                                             if (dragOverCard?.listId === list.id) {
//                                                 setDragOverCard(null);
//                                             }
//                                         }
//                                     }}
//                                     onDrop={(e) => onListContainerDrop(e, list.id)}
//                                     className={`w-[280px] shrink-0 max-h-full flex flex-col rounded-xl shadow-md transition-all relative ${isListBeingDragged
//                                             ? "opacity-45 scale-[0.98] ring-2 ring-white/70"
//                                             : isCardDropTarget
//                                                 ? "bg-sky-100 dark:bg-slate-800 ring-2 ring-amber-300"
//                                                 : "bg-[#f1f2f4] dark:bg-slate-900/95"
//                                         } ${isListDropLeft
//                                             ? "border-l-4 border-l-amber-300"
//                                             : isListDropRight
//                                                 ? "border-r-4 border-r-amber-300"
//                                                 : ""
//                                         }`}
//                                 >
//                                     {/* Header Kolom — Drag di sini untuk geser kolom ke kiri/kanan */}
//                                     <div
//                                         draggable={editingListId !== list.id}
//                                         onDragStart={(e) => onListHeaderDragStart(e, list.id)}
//                                         onDragEnd={resetAllDragStates}
//                                         title="Seret header kolom untuk memindahkan posisi kiri/kanan"
//                                         className={`px-2.5 pt-2.5 pb-2 flex items-start justify-between gap-1.5 relative ${editingListId !== list.id
//                                                 ? "cursor-grab active:cursor-grabbing"
//                                                 : ""
//                                             }`}
//                                     >
//                                         {editingListId !== list.id && (
//                                             <span className="mt-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0">
//                                                 <GripVertical className="w-4 h-4" />
//                                             </span>
//                                         )}

//                                         {editingListId === list.id ? (
//                                             <form
//                                                 onSubmit={(e) => {
//                                                     e.preventDefault();
//                                                     handleRenameList(list.id);
//                                                 }}
//                                                 className="flex-1"
//                                             >
//                                                 <input
//                                                     type="text"
//                                                     autoFocus
//                                                     value={editingListTitle}
//                                                     onChange={(e) => setEditingListTitle(e.target.value)}
//                                                     onBlur={() => handleRenameList(list.id)}
//                                                     className="w-full px-2 py-1 text-xs font-bold rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-blue-500 outline-none"
//                                                 />
//                                             </form>
//                                         ) : (
//                                             <button
//                                                 type="button"
//                                                 onClick={() => {
//                                                     setEditingListId(list.id);
//                                                     setEditingListTitle(list.title);
//                                                 }}
//                                                 className="flex-1 text-left text-[13px] font-bold text-slate-800 dark:text-slate-100 leading-snug hover:bg-black/5 dark:hover:bg-white/5 px-1.5 py-0.5 rounded"
//                                             >
//                                                 {list.title}
//                                             </button>
//                                         )}

//                                         <div className="flex items-center gap-1 shrink-0">
//                                             <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
//                                                 {visibleCards.length}
//                                             </span>
//                                             <button
//                                                 type="button"
//                                                 onClick={() =>
//                                                     setOpenListMenuId((prev) =>
//                                                         prev === list.id ? null : list.id
//                                                     )
//                                                 }
//                                                 className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
//                                             >
//                                                 <MoreHorizontal className="w-4 h-4" />
//                                             </button>
//                                         </div>

//                                         {/* Menu Opsi Kolom (Geser Kiri/Kanan tetap ada sebagai alternatif mobile/touch) */}
//                                         {openListMenuId === list.id && (
//                                             <div className="absolute right-2 top-10 w-44 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-40 text-xs">
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => {
//                                                         setOpenListMenuId(null);
//                                                         setEditingListId(list.id);
//                                                         setEditingListTitle(list.title);
//                                                     }}
//                                                     className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold"
//                                                 >
//                                                     Ubah Nama Kolom
//                                                 </button>
//                                                 {listIdx > 0 && (
//                                                     <button
//                                                         type="button"
//                                                         onClick={() => handleShiftList(list.id, -1)}
//                                                         className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold flex items-center gap-1.5"
//                                                     >
//                                                         <ChevronLeft className="w-3.5 h-3.5" /> Geser Kiri
//                                                     </button>
//                                                 )}
//                                                 {listIdx < activeBoard.lists.length - 1 && (
//                                                     <button
//                                                         type="button"
//                                                         onClick={() => handleShiftList(list.id, 1)}
//                                                         className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold flex items-center gap-1.5"
//                                                     >
//                                                         <ChevronRight className="w-3.5 h-3.5" /> Geser Kanan
//                                                     </button>
//                                                 )}
//                                                 <div className="border-t border-slate-200 dark:border-slate-700 my-1" />
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => handleDeleteList(list.id)}
//                                                     className="w-full text-left px-3 py-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1.5"
//                                                 >
//                                                     <Trash2 className="w-3.5 h-3.5" /> Hapus Kolom
//                                                 </button>
//                                             </div>
//                                         )}
//                                     </div>

//                                     {/* Daftar Kartu di dalam Kolom */}
//                                     <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-2 custom-scrollbar min-h-[24px]">
//                                         {visibleCards.map((card, idx) =>
//                                             renderKanbanCard(card, list.id, idx)
//                                         )}
//                                         {showDropLineAtBottom && (
//                                             <div className="h-1 bg-blue-500 rounded-full mt-1 shadow-sm" />
//                                         )}
//                                     </div>

//                                     {/* Footer Kolom: + Tambah Kartu */}
//                                     <div className="p-2 pt-1">
//                                         {addingCardListId === list.id ? (
//                                             <form
//                                                 onSubmit={(e) => handleAddCard(e, list.id)}
//                                                 className="space-y-2"
//                                             >
//                                                 <textarea
//                                                     autoFocus
//                                                     rows={2}
//                                                     value={newCardTitle}
//                                                     onChange={(e) => setNewCardTitle(e.target.value)}
//                                                     onKeyDown={(e) => {
//                                                         if (e.key === "Enter" && !e.shiftKey) {
//                                                             e.preventDefault();
//                                                             void handleAddCard(e, list.id);
//                                                         } else if (e.key === "Escape") {
//                                                             setAddingCardListId(null);
//                                                             setNewCardTitle("");
//                                                         }
//                                                     }}
//                                                     placeholder={tr(
//                                                         "workspace.addCardPlaceholder",
//                                                         "Masukkan judul kartu (misal: E-Statement Des / No. KBD)..."
//                                                     )}
//                                                     className="w-full p-2.5 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-blue-400 outline-none resize-none shadow-sm"
//                                                 />
//                                                 <div className="flex items-center gap-1.5">
//                                                     <button
//                                                         type="submit"
//                                                         disabled={savingNewCard}
//                                                         className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
//                                                     >
//                                                         {tr("workspace.addCard", "Tambah kartu")}
//                                                     </button>
//                                                     <button
//                                                         type="button"
//                                                         onClick={() => {
//                                                             setAddingCardListId(null);
//                                                             setNewCardTitle("");
//                                                         }}
//                                                         className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white rounded-lg"
//                                                     >
//                                                         <X className="w-4 h-4" />
//                                                     </button>
//                                                 </div>
//                                             </form>
//                                         ) : (
//                                             <button
//                                                 type="button"
//                                                 onClick={() => {
//                                                     setAddingCardListId(list.id);
//                                                     setNewCardTitle("");
//                                                 }}
//                                                 className="w-full flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors"
//                                             >
//                                                 <Plus className="w-4 h-4" />
//                                                 <span>{tr("workspace.addCard", "Tambah kartu")}</span>
//                                             </button>
//                                         )}
//                                     </div>
//                                 </div>
//                             );
//                         })}

//                         {/* Kolom Tambah List Baru */}
//                         <div className="w-[272px] shrink-0">
//                             {addingList ? (
//                                 <form
//                                     onSubmit={handleAddList}
//                                     className="bg-[#f1f2f4] dark:bg-slate-900 rounded-xl p-2.5 shadow-md space-y-2"
//                                 >
//                                     <input
//                                         type="text"
//                                         autoFocus
//                                         value={newListTitle}
//                                         onChange={(e) => setNewListTitle(e.target.value)}
//                                         placeholder={tr(
//                                             "workspace.addListPlaceholder",
//                                             "Nama kolom baru..."
//                                         )}
//                                         className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-bold border border-blue-500 outline-none"
//                                     />
//                                     <div className="flex items-center gap-1.5">
//                                         <button
//                                             type="submit"
//                                             className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
//                                         >
//                                             {tr("workspace.save", "Simpan")}
//                                         </button>
//                                         <button
//                                             type="button"
//                                             onClick={() => {
//                                                 setAddingList(false);
//                                                 setNewListTitle("");
//                                             }}
//                                             className="p-1.5 text-slate-500 hover:text-slate-800"
//                                         >
//                                             <X className="w-4 h-4" />
//                                         </button>
//                                     </div>
//                                 </form>
//                             ) : (
//                                 <button
//                                     type="button"
//                                     onClick={() => setAddingList(true)}
//                                     className="w-full flex items-center gap-2 px-4 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm border border-white/15"
//                                 >
//                                     <Plus className="w-4 h-4" />
//                                     <span>{tr("workspace.addList", "Tambah kolom lain")}</span>
//                                 </button>
//                             )}
//                         </div>
//                     </div>
//                 ) : viewMode === "vault" ? (
//                     /* -------------------- MODE 2: ARSIP DOKUMEN (FILE VAULT) -------------------- */
//                     <div className="h-full overflow-y-auto p-4 pb-24">
//                         <div className="max-w-6xl mx-auto bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
//                             <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
//                                 <div>
//                                     <h2 className="text-lg font-bold flex items-center gap-2">
//                                         <FolderArchive className="w-5 h-5 text-blue-600 dark:text-blue-400" />
//                                         Arsip Dokumen — {activeBoard?.name}
//                                     </h2>
//                                     <p className="text-xs text-slate-500 dark:text-slate-400">
//                                         Seluruh rekening koran, bukti bayar, PDF KBD, dan foto yang
//                                         diunggah di board ini ({vaultEntries.length} file)
//                                     </p>
//                                 </div>
//                             </div>

//                             {vaultEntries.length === 0 ? (
//                                 <div className="p-12 text-center text-slate-500 dark:text-slate-400 text-sm">
//                                     {tr(
//                                         "workspace.vaultEmpty",
//                                         "Belum ada dokumen yang diunggah pada board ini."
//                                     )}
//                                 </div>
//                             ) : (
//                                 <div className="overflow-x-auto">
//                                     <table className="w-full text-left border-collapse min-w-[780px]">
//                                         <thead className="bg-slate-50 dark:bg-slate-800/70 text-xs uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
//                                             <tr>
//                                                 <th className="p-3.5">Dokumen</th>
//                                                 <th className="p-3.5">Kartu &amp; Kolom</th>
//                                                 <th className="p-3.5">Ref ERP</th>
//                                                 <th className="p-3.5">Ukuran</th>
//                                                 <th className="p-3.5">Diunggah</th>
//                                                 <th className="p-3.5 text-center">Aksi</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
//                                             {vaultEntries.map(({ attachment, card, listTitle }) => (
//                                                 <tr
//                                                     key={attachment.id}
//                                                     className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
//                                                 >
//                                                     <td className="p-3.5">
//                                                         <div className="flex items-center gap-3">
//                                                             {attachment.is_image ? (
//                                                                 <img
//                                                                     src={attachment.url}
//                                                                     alt={attachment.file_name}
//                                                                     onClick={() =>
//                                                                         setPreviewImageUrl(attachment.url)
//                                                                     }
//                                                                     className="w-10 h-10 rounded object-cover border border-slate-200 dark:border-slate-700 cursor-zoom-in shrink-0"
//                                                                 />
//                                                             ) : (
//                                                                 <div className="w-10 h-10 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
//                                                                     <FileText className="w-5 h-5" />
//                                                                 </div>
//                                                             )}
//                                                             <div className="min-w-0">
//                                                                 <a
//                                                                     href={attachment.url}
//                                                                     target="_blank"
//                                                                     rel="noreferrer"
//                                                                     className="font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 block truncate max-w-[260px]"
//                                                                 >
//                                                                     {attachment.file_name}
//                                                                 </a>
//                                                                 <span className="text-[11px] text-slate-400">
//                                                                     {attachment.mime_type || "file"}
//                                                                 </span>
//                                                             </div>
//                                                         </div>
//                                                     </td>
//                                                     <td className="p-3.5">
//                                                         <button
//                                                             type="button"
//                                                             onClick={() => openCardDetail(card)}
//                                                             className="text-left group"
//                                                         >
//                                                             <div className="font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">
//                                                                 {card.title}
//                                                             </div>
//                                                             <span className="text-[11px] text-slate-500">
//                                                                 {listTitle}
//                                                             </span>
//                                                         </button>
//                                                     </td>
//                                                     <td className="p-3.5 text-xs font-mono font-bold text-orange-600 dark:text-orange-400">
//                                                         {card.reference_code || "-"}
//                                                     </td>
//                                                     <td className="p-3.5 text-xs text-slate-500">
//                                                         {formatFileSize(attachment.file_size)}
//                                                     </td>
//                                                     <td className="p-3.5 text-xs text-slate-500">
//                                                         <div className="font-semibold text-slate-700 dark:text-slate-300">
//                                                             {attachment.uploader_name || "-"}
//                                                         </div>
//                                                         <div>{formatDate(attachment.created_at)}</div>
//                                                     </td>
//                                                     <td className="p-3.5 text-center">
//                                                         <a
//                                                             href={attachment.url}
//                                                             target="_blank"
//                                                             rel="noreferrer"
//                                                             className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 text-xs font-bold"
//                                                         >
//                                                             <Download className="w-3.5 h-3.5" /> Buka
//                                                         </a>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 ) : (
//                     /* -------------------- MODE 3: PLANNER / TENGGAT WAKTU -------------------- */
//                     <div className="h-full overflow-y-auto p-4 pb-24">
//                         <div className="max-w-5xl mx-auto space-y-4">
//                             {plannerGroups.overdue.length === 0 &&
//                                 plannerGroups.dueToday.length === 0 &&
//                                 plannerGroups.upcoming.length === 0 &&
//                                 plannerGroups.completed.length === 0 ? (
//                                 <div className="bg-white/95 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-2xl p-12 text-center shadow-xl">
//                                     <Calendar className="w-10 h-10 mx-auto text-slate-400 mb-2" />
//                                     <p className="text-sm font-semibold">
//                                         {tr(
//                                             "workspace.plannerEmpty",
//                                             "Belum ada kartu yang memiliki tenggat waktu."
//                                         )}
//                                     </p>
//                                 </div>
//                             ) : (
//                                 [
//                                     {
//                                         key: "overdue",
//                                         title: tr("workspace.overdue", "Terlambat (Overdue)"),
//                                         badgeClass: "bg-rose-600 text-white",
//                                         rows: plannerGroups.overdue,
//                                     },
//                                     {
//                                         key: "today",
//                                         title: tr("workspace.dueToday", "Jatuh Tempo Hari Ini"),
//                                         badgeClass: "bg-amber-500 text-white",
//                                         rows: plannerGroups.dueToday,
//                                     },
//                                     {
//                                         key: "upcoming",
//                                         title: tr("workspace.upcoming", "Mendatang"),
//                                         badgeClass: "bg-blue-600 text-white",
//                                         rows: plannerGroups.upcoming,
//                                     },
//                                     {
//                                         key: "done",
//                                         title: tr("workspace.doneGroup", "Sudah Selesai"),
//                                         badgeClass: "bg-emerald-600 text-white",
//                                         rows: plannerGroups.completed,
//                                     },
//                                 ].map(
//                                     (section) =>
//                                         section.rows.length > 0 && (
//                                             <div
//                                                 key={section.key}
//                                                 className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-xl overflow-hidden"
//                                             >
//                                                 <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
//                                                     <span
//                                                         className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${section.badgeClass}`}
//                                                     >
//                                                         {section.rows.length}
//                                                     </span>
//                                                     <h3 className="font-bold text-sm">{section.title}</h3>
//                                                 </div>
//                                                 <div className="divide-y divide-slate-100 dark:divide-slate-800">
//                                                     {section.rows.map(({ card, listTitle }) => (
//                                                         <button
//                                                             key={card.id}
//                                                             type="button"
//                                                             onClick={() => openCardDetail(card)}
//                                                             className="w-full px-5 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center justify-between gap-4 transition-colors"
//                                                         >
//                                                             <div className="min-w-0">
//                                                                 <div className="font-bold text-sm truncate">
//                                                                     {card.title}
//                                                                 </div>
//                                                                 <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
//                                                                     <span>{listTitle}</span>
//                                                                     {card.reference_code && (
//                                                                         <span className="font-mono text-orange-600 font-bold">
//                                                                             • {card.reference_code}
//                                                                         </span>
//                                                                     )}
//                                                                     {card.attachments.length > 0 && (
//                                                                         <span className="inline-flex items-center gap-0.5">
//                                                                             • <Paperclip className="w-3 h-3" />{" "}
//                                                                             {card.attachments.length}
//                                                                         </span>
//                                                                     )}
//                                                                 </div>
//                                                             </div>
//                                                             <span className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0 flex items-center gap-1">
//                                                                 <Calendar className="w-3.5 h-3.5" />
//                                                                 {formatDate(card.due_date)}
//                                                             </span>
//                                                         </button>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         )
//                                 )
//                             )}
//                         </div>
//                     </div>
//                 )}
//             </div>

//             {/* ==================== BOTTOM FLOATING DOCK (PERSIS TRELLO SCREENSHOT) ==================== */}
//             <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30">
//                 <div className="bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-700 px-2 py-1.5 flex items-center gap-1 backdrop-blur-md">
//                     <button
//                         type="button"
//                         onClick={() => setViewMode("board")}
//                         className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${viewMode === "board"
//                             ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
//                             : "hover:bg-slate-100 dark:hover:bg-slate-800"
//                             }`}
//                     >
//                         <LayoutGrid className="w-3.5 h-3.5" />
//                         <span>{tr("workspace.boardView", "Board")}</span>
//                     </button>

//                     <button
//                         type="button"
//                         onClick={() => setViewMode("planner")}
//                         className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${viewMode === "planner"
//                             ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
//                             : "hover:bg-slate-100 dark:hover:bg-slate-800"
//                             }`}
//                     >
//                         <Calendar className="w-3.5 h-3.5" />
//                         <span>{tr("workspace.plannerView", "Planner")}</span>
//                     </button>

//                     <button
//                         type="button"
//                         onClick={() => setViewMode("vault")}
//                         className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${viewMode === "vault"
//                             ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
//                             : "hover:bg-slate-100 dark:hover:bg-slate-800"
//                             }`}
//                     >
//                         <FolderArchive className="w-3.5 h-3.5" />
//                         <span>{tr("workspace.vaultView", "Arsip File")}</span>
//                         <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-200 dark:bg-slate-700">
//                             {boardStats.totalFiles}
//                         </span>
//                     </button>

//                     <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />

//                     <button
//                         type="button"
//                         onClick={() => setShowSwitchBoardModal(true)}
//                         className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
//                     >
//                         <Layers className="w-3.5 h-3.5" />
//                         <span>{tr("workspace.switchBoards", "Ganti Board")}</span>
//                     </button>
//                 </div>
//             </div>

//             {/* ==================== MODAL DETAIL KARTU (TRELLO RICH MODAL) ==================== */}
//             {activeCard && activeBoard && (
//                 <div
//                     className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-3 sm:p-5 backdrop-blur-sm"
//                     onClick={() => setActiveCard(null)}
//                 >
//                     <div
//                         className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 dark:border-slate-700"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         {/* Cover Banner jika ada */}
//                         {activeCard.cover_url && (
//                             <div className="relative h-44 bg-slate-900 shrink-0">
//                                 <img
//                                     src={activeCard.cover_url}
//                                     alt={activeCard.title}
//                                     onClick={() => setPreviewImageUrl(activeCard.cover_url!)}
//                                     className="w-full h-full object-contain cursor-zoom-in"
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() =>
//                                         handleUpdateCardPatch(activeCard.id, {
//                                             cover_attachment_id: null,
//                                         })
//                                     }
//                                     className="absolute bottom-3 right-3 bg-black/70 hover:bg-black text-white px-2.5 py-1 rounded-lg text-xs font-bold"
//                                 >
//                                     {tr("workspace.removeCover", "Hapus Cover")}
//                                 </button>
//                             </div>
//                         )}

//                         {/* Header Modal Kartu */}
//                         <div className="px-6 py-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-start justify-between gap-4 shrink-0">
//                             <div className="flex-1 min-w-0">
//                                 <input
//                                     type="text"
//                                     value={cardTitleDraft}
//                                     onChange={(e) => setCardTitleDraft(e.target.value)}
//                                     onBlur={() => {
//                                         if (
//                                             cardTitleDraft.trim() &&
//                                             cardTitleDraft.trim() !== activeCard.title
//                                         ) {
//                                             handleUpdateCardPatch(activeCard.id, {
//                                                 title: cardTitleDraft.trim(),
//                                             });
//                                         }
//                                     }}
//                                     className="w-full text-lg font-extrabold bg-transparent text-slate-900 dark:text-white outline-none focus:bg-slate-100 dark:focus:bg-slate-700 px-1.5 py-0.5 rounded"
//                                 />
//                                 <div className="mt-1 px-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
//                                     <span className="inline-flex items-center gap-1">
//                                         <ArrowRightLeft className="w-3.5 h-3.5" />
//                                         {tr("workspace.moveCard", "Pindah Kolom")}:
//                                     </span>
//                                     <select
//                                         value={activeCard.list_id}
//                                         onChange={(e) =>
//                                             handleMoveCard(activeCard.id, Number(e.target.value))
//                                         }
//                                         className="border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded px-2 py-0.5 text-xs font-bold outline-none"
//                                     >
//                                         {activeBoard.lists.map((l) => (
//                                             <option key={l.id} value={l.id}>
//                                                 {l.title}
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>
//                             </div>
//                             <button
//                                 type="button"
//                                 onClick={() => setActiveCard(null)}
//                                 className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 hover:text-rose-500 text-slate-500"
//                             >
//                                 <X className="w-5 h-5" />
//                             </button>
//                         </div>

//                         {/* Body Modal 2 Kolom */}
//                         <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 select-text">
//                             {/* KOLOM KIRI (UTAMA): Ref Code, Deskripsi, Lampiran, Checklist, Komentar */}
//                             <div className="lg:col-span-2 space-y-6">
//                                 {/* Nomor Referensi ERP */}
//                                 <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
//                                     <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                         <Hash className="w-3.5 h-3.5 text-orange-500" />
//                                         {tr(
//                                             "workspace.refCodeLabel",
//                                             "Nomor Referensi ERP (KBD / PO / SO)"
//                                         )}
//                                     </label>
//                                     <div className="flex gap-2">
//                                         <input
//                                             type="text"
//                                             value={cardRefDraft}
//                                             onChange={(e) => setCardRefDraft(e.target.value)}
//                                             placeholder={tr(
//                                                 "workspace.refCodePlaceholder",
//                                                 "Cth: 001/KBD-BMP/XII/2026"
//                                             )}
//                                             className="flex-1 px-3 py-2 text-xs font-mono font-bold rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
//                                         />
//                                         <button
//                                             type="button"
//                                             disabled={savingCardMeta}
//                                             onClick={() =>
//                                                 handleUpdateCardPatch(
//                                                     activeCard.id,
//                                                     { reference_code: cardRefDraft.trim() || null },
//                                                     false
//                                                 )
//                                             }
//                                             className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
//                                         >
//                                             {tr("workspace.save", "Simpan")}
//                                         </button>
//                                     </div>
//                                 </div>

//                                 {/* Deskripsi */}
//                                 <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
//                                     <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                         <AlignLeft className="w-3.5 h-3.5 text-blue-500" />
//                                         {tr("workspace.cardDesc", "Deskripsi & Catatan")}
//                                     </label>
//                                     <textarea
//                                         rows={3}
//                                         value={cardDescDraft}
//                                         onChange={(e) => setCardDescDraft(e.target.value)}
//                                         placeholder={tr(
//                                             "workspace.cardDescPlaceholder",
//                                             "Tambahkan rincian transaksi, nomor rekening, catatan persetujuan, atau tautan penting..."
//                                         )}
//                                         className="w-full p-3 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
//                                     />
//                                     {cardDescDraft !== (activeCard.description || "") && (
//                                         <div className="flex justify-end gap-2">
//                                             <button
//                                                 type="button"
//                                                 onClick={() =>
//                                                     setCardDescDraft(activeCard.description || "")
//                                                 }
//                                                 className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
//                                             >
//                                                 {tr("workspace.cancel", "Batal")}
//                                             </button>
//                                             <button
//                                                 type="button"
//                                                 disabled={savingCardMeta}
//                                                 onClick={() =>
//                                                     handleUpdateCardPatch(
//                                                         activeCard.id,
//                                                         { description: cardDescDraft },
//                                                         false
//                                                     )
//                                                 }
//                                                 className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
//                                             >
//                                                 {tr("workspace.save", "Simpan")}
//                                             </button>
//                                         </div>
//                                     )}
//                                 </div>

//                                 {/* Lampiran Multi-File (Drag & Drop + Klik) */}
//                                 <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
//                                     <div className="flex items-center justify-between">
//                                         <h4 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                             <Paperclip className="w-3.5 h-3.5 text-emerald-600" />
//                                             {tr(
//                                                 "workspace.attachmentsTitle",
//                                                 "Lampiran Dokumen & Foto"
//                                             )}{" "}
//                                             ({activeCard.attachments.length})
//                                         </h4>
//                                     </div>

//                                     {/* Dropzone Upload */}
//                                     <div
//                                         onDragOver={(e) => {
//                                             e.preventDefault();
//                                             setIsDraggingFiles(true);
//                                         }}
//                                         onDragLeave={() => setIsDraggingFiles(false)}
//                                         onDrop={(e) => {
//                                             e.preventDefault();
//                                             setIsDraggingFiles(false);
//                                             void handleUploadFiles(
//                                                 activeCard.id,
//                                                 e.dataTransfer.files
//                                             );
//                                         }}
//                                         onClick={() => fileInputRef.current?.click()}
//                                         className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${isDraggingFiles
//                                             ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
//                                             : "border-slate-300 dark:border-slate-600 hover:border-blue-400 bg-slate-50/70 dark:bg-slate-900/40"
//                                             }`}
//                                     >
//                                         <input
//                                             ref={fileInputRef}
//                                             type="file"
//                                             multiple
//                                             accept=".jpg,.jpeg,.png,.webp,.gif,.pdf,.xls,.xlsx,.csv,.doc,.docx,.txt,.zip"
//                                             onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                                                 handleUploadFiles(activeCard.id, e.target.files)
//                                             }
//                                             className="hidden"
//                                         />
//                                         <Upload className="w-5 h-5 mx-auto text-blue-600 dark:text-blue-400 mb-1" />
//                                         <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
//                                             {uploadingFiles
//                                                 ? tr("workspace.uploading", "Mengunggah...")
//                                                 : tr(
//                                                     "workspace.uploadHint",
//                                                     "Klik atau seret file ke sini (PDF, Excel, CSV, Word, JPG/PNG — Maks 10MB)"
//                                                 )}
//                                         </p>
//                                     </div>

//                                     {/* Daftar Lampiran */}
//                                     {activeCard.attachments.length > 0 && (
//                                         <div className="space-y-2">
//                                             {activeCard.attachments.map((att) => {
//                                                 const isCover =
//                                                     activeCard.cover_attachment_id === att.id;
//                                                 return (
//                                                     <div
//                                                         key={att.id}
//                                                         className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/40"
//                                                     >
//                                                         <div className="flex items-center gap-3 min-w-0">
//                                                             {att.is_image ? (
//                                                                 <img
//                                                                     src={att.url}
//                                                                     alt={att.file_name}
//                                                                     onClick={() => setPreviewImageUrl(att.url)}
//                                                                     className="w-12 h-12 rounded object-cover border border-slate-200 dark:border-slate-700 cursor-zoom-in shrink-0"
//                                                                 />
//                                                             ) : (
//                                                                 <div className="w-12 h-12 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0">
//                                                                     <FileText className="w-5 h-5" />
//                                                                 </div>
//                                                             )}
//                                                             <div className="min-w-0">
//                                                                 <a
//                                                                     href={att.url}
//                                                                     target="_blank"
//                                                                     rel="noreferrer"
//                                                                     className="text-xs font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 block truncate"
//                                                                 >
//                                                                     {att.file_name}
//                                                                 </a>
//                                                                 <div className="text-[11px] text-slate-500 mt-0.5">
//                                                                     {formatFileSize(att.file_size)} •{" "}
//                                                                     {att.uploader_name} •{" "}
//                                                                     {formatDate(att.created_at)}
//                                                                 </div>
//                                                                 <div className="flex flex-wrap items-center gap-2 mt-1">
//                                                                     <a
//                                                                         href={att.url}
//                                                                         target="_blank"
//                                                                         rel="noreferrer"
//                                                                         className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
//                                                                     >
//                                                                         <ExternalLink className="w-3 h-3" /> Buka
//                                                                     </a>
//                                                                     {att.is_image && (
//                                                                         <button
//                                                                             type="button"
//                                                                             onClick={() =>
//                                                                                 handleUpdateCardPatch(activeCard.id, {
//                                                                                     cover_attachment_id: isCover
//                                                                                         ? null
//                                                                                         : att.id,
//                                                                                 })
//                                                                             }
//                                                                             className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5"
//                                                                         >
//                                                                             <ImageIcon className="w-3 h-3" />
//                                                                             {isCover
//                                                                                 ? tr(
//                                                                                     "workspace.removeCover",
//                                                                                     "Hapus Cover"
//                                                                                 )
//                                                                                 : tr(
//                                                                                     "workspace.makeCover",
//                                                                                     "Jadikan Cover"
//                                                                                 )}
//                                                                         </button>
//                                                                     )}
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                         <button
//                                                             type="button"
//                                                             onClick={() => handleDeleteAttachment(att.id)}
//                                                             className="p-1.5 text-slate-400 hover:text-rose-600 rounded shrink-0"
//                                                             title="Hapus lampiran"
//                                                         >
//                                                             <Trash2 className="w-4 h-4" />
//                                                         </button>
//                                                     </div>
//                                                 );
//                                             })}
//                                         </div>
//                                     )}
//                                 </div>

//                                 {/* Checklist */}
//                                 <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
//                                     <div className="flex items-center justify-between">
//                                         <h4 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                             <CheckSquare className="w-3.5 h-3.5 text-indigo-500" />
//                                             {tr("workspace.checklistTitle", "Daftar Tugas (Checklist)")}
//                                         </h4>
//                                         {activeCard.checklists.length > 0 && (
//                                             <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
//                                                 {Math.round(
//                                                     (activeCard.checklists.filter((c) => c.is_done)
//                                                         .length /
//                                                         activeCard.checklists.length) *
//                                                     100
//                                                 )}
//                                                 %
//                                             </span>
//                                         )}
//                                     </div>

//                                     {activeCard.checklists.length > 0 && (
//                                         <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
//                                             <div
//                                                 className="h-full bg-emerald-500 transition-all duration-300"
//                                                 style={{
//                                                     width: `${(activeCard.checklists.filter((c) => c.is_done)
//                                                         .length /
//                                                         activeCard.checklists.length) *
//                                                         100
//                                                         }%`,
//                                                 }}
//                                             />
//                                         </div>
//                                     )}

//                                     <div className="space-y-1.5">
//                                         {activeCard.checklists.map((ck) => (
//                                             <div
//                                                 key={ck.id}
//                                                 className="flex items-center justify-between gap-2 p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                             >
//                                                 <label className="flex items-center gap-2.5 flex-1 cursor-pointer">
//                                                     <input
//                                                         type="checkbox"
//                                                         checked={ck.is_done}
//                                                         onChange={() => handleToggleChecklist(ck)}
//                                                         className="w-4 h-4 rounded text-emerald-600"
//                                                     />
//                                                     <span
//                                                         className={`text-sm ${ck.is_done
//                                                             ? "line-through text-slate-400"
//                                                             : "text-slate-800 dark:text-slate-100 font-medium"
//                                                             }`}
//                                                     >
//                                                         {ck.title}
//                                                     </span>
//                                                 </label>
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => handleDeleteChecklist(ck.id)}
//                                                     className="p-1 text-slate-400 hover:text-rose-500"
//                                                 >
//                                                     <Trash2 className="w-3.5 h-3.5" />
//                                                 </button>
//                                             </div>
//                                         ))}
//                                     </div>

//                                     <form onSubmit={handleAddChecklist} className="flex gap-2">
//                                         <input
//                                             type="text"
//                                             value={newChecklistText}
//                                             onChange={(e) => setNewChecklistText(e.target.value)}
//                                             placeholder={tr(
//                                                 "workspace.addChecklistPh",
//                                                 "Tambah item checklist..."
//                                             )}
//                                             className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
//                                         />
//                                         <button
//                                             type="submit"
//                                             className="px-3.5 py-2 rounded-lg bg-slate-800 dark:bg-blue-600 hover:opacity-90 text-white text-xs font-bold"
//                                         >
//                                             <Plus className="w-4 h-4" />
//                                         </button>
//                                     </form>
//                                 </div>

//                                 {/* Komentar & Aktivitas */}
//                                 <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
//                                     <div className="flex items-center justify-between">
//                                         <h4 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                             <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
//                                             {tr("workspace.commentsTitle", "Komentar & Aktivitas")}
//                                         </h4>
//                                         <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 cursor-pointer">
//                                             <input
//                                                 type="checkbox"
//                                                 checked={showSystemLogs}
//                                                 onChange={(e) => setShowSystemLogs(e.target.checked)}
//                                                 className="rounded"
//                                             />
//                                             {tr("workspace.showSystemLog", "Tampilkan log sistem")}
//                                         </label>
//                                     </div>

//                                     <form onSubmit={handleAddComment} className="flex gap-2">
//                                         <input
//                                             type="text"
//                                             value={newCommentText}
//                                             onChange={(e) => setNewCommentText(e.target.value)}
//                                             placeholder={tr(
//                                                 "workspace.commentPlaceholder",
//                                                 "Tulis komentar atau catatan untuk tim..."
//                                             )}
//                                             className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
//                                         />
//                                         <button
//                                             type="submit"
//                                             className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1"
//                                         >
//                                             <Send className="w-3.5 h-3.5" />
//                                             {tr("workspace.sendComment", "Kirim")}
//                                         </button>
//                                     </form>

//                                     <div className="space-y-2 max-h-56 overflow-y-auto">
//                                         {activeCard.comments
//                                             .filter((cm) => showSystemLogs || !cm.is_system)
//                                             .map((cm) => (
//                                                 <div
//                                                     key={cm.id}
//                                                     className={`p-2.5 rounded-lg text-xs ${cm.is_system
//                                                         ? "bg-slate-50 dark:bg-slate-900/40 text-slate-500 italic"
//                                                         : "bg-blue-50/60 dark:bg-slate-700/60 border border-blue-100 dark:border-slate-600"
//                                                         }`}
//                                                 >
//                                                     <div className="flex items-center justify-between gap-2 mb-1">
//                                                         <span className="font-bold text-slate-700 dark:text-slate-200 not-italic">
//                                                             {cm.user_name}
//                                                         </span>
//                                                         <div className="flex items-center gap-2">
//                                                             <span className="text-[10px] text-slate-400">
//                                                                 {formatDate(cm.created_at)}
//                                                             </span>
//                                                             {!cm.is_system && (
//                                                                 <button
//                                                                     type="button"
//                                                                     onClick={() => handleDeleteComment(cm.id)}
//                                                                     className="text-slate-400 hover:text-rose-500"
//                                                                 >
//                                                                     <Trash2 className="w-3 h-3" />
//                                                                 </button>
//                                                             )}
//                                                         </div>
//                                                     </div>
//                                                     <p className="whitespace-pre-wrap">{cm.body}</p>
//                                                 </div>
//                                             ))}
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* KOLOM KANAN (SIDEBAR AKSI KARTU) */}
//                             <div className="space-y-4">
//                                 {/* Status Selesai */}
//                                 <button
//                                     type="button"
//                                     onClick={() =>
//                                         handleUpdateCardPatch(activeCard.id, {
//                                             is_completed: !activeCard.is_completed,
//                                         })
//                                     }
//                                     className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${activeCard.is_completed
//                                         ? "bg-emerald-600 text-white"
//                                         : "bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-slate-700 dark:text-slate-200"
//                                         }`}
//                                 >
//                                     <CheckCircle2 className="w-4 h-4" />
//                                     {activeCard.is_completed
//                                         ? tr("workspace.completed", "Selesai")
//                                         : tr("workspace.markComplete", "Tandai Selesai")}
//                                 </button>

//                                 {/* Tenggat Waktu */}
//                                 <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
//                                     <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                         <Calendar className="w-3.5 h-3.5" />
//                                         {tr("workspace.dueDate", "Tenggat Waktu")}
//                                     </label>
//                                     <div className="flex gap-1.5">
//                                         <input
//                                             type="date"
//                                             value={
//                                                 activeCard.due_date
//                                                     ? activeCard.due_date.split("T")[0]
//                                                     : ""
//                                             }
//                                             onChange={(e) =>
//                                                 handleUpdateCardPatch(activeCard.id, {
//                                                     due_date: e.target.value || null,
//                                                 })
//                                             }
//                                             className="flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 dark:[color-scheme:dark]"
//                                         />
//                                         {activeCard.due_date && (
//                                             <button
//                                                 type="button"
//                                                 onClick={() =>
//                                                     handleUpdateCardPatch(activeCard.id, {
//                                                         due_date: null,
//                                                     })
//                                                 }
//                                                 className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg border border-slate-200 dark:border-slate-700"
//                                             >
//                                                 <X className="w-3.5 h-3.5" />
//                                             </button>
//                                         )}
//                                     </div>
//                                 </div>

//                                 {/* Label Kategori */}
//                                 <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
//                                     <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                         <Tag className="w-3.5 h-3.5" />
//                                         {tr("workspace.labels", "Label Kategori")}
//                                     </label>
//                                     <div className="flex flex-wrap gap-1.5">
//                                         {LABEL_CATALOG.map((lbl) => {
//                                             const active = activeCard.labels.includes(lbl.id);
//                                             return (
//                                                 <button
//                                                     key={lbl.id}
//                                                     type="button"
//                                                     onClick={() => {
//                                                         const next = active
//                                                             ? activeCard.labels.filter((l) => l !== lbl.id)
//                                                             : [...activeCard.labels, lbl.id];
//                                                         handleUpdateCardPatch(activeCard.id, {
//                                                             labels: next,
//                                                         });
//                                                     }}
//                                                     className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${active
//                                                         ? `${lbl.bgClass} ring-2 ring-offset-1 ring-blue-500`
//                                                         : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:opacity-80"
//                                                         }`}
//                                                 >
//                                                     <span
//                                                         className={`w-2 h-2 rounded-full ${active ? "bg-white" : lbl.dotClass
//                                                             }`}
//                                                     />
//                                                     {lbl.name}
//                                                 </button>
//                                             );
//                                         })}
//                                     </div>
//                                 </div>

//                                 {/* PIC / Anggota */}
//                                 <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
//                                     <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
//                                         <Users className="w-3.5 h-3.5" />
//                                         {tr("workspace.members", "PIC / Anggota")}
//                                     </label>
//                                     <div className="max-h-40 overflow-y-auto space-y-1">
//                                         {users.map((u) => {
//                                             const name = u.full_name || u.name;
//                                             const assigned = activeCard.assignee_ids.includes(u.id);
//                                             return (
//                                                 <button
//                                                     key={u.id}
//                                                     type="button"
//                                                     onClick={() => {
//                                                         const next = assigned
//                                                             ? activeCard.assignee_ids.filter(
//                                                                 (id) => id !== u.id
//                                                             )
//                                                             : [...activeCard.assignee_ids, u.id];
//                                                         handleUpdateCardPatch(activeCard.id, {
//                                                             assignee_ids: next,
//                                                         });
//                                                     }}
//                                                     className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors ${assigned
//                                                         ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
//                                                         : "hover:bg-slate-100 dark:hover:bg-slate-700"
//                                                         }`}
//                                                 >
//                                                     <span className="flex items-center gap-2 truncate">
//                                                         <span
//                                                             className={`w-5 h-5 rounded-full ${getAvatarColor(
//                                                                 u.id
//                                                             )} text-white text-[9px] font-bold flex items-center justify-center shrink-0`}
//                                                         >
//                                                             {getInitials(name)}
//                                                         </span>
//                                                         <span className="truncate">{name}</span>
//                                                     </span>
//                                                     {assigned && <Check className="w-3.5 h-3.5 shrink-0" />}
//                                                 </button>
//                                             );
//                                         })}
//                                     </div>
//                                 </div>

//                                 {/* Hapus Kartu */}
//                                 <button
//                                     type="button"
//                                     onClick={() => handleDeleteCard(activeCard.id)}
//                                     className="w-full py-2.5 px-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 hover:bg-rose-600 text-rose-600 dark:text-rose-400 hover:text-white border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
//                                 >
//                                     <Trash2 className="w-4 h-4" />
//                                     Hapus Kartu Ini
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* ==================== MODAL SWITCH BOARDS ==================== */}
//             {showSwitchBoardModal && (
//                 <div
//                     className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
//                     onClick={() => setShowSwitchBoardModal(false)}
//                 >
//                     <div
//                         className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
//                             <h3 className="font-bold text-base flex items-center gap-2">
//                                 <Layers className="w-5 h-5 text-blue-600" />
//                                 {tr("workspace.switchBoards", "Ganti Board")}
//                             </h3>
//                             <button
//                                 type="button"
//                                 onClick={() => setShowSwitchBoardModal(false)}
//                                 className="text-slate-400 hover:text-rose-500"
//                             >
//                                 <X className="w-5 h-5" />
//                             </button>
//                         </div>

//                         <div className="p-4 space-y-2 max-h-80 overflow-y-auto">
//                             {boards.map((b) => {
//                                 const th =
//                                     BOARD_THEMES.find((tItem) => tItem.id === b.theme) ??
//                                     BOARD_THEMES[0];
//                                 const isCurrent = activeBoard?.id === b.id;
//                                 return (
//                                     <div
//                                         key={b.id}
//                                         className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-colors ${isCurrent
//                                             ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
//                                             : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
//                                             }`}
//                                     >
//                                         <button
//                                             type="button"
//                                             onClick={() => {
//                                                 setShowSwitchBoardModal(false);
//                                                 if (!isCurrent) fetchWorkspace(b.id);
//                                             }}
//                                             className="flex items-center gap-3 flex-1 text-left min-w-0"
//                                         >
//                                             <span
//                                                 className={`w-8 h-8 rounded-lg ${th.swatchClass} shrink-0`}
//                                             />
//                                             <div className="min-w-0">
//                                                 <div className="font-bold text-sm truncate flex items-center gap-1.5">
//                                                     {b.name}
//                                                     {b.is_starred && (
//                                                         <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
//                                                     )}
//                                                 </div>
//                                                 {b.description && (
//                                                     <div className="text-[11px] text-slate-500 truncate">
//                                                         {b.description}
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         </button>
//                                         {boards.length > 1 && (
//                                             <button
//                                                 type="button"
//                                                 onClick={() => handleDeleteBoard(b.id)}
//                                                 className="p-1.5 text-slate-400 hover:text-rose-600 rounded"
//                                                 title="Hapus Board"
//                                             >
//                                                 <Trash2 className="w-4 h-4" />
//                                             </button>
//                                         )}
//                                     </div>
//                                 );
//                             })}
//                         </div>

//                         <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700">
//                             <button
//                                 type="button"
//                                 onClick={() => {
//                                     setShowSwitchBoardModal(false);
//                                     setShowCreateBoardModal(true);
//                                 }}
//                                 className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
//                             >
//                                 <Plus className="w-4 h-4" />
//                                 {tr("workspace.newBoard", "Board Baru")}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* ==================== MODAL BUAT BOARD BARU ==================== */}
//             {showCreateBoardModal && (
//                 <div
//                     className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
//                     onClick={() => setShowCreateBoardModal(false)}
//                 >
//                     <div
//                         className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
//                             <h3 className="font-bold text-base">
//                                 {tr("workspace.newBoard", "Board Baru")}
//                             </h3>
//                             <button
//                                 type="button"
//                                 onClick={() => setShowCreateBoardModal(false)}
//                                 className="text-slate-400 hover:text-rose-500"
//                             >
//                                 <X className="w-5 h-5" />
//                             </button>
//                         </div>

//                         <form onSubmit={handleCreateBoard} className="p-5 space-y-4">
//                             <div>
//                                 <label className="block text-xs font-bold mb-1">
//                                     Nama Board *
//                                 </label>
//                                 <input
//                                     type="text"
//                                     required
//                                     autoFocus
//                                     value={newBoardName}
//                                     onChange={(e) => setNewBoardName(e.target.value)}
//                                     placeholder="Cth: Arsip Pajak 2026 / Operasional Gudang"
//                                     className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-bold mb-1">
//                                     Deskripsi (Opsional)
//                                 </label>
//                                 <input
//                                     type="text"
//                                     value={newBoardDesc}
//                                     onChange={(e) => setNewBoardDesc(e.target.value)}
//                                     placeholder="Catatan singkat kegunaan board..."
//                                     className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                                 />
//                             </div>

//                             <div>
//                                 <label className="block text-xs font-bold mb-1.5">
//                                     Pilih Warna Tema
//                                 </label>
//                                 <div className="flex items-center gap-2">
//                                     {BOARD_THEMES.map((th) => (
//                                         <button
//                                             key={th.id}
//                                             type="button"
//                                             onClick={() => setNewBoardTheme(th.id)}
//                                             title={th.label}
//                                             className={`w-8 h-8 rounded-lg ${th.swatchClass} flex items-center justify-center transition-transform ${newBoardTheme === th.id
//                                                 ? "ring-2 ring-offset-2 ring-blue-500 scale-110"
//                                                 : ""
//                                                 }`}
//                                         >
//                                             {newBoardTheme === th.id && (
//                                                 <Check className="w-4 h-4 text-white" />
//                                             )}
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>

//                             <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
//                                 <input
//                                     type="checkbox"
//                                     checked={newBoardPreset}
//                                     onChange={(e) => setNewBoardPreset(e.target.checked)}
//                                     className="w-4 h-4 rounded text-blue-600"
//                                 />
//                                 Buat otomatis kolom standar akuntansi (Resource, E-Statement,
//                                 To-Do KBD, Done, Memo)
//                             </label>

//                             <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
//                                 <button
//                                     type="button"
//                                     onClick={() => setShowCreateBoardModal(false)}
//                                     className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//                                 >
//                                     {tr("workspace.cancel", "Batal")}
//                                 </button>
//                                 <button
//                                     type="submit"
//                                     disabled={savingBoard}
//                                     className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg text-xs font-bold"
//                                 >
//                                     {savingBoard ? "Membuat..." : "Buat Board"}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//             {/* ==================== LIGHTBOX PREVIEW GAMBAR ==================== */}
//             {previewImageUrl && (
//                 <div
//                     className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
//                     onClick={() => setPreviewImageUrl(null)}
//                 >
//                     <button
//                         type="button"
//                         onClick={() => setPreviewImageUrl(null)}
//                         className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white"
//                     >
//                         <X className="w-6 h-6" />
//                     </button>
//                     <img
//                         src={previewImageUrl}
//                         alt="Preview"
//                         className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
//                     />
//                 </div>
//             )}
//         </div>
//     );
// }

// src/pages/WorkspaceBoardPage.tsx
import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
  type FormEvent,
  type DragEvent,
  type ChangeEvent,
} from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Search,
  X,
  Star,
  Paperclip,
  CheckSquare,
  MessageSquare,
  Calendar,
  Tag,
  Users,
  Trash2,
  Upload,
  FileText,
  Image as ImageIcon,
  ExternalLink,
  MoreHorizontal,
  LayoutGrid,
  FolderArchive,
  Clock,
  CheckCircle2,
  Palette,
  RefreshCw,
  ArrowRightLeft,
  Send,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Hash,
  AlignLeft,
  Layers,
  Check,
  GripVertical,
  Link2,
  History,
  FileSpreadsheet,
  Presentation,
  HardDrive,
  Pin,
  Eye,
  Zap,
  Archive,
  ArrowUpDown,
  Copy,
  RotateCcw,
} from "lucide-react";
import api, { extractApiError } from "../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";

type BoardSummary = {
  id: number;
  name: string;
  description?: string;
  theme: string;
  is_starred: boolean;
};

type UserOption = {
  id: number;
  name: string;
  full_name?: string | null;
  role?: string;
};

type OnlineUser = UserOption & {
  active_card_id?: number | null;
  active_card_title?: string | null;
  last_seen_at?: string | null;
};

type ActivityChangeItem = {
  field: string;
  label: string;
  before?: string | null;
  after?: string | null;
};

type WorkspaceActivityLog = {
  id: number;
  board_id: number;
  list_id?: number | null;
  card_id?: number | null;
  user_id?: number | null;
  user_name: string;
  user_role?: string;
  action: string;
  target_type: string;
  target_title?: string | null;
  summary: string;
  changes: ActivityChangeItem[];
  created_at?: string | null;
};

type WorkspaceAttachment = {
  id: number;
  card_id: number;
  attachment_type?: "file" | "link";
  file_name: string;
  mime_type?: string | null;
  file_size: number;
  is_image: boolean;
  url: string;
  uploaded_by?: number | null;
  uploader_name?: string;
  created_at?: string | null;
};

type WorkspaceChecklist = {
  id: number;
  card_id: number;
  title: string;
  is_done: boolean;
  position: number;
};

type WorkspaceComment = {
  id: number;
  card_id: number;
  user_id?: number | null;
  user_name: string;
  body: string;
  is_system: boolean;
  created_at?: string | null;
};

type WorkspaceCard = {
  id: number;
  board_id: number;
  list_id: number;
  title: string;
  description: string;
  reference_code: string;
  labels: string[];
  assignee_ids: number[];
  due_date?: string | null;
  is_completed: boolean;
  cover_attachment_id?: number | null;
  cover_url?: string | null;
  position: number;
  created_by?: number | null;
  created_at?: string | null;
  updated_at?: string | null;
  attachments: WorkspaceAttachment[];
  checklists: WorkspaceChecklist[];
  comments: WorkspaceComment[];
};

// type WorkspaceList = {
//   id: number;
//   board_id: number;
//   title: string;
//   position: number;
//   cards: WorkspaceCard[];
// };

// type WorkspaceBoardDetail = BoardSummary & {
//   lists: WorkspaceList[];
// };

type ListAutomationRule = {
  id: string;
  trigger: "when_card_added" | "daily_sort" | "monday_sort";
  action_type: "add_label" | "assign_member" | "mark_complete" | "sort_by";
  action_value?: string | null;
  label: string;
  enabled?: boolean;
  last_run_date?: string | null;
};

type WorkspaceList = {
  id: number;
  board_id: number;
  title: string;
  position: number;
  is_pinned?: boolean;
  is_archived?: boolean;
  watcher_ids?: number[];
  is_watching?: boolean;
  automation_rules?: ListAutomationRule[];
  cards: WorkspaceCard[];
};

type ArchivedListItem = { id: number; title: string };
type ArchivedCardItem = {
  id: number;
  list_id: number;
  list_title: string;
  title: string;
  reference_code?: string;
};

type WorkspaceBoardDetail = BoardSummary & {
  lists: WorkspaceList[];
  archivedLists?: ArchivedListItem[];
  archivedCards?: ArchivedCardItem[];
};

type ListMenuSubView =
  | "main"
  | "copy"
  | "move"
  | "move-cards"
  | "sort"
  | "auto-added"
  | "auto-daily"
  | "auto-monday"
  | "auto-rule";

type ViewMode = "board" | "planner" | "vault";

type LabelDef = {
  id: string;
  name: string;
  bgClass: string;
  dotClass: string;
};

const LABEL_CATALOG: LabelDef[] = [
  { id: "kbd", name: "KBD", bgClass: "bg-orange-500 text-white", dotClass: "bg-orange-500" },
  { id: "estatement", name: "E-Statement", bgClass: "bg-sky-600 text-white", dotClass: "bg-sky-600" },
  { id: "urgent", name: "Urgent", bgClass: "bg-rose-600 text-white", dotClass: "bg-rose-600" },
  { id: "pajak", name: "Pajak", bgClass: "bg-purple-600 text-white", dotClass: "bg-purple-600" },
  { id: "memo", name: "Memo Internal", bgClass: "bg-amber-500 text-white", dotClass: "bg-amber-500" },
  { id: "lunas", name: "Lunas / ACC", bgClass: "bg-emerald-600 text-white", dotClass: "bg-emerald-600" },
];

type ThemeDef = {
  id: string;
  label: string;
  bgClass: string;
  topBarClass: string;
  subBarClass: string;
  swatchClass: string;
};

const BOARD_THEMES: ThemeDef[] = [
  {
    id: "trello-blue",
    label: "Trello Blue",
    bgClass: "bg-gradient-to-br from-[#0052CC] via-[#0065FF] to-[#0079BF]",
    topBarClass: "bg-[#003E99]/95",
    subBarClass: "bg-[#004BB8]/70",
    swatchClass: "bg-[#0065FF]",
  },
  {
    id: "ocean-teal",
    label: "Ocean Teal",
    bgClass: "bg-gradient-to-br from-teal-700 via-cyan-700 to-sky-800",
    topBarClass: "bg-teal-950/90",
    subBarClass: "bg-teal-900/60",
    swatchClass: "bg-teal-600",
  },
  {
    id: "indigo-night",
    label: "Indigo Night",
    bgClass: "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-800",
    topBarClass: "bg-slate-950/95",
    subBarClass: "bg-slate-900/75",
    swatchClass: "bg-indigo-800",
  },
  {
    id: "emerald-forest",
    label: "Emerald",
    bgClass: "bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800",
    topBarClass: "bg-emerald-950/90",
    subBarClass: "bg-emerald-900/60",
    swatchClass: "bg-emerald-600",
  },
  {
    id: "sunset-amber",
    label: "Warm Amber",
    bgClass: "bg-gradient-to-br from-orange-700 via-amber-700 to-rose-800",
    topBarClass: "bg-orange-950/90",
    subBarClass: "bg-orange-900/60",
    swatchClass: "bg-orange-600",
  },
];

const AVATAR_COLORS = [
  "bg-blue-600",
  "bg-emerald-600",
  "bg-orange-500",
  "bg-purple-600",
  "bg-rose-600",
  "bg-teal-600",
  "bg-indigo-600",
];

const getInitials = (name?: string | null): string => {
  const clean = (name || "U").trim();
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
};

const getAvatarColor = (id: number) => AVATAR_COLORS[Math.abs(id) % AVATAR_COLORS.length];

const formatFileSize = (bytes: number): string => {
  if (!bytes || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const todayIso = () => new Date().toISOString().split("T")[0];

const isLinkAttachment = (att: WorkspaceAttachment): boolean =>
  att.attachment_type === "link" || att.mime_type === "text/uri-list";

const getLinkBadgeMeta = (url: string) => {
  const lower = (url || "").toLowerCase();
  if (lower.includes("docs.google.com/document")) {
    return {
      label: "Docs",
      badgeClass: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border-blue-200 dark:border-blue-800",
      icon: FileText,
    };
  }
  if (lower.includes("docs.google.com/spreadsheets")) {
    return {
      label: "Sheets",
      badgeClass: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
      icon: FileSpreadsheet,
    };
  }
  if (lower.includes("docs.google.com/presentation")) {
    return {
      label: "Slides",
      badgeClass: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800",
      icon: Presentation,
    };
  }
  if (lower.includes("drive.google.com")) {
    return {
      label: "Drive",
      badgeClass: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300 border-sky-200 dark:border-sky-800",
      icon: HardDrive,
    };
  }
  return {
    label: "Link",
    badgeClass: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
    icon: Link2,
  };
};

const getActivityActionBadge = (action: string) => {
  if (action.startsWith("CREATE") || action.startsWith("ADD_")) {
    return { label: "Tambah", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" };
  }
  if (action.startsWith("DELETE")) {
    return { label: "Hapus", cls: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300" };
  }
  if (action === "MOVE_CARD" || action === "REORDER_LIST") {
    return { label: "Pindah", cls: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300" };
  }
  if (action === "UPLOAD_FILE") {
    return { label: "Upload", cls: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300" };
  }
  return { label: "Ubah", cls: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300" };
};

export default function WorkspaceBoardPage() {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { t, locale } = useLanguage();
  const dateLocale = locale === "en" ? "en-US" : "id-ID";

  const tr = useCallback(
    (key: string, fallback: string) => {
      const translated = t(key);
      return translated === key ? fallback : translated;
    },
    [t]
  );

  const formatDate = useCallback(
    (s?: string | null) => {
      if (!s) return "-";
      const d = new Date(s);
      if (Number.isNaN(d.getTime())) return s;
      return d.toLocaleDateString(dateLocale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    },
    [dateLocale]
  );

  const formatDateTime = useCallback(
    (s?: string | null) => {
      if (!s) return "-";
      const d = new Date(s);
      if (Number.isNaN(d.getTime())) return s;
      return d.toLocaleString(dateLocale, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    },
    [dateLocale]
  );

  // Core Data State
  const [boards, setBoards] = useState<BoardSummary[]>([]);
  const [activeBoard, setActiveBoard] = useState<WorkspaceBoardDetail | null>(null);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [currentUserApi, setCurrentUserApi] = useState<UserOption | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [activities, setActivities] = useState<WorkspaceActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // View, Filter & Drawer State
  const [viewMode, setViewMode] = useState<ViewMode>("board");
  const [search, setSearch] = useState("");
  const [filterLabel, setFilterLabel] = useState<string>("");
  const [filterAssignee, setFilterAssignee] = useState<number | null>(null);
  const [filterOnlyFiles, setFilterOnlyFiles] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showSwitchBoardModal, setShowSwitchBoardModal] = useState(false);

  // Activity Log Drawer State (ala Google Docs)
  const [showActivityDrawer, setShowActivityDrawer] = useState(false);
  const [selectedActivityId, setSelectedActivityId] = useState<number | null>(null);
  const [loadingActivities, setLoadingActivities] = useState(false);

  // Board Create / Rename State
  const [showCreateBoardModal, setShowCreateBoardModal] = useState(false);
  const [newBoardName, setNewBoardName] = useState("");
  const [newBoardDesc, setNewBoardDesc] = useState("");
  const [newBoardTheme, setNewBoardTheme] = useState("trello-blue");
  const [newBoardPreset, setNewBoardPreset] = useState(true);
  const [savingBoard, setSavingBoard] = useState(false);

  const [editingBoardName, setEditingBoardName] = useState(false);
  const [boardNameDraft, setBoardNameDraft] = useState("");

  // List Create / Rename / Menu State
  const [addingList, setAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");
  const [editingListId, setEditingListId] = useState<number | null>(null);
  const [editingListTitle, setEditingListTitle] = useState("");
  // const [openListMenuId, setOpenListMenuId] = useState<number | null>(null);

  const [openListMenuId, setOpenListMenuId] = useState<number | null>(null);
  const [listMenuPos, setListMenuPos] = useState<{ top: number; left: number } | null>(null);
  const [listMenuView, setListMenuView] = useState<ListMenuSubView>("main");
  const [listActionBusy, setListActionBusy] = useState(false);

  // Form sub-view List Actions
  const [copyListTitle, setCopyListTitle] = useState("");
  const [moveTargetBoardId, setMoveTargetBoardId] = useState<number>(0);
  const [moveTargetPos, setMoveTargetPos] = useState<number>(0);

  // Form Automation
  const [autoTrigger, setAutoTrigger] = useState<"when_card_added" | "daily_sort" | "monday_sort">("when_card_added");
  const [autoActionType, setAutoActionType] = useState<"add_label" | "assign_member" | "mark_complete" | "sort_by">("add_label");
  const [autoActionValue, setAutoActionValue] = useState<string>("urgent");
  const [autoSortKey, setAutoSortKey] = useState<string>("newest");

  // Modal Arsip (untuk memulihkan list/kartu yang diarsipkan)
  const [showArchiveModal, setShowArchiveModal] = useState(false);

  const listMenuRef = useRef<HTMLDivElement | null>(null);

  const closeListMenu = useCallback(() => {
    setOpenListMenuId(null);
    setListMenuPos(null);
    setListMenuView("main");
  }, []);

  const openListActionMenu = (
    e: React.MouseEvent<HTMLButtonElement>,
    list: WorkspaceList
  ) => {
    e.stopPropagation();
    if (openListMenuId === list.id) {
      closeListMenu();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const menuWidth = 304;
    const left = Math.max(10, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 10));
    const top = Math.min(rect.bottom + 6, window.innerHeight - 460);

    setOpenListMenuId(list.id);
    setListMenuPos({ top: Math.max(56, top), left });
    setListMenuView("main");
    setCopyListTitle(list.title);
    setMoveTargetBoardId(list.board_id);
    setMoveTargetPos(list.position);
  };

  useEffect(() => {
    if (openListMenuId === null) return;
    // const handleClickOutside = (ev: MouseEvent) => {
    //   if (listMenuRef.current && listMenuRef.current.contains(ev.target as Node)) {
    //     return;
    //   }
    //   closeListMenu();
    // };

    const handleClickOutside = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      if (
        (listMenuRef.current && target && listMenuRef.current.contains(target)) ||
        target?.closest("[data-list-menu-trigger]")
      ) {
        return;
      }
      closeListMenu();
    };
    const handleEsc = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") closeListMenu();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [openListMenuId, closeListMenu]);



  // Inline Add Card State (Universal: Teks + Link/URL + Semua File *.*)
  const [addingCardListId, setAddingCardListId] = useState<number | null>(null);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [newCardLinkUrl, setNewCardLinkUrl] = useState("");
  const [newCardLinkTitle, setNewCardLinkTitle] = useState("");
  const [showInlineLinkInput, setShowInlineLinkInput] = useState(false);
  const [newCardFiles, setNewCardFiles] = useState<File[]>([]);
  const [savingNewCard, setSavingNewCard] = useState(false);
  const inlineFileInputRef = useRef<HTMLInputElement | null>(null);

  // Drag & Drop State (Card & List terpisah)
  const [draggedCard, setDraggedCard] = useState<{ cardId: number; fromListId: number } | null>(null);
  const [dragOverListId, setDragOverListId] = useState<number | null>(null);
  const [dragOverCard, setDragOverCard] = useState<{ listId: number; insertIndex: number } | null>(null);
  const [draggedListId, setDraggedListId] = useState<number | null>(null);
  const [dragOverListDrop, setDragOverListDrop] = useState<{ listId: number; position: "left" | "right" } | null>(null);

  const boardScrollRef = useRef<HTMLDivElement | null>(null);
  const listRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Card Detail Modal State
  const [activeCard, setActiveCard] = useState<WorkspaceCard | null>(null);
  const [cardTitleDraft, setCardTitleDraft] = useState("");
  const [cardDescDraft, setCardDescDraft] = useState("");
  const [cardRefDraft, setCardRefDraft] = useState("");
  const [savingCardMeta, setSavingCardMeta] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [modalLinkUrl, setModalLinkUrl] = useState("");
  const [modalLinkTitle, setModalLinkTitle] = useState("");
  const [addingLink, setAddingLink] = useState(false);
  const [newChecklistText, setNewChecklistText] = useState("");
  const [newCommentText, setNewCommentText] = useState("");
  const [showSystemLogs, setShowSystemLogs] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((type: "success" | "error", msg: string) => {
    setToast({ type, msg });
    window.setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3500);
  }, []);

  const userMap = useMemo(() => {
    const map: Record<number, UserOption> = {};
    for (const u of users) map[u.id] = u;
    return map;
  }, [users]);

  const currentTheme = useMemo(
    () => BOARD_THEMES.find((th) => th.id === activeBoard?.theme) ?? BOARD_THEMES[0],
    [activeBoard?.theme]
  );

  // User yang sedang login (prioritas data dari API lalu AuthContext)
  const loggedInUser = useMemo<UserOption | null>(() => {
    if (currentUserApi) return currentUserApi;
    if (!authUser) return null;
    const raw = authUser as { id?: number; name?: string; full_name?: string | null; username?: string; role?: string };
    return {
      id: Number(raw.id ?? 0),
      name: raw.name || raw.username || "User",
      full_name: raw.full_name || raw.name || raw.username || "User",
      role: raw.role || "Staff",
    };
  }, [currentUserApi, authUser]);

  // Orang lain yang JUGA sedang membuka halaman workspace board ini
  const otherOnlineUsers = useMemo(() => {
    const myId = loggedInUser?.id;
    return onlineUsers.filter((u) => !myId || u.id !== myId);
  }, [onlineUsers, loggedInUser?.id]);

  // ==================== FETCH WORKSPACE & ACTIVITIES ====================
  const fetchActivities = useCallback(async (boardId: number) => {
    setLoadingActivities(true);
    try {
      const res = await api.get(`/workspace/boards/${boardId}/activities`);
      setActivities(res.data?.data?.activities ?? []);
    } catch {
      // Abaikan agar tidak mengganggu board
    } finally {
      setLoadingActivities(false);
    }
  }, []);

    const runListEndpoint = async (
    endpoint: string,
    payload: Record<string, unknown> = {},
    closeAfter = true
  ) => {
    if (listActionBusy) return;
    setListActionBusy(true);
    try {
      const res = await api.post(endpoint, payload);
      if (res.data?.data) {
        setActiveBoard(res.data.data);
      }
      if (res.data?.message) {
        showToast("success", res.data.message);
      }
      if (activeBoard?.id) void fetchActivities(activeBoard.id);
      if (closeAfter) closeListMenu();
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menjalankan aksi kolom."));
    } finally {
      setListActionBusy(false);
    }
  };

  const fetchWorkspace = useCallback(
    async (boardId?: number, silent = false) => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      try {
        const res = await api.get("/workspace/boards", {
          params: boardId ? { board_id: boardId } : undefined,
        });
        const d = res.data?.data;
        const nextBoards: BoardSummary[] = d?.boards ?? [];
        const nextActive: WorkspaceBoardDetail | null = d?.activeBoard ?? null;
        setBoards(nextBoards);
        setActiveBoard(nextActive);
        setUsers(d?.users ?? []);
        if (d?.currentUser) setCurrentUserApi(d.currentUser);
        setOnlineUsers(d?.onlineUsers ?? []);
        setActivities(d?.activities ?? []);

        if (nextActive && activeCard) {
          for (const l of nextActive.lists) {
            const found = l.cards.find((c) => c.id === activeCard.id);
            if (found) {
              setActiveCard(found);
              break;
            }
          }
        }
      } catch (err) {
        showToast("error", extractApiError(err, tr("workspace.errLoad", "Gagal memuat data Workspace.")));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showToast, tr]
  );

  useEffect(() => {
    fetchWorkspace();
  }, [fetchWorkspace]);

  // Heartbeat presence real-time setiap 15 detik + hapus presence saat keluar halaman
  useEffect(() => {
    if (!activeBoard?.id) return;
    const boardId = activeBoard.id;

    const sendHeartbeat = async () => {
      try {
        const res = await api.post(`/workspace/boards/${boardId}/presence`, {
          active_card_id: activeCard?.id ?? null,
        });
        const d = res.data?.data;
        if (Array.isArray(d?.onlineUsers)) setOnlineUsers(d.onlineUsers);
        if (Array.isArray(d?.activities)) setActivities(d.activities);
      } catch {
        // Abaikan error sementara jaringan pada polling background
      }
    };

    void sendHeartbeat();
    const timer = window.setInterval(sendHeartbeat, 15000);

    return () => {
      window.clearInterval(timer);
    };
  }, [activeBoard?.id, activeCard?.id]);

  // Bersihkan status online saat user berpindah board atau meninggalkan halaman
  useEffect(() => {
    const boardId = activeBoard?.id;
    return () => {
      if (boardId) {
        void api.post(`/workspace/boards/${boardId}/leave`).catch(() => {});
      }
    };
  }, [activeBoard?.id]);

  const syncCardInState = useCallback(
    (updated: WorkspaceCard) => {
      setActiveBoard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          lists: prev.lists.map((list) => {
            const without = list.cards.filter((c) => c.id !== updated.id);
            if (list.id === updated.list_id) {
              const nextCards = [...without, updated].sort(
                (a, b) => a.position - b.position || a.id - b.id
              );
              return { ...list, cards: nextCards };
            }
            return { ...list, cards: without };
          }),
        };
      });
      setActiveCard((prev) => (prev && prev.id === updated.id ? updated : prev));
      if (activeBoard?.id) {
        void fetchActivities(activeBoard.id);
      }
    },
    [activeBoard?.id, fetchActivities]
  );

  const openCardDetail = (card: WorkspaceCard) => {
    setActiveCard(card);
    setCardTitleDraft(card.title);
    setCardDescDraft(card.description || "");
    setCardRefDraft(card.reference_code || "");
    setModalLinkUrl("");
    setModalLinkTitle("");
    setNewChecklistText("");
    setNewCommentText("");
  };

  const openCardById = (cardId?: number | null) => {
    if (!cardId || !activeBoard) return;
    for (const list of activeBoard.lists) {
      const found = list.cards.find((c) => c.id === cardId);
      if (found) {
        setShowActivityDrawer(false);
        openCardDetail(found);
        return;
      }
    }
    showToast("error", "Kartu ini sudah dihapus atau dipindahkan.");
  };

  // ==================== FILTERED BOARD & VAULT DATA ====================
  const hasActiveFilter =
    search.trim() !== "" ||
    filterLabel !== "" ||
    filterAssignee !== null ||
    filterOnlyFiles;

  const matchesCardFilters = useCallback(
    (card: WorkspaceCard, listTitle: string): boolean => {
      if (filterLabel && !card.labels.includes(filterLabel)) return false;
      if (filterAssignee !== null && !card.assignee_ids.includes(filterAssignee)) return false;
      if (filterOnlyFiles && card.attachments.length === 0) return false;

      const q = search.trim().toLowerCase();
      if (q !== "") {
        const haystack = [
          card.title,
          card.description,
          card.reference_code,
          listTitle,
          ...card.attachments.map((a) => `${a.file_name} ${a.url}`),
          ...card.checklists.map((ck) => ck.title),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    },
    [search, filterLabel, filterAssignee, filterOnlyFiles]
  );

  const boardStats = useMemo(() => {
    if (!activeBoard) return { totalCards: 0, totalFiles: 0 };
    let totalCards = 0;
    let totalFiles = 0;
    for (const list of activeBoard.lists) {
      totalCards += list.cards.length;
      for (const c of list.cards) totalFiles += c.attachments.length;
    }
    return { totalCards, totalFiles };
  }, [activeBoard]);

  const vaultEntries = useMemo(() => {
    if (!activeBoard) return [];
    const rows: Array<{
      attachment: WorkspaceAttachment;
      card: WorkspaceCard;
      listTitle: string;
    }> = [];

    for (const list of activeBoard.lists) {
      for (const card of list.cards) {
        if (!matchesCardFilters(card, list.title)) continue;
        for (const att of card.attachments) {
          rows.push({ attachment: att, card, listTitle: list.title });
        }
      }
    }

    return rows.sort((a, b) =>
      (b.attachment.created_at || "").localeCompare(a.attachment.created_at || "")
    );
  }, [activeBoard, matchesCardFilters]);

  const plannerGroups = useMemo(() => {
    const today = todayIso();
    const overdue: Array<{ card: WorkspaceCard; listTitle: string }> = [];
    const dueToday: Array<{ card: WorkspaceCard; listTitle: string }> = [];
    const upcoming: Array<{ card: WorkspaceCard; listTitle: string }> = [];
    const completed: Array<{ card: WorkspaceCard; listTitle: string }> = [];

    if (!activeBoard) return { overdue, dueToday, upcoming, completed };

    for (const list of activeBoard.lists) {
      for (const card of list.cards) {
        if (!card.due_date) continue;
        if (!matchesCardFilters(card, list.title)) continue;
        const dStr = card.due_date.split("T")[0];
        if (card.is_completed) {
          completed.push({ card, listTitle: list.title });
        } else if (dStr < today) {
          overdue.push({ card, listTitle: list.title });
        } else if (dStr === today) {
          dueToday.push({ card, listTitle: list.title });
        } else {
          upcoming.push({ card, listTitle: list.title });
        }
      }
    }
    return { overdue, dueToday, upcoming, completed };
  }, [activeBoard, matchesCardFilters]);

  // ==================== BOARD & LIST ACTIONS ====================
  const handleCreateBoard = async (e: FormEvent) => {
    e.preventDefault();
    if (!newBoardName.trim()) return;
    setSavingBoard(true);
    try {
      const res = await api.post("/workspace/boards", {
        name: newBoardName.trim(),
        description: newBoardDesc.trim(),
        theme: newBoardTheme,
        with_preset: newBoardPreset,
      });
      const created: WorkspaceBoardDetail | undefined = res.data?.data;
      if (created) {
        setActiveBoard(created);
        setBoards((prev) => [
          ...prev,
          {
            id: created.id,
            name: created.name,
            description: created.description,
            theme: created.theme,
            is_starred: created.is_starred,
          },
        ]);
        void fetchActivities(created.id);
      }
      setShowCreateBoardModal(false);
      setNewBoardName("");
      setNewBoardDesc("");
      showToast("success", res.data?.message || "Board baru berhasil dibuat.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal membuat board."));
    } finally {
      setSavingBoard(false);
    }
  };

  const handleUpdateBoard = async (patch: Partial<BoardSummary>) => {
    if (!activeBoard) return;
    try {
      const res = await api.put(`/workspace/boards/${activeBoard.id}`, patch);
      const updated: WorkspaceBoardDetail | undefined = res.data?.data;
      if (updated) {
        setActiveBoard(updated);
        setBoards((prev) =>
          prev.map((b) =>
            b.id === updated.id
              ? { ...b, name: updated.name, theme: updated.theme, is_starred: updated.is_starred }
              : b
          )
        );
        void fetchActivities(updated.id);
      }
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal memperbarui board."));
    }
  };

  const handleDeleteBoard = async (boardId: number) => {
    if (
      !window.confirm(
        tr(
          "workspace.confirmDeleteBoard",
          "Hapus board ini beserta seluruh kolom, kartu, dan file di dalamnya?"
        )
      )
    ) {
      return;
    }
    try {
      const res = await api.delete(`/workspace/boards/${boardId}`);
      showToast("success", res.data?.message || "Board dihapus.");
      setShowSwitchBoardModal(false);
      await fetchWorkspace();
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menghapus board."));
    }
  };

  const handleAddList = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeBoard || !newListTitle.trim()) return;
    try {
      const res = await api.post(`/workspace/boards/${activeBoard.id}/lists`, {
        title: newListTitle.trim(),
      });
      const created: WorkspaceList | undefined = res.data?.data;
      if (created) {
        setActiveBoard((prev) => (prev ? { ...prev, lists: [...prev.lists, created] } : prev));
        void fetchActivities(activeBoard.id);
      }
      setNewListTitle("");
      setAddingList(false);
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menambah kolom."));
    }
  };

  const handleRenameList = async (listId: number) => {
    const trimmed = editingListTitle.trim();
    setEditingListId(null);
    if (!trimmed) return;

    setActiveBoard((prev) =>
      prev
        ? { ...prev, lists: prev.lists.map((l) => (l.id === listId ? { ...l, title: trimmed } : l)) }
        : prev
    );

    try {
      await api.put(`/workspace/lists/${listId}`, { title: trimmed });
      if (activeBoard?.id) void fetchActivities(activeBoard.id);
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal mengubah nama kolom."));
      fetchWorkspace(activeBoard?.id, true);
    }
  };

  const handleShiftList = async (listId: number, direction: -1 | 1) => {
    if (!activeBoard) return;
    const idx = activeBoard.lists.findIndex((l) => l.id === listId);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= activeBoard.lists.length) return;

    const reordered = [...activeBoard.lists];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);

    setActiveBoard({ ...activeBoard, lists: reordered });
    setOpenListMenuId(null);

    try {
      await api.post("/workspace/lists/reorder", {
        board_id: activeBoard.id,
        list_ids: reordered.map((l) => l.id),
      });
      void fetchActivities(activeBoard.id);
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal mengubah urutan kolom."));
      fetchWorkspace(activeBoard.id, true);
    }
  };

  const handleDeleteList = async (listId: number) => {
    setOpenListMenuId(null);
    if (
      !window.confirm(
        tr("workspace.confirmDeleteList", "Hapus kolom ini beserta seluruh kartu di dalamnya?")
      )
    ) {
      return;
    }
    try {
      await api.delete(`/workspace/lists/${listId}`);
      setActiveBoard((prev) =>
        prev ? { ...prev, lists: prev.lists.filter((l) => l.id !== listId) } : prev
      );
      if (activeBoard?.id) void fetchActivities(activeBoard.id);
      showToast("success", "Kolom berhasil dihapus.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menghapus kolom."));
    }
  };

  // ==================== CARD CREATE (TEKS + LINK + SEMUA FILE *.*), MOVE & UPDATE ====================
  const resetInlineAddCard = () => {
    setAddingCardListId(null);
    setNewCardTitle("");
    setNewCardLinkUrl("");
    setNewCardLinkTitle("");
    setShowInlineLinkInput(false);
    setNewCardFiles([]);
    if (inlineFileInputRef.current) inlineFileInputRef.current.value = "";
  };

  const handleAddCard = async (e: FormEvent, listId: number) => {
    e.preventDefault();
    const hasTitle = newCardTitle.trim() !== "";
    const hasLink = newCardLinkUrl.trim() !== "";
    const hasFiles = newCardFiles.length > 0;

    if ((!hasTitle && !hasLink && !hasFiles) || savingNewCard) return;
    setSavingNewCard(true);
    try {
      const fd = new FormData();
      if (hasTitle) fd.append("title", newCardTitle.trim());
      if (hasLink) fd.append("link_url", newCardLinkUrl.trim());
      if (newCardLinkTitle.trim()) fd.append("link_title", newCardLinkTitle.trim());
      newCardFiles.forEach((f) => fd.append("files[]", f));

      const res = await api.post(`/workspace/lists/${listId}/cards`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const created: WorkspaceCard | undefined = res.data?.data;
      if (created) {
        syncCardInState(created);
      }
      resetInlineAddCard();
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menambahkan kartu."));
    } finally {
      setSavingNewCard(false);
    }
  };

  const handleMoveCard = async (
    cardId: number,
    targetListId: number,
    targetPosition?: number
  ) => {
    if (!activeBoard) return;

    let movingCard: WorkspaceCard | null = null;
    for (const l of activeBoard.lists) {
      const found = l.cards.find((c) => c.id === cardId);
      if (found) {
        movingCard = found;
        break;
      }
    }
    if (!movingCard) return;

    const targetList = activeBoard.lists.find((l) => l.id === targetListId);
    if (!targetList) return;

    const finalPos = targetPosition !== undefined ? targetPosition : targetList.cards.length;
    const prevBoard = activeBoard;
    const optimisticCard: WorkspaceCard = { ...movingCard, list_id: targetListId, position: finalPos };

    const nextLists = activeBoard.lists.map((list) => {
      const filtered = list.cards.filter((c) => c.id !== cardId);
      if (list.id === targetListId) {
        const clampedPos = Math.min(finalPos, filtered.length);
        const inserted = [...filtered];
        inserted.splice(clampedPos, 0, optimisticCard);
        return { ...list, cards: inserted.map((c, idx) => ({ ...c, position: idx })) };
      }
      return { ...list, cards: filtered.map((c, idx) => ({ ...c, position: idx })) };
    });

    setActiveBoard({ ...activeBoard, lists: nextLists });
    if (activeCard?.id === cardId) setActiveCard(optimisticCard);

    try {
      const res = await api.post(`/workspace/cards/${cardId}/move`, {
        target_list_id: targetListId,
        target_position: finalPos,
      });
      if (res.data?.data) syncCardInState(res.data.data);
    } catch (err) {
      setActiveBoard(prevBoard);
      showToast("error", extractApiError(err, "Gagal memindahkan kartu."));
    }
  };

  const handleUpdateCardPatch = async (
    cardId: number,
    patch: Record<string, unknown>,
    silent = true
  ) => {
    setSavingCardMeta(true);
    try {
      const res = await api.put(`/workspace/cards/${cardId}`, patch);
      if (res.data?.data) syncCardInState(res.data.data);
      if (!silent) showToast("success", "Perubahan kartu tersimpan.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menyimpan perubahan kartu."));
    } finally {
      setSavingCardMeta(false);
    }
  };

  const handleDeleteCard = async (cardId: number) => {
    if (
      !window.confirm(
        tr(
          "workspace.confirmDeleteCard",
          "Hapus kartu ini beserta seluruh lampirannya secara permanen?"
        )
      )
    ) {
      return;
    }
    try {
      await api.delete(`/workspace/cards/${cardId}`);
      setActiveBoard((prev) =>
        prev
          ? { ...prev, lists: prev.lists.map((l) => ({ ...l, cards: l.cards.filter((c) => c.id !== cardId) })) }
          : prev
      );
      setActiveCard(null);
      if (activeBoard?.id) void fetchActivities(activeBoard.id);
      showToast("success", "Kartu berhasil dihapus.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menghapus kartu."));
    }
  };

  // ==================== ATTACHMENTS (SEMUA FILE *.* & LINK/URL), CHECKLISTS & COMMENTS ====================
  const handleUploadFiles = async (cardId: number, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadingFiles(true);
    try {
      const fd = new FormData();
      Array.from(fileList).forEach((f) => fd.append("files[]", f));

      const res = await api.post(`/workspace/cards/${cardId}/attachments`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data?.data) syncCardInState(res.data.data);
      showToast("success", res.data?.message || "File berhasil diunggah.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal mengunggah lampiran."));
    } finally {
      setUploadingFiles(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddLinkAttachment = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeCard || !modalLinkUrl.trim() || addingLink) return;
    setAddingLink(true);
    try {
      const res = await api.post(`/workspace/cards/${activeCard.id}/links`, {
        url: modalLinkUrl.trim(),
        title: modalLinkTitle.trim() || null,
      });
      if (res.data?.data) syncCardInState(res.data.data);
      setModalLinkUrl("");
      setModalLinkTitle("");
      showToast("success", res.data?.message || "Tautan berhasil ditambahkan.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menambahkan tautan."));
    } finally {
      setAddingLink(false);
    }
  };

  const handleDeleteAttachment = async (attachmentId: number) => {
    if (!window.confirm("Hapus lampiran ini?")) return;
    try {
      const res = await api.delete(`/workspace/attachments/${attachmentId}`);
      if (res.data?.data) syncCardInState(res.data.data);
      showToast("success", "Lampiran dihapus.");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menghapus lampiran."));
    }
  };

  const handleAddChecklist = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeCard || !newChecklistText.trim()) return;
    try {
      const res = await api.post(`/workspace/cards/${activeCard.id}/checklists`, {
        title: newChecklistText.trim(),
      });
      if (res.data?.data) syncCardInState(res.data.data);
      setNewChecklistText("");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menambah checklist."));
    }
  };

  const handleToggleChecklist = async (item: WorkspaceChecklist) => {
    try {
      const res = await api.put(`/workspace/checklists/${item.id}`, { is_done: !item.is_done });
      if (res.data?.data) syncCardInState(res.data.data);
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal memperbarui checklist."));
    }
  };

  const handleDeleteChecklist = async (id: number) => {
    try {
      const res = await api.delete(`/workspace/checklists/${id}`);
      if (res.data?.data) syncCardInState(res.data.data);
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menghapus checklist."));
    }
  };

  const handleAddComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeCard || !newCommentText.trim()) return;
    try {
      const res = await api.post(`/workspace/cards/${activeCard.id}/comments`, {
        body: newCommentText.trim(),
      });
      if (res.data?.data) syncCardInState(res.data.data);
      setNewCommentText("");
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal mengirim komentar."));
    }
  };

  const handleDeleteComment = async (id: number) => {
    try {
      const res = await api.delete(`/workspace/comments/${id}`);
      if (res.data?.data) syncCardInState(res.data.data);
    } catch (err) {
      showToast("error", extractApiError(err, "Gagal menghapus komentar."));
    }
  };

  // ==================== DRAG & DROP HANDLERS (LIST & CARD) ====================
  const resetAllDragStates = useCallback(() => {
    setDraggedCard(null);
    setDragOverListId(null);
    setDragOverCard(null);
    setDraggedListId(null);
    setDragOverListDrop(null);
  }, []);

  const handleBoardDragOverAutoScroll = (e: DragEvent<HTMLDivElement>) => {
    if (!draggedListId && !draggedCard) return;
    const container = boardScrollRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const edgeThreshold = 85;
    const scrollStep = 18;

    if (e.clientX - rect.left < edgeThreshold) {
      container.scrollLeft -= scrollStep;
    } else if (rect.right - e.clientX < edgeThreshold) {
      container.scrollLeft += scrollStep;
    }
  };

  const handleReorderListDrop = async (
    sourceListId: number,
    targetListId: number,
    position: "left" | "right"
  ) => {
    if (!activeBoard || sourceListId === targetListId) return;

    const prevLists = activeBoard.lists;
    const movingList = prevLists.find((l) => l.id === sourceListId);
    if (!movingList) return;

    const remaining = prevLists.filter((l) => l.id !== sourceListId);
    const targetIdx = remaining.findIndex((l) => l.id === targetListId);
    if (targetIdx < 0) return;

    const insertIdx = position === "left" ? targetIdx : targetIdx + 1;
    const reordered = [...remaining];
    reordered.splice(insertIdx, 0, movingList);

    if (reordered.every((l, idx) => l.id === prevLists[idx]?.id)) return;

    const normalized = reordered.map((l, idx) => ({ ...l, position: idx }));
    setActiveBoard({ ...activeBoard, lists: normalized });

    try {
      await api.post("/workspace/lists/reorder", {
        board_id: activeBoard.id,
        list_ids: normalized.map((l) => l.id),
      });
      void fetchActivities(activeBoard.id);
    } catch (err) {
      setActiveBoard({ ...activeBoard, lists: prevLists });
      showToast("error", extractApiError(err, "Gagal memindahkan urutan kolom."));
    }
  };

  const onListHeaderDragStart = (e: DragEvent, listId: number) => {
    setOpenListMenuId(null);
    setDraggedCard(null);
    setDragOverCard(null);
    setDraggedListId(listId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `list:${listId}`);

    const listEl = listRefs.current[listId];
    if (listEl) {
      const rect = listEl.getBoundingClientRect();
      e.dataTransfer.setDragImage(
        listEl,
        Math.max(0, e.clientX - rect.left),
        Math.max(0, e.clientY - rect.top)
      );
    }
  };

  const onCardDragStart = (e: DragEvent, cardId: number, fromListId: number) => {
    e.stopPropagation();
    setDraggedListId(null);
    setDragOverListDrop(null);
    setDraggedCard({ cardId, fromListId });
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", `card:${cardId}`);
  };

  const onCardDragOver = (e: DragEvent<HTMLDivElement>, listId: number, cardIdx: number) => {
    if (draggedListId !== null || !draggedCard) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";

    const rect = e.currentTarget.getBoundingClientRect();
    const insertIndex = e.clientY > rect.top + rect.height / 2 ? cardIdx + 1 : cardIdx;

    if (dragOverListId !== listId) setDragOverListId(listId);
    if (!dragOverCard || dragOverCard.listId !== listId || dragOverCard.insertIndex !== insertIndex) {
      setDragOverCard({ listId, insertIndex });
    }
  };

  const onCardDrop = (e: DragEvent, listId: number, cardIdx: number) => {
    if (draggedListId !== null || !draggedCard || !activeBoard) return;
    e.preventDefault();
    e.stopPropagation();

    const { cardId, fromListId } = draggedCard;
    const rawInsertPos =
      dragOverCard && dragOverCard.listId === listId ? dragOverCard.insertIndex : cardIdx;

    let adjustedPos = rawInsertPos;
    if (fromListId === listId) {
      const currentList = activeBoard.lists.find((l) => l.id === listId);
      const fromIdx = currentList?.cards.findIndex((c) => c.id === cardId) ?? -1;
      if (fromIdx >= 0 && fromIdx < rawInsertPos) {
        adjustedPos = Math.max(0, rawInsertPos - 1);
      }
    }

    resetAllDragStates();
    void handleMoveCard(cardId, listId, adjustedPos);
  };

  const onListContainerDragOver = (e: DragEvent<HTMLDivElement>, listId: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    if (draggedListId !== null) {
      if (draggedListId === listId) {
        if (dragOverListDrop !== null) setDragOverListDrop(null);
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const position: "left" | "right" =
        e.clientX < rect.left + rect.width / 2 ? "left" : "right";

      if (!dragOverListDrop || dragOverListDrop.listId !== listId || dragOverListDrop.position !== position) {
        setDragOverListDrop({ listId, position });
      }
      return;
    }

    if (draggedCard !== null && dragOverListId !== listId) {
      setDragOverListId(listId);
    }
  };

  const onListContainerDrop = (e: DragEvent, targetListId: number) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedListId !== null) {
      const sourceId = draggedListId;
      const dropPos =
        dragOverListDrop && dragOverListDrop.listId === targetListId
          ? dragOverListDrop.position
          : "right";
      resetAllDragStates();
      void handleReorderListDrop(sourceId, targetListId, dropPos);
      return;
    }

    if (draggedCard !== null) {
      const { cardId } = draggedCard;
      resetAllDragStates();
      void handleMoveCard(cardId, targetListId);
    }
  };

  // ==================== RENDER CARD COMPONENT ====================
  const renderKanbanCard = (card: WorkspaceCard, listId: number, idx: number) => {
    const today = todayIso();
    const dueStr = card.due_date ? card.due_date.split("T")[0] : "";
    const isOverdue = Boolean(dueStr) && !card.is_completed && dueStr < today;
    const isDueToday = Boolean(dueStr) && !card.is_completed && dueStr === today;

    const totalChecklist = card.checklists.length;
    const doneChecklist = card.checklists.filter((c) => c.is_done).length;
    const userCommentsCount = card.comments.filter((c) => !c.is_system).length;
    const linkAtts = card.attachments.filter(isLinkAttachment);
    const fileAttsCount = card.attachments.length - linkAtts.length;

    const showDropLineAbove =
      draggedCard !== null &&
      draggedCard.cardId !== card.id &&
      dragOverCard?.listId === listId &&
      dragOverCard.insertIndex === idx;

    return (
      <div key={card.id}>
        {showDropLineAbove && <div className="h-1 bg-blue-500 rounded-full mb-1.5 shadow-sm" />}
        <div
          draggable
          onDragStart={(e) => onCardDragStart(e, card.id, listId)}
          onDragEnd={resetAllDragStates}
          onDragOver={(e) => onCardDragOver(e, listId, idx)}
          onDrop={(e) => onCardDrop(e, listId, idx)}
          onClick={() => openCardDetail(card)}
          className={`group bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200/90 dark:border-slate-700 hover:ring-2 hover:ring-blue-500 transition-all cursor-grab active:cursor-grabbing overflow-hidden select-none ${
            draggedCard?.cardId === card.id ? "opacity-40 scale-[0.98]" : ""
          }`}
        >
          {card.cover_url && (
            <div className="w-full max-h-40 overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700">
              <img
                src={card.cover_url}
                alt={card.title}
                loading="lazy"
                className="w-full h-36 object-cover group-hover:scale-[1.02] transition-transform duration-200"
              />
            </div>
          )}

          <div className="p-2.5 space-y-2">
            {card.labels.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {card.labels.map((lblId) => {
                  const def = LABEL_CATALOG.find((l) => l.id === lblId);
                  if (!def) return null;
                  return (
                    <span
                      key={lblId}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold leading-tight ${def.bgClass}`}
                    >
                      {def.name}
                    </span>
                  );
                })}
              </div>
            )}

            {card.reference_code && (
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 font-mono text-[10px] font-bold">
                <Hash className="w-2.5 h-2.5" />
                {card.reference_code}
              </div>
            )}

            <div className="flex items-start gap-1.5">
              {card.is_completed && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              )}
              <p
                className={`text-[13px] font-semibold leading-snug break-words ${
                  card.is_completed
                    ? "line-through text-slate-400 dark:text-slate-500"
                    : "text-slate-800 dark:text-slate-100"
                }`}
              >
                {card.title}
              </p>
            </div>

            {/* Badge Link cepat (Docs / Sheets / Slides / Drive / URL) */}
            {linkAtts.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {linkAtts.slice(0, 2).map((att) => {
                  const meta = getLinkBadgeMeta(att.url);
                  const LinkIcon = meta.icon;
                  return (
                    <a
                      key={att.id}
                      href={att.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title={att.url}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-bold hover:opacity-80 max-w-full truncate ${meta.badgeClass}`}
                    >
                      <LinkIcon className="w-3 h-3 shrink-0" />
                      <span className="truncate">{att.file_name || meta.label}</span>
                    </a>
                  );
                })}
                {linkAtts.length > 2 && (
                  <span className="text-[10px] font-bold text-slate-500 px-1">
                    +{linkAtts.length - 2} link
                  </span>
                )}
              </div>
            )}

            {(dueStr ||
              card.description ||
              fileAttsCount > 0 ||
              linkAtts.length > 0 ||
              totalChecklist > 0 ||
              userCommentsCount > 0 ||
              card.assignee_ids.length > 0) && (
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {dueStr && (
                    <span
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-semibold ${
                        card.is_completed
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                          : isOverdue
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300"
                          : isDueToday
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {formatDate(dueStr)}
                    </span>
                  )}

                  {card.description && (
                    <span title="Ada deskripsi">
                      <AlignLeft className="w-3.5 h-3.5" />
                    </span>
                  )}

                  {fileAttsCount > 0 && (
                    <span className="inline-flex items-center gap-0.5 font-semibold" title="Lampiran File">
                      <Paperclip className="w-3 h-3" />
                      {fileAttsCount}
                    </span>
                  )}

                  {linkAtts.length > 0 && (
                    <span className="inline-flex items-center gap-0.5 font-semibold text-indigo-600 dark:text-indigo-400" title="Lampiran Tautan">
                      <Link2 className="w-3 h-3" />
                      {linkAtts.length}
                    </span>
                  )}

                  {totalChecklist > 0 && (
                    <span
                      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-semibold ${
                        doneChecklist === totalChecklist
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                          : ""
                      }`}
                    >
                      <CheckSquare className="w-3 h-3" />
                      {doneChecklist}/{totalChecklist}
                    </span>
                  )}

                  {userCommentsCount > 0 && (
                    <span className="inline-flex items-center gap-0.5 font-semibold">
                      <MessageSquare className="w-3 h-3" />
                      {userCommentsCount}
                    </span>
                  )}
                </div>

                {card.assignee_ids.length > 0 && (
                  <div className="flex -space-x-1.5 shrink-0">
                    {card.assignee_ids.slice(0, 3).map((uid) => {
                      const u = userMap[uid];
                      const name = u?.full_name || u?.name || "U";
                      return (
                        <span
                          key={uid}
                          title={name}
                          className={`w-6 h-6 rounded-full ${getAvatarColor(uid)} text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-800`}
                        >
                          {getInitials(name)}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`h-screen w-screen flex flex-col overflow-hidden ${currentTheme.bgClass} text-white font-sans select-none`}
    >
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed top-16 right-5 z-[120] px-4 py-2.5 rounded-lg shadow-2xl text-xs font-bold flex items-center gap-2 border ${
            toast.type === "success"
              ? "bg-emerald-600 text-white border-emerald-400"
              : "bg-rose-600 text-white border-rose-400"
          }`}
        >
          <span>{toast.msg}</span>
          <button type="button" onClick={() => setToast(null)} className="hover:opacity-75">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ==================== TOP BAR ==================== */}
      <header
        className={`h-12 ${currentTheme.topBarClass} border-b border-white/15 px-3 flex items-center justify-between gap-3 shrink-0 backdrop-blur-md z-30`}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border border-white/20 shadow-sm cursor-pointer"
            title="Kembali ke Dashboard ERP"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tr("workspace.backToDashboard", "Kembali")}</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-white/20">
            <LayoutGrid className="w-4 h-4 text-sky-300" />
            <span className="font-bold text-sm tracking-tight text-white">BMP Workspace</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="w-4 h-4 text-white/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr(
                "workspace.searchPlaceholder",
                "Cari kartu, no. KBD, link docs/sheets, atau nama file..."
              )}
              className="w-full pl-9 pr-8 py-1.5 bg-white/15 hover:bg-white/20 focus:bg-white focus:text-slate-900 placeholder-white/75 focus:placeholder-slate-400 text-white text-xs font-medium rounded-lg border border-white/20 outline-none transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setNewBoardName("");
              setNewBoardDesc("");
              setNewBoardTheme("trello-blue");
              setNewBoardPreset(true);
              setShowCreateBoardModal(true);
            }}
            className="inline-flex items-center gap-1 bg-sky-500 hover:bg-sky-400 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{tr("workspace.newBoard", "Board Baru")}</span>
          </button>

          <button
            type="button"
            onClick={() => fetchWorkspace(activeBoard?.id, true)}
            disabled={refreshing}
            title="Segarkan Board"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        </div>
      </header>

      {/* ==================== SUB-HEADER BOARD (JUDUL + PRESENCE + ACTIVITY LOG + FILTER + TEMA) ==================== */}
      <div
        className={`min-h-12 ${currentTheme.subBarClass} px-4 py-2 flex flex-wrap items-center justify-between gap-3 shrink-0 backdrop-blur-sm border-b border-white/10 z-20`}
      >
        <div className="flex items-center gap-2.5 flex-wrap">
          {editingBoardName && activeBoard ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEditingBoardName(false);
                if (boardNameDraft.trim() && boardNameDraft.trim() !== activeBoard.name) {
                  handleUpdateBoard({ name: boardNameDraft.trim() });
                }
              }}
              className="flex items-center gap-1"
            >
              <input
                type="text"
                autoFocus
                value={boardNameDraft}
                onChange={(e) => setBoardNameDraft(e.target.value)}
                onBlur={() => {
                  setEditingBoardName(false);
                  if (boardNameDraft.trim() && boardNameDraft.trim() !== activeBoard.name) {
                    handleUpdateBoard({ name: boardNameDraft.trim() });
                  }
                }}
                className="px-2.5 py-1 rounded bg-white text-slate-900 font-bold text-sm outline-none"
              />
            </form>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!activeBoard) return;
                setBoardNameDraft(activeBoard.name);
                setEditingBoardName(true);
              }}
              className="text-base font-extrabold text-white hover:bg-white/15 px-2.5 py-1 rounded-lg transition-colors"
              title="Klik untuk ubah nama board"
            >
              {activeBoard?.name || "PT BMP Accounting"}
            </button>
          )}

          {activeBoard && (
            <button
              type="button"
              onClick={() => handleUpdateBoard({ is_starred: !activeBoard.is_starred })}
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              title="Favoritkan Board"
            >
              <Star
                className={`w-4 h-4 ${
                  activeBoard.is_starred ? "fill-amber-400 text-amber-400" : "text-white/80"
                }`}
              />
            </button>
          )}

          <div className="hidden md:flex items-center gap-2 text-[11px] font-semibold bg-white/10 px-2.5 py-1 rounded-full text-white/90">
            <span>{boardStats.totalCards} kartu</span>
            <span>&bull;</span>
            <span className="inline-flex items-center gap-1">
              <Paperclip className="w-3 h-3" /> {boardStats.totalFiles} lampiran
            </span>
          </div>
        </div>

        {/* Kanan Sub-Header: [1. User Login] [2. User Lain Online] [3. Activity Log] [Filter] [Tema] */}
        <div className="flex items-center gap-2">
          {/* 1 & 2: Lingkaran Akun User Login + Orang Lain yang Sedang Membuka Workspace */}
          <div className="flex items-center gap-1.5 pr-2 border-r border-white/20">
            {loggedInUser && (
              <div
                className="relative group"
                title={`${loggedInUser.full_name || loggedInUser.name} (Anda • Sedang aktif)`}
              >
                <span
                  className={`w-7 h-7 rounded-full ${getAvatarColor(
                    loggedInUser.id
                  )} text-white text-[10px] font-extrabold flex items-center justify-center ring-2 ring-white shadow-sm`}
                >
                  {getInitials(loggedInUser.full_name || loggedInUser.name)}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#004BB8] absolute -bottom-0.5 -right-0.5" />
              </div>
            )}

            {otherOnlineUsers.length > 0 && (
              <div className="flex items-center -space-x-1.5">
                {otherOnlineUsers.slice(0, 5).map((u) => {
                  const displayName = u.full_name || u.name;
                  const statusNote = u.active_card_title
                    ? `Sedang membuka kartu "${u.active_card_title}"`
                    : "Sedang membuka workspace ini";
                  return (
                    <div
                      key={u.id}
                      title={`${displayName} (${u.role || "Staff"}) — ${statusNote}`}
                      className="relative hover:z-10 transition-transform hover:scale-110"
                    >
                      <span
                        className={`w-7 h-7 rounded-full ${getAvatarColor(
                          u.id
                        )} text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-emerald-300 shadow-sm`}
                      >
                        {getInitials(displayName)}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-white absolute -bottom-0.5 -right-0.5" />
                    </div>
                  );
                })}
                {otherOnlineUsers.length > 5 && (
                  <span
                    title={`${otherOnlineUsers.length - 5} user lain sedang aktif`}
                    className="w-7 h-7 rounded-full bg-white/25 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white/50"
                  >
                    +{otherOnlineUsers.length - 5}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* 3: Tombol Activity Log (Riwayat Perubahan ala Google Docs) */}
          <button
            type="button"
            onClick={() => {
              const nextOpen = !showActivityDrawer;
              setShowActivityDrawer(nextOpen);
              setShowFilterMenu(false);
              setShowThemeMenu(false);
              if (nextOpen && activeBoard?.id) {
                void fetchActivities(activeBoard.id);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              showActivityDrawer
                ? "bg-white text-slate-900 shadow-sm"
                : "bg-white/15 hover:bg-white/25 text-white"
            }`}
            title="Riwayat Perubahan Workspace (Activity Log)"
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Activity Log</span>
            {activities.length > 0 && (
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                  showActivityDrawer
                    ? "bg-blue-600 text-white"
                    : "bg-white/20 text-white"
                }`}
              >
                {activities.length > 99 ? "99+" : activities.length}
              </span>
            )}
          </button>

          {((activeBoard?.archivedLists?.length ?? 0) > 0 ||
            (activeBoard?.archivedCards?.length ?? 0) > 0) && (
            <button
              type="button"
              onClick={() => setShowArchiveModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-400/90 hover:bg-amber-400 text-slate-900 transition-colors"
              title="Lihat & Pulihkan Kolom/Kartu Terarsip"
            >
              <Archive className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Arsip</span>
              <span className="px-1.5 rounded-full bg-black/15 text-[10px] font-extrabold">
                {(activeBoard?.archivedLists?.length ?? 0) +
                  (activeBoard?.archivedCards?.length ?? 0)}
              </span>
            </button>
          )}

          {/* Popover Filter */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowFilterMenu((prev) => !prev);
                setShowThemeMenu(false);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                hasActiveFilter
                  ? "bg-amber-400 text-slate-900"
                  : "bg-white/15 hover:bg-white/25 text-white"
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>{tr("workspace.filterLabel", "Filter")}</span>
            </button>

            {showFilterMenu && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-3 z-50">
                <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="font-bold text-xs uppercase text-slate-500">Filter Kartu</span>
                  <button
                    type="button"
                    onClick={() => setShowFilterMenu(false)}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">
                    Label
                  </label>
                  <select
                    value={filterLabel}
                    onChange={(e) => setFilterLabel(e.target.value)}
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs font-semibold"
                  >
                    <option value="">{tr("workspace.allLabels", "Semua Label")}</option>
                    {LABEL_CATALOG.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1 text-slate-600 dark:text-slate-300">
                    Anggota / PIC
                  </label>
                  <select
                    value={filterAssignee ?? ""}
                    onChange={(e) =>
                      setFilterAssignee(e.target.value ? Number(e.target.value) : null)
                    }
                    className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg p-2 text-xs font-semibold"
                  >
                    <option value="">{tr("workspace.allMembers", "Semua Anggota")}</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.full_name || u.name} ({u.role || "Staff"})
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterOnlyFiles}
                    onChange={(e) => setFilterOnlyFiles(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600"
                  />
                  {tr("workspace.onlyWithFiles", "Hanya yang ada lampiran / link")}
                </label>

                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setFilterLabel("");
                      setFilterAssignee(null);
                      setFilterOnlyFiles(false);
                    }}
                    className="w-full py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-xs font-bold"
                  >
                    {tr("workspace.clearFilter", "Reset Filter")}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Popover Ganti Tema */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowThemeMenu((prev) => !prev);
                setShowFilterMenu(false);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white/15 hover:bg-white/25 text-white transition-colors"
              title={tr("workspace.themeTitle", "Tema Board")}
            >
              <Palette className="w-3.5 h-3.5" />
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-3 space-y-2 z-50">
                <div className="text-xs font-bold text-slate-500 uppercase">
                  {tr("workspace.themeTitle", "Tema Board")}
                </div>
                <div className="space-y-1">
                  {BOARD_THEMES.map((th) => (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => {
                        handleUpdateBoard({ theme: th.id });
                        setShowThemeMenu(false);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold"
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-4 h-4 rounded-full ${th.swatchClass}`} />
                        {th.label}
                      </span>
                      {activeBoard?.theme === th.id && <Check className="w-3.5 h-3.5 text-blue-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== KONTEN UTAMA (BOARD / PLANNER / ARSIP FILE) ==================== */}
      <div className="flex-1 overflow-hidden relative">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-9 h-9 border-4 border-white border-t-transparent rounded-full animate-spin" />
              <span className="text-xs font-bold text-white/90">Memuat papan kerja...</span>
            </div>
          </div>
        ) : viewMode === "board" && activeBoard ? (
          <div
            ref={boardScrollRef}
            onDragOver={handleBoardDragOverAutoScroll}
            className="h-full overflow-x-auto overflow-y-hidden px-3 pt-3 pb-20 flex items-start gap-3 custom-scrollbar"
          >
            {activeBoard.lists.map((list, listIdx) => {
              const visibleCards = list.cards.filter((c) => matchesCardFilters(c, list.title));
              const isCardDropTarget = draggedCard !== null && dragOverListId === list.id;
              const isListBeingDragged = draggedListId === list.id;
              const isListDropLeft =
                draggedListId !== null &&
                dragOverListDrop?.listId === list.id &&
                dragOverListDrop.position === "left";
              const isListDropRight =
                draggedListId !== null &&
                dragOverListDrop?.listId === list.id &&
                dragOverListDrop.position === "right";
              const showDropLineAtBottom =
                draggedCard !== null &&
                dragOverCard?.listId === list.id &&
                dragOverCard.insertIndex >= visibleCards.length;

              return (
                <div
                  key={list.id}
                  ref={(el) => {
                    listRefs.current[list.id] = el;
                  }}
                  onDragOver={(e) => onListContainerDragOver(e, list.id)}
                  onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      if (dragOverListId === list.id) setDragOverListId(null);
                      if (dragOverListDrop?.listId === list.id) setDragOverListDrop(null);
                      if (dragOverCard?.listId === list.id) setDragOverCard(null);
                    }
                  }}
                  onDrop={(e) => onListContainerDrop(e, list.id)}
                  className={`w-[280px] shrink-0 max-h-full flex flex-col rounded-xl shadow-md transition-all relative ${
                    isListBeingDragged
                      ? "opacity-45 scale-[0.98] ring-2 ring-white/70"
                      : isCardDropTarget
                      ? "bg-sky-100 dark:bg-slate-800 ring-2 ring-amber-300"
                      : "bg-[#f1f2f4] dark:bg-slate-900/95"
                  } ${
                    isListDropLeft
                      ? "border-l-4 border-l-amber-300"
                      : isListDropRight
                      ? "border-r-4 border-r-amber-300"
                      : ""
                  }`}
                >
                  {/* Header Kolom */}
                  <div
                    draggable={editingListId !== list.id}
                    onDragStart={(e) => onListHeaderDragStart(e, list.id)}
                    onDragEnd={resetAllDragStates}
                    title="Seret header kolom untuk memindahkan posisi kiri/kanan"
                    className={`px-2.5 pt-2.5 pb-2 flex items-start justify-between gap-1.5 relative ${
                      editingListId !== list.id ? "cursor-grab active:cursor-grabbing" : ""
                    }`}
                  >
                    {editingListId !== list.id && (
                      <span className="mt-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0">
                        <GripVertical className="w-4 h-4" />
                      </span>
                    )}

                    {/* {editingListId === list.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleRenameList(list.id);
                        }}
                        className="flex-1"
                      >
                        <input
                          type="text"
                          autoFocus
                          value={editingListTitle}
                          onChange={(e) => setEditingListTitle(e.target.value)}
                          onBlur={() => handleRenameList(list.id)}
                          className="w-full px-2 py-1 text-xs font-bold rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-blue-500 outline-none"
                        />
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingListId(list.id);
                          setEditingListTitle(list.title);
                        }}
                        className="flex-1 text-base font-extrabold tracking-tight text-slate-800 dark:text-slate-100 leading-snug hover:bg-black/5 dark:hover:bg-white/5 px-1.5 py-0.5 rounded"
                      >
                        {list.title}
                      </button>
                    )}

                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
                        {visibleCards.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenListMenuId((prev) => (prev === list.id ? null : list.id))
                        }
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div> */}

                    {editingListId === list.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleRenameList(list.id);
                        }}
                        className="flex-1"
                      >
                        <input
                          type="text"
                          autoFocus
                          value={editingListTitle}
                          onChange={(e) => setEditingListTitle(e.target.value)}
                          onBlur={() => handleRenameList(list.id)}
                          className="w-full px-2 py-1 text-[15px] font-extrabold rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-blue-500 outline-none"
                        />
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingListId(list.id);
                          setEditingListTitle(list.title);
                        }}
                        className="flex-1 text-left text-[15px] sm:text-base font-extrabold tracking-tight text-slate-800 dark:text-slate-100 leading-snug hover:bg-black/5 dark:hover:bg-white/5 px-1.5 py-0.5 rounded break-words"
                      >
                        <span className="inline-flex items-center gap-1.5 flex-wrap">
                          {list.is_pinned && (
                            <Pin className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                          )}
                          <span>{list.title}</span>
                          {list.is_watching && (
                            <span title="Anda memantau kolom ini">
                              <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                            </span>
                          )}
                          {(list.automation_rules?.length ?? 0) > 0 && (
                            <span title={`${list.automation_rules?.length} aturan Automation aktif`}>
                              <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            </span>
                          )}
                        </span>
                      </button>
                    )}

                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">
                        {visibleCards.length}
                      </span>
                      {/* <button
                        type="button"
                        onClick={(e) => openListActionMenu(e, list)}
                        className={`p-1 rounded transition-colors ${
                          openListMenuId === list.id
                            ? "bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white"
                            : "hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
                        }`}
                        title="List actions"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button> */}

                      <button
                        type="button"
                        data-list-menu-trigger="true"
                        draggable={false}
                        onDragStart={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        onClick={(e) => openListActionMenu(e, list)}
                        className={`p-1 rounded transition-colors ${
                          openListMenuId === list.id
                            ? "bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white"
                            : "hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
                        }`}
                        title="List actions"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>

                    {/* {openListMenuId === list.id && (
                      <div className="absolute right-2 top-10 w-44 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-40 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenListMenuId(null);
                            setEditingListId(list.id);
                            setEditingListTitle(list.title);
                          }}
                          className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold"
                        >
                          Ubah Nama Kolom
                        </button>
                        {listIdx > 0 && (
                          <button
                            type="button"
                            onClick={() => handleShiftList(list.id, -1)}
                            className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold flex items-center gap-1.5"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" /> Geser Kiri
                          </button>
                        )}
                        {listIdx < activeBoard.lists.length - 1 && (
                          <button
                            type="button"
                            onClick={() => handleShiftList(list.id, 1)}
                            className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold flex items-center gap-1.5"
                          >
                            <ChevronRight className="w-3.5 h-3.5" /> Geser Kanan
                          </button>
                        )}
                        <div className="border-t border-slate-200 dark:border-slate-700 my-1" />
                        <button
                          type="button"
                          onClick={() => handleDeleteList(list.id)}
                          className="w-full text-left px-3 py-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Hapus Kolom
                        </button>
                      </div>
                    )} */}
                  </div>

                  {/* Daftar Kartu */}
                  <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-2 custom-scrollbar min-h-[24px]">
                    {visibleCards.map((card, idx) => renderKanbanCard(card, list.id, idx))}
                    {showDropLineAtBottom && (
                      <div className="h-1 bg-blue-500 rounded-full mt-1 shadow-sm" />
                    )}
                  </div>

                  {/* Footer Kolom: + Tambah Kartu (Universal: Judul / URL / File *.*) */}
                  <div className="p-2 pt-1">
                    {addingCardListId === list.id ? (
                      <form onSubmit={(e) => handleAddCard(e, list.id)} className="space-y-2">
                        <textarea
                          autoFocus
                          rows={2}
                          value={newCardTitle}
                          onChange={(e) => setNewCardTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              void handleAddCard(e, list.id);
                            } else if (e.key === "Escape") {
                              resetInlineAddCard();
                            }
                          }}
                          placeholder="Judul kartu atau tempel URL Docs/Sheets/Slides..."
                          className="w-full p-2.5 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-blue-400 outline-none resize-none shadow-sm"
                        />

                        {showInlineLinkInput && (
                          <div className="space-y-1.5 bg-white dark:bg-slate-800 p-2 rounded-lg border border-indigo-200 dark:border-indigo-700">
                            <input
                              type="text"
                              value={newCardLinkUrl}
                              onChange={(e) => setNewCardLinkUrl(e.target.value)}
                              placeholder="https://docs.google.com/... (link apa saja)"
                              className="w-full px-2 py-1.5 text-[11px] rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                            <input
                              type="text"
                              value={newCardLinkTitle}
                              onChange={(e) => setNewCardLinkTitle(e.target.value)}
                              placeholder="Nama tautan (opsional)"
                              className="w-full px-2 py-1 text-[11px] rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white outline-none"
                            />
                          </div>
                        )}

                        {newCardFiles.length > 0 && (
                          <div className="space-y-1 bg-white dark:bg-slate-800 p-2 rounded-lg border border-emerald-200 dark:border-emerald-700 max-h-24 overflow-y-auto">
                            {newCardFiles.map((file, fIdx) => (
                              <div
                                key={`${file.name}-${fIdx}`}
                                className="flex items-center justify-between gap-1 text-[11px] text-slate-700 dark:text-slate-200"
                              >
                                <span className="truncate flex items-center gap-1">
                                  <Paperclip className="w-3 h-3 text-emerald-600 shrink-0" />
                                  {file.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setNewCardFiles((prev) => prev.filter((_, i) => i !== fIdx))
                                  }
                                  className="text-slate-400 hover:text-rose-500 shrink-0"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <input
                          ref={inlineFileInputRef}
                          type="file"
                          multiple
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            if (e.target.files && e.target.files.length > 0) {
                              setNewCardFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
                            }
                          }}
                          className="hidden"
                        />

                        <div className="flex items-center justify-between gap-1">
                          <div className="flex items-center gap-1">
                            <button
                              type="submit"
                              disabled={savingNewCard}
                              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                            >
                              {savingNewCard ? "Menyimpan..." : tr("workspace.addCard", "Tambah kartu")}
                            </button>
                            <button
                              type="button"
                              onClick={resetInlineAddCard}
                              className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-white rounded-lg"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setShowInlineLinkInput((prev) => !prev)}
                              title="Sisipkan Link / URL (Docs, Sheets, Slides, dll.)"
                              className={`p-1.5 rounded-lg transition-colors ${
                                showInlineLinkInput || newCardLinkUrl
                                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300"
                                  : "text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                              }`}
                            >
                              <Link2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => inlineFileInputRef.current?.click()}
                              title="Lampirkan file jenis apa pun (*.*)"
                              className={`p-1.5 rounded-lg transition-colors ${
                                newCardFiles.length > 0
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                                  : "text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                              }`}
                            >
                              <Paperclip className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          resetInlineAddCard();
                          setAddingCardListId(list.id);
                        }}
                        className="w-full flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{tr("workspace.addCard", "Tambah kartu")}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Kolom Tambah List Baru */}
            <div className="w-[272px] shrink-0">
              {addingList ? (
                <form
                  onSubmit={handleAddList}
                  className="bg-[#f1f2f4] dark:bg-slate-900 rounded-xl p-2.5 shadow-md space-y-2"
                >
                  <input
                    type="text"
                    autoFocus
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    placeholder={tr("workspace.addListPlaceholder", "Nama kolom baru...")}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-bold border border-blue-500 outline-none"
                  />
                  <div className="flex items-center gap-1.5">
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
                    >
                      {tr("workspace.save", "Simpan")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAddingList(false);
                        setNewListTitle("");
                      }}
                      className="p-1.5 text-slate-500 hover:text-slate-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingList(true)}
                  className="w-full flex items-center gap-2 px-4 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm border border-white/15"
                >
                  <Plus className="w-4 h-4" />
                  <span>{tr("workspace.addList", "Tambah kolom lain")}</span>
                </button>
              )}
            </div>
          </div>
        ) : viewMode === "vault" ? (
          /* -------------------- MODE 2: ARSIP DOKUMEN & LINK -------------------- */
          <div className="h-full overflow-y-auto p-4 pb-24">
            <div className="max-w-6xl mx-auto bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <FolderArchive className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    Arsip Dokumen &amp; Tautan — {activeBoard?.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Seluruh file (*.*), rekening koran, bukti bayar, serta tautan Docs/Sheets/Slides di board ini ({vaultEntries.length} item)
                  </p>
                </div>
              </div>

              {vaultEntries.length === 0 ? (
                <div className="p-12 text-center text-slate-500 dark:text-slate-400 text-sm">
                  {tr("workspace.vaultEmpty", "Belum ada dokumen atau tautan pada board ini.")}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[780px]">
                    <thead className="bg-slate-50 dark:bg-slate-800/70 text-xs uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="p-3.5">Dokumen / Tautan</th>
                        <th className="p-3.5">Kartu &amp; Kolom</th>
                        <th className="p-3.5">Ref ERP</th>
                        <th className="p-3.5">Tipe / Ukuran</th>
                        <th className="p-3.5">Diunggah</th>
                        <th className="p-3.5 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                      {vaultEntries.map(({ attachment, card, listTitle }) => {
                        const isLink = isLinkAttachment(attachment);
                        const linkMeta = isLink ? getLinkBadgeMeta(attachment.url) : null;
                        const LinkIcon = linkMeta?.icon || Link2;
                        return (
                          <tr
                            key={attachment.id}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                          >
                            <td className="p-3.5">
                              <div className="flex items-center gap-3">
                                {isLink ? (
                                  <div className={`w-10 h-10 rounded flex items-center justify-center shrink-0 border ${linkMeta?.badgeClass}`}>
                                    <LinkIcon className="w-5 h-5" />
                                  </div>
                                ) : attachment.is_image ? (
                                  <img
                                    src={attachment.url}
                                    alt={attachment.file_name}
                                    onClick={() => setPreviewImageUrl(attachment.url)}
                                    className="w-10 h-10 rounded object-cover border border-slate-200 dark:border-slate-700 cursor-zoom-in shrink-0"
                                  />
                                ) : (
                                  <div className="w-10 h-10 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                    <FileText className="w-5 h-5" />
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <a
                                    href={attachment.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 block truncate max-w-[260px]"
                                  >
                                    {attachment.file_name}
                                  </a>
                                  <span className="text-[11px] text-slate-400 block truncate max-w-[260px]">
                                    {isLink ? attachment.url : attachment.mime_type || "file"}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5">
                              <button
                                type="button"
                                onClick={() => openCardDetail(card)}
                                className="text-left group"
                              >
                                <div className="font-semibold text-blue-600 dark:text-blue-400 group-hover:underline">
                                  {card.title}
                                </div>
                                <span className="text-[11px] text-slate-500">{listTitle}</span>
                              </button>
                            </td>
                            <td className="p-3.5 text-xs font-mono font-bold text-orange-600 dark:text-orange-400">
                              {card.reference_code || "-"}
                            </td>
                            <td className="p-3.5 text-xs text-slate-500">
                              {isLink ? linkMeta?.label || "URL" : formatFileSize(attachment.file_size)}
                            </td>
                            <td className="p-3.5 text-xs text-slate-500">
                              <div className="font-semibold text-slate-700 dark:text-slate-300">
                                {attachment.uploader_name || "-"}
                              </div>
                              <div>{formatDate(attachment.created_at)}</div>
                            </td>
                            <td className="p-3.5 text-center">
                              <a
                                href={attachment.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 text-xs font-bold"
                              >
                                {isLink ? <ExternalLink className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                                Buka
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* -------------------- MODE 3: PLANNER / TENGGAT WAKTU -------------------- */
          <div className="h-full overflow-y-auto p-4 pb-24">
            <div className="max-w-5xl mx-auto space-y-4">
              {plannerGroups.overdue.length === 0 &&
              plannerGroups.dueToday.length === 0 &&
              plannerGroups.upcoming.length === 0 &&
              plannerGroups.completed.length === 0 ? (
                <div className="bg-white/95 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-2xl p-12 text-center shadow-xl">
                  <Calendar className="w-10 h-10 mx-auto text-slate-400 mb-2" />
                  <p className="text-sm font-semibold">
                    {tr("workspace.plannerEmpty", "Belum ada kartu yang memiliki tenggat waktu.")}
                  </p>
                </div>
              ) : (
                [
                  { key: "overdue", title: tr("workspace.overdue", "Terlambat (Overdue)"), badgeClass: "bg-rose-600 text-white", rows: plannerGroups.overdue },
                  { key: "today", title: tr("workspace.dueToday", "Jatuh Tempo Hari Ini"), badgeClass: "bg-amber-500 text-white", rows: plannerGroups.dueToday },
                  { key: "upcoming", title: tr("workspace.upcoming", "Mendatang"), badgeClass: "bg-blue-600 text-white", rows: plannerGroups.upcoming },
                  { key: "done", title: tr("workspace.doneGroup", "Sudah Selesai"), badgeClass: "bg-emerald-600 text-white", rows: plannerGroups.completed },
                ].map(
                  (section) =>
                    section.rows.length > 0 && (
                      <div
                        key={section.key}
                        className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-xl overflow-hidden"
                      >
                        <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${section.badgeClass}`}>
                            {section.rows.length}
                          </span>
                          <h3 className="font-bold text-sm">{section.title}</h3>
                        </div>
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                          {section.rows.map(({ card, listTitle }) => (
                            <button
                              key={card.id}
                              type="button"
                              onClick={() => openCardDetail(card)}
                              className="w-full px-5 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center justify-between gap-4 transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="font-bold text-sm truncate">{card.title}</div>
                                <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                                  <span>{listTitle}</span>
                                  {card.reference_code && (
                                    <span className="font-mono text-orange-600 font-bold">
                                      &bull; {card.reference_code}
                                    </span>
                                  )}
                                  {card.attachments.length > 0 && (
                                    <span className="inline-flex items-center gap-0.5">
                                      &bull; <Paperclip className="w-3 h-3" /> {card.attachments.length}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0 flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {formatDate(card.due_date)}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                )
              )}
            </div>
          </div>
        )}

        {/* ==================== DRAWER ACTIVITY LOG (ALA GOOGLE DOCS) ==================== */}
        {showActivityDrawer && (
          <div className="fixed inset-y-0 right-0 top-12 w-full sm:w-[400px] bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-2xl border-l border-slate-200 dark:border-slate-700 z-40 flex flex-col">
            <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/70">
              <div>
                <h3 className="font-bold text-sm flex items-center gap-2">
                  <History className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  Riwayat Perubahan Workspace
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Klik item log untuk melihat bagian yang diubah
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => activeBoard?.id && fetchActivities(activeBoard.id)}
                  disabled={loadingActivities}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                  title="Segarkan Riwayat"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingActivities ? "animate-spin" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowActivityDrawer(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Info Siapa yang Sedang Aktif */}
            <div className="px-4 py-2.5 bg-emerald-50/70 dark:bg-emerald-950/30 border-b border-emerald-200/70 dark:border-emerald-900/50 text-[11px]">
              <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Sedang membuka halaman ini ({(loggedInUser ? 1 : 0) + otherOnlineUsers.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {loggedInUser && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 font-semibold text-slate-700 dark:text-slate-200">
                    {loggedInUser.full_name || loggedInUser.name} (Anda)
                  </span>
                )}
                {otherOnlineUsers.map((u) => (
                  <span
                    key={u.id}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {u.full_name || u.name}
                    {u.active_card_title ? ` • ${u.active_card_title}` : ""}
                  </span>
                ))}
              </div>
            </div>

            {/* Daftar Activity Log */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {activities.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-500">
                  Belum ada riwayat perubahan pada board ini.
                </div>
              ) : (
                activities.map((act) => {
                  const isOpen = selectedActivityId === act.id;
                  const badge = getActivityActionBadge(act.action);
                  return (
                    <div
                      key={act.id}
                      className={`transition-colors ${
                        isOpen ? "bg-blue-50/60 dark:bg-blue-950/30" : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedActivityId(isOpen ? null : act.id)}
                        className="w-full text-left px-4 py-3 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-full ${getAvatarColor(
                                act.user_id || 0
                              )} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}
                            >
                              {getInitials(act.user_name)}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                                {act.user_name}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                {formatDateTime(act.created_at)}
                              </div>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${badge.cls}`}>
                            {badge.label}
                          </span>
                        </div>

                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug pl-8">
                          {act.summary}
                        </p>
                      </button>

                      {/* Detail Perubahan Saat Log Diklik */}
                      {isOpen && (
                        <div className="px-4 pb-3.5 pl-12 space-y-2.5">
                          {act.changes.length > 0 ? (
                            <div className="space-y-1.5">
                              {act.changes.map((chg, idx) => (
                                <div
                                  key={idx}
                                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] space-y-1"
                                >
                                  <div className="font-bold text-slate-600 dark:text-slate-300">
                                    {chg.label}
                                  </div>
                                  {chg.before !== null && chg.before !== undefined && chg.before !== "" && (
                                    <div className="text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-2 py-1 rounded break-words">
                                      <span className="font-bold">Sebelum:</span> {chg.before}
                                    </div>
                                  )}
                                  {chg.after !== null && chg.after !== undefined && chg.after !== "" && (
                                    <div className="text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded break-words">
                                      <span className="font-bold">Sesudah:</span> {chg.after}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-[11px] text-slate-500 italic">
                              Tidak ada rincian field tambahan.
                            </div>
                          )}

                          {act.card_id && act.action !== "DELETE_CARD" && (
                            <button
                              type="button"
                              onClick={() => openCardById(act.card_id)}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              <ExternalLink className="w-3 h-3" /> Buka Kartu Terkait
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* ==================== BOTTOM FLOATING DOCK ==================== */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30">
        <div className="bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-700 px-2 py-1.5 flex items-center gap-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setViewMode("board")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              viewMode === "board"
                ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                : "hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{tr("workspace.boardView", "Board")}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("planner")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              viewMode === "planner"
                ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                : "hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{tr("workspace.plannerView", "Planner")}</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("vault")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              viewMode === "vault"
                ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                : "hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <FolderArchive className="w-3.5 h-3.5" />
            <span>{tr("workspace.vaultView", "Arsip File")}</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-slate-200 dark:bg-slate-700">
              {boardStats.totalFiles}
            </span>
          </button>

          <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />

          <button
            type="button"
            onClick={() => setShowSwitchBoardModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{tr("workspace.switchBoards", "Ganti Board")}</span>
          </button>
        </div>
      </div>

      {/* ==================== MODAL DETAIL KARTU ==================== */}
      {activeCard && activeBoard && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-3 sm:p-5 backdrop-blur-sm"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 dark:border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            {activeCard.cover_url && (
              <div className="relative h-44 bg-slate-900 shrink-0">
                <img
                  src={activeCard.cover_url}
                  alt={activeCard.title}
                  onClick={() => setPreviewImageUrl(activeCard.cover_url!)}
                  className="w-full h-full object-contain cursor-zoom-in"
                />
                <button
                  type="button"
                  onClick={() =>
                    handleUpdateCardPatch(activeCard.id, { cover_attachment_id: null })
                  }
                  className="absolute bottom-3 right-3 bg-black/70 hover:bg-black text-white px-2.5 py-1 rounded-lg text-xs font-bold"
                >
                  {tr("workspace.removeCover", "Hapus Cover")}
                </button>
              </div>
            )}

            <div className="px-6 py-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-start justify-between gap-4 shrink-0">
              <div className="flex-1 min-w-0">
                <input
                  type="text"
                  value={cardTitleDraft}
                  onChange={(e) => setCardTitleDraft(e.target.value)}
                  onBlur={() => {
                    if (cardTitleDraft.trim() && cardTitleDraft.trim() !== activeCard.title) {
                      handleUpdateCardPatch(activeCard.id, { title: cardTitleDraft.trim() });
                    }
                  }}
                  className="w-full text-lg font-extrabold bg-transparent text-slate-900 dark:text-white outline-none focus:bg-slate-100 dark:focus:bg-slate-700 px-1.5 py-0.5 rounded"
                />
                <div className="mt-1 px-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    {tr("workspace.moveCard", "Pindah Kolom")}:
                  </span>
                  <select
                    value={activeCard.list_id}
                    onChange={(e) => handleMoveCard(activeCard.id, Number(e.target.value))}
                    className="border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white rounded px-2 py-0.5 text-xs font-bold outline-none"
                  >
                    {activeBoard.lists.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveCard(null)}
                className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 hover:text-rose-500 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 select-text">
              {/* KOLOM KIRI */}
              <div className="lg:col-span-2 space-y-6">
                {/* Nomor Referensi ERP */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-orange-500" />
                    {tr("workspace.refCodeLabel", "Nomor Referensi ERP (KBD / PO / SO)")}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={cardRefDraft}
                      onChange={(e) => setCardRefDraft(e.target.value)}
                      placeholder={tr("workspace.refCodePlaceholder", "Cth: 001/KBD-BMP/XII/2026")}
                      className="flex-1 px-3 py-2 text-xs font-mono font-bold rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      disabled={savingCardMeta}
                      onClick={() =>
                        handleUpdateCardPatch(
                          activeCard.id,
                          { reference_code: cardRefDraft.trim() || null },
                          false
                        )
                      }
                      className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                    >
                      {tr("workspace.save", "Simpan")}
                    </button>
                  </div>
                </div>

                {/* Deskripsi */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                    <AlignLeft className="w-3.5 h-3.5 text-blue-500" />
                    {tr("workspace.cardDesc", "Deskripsi & Catatan")}
                  </label>
                  <textarea
                    rows={3}
                    value={cardDescDraft}
                    onChange={(e) => setCardDescDraft(e.target.value)}
                    placeholder={tr(
                      "workspace.cardDescPlaceholder",
                      "Tambahkan rincian transaksi, nomor rekening, catatan persetujuan, atau tautan penting..."
                    )}
                    className="w-full p-3 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                  />
                  {cardDescDraft !== (activeCard.description || "") && (
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setCardDescDraft(activeCard.description || "")}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
                      >
                        {tr("workspace.cancel", "Batal")}
                      </button>
                      <button
                        type="button"
                        disabled={savingCardMeta}
                        onClick={() =>
                          handleUpdateCardPatch(activeCard.id, { description: cardDescDraft }, false)
                        }
                        className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                      >
                        {tr("workspace.save", "Simpan")}
                      </button>
                    </div>
                  )}
                </div>

                {/* Lampiran Universal: Semua Jenis File (*.*) & Link/URL */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                      <Paperclip className="w-3.5 h-3.5 text-emerald-600" />
                      Lampiran File (*.*) &amp; Tautan ({activeCard.attachments.length})
                    </h4>
                  </div>

                  {/* Form Tambah Link / URL (Docs, Sheets, Slides, Drive, Web bebas) */}
                  <form
                    onSubmit={handleAddLinkAttachment}
                    className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-800/50 space-y-2"
                  >
                    <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Link2 className="w-3.5 h-3.5" />
                      Tambah Tautan / URL (Google Docs, Sheets, Slides, Drive, atau link apa saja)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                      <input
                        type="text"
                        required
                        value={modalLinkUrl}
                        onChange={(e) => setModalLinkUrl(e.target.value)}
                        placeholder="https://docs.google.com/..."
                        className="sm:col-span-3 px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        value={modalLinkTitle}
                        onChange={(e) => setModalLinkTitle(e.target.value)}
                        placeholder="Nama link (opsional)"
                        className="sm:col-span-2 px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={addingLink || !modalLinkUrl.trim()}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {addingLink ? "Menyimpan..." : "Simpan Tautan"}
                      </button>
                    </div>
                  </form>

                  {/* Dropzone Upload Semua Format File (*.*) */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingFiles(true);
                    }}
                    onDragLeave={() => setIsDraggingFiles(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingFiles(false);
                      void handleUploadFiles(activeCard.id, e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                      isDraggingFiles
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-slate-300 dark:border-slate-600 hover:border-blue-400 bg-slate-50/70 dark:bg-slate-900/40"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleUploadFiles(activeCard.id, e.target.files)
                      }
                      className="hidden"
                    />
                    <Upload className="w-5 h-5 mx-auto text-blue-600 dark:text-blue-400 mb-1" />
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {uploadingFiles
                        ? tr("workspace.uploading", "Mengunggah...")
                        : "Klik atau seret file jenis apa pun ke sini (Semua format *.* — Maks 50MB)"}
                    </p>
                  </div>

                  {/* Daftar Lampiran (File & Link) */}
                  {activeCard.attachments.length > 0 && (
                    <div className="space-y-2">
                      {activeCard.attachments.map((att) => {
                        const isCover = activeCard.cover_attachment_id === att.id;
                        const isLink = isLinkAttachment(att);
                        const linkMeta = isLink ? getLinkBadgeMeta(att.url) : null;
                        const LinkIcon = linkMeta?.icon || Link2;
                        return (
                          <div
                            key={att.id}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/40"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {isLink ? (
                                <div
                                  className={`w-12 h-12 rounded border flex flex-col items-center justify-center shrink-0 ${linkMeta?.badgeClass}`}
                                >
                                  <LinkIcon className="w-4 h-4" />
                                  <span className="text-[9px] font-extrabold mt-0.5">
                                    {linkMeta?.label}
                                  </span>
                                </div>
                              ) : att.is_image ? (
                                <img
                                  src={att.url}
                                  alt={att.file_name}
                                  onClick={() => setPreviewImageUrl(att.url)}
                                  className="w-12 h-12 rounded object-cover border border-slate-200 dark:border-slate-700 cursor-zoom-in shrink-0"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0">
                                  <FileText className="w-5 h-5" />
                                </div>
                              )}
                              <div className="min-w-0">
                                <a
                                  href={att.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-xs font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 block truncate"
                                >
                                  {att.file_name}
                                </a>
                                <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                                  {isLink ? att.url : formatFileSize(att.file_size)} &bull;{" "}
                                  {att.uploader_name} &bull; {formatDate(att.created_at)}
                                </div>
                                <div className="flex flex-wrap items-center gap-2 mt-1">
                                  <a
                                    href={att.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-0.5"
                                  >
                                    <ExternalLink className="w-3 h-3" /> Buka
                                  </a>
                                  {!isLink && att.is_image && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleUpdateCardPatch(activeCard.id, {
                                          cover_attachment_id: isCover ? null : att.id,
                                        })
                                      }
                                      className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-0.5"
                                    >
                                      <ImageIcon className="w-3 h-3" />
                                      {isCover
                                        ? tr("workspace.removeCover", "Hapus Cover")
                                        : tr("workspace.makeCover", "Jadikan Cover")}
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteAttachment(att.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded shrink-0"
                              title="Hapus lampiran"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Checklist */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-indigo-500" />
                      {tr("workspace.checklistTitle", "Daftar Tugas (Checklist)")}
                    </h4>
                    {activeCard.checklists.length > 0 && (
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {Math.round(
                          (activeCard.checklists.filter((c) => c.is_done).length /
                            activeCard.checklists.length) *
                            100
                        )}
                        %
                      </span>
                    )}
                  </div>

                  {activeCard.checklists.length > 0 && (
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{
                          width: `${
                            (activeCard.checklists.filter((c) => c.is_done).length /
                              activeCard.checklists.length) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    {activeCard.checklists.map((ck) => (
                      <div
                        key={ck.id}
                        className="flex items-center justify-between gap-2 p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50"
                      >
                        <label className="flex items-center gap-2.5 flex-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={ck.is_done}
                            onChange={() => handleToggleChecklist(ck)}
                            className="w-4 h-4 rounded text-emerald-600"
                          />
                          <span
                            className={`text-sm ${
                              ck.is_done
                                ? "line-through text-slate-400"
                                : "text-slate-800 dark:text-slate-100 font-medium"
                            }`}
                          >
                            {ck.title}
                          </span>
                        </label>
                        <button
                          type="button"
                          onClick={() => handleDeleteChecklist(ck.id)}
                          className="p-1 text-slate-400 hover:text-rose-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddChecklist} className="flex gap-2">
                    <input
                      type="text"
                      value={newChecklistText}
                      onChange={(e) => setNewChecklistText(e.target.value)}
                      placeholder={tr("workspace.addChecklistPh", "Tambah item checklist...")}
                      className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-lg bg-slate-800 dark:bg-blue-600 hover:opacity-90 text-white text-xs font-bold"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {/* Komentar & Aktivitas Kartu */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
                      {tr("workspace.commentsTitle", "Komentar & Aktivitas")}
                    </h4>
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showSystemLogs}
                        onChange={(e) => setShowSystemLogs(e.target.checked)}
                        className="rounded"
                      />
                      {tr("workspace.showSystemLog", "Tampilkan log sistem")}
                    </label>
                  </div>

                  <form onSubmit={handleAddComment} className="flex gap-2">
                    <input
                      type="text"
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      placeholder={tr("workspace.commentPlaceholder", "Tulis komentar atau catatan untuk tim...")}
                      className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {tr("workspace.sendComment", "Kirim")}
                    </button>
                  </form>

                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {activeCard.comments
                      .filter((cm) => showSystemLogs || !cm.is_system)
                      .map((cm) => (
                        <div
                          key={cm.id}
                          className={`p-2.5 rounded-lg text-xs ${
                            cm.is_system
                              ? "bg-slate-50 dark:bg-slate-900/40 text-slate-500 italic"
                              : "bg-blue-50/60 dark:bg-slate-700/60 border border-blue-100 dark:border-slate-600"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-bold text-slate-700 dark:text-slate-200 not-italic">
                              {cm.user_name}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-slate-400">
                                {formatDateTime(cm.created_at)}
                              </span>
                              {!cm.is_system && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteComment(cm.id)}
                                  className="text-slate-400 hover:text-rose-500"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="whitespace-pre-wrap">{cm.body}</p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              {/* KOLOM KANAN */}
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() =>
                    handleUpdateCardPatch(activeCard.id, { is_completed: !activeCard.is_completed })
                  }
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                    activeCard.is_completed
                      ? "bg-emerald-600 text-white"
                      : "bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {activeCard.is_completed
                    ? tr("workspace.completed", "Selesai")
                    : tr("workspace.markComplete", "Tandai Selesai")}
                </button>

                <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {tr("workspace.dueDate", "Tenggat Waktu")}
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="date"
                      value={activeCard.due_date ? activeCard.due_date.split("T")[0] : ""}
                      onChange={(e) =>
                        handleUpdateCardPatch(activeCard.id, { due_date: e.target.value || null })
                      }
                      className="flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 dark:[color-scheme:dark]"
                    />
                    {activeCard.due_date && (
                      <button
                        type="button"
                        onClick={() => handleUpdateCardPatch(activeCard.id, { due_date: null })}
                        className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg border border-slate-200 dark:border-slate-700"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {tr("workspace.labels", "Label Kategori")}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {LABEL_CATALOG.map((lbl) => {
                      const active = activeCard.labels.includes(lbl.id);
                      return (
                        <button
                          key={lbl.id}
                          type="button"
                          onClick={() => {
                            const next = active
                              ? activeCard.labels.filter((l) => l !== lbl.id)
                              : [...activeCard.labels, lbl.id];
                            handleUpdateCardPatch(activeCard.id, { labels: next });
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
                            active
                              ? `${lbl.bgClass} ring-2 ring-offset-1 ring-blue-500`
                              : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:opacity-80"
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full ${active ? "bg-white" : lbl.dotClass}`} />
                          {lbl.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    {tr("workspace.members", "PIC / Anggota")}
                  </label>
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {users.map((u) => {
                      const name = u.full_name || u.name;
                      const assigned = activeCard.assignee_ids.includes(u.id);
                      return (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => {
                            const next = assigned
                              ? activeCard.assignee_ids.filter((id) => id !== u.id)
                              : [...activeCard.assignee_ids, u.id];
                            handleUpdateCardPatch(activeCard.id, { assignee_ids: next });
                          }}
                          className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            assigned
                              ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                              : "hover:bg-slate-100 dark:hover:bg-slate-700"
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <span
                              className={`w-5 h-5 rounded-full ${getAvatarColor(u.id)} text-white text-[9px] font-bold flex items-center justify-center shrink-0`}
                            >
                              {getInitials(name)}
                            </span>
                            <span className="truncate">{name}</span>
                          </span>
                          {assigned && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteCard(activeCard.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 hover:bg-rose-600 text-rose-600 dark:text-rose-400 hover:text-white border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Hapus Kartu Ini
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL SWITCH BOARDS ==================== */}
      {showSwitchBoardModal && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowSwitchBoardModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-600" />
                {tr("workspace.switchBoards", "Ganti Board")}
              </h3>
              <button
                type="button"
                onClick={() => setShowSwitchBoardModal(false)}
                className="text-slate-400 hover:text-rose-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-2 max-h-80 overflow-y-auto">
              {boards.map((b) => {
                const th = BOARD_THEMES.find((tItem) => tItem.id === b.theme) ?? BOARD_THEMES[0];
                const isCurrent = activeBoard?.id === b.id;
                return (
                  <div
                    key={b.id}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-colors ${
                      isCurrent
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                        : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setShowSwitchBoardModal(false);
                        if (!isCurrent) fetchWorkspace(b.id);
                      }}
                      className="flex items-center gap-3 flex-1 text-left min-w-0"
                    >
                      <span className={`w-8 h-8 rounded-lg ${th.swatchClass} shrink-0`} />
                      <div className="min-w-0">
                        <div className="font-bold text-sm truncate flex items-center gap-1.5">
                          {b.name}
                          {b.is_starred && (
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                          )}
                        </div>
                        {b.description && (
                          <div className="text-[11px] text-slate-500 truncate">{b.description}</div>
                        )}
                      </div>
                    </button>
                    {boards.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBoard(b.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded"
                        title="Hapus Board"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => {
                  setShowSwitchBoardModal(false);
                  setShowCreateBoardModal(true);
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                {tr("workspace.newBoard", "Board Baru")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL BUAT BOARD BARU ==================== */}
      {showCreateBoardModal && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowCreateBoardModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-bold text-base">{tr("workspace.newBoard", "Board Baru")}</h3>
              <button
                type="button"
                onClick={() => setShowCreateBoardModal(false)}
                className="text-slate-400 hover:text-rose-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBoard} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">Nama Board *</label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  placeholder="Cth: Arsip Pajak 2026 / Operasional Gudang"
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Deskripsi (Opsional)</label>
                <input
                  type="text"
                  value={newBoardDesc}
                  onChange={(e) => setNewBoardDesc(e.target.value)}
                  placeholder="Catatan singkat kegunaan board..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Pilih Warna Tema</label>
                <div className="flex items-center gap-2">
                  {BOARD_THEMES.map((th) => (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => setNewBoardTheme(th.id)}
                      title={th.label}
                      className={`w-8 h-8 rounded-lg ${th.swatchClass} flex items-center justify-center transition-transform ${
                        newBoardTheme === th.id ? "ring-2 ring-offset-2 ring-blue-500 scale-110" : ""
                      }`}
                    >
                      {newBoardTheme === th.id && <Check className="w-4 h-4 text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={newBoardPreset}
                  onChange={(e) => setNewBoardPreset(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600"
                />
                Buat otomatis kolom standar akuntansi (Resource, E-Statement, To-Do KBD, Done, Memo)
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowCreateBoardModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                >
                  {tr("workspace.cancel", "Batal")}
                </button>
                <button
                  type="submit"
                  disabled={savingBoard}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg text-xs font-bold"
                >
                  {savingBoard ? "Membuat..." : "Buat Board"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== LIGHTBOX PREVIEW GAMBAR ==================== */}
      {previewImageUrl && (
        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
          onClick={() => setPreviewImageUrl(null)}
        >
          <button
            type="button"
            onClick={() => setPreviewImageUrl(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={previewImageUrl}
            alt="Preview"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* ==================== PORTAL POPOVER: LIST ACTIONS (ALA TRELLO) ==================== */}
      {openListMenuId !== null &&
        listMenuPos &&
        activeBoard &&
        (() => {
          const targetList = activeBoard.lists.find((l) => l.id === openListMenuId);
          if (!targetList) return null;

          const sortOptions = [
            { key: "newest", label: "Date created (newest first)" },
            { key: "oldest", label: "Date created (oldest first)" },
            { key: "title_asc", label: "Card name (alphabetically A–Z)" },
            { key: "title_desc", label: "Card name (Z–A)" },
            { key: "due_date", label: "Due date" },
          ];

          const subTitleMap: Record<ListMenuSubView, string> = {
            main: "List actions",
            copy: "Copy list",
            move: "Move list",
            "move-cards": "Move all cards in list",
            sort: "Sort list",
            "auto-added": "When a card is added",
            "auto-daily": "Every day, sort list by",
            "auto-monday": "Every Monday, sort list by",
            "auto-rule": "Create a rule",
          };

          const rules = targetList.automation_rules ?? [];

          return createPortal(
            <div
              ref={listMenuRef}
              style={{
                position: "fixed",
                top: listMenuPos.top,
                left: listMenuPos.left,
                width: 304,
              }}
              className="z-[90] bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden select-none"
            >
              {/* Header Popover */}
              <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/50">
                {listMenuView !== "main" ? (
                  <button
                    type="button"
                    onClick={() => setListMenuView("main")}
                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500"
                    title="Kembali"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="w-6" />
                )}
                <span className="text-sm font-bold text-slate-700 dark:text-slate-100 truncate">
                  {subTitleMap[listMenuView]}
                </span>
                <button
                  type="button"
                  onClick={closeListMenu}
                  className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 hover:text-rose-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* BODY POPOVER */}
              <div className="max-h-[calc(100vh-110px)] overflow-y-auto py-1.5 text-[13px]">
                {listMenuView === "main" && (
                  <>
                    {/* BAGIAN 1: List actions */}
                    <button
                      type="button"
                      onClick={() => {
                        closeListMenu();
                        resetInlineAddCard();
                        setAddingCardListId(targetList.id);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center gap-2.5"
                    >
                      <Plus className="w-4 h-4 text-slate-500" />
                      <span>Add card</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCopyListTitle(`${targetList.title} (Copy)`);
                        setListMenuView("copy");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center gap-2.5"
                    >
                      <Copy className="w-4 h-4 text-slate-500" />
                      <span>Copy list</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMoveTargetBoardId(targetList.board_id);
                        setMoveTargetPos(
                          Math.max(
                            0,
                            activeBoard.lists.findIndex((l) => l.id === targetList.id)
                          )
                        );
                        setListMenuView("move");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center gap-2.5"
                    >
                      <ArrowRightLeft className="w-4 h-4 text-slate-500" />
                      <span>Move list</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setListMenuView("move-cards")}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center gap-2.5"
                    >
                      <Layers className="w-4 h-4 text-slate-500" />
                      <span>Move all cards in this list</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setListMenuView("sort")}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2.5">
                        <ArrowUpDown className="w-4 h-4 text-slate-500" />
                        <span>Sort by</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    <button
                      type="button"
                      disabled={listActionBusy}
                      onClick={() =>
                        runListEndpoint(`/workspace/lists/${targetList.id}/pin`)
                      }
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between disabled:opacity-50"
                    >
                      <span className="flex items-center gap-2.5">
                        <Pin
                          className={`w-4 h-4 ${
                            targetList.is_pinned
                              ? "text-amber-500 fill-amber-500"
                              : "text-slate-500"
                          }`}
                        />
                        <span>{targetList.is_pinned ? "Unpin list" : "Pin list"}</span>
                      </span>
                      {targetList.is_pinned && (
                        <Check className="w-4 h-4 text-amber-500" />
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={listActionBusy}
                      onClick={() =>
                        runListEndpoint(`/workspace/lists/${targetList.id}/watch`)
                      }
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between disabled:opacity-50"
                    >
                      <span className="flex items-center gap-2.5">
                        <Eye
                          className={`w-4 h-4 ${
                            targetList.is_watching ? "text-blue-600" : "text-slate-500"
                          }`}
                        />
                        <span>Watch</span>
                      </span>
                      {targetList.is_watching && (
                        <Check className="w-4 h-4 text-blue-600" />
                      )}
                    </button>

                    {/* BAGIAN 2: Automation */}
                    <div className="my-1.5 border-t border-slate-200 dark:border-slate-700" />
                    <div className="px-4 py-1.5 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        Automation
                      </span>
                      {rules.length > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-[10px]">
                          {rules.length} aktif
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoTrigger("when_card_added");
                        setAutoActionType("add_label");
                        setAutoActionValue(LABEL_CATALOG[0]?.id || "urgent");
                        setListMenuView("auto-added");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between"
                    >
                      <span>When a card is added to the list</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoSortKey("newest");
                        setListMenuView("auto-daily");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between"
                    >
                      <span>Every day, sort list by</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoSortKey("due_date");
                        setListMenuView("auto-monday");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between"
                    >
                      <span>Every Monday, sort list by</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoTrigger("when_card_added");
                        setAutoActionType("add_label");
                        setAutoActionValue(LABEL_CATALOG[0]?.id || "urgent");
                        setListMenuView("auto-rule");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 font-medium flex items-center justify-between text-blue-600 dark:text-blue-400"
                    >
                      <span>Create a rule</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                    </button>

                    {/* BAGIAN 3: Archive */}
                    <div className="my-1.5 border-t border-slate-200 dark:border-slate-700" />

                    <button
                      type="button"
                      disabled={listActionBusy}
                      onClick={() => {
                        if (
                          window.confirm(
                            `Arsipkan kolom "${targetList.title}"? (Anda tetap bisa memulihkannya dari menu Arsip)`
                          )
                        ) {
                          void runListEndpoint(`/workspace/lists/${targetList.id}/archive`);
                        }
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-2.5 disabled:opacity-50"
                    >
                      <Archive className="w-4 h-4" />
                      <span>Archive this list</span>
                    </button>

                    <button
                      type="button"
                      disabled={listActionBusy}
                      onClick={() => {
                        if (
                          window.confirm(
                            `Arsipkan semua kartu (${targetList.cards.length} kartu) di kolom "${targetList.title}"?`
                          )
                        ) {
                          void runListEndpoint(
                            `/workspace/lists/${targetList.id}/archive-all-cards`
                          );
                        }
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-2.5 disabled:opacity-50"
                    >
                      <Archive className="w-4 h-4" />
                      <span>Archive all cards in this list</span>
                    </button>
                  </>
                )}

                {/* SUB-VIEW: COPY LIST */}
                {listMenuView === "copy" && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!copyListTitle.trim()) return;
                      void runListEndpoint(`/workspace/lists/${targetList.id}/copy`, {
                        title: copyListTitle.trim(),
                      });
                    }}
                    className="p-3 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Nama kolom salinan
                      </label>
                      <input
                        type="text"
                        autoFocus
                        required
                        value={copyListTitle}
                        onChange={(e) => setCopyListTitle(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={listActionBusy || !copyListTitle.trim()}
                      className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold"
                    >
                      {listActionBusy ? "Menyalin..." : "Create list"}
                    </button>
                  </form>
                )}

                {/* SUB-VIEW: MOVE LIST */}
                {listMenuView === "move" && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void runListEndpoint(`/workspace/lists/${targetList.id}/move`, {
                        target_board_id: moveTargetBoardId,
                        target_position: moveTargetPos,
                      });
                    }}
                    className="p-3 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Board
                      </label>
                      <select
                        value={moveTargetBoardId}
                        onChange={(e) => {
                          setMoveTargetBoardId(Number(e.target.value));
                          setMoveTargetPos(0);
                        }}
                        className="w-full px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        {boards.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name} {b.id === activeBoard.id ? "(Saat ini)" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Position
                      </label>
                      <select
                        value={moveTargetPos}
                        onChange={(e) => setMoveTargetPos(Number(e.target.value))}
                        className="w-full px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        {Array.from(
                          {
                            length:
                              moveTargetBoardId === activeBoard.id
                                ? activeBoard.lists.length
                                : 10,
                          },
                          (_, idx) => (
                            <option key={idx} value={idx}>
                              Posisi #{idx + 1}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={listActionBusy}
                      className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold"
                    >
                      {listActionBusy ? "Memindahkan..." : "Move"}
                    </button>
                  </form>
                )}

                {/* SUB-VIEW: MOVE ALL CARDS */}
                {listMenuView === "move-cards" && (
                  <div className="py-1">
                    {activeBoard.lists.filter((l) => l.id !== targetList.id).length === 0 ? (
                      <div className="px-4 py-4 text-xs text-slate-500 text-center">
                        Tidak ada kolom tujuan lain di board ini.
                      </div>
                    ) : (
                      activeBoard.lists.map((dest) => {
                        const isSelf = dest.id === targetList.id;
                        return (
                          <button
                            key={dest.id}
                            type="button"
                            disabled={isSelf || listActionBusy}
                            onClick={() =>
                              runListEndpoint(
                                `/workspace/lists/${targetList.id}/move-all-cards`,
                                { target_list_id: dest.id }
                              )
                            }
                            className={`w-full text-left px-4 py-2 text-xs font-semibold truncate ${
                              isSelf
                                ? "text-slate-400 cursor-not-allowed"
                                : "hover:bg-slate-100 dark:hover:bg-slate-700/70"
                            }`}
                          >
                            {dest.title} {isSelf ? "(kolom saat ini)" : ""}
                          </button>
                        );
                      })
                    )}
                  </div>
                )}

                {/* SUB-VIEW: SORT BY */}
                {listMenuView === "sort" && (
                  <div className="py-1">
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={listActionBusy}
                        onClick={() =>
                          runListEndpoint(`/workspace/lists/${targetList.id}/sort`, {
                            sort_by: opt.key,
                          })
                        }
                        className="w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-700/70 disabled:opacity-50"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* SUB-VIEW: AUTOMATION — WHEN CARD ADDED */}
                {listMenuView === "auto-added" && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const labelDesc =
                        autoActionType === "add_label"
                          ? `When card added → Add label "${
                              LABEL_CATALOG.find((l) => l.id === autoActionValue)?.name ||
                              autoActionValue
                            }"`
                          : autoActionType === "assign_member"
                          ? "When card added → Assign member"
                          : autoActionType === "mark_complete"
                          ? "When card added → Mark complete"
                          : `When card added → Sort by ${autoActionValue}`;

                      void runListEndpoint(
                        `/workspace/lists/${targetList.id}/automation`,
                        {
                          mode: "add",
                          trigger: "when_card_added",
                          action_type: autoActionType,
                          action_value:
                            autoActionType === "mark_complete" ? "1" : autoActionValue,
                          label: labelDesc,
                        }
                      );
                    }}
                    className="p-3 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-bold mb-1">Aksi otomatis</label>
                      <select
                        value={autoActionType}
                        onChange={(e) => {
                          const next = e.target.value as typeof autoActionType;
                          setAutoActionType(next);
                          if (next === "add_label") setAutoActionValue(LABEL_CATALOG[0]?.id || "urgent");
                          if (next === "assign_member") setAutoActionValue(String(users[0]?.id || ""));
                          if (next === "sort_by") setAutoActionValue("newest");
                        }}
                        className="w-full px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        <option value="add_label">Tambahkan Label otomatis</option>
                        <option value="assign_member">Tugaskan PIC / Anggota otomatis</option>
                        <option value="mark_complete">Tandai Selesai otomatis</option>
                        <option value="sort_by">Urutkan kolom otomatis</option>
                      </select>
                    </div>

                    {autoActionType === "add_label" && (
                      <select
                        value={autoActionValue}
                        onChange={(e) => setAutoActionValue(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        {LABEL_CATALOG.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    )}

                    {autoActionType === "assign_member" && (
                      <select
                        value={autoActionValue}
                        onChange={(e) => setAutoActionValue(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        {users.map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.full_name || u.name}
                          </option>
                        ))}
                      </select>
                    )}

                    {autoActionType === "sort_by" && (
                      <select
                        value={autoActionValue}
                        onChange={(e) => setAutoActionValue(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        {sortOptions.map((o) => (
                          <option key={o.key} value={o.key}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    )}

                    <button
                      type="submit"
                      disabled={listActionBusy}
                      className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold"
                    >
                      Simpan Automation
                    </button>
                  </form>
                )}

                {/* SUB-VIEW: AUTOMATION — DAILY / MONDAY SORT */}
                {(listMenuView === "auto-daily" || listMenuView === "auto-monday") && (
                  <div className="p-3 space-y-2">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {listMenuView === "auto-daily"
                        ? "Pilih kriteria sortir otomatis setiap hari:"
                        : "Pilih kriteria sortir otomatis setiap hari Senin:"}
                    </p>
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={listActionBusy}
                        onClick={() =>
                          runListEndpoint(`/workspace/lists/${targetList.id}/automation`, {
                            mode: "add",
                            trigger:
                              listMenuView === "auto-daily" ? "daily_sort" : "monday_sort",
                            action_type: "sort_by",
                            action_value: opt.key,
                            label: `${
                              listMenuView === "auto-daily" ? "Every day" : "Every Monday"
                            } → Sort by ${opt.label}`,
                            run_now: true,
                          })
                        }
                        className="w-full text-left px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-xs font-semibold"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* SUB-VIEW: AUTOMATION — CREATE & KELOLA RULE */}
                {listMenuView === "auto-rule" && (
                  <div className="p-3 space-y-3">
                    {rules.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold uppercase text-slate-500">
                          Aturan Aktif ({rules.length})
                        </div>
                        {rules.map((r) => (
                          <div
                            key={r.id}
                            className="flex items-center justify-between gap-2 p-2 rounded-lg bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-[11px]"
                          >
                            <span className="font-semibold text-slate-700 dark:text-slate-200 leading-snug">
                              {r.label}
                            </span>
                            <button
                              type="button"
                              disabled={listActionBusy}
                              onClick={() =>
                                runListEndpoint(
                                  `/workspace/lists/${targetList.id}/automation`,
                                  { mode: "remove", rule_id: r.id },
                                  false
                                )
                              }
                              className="text-rose-500 hover:text-rose-700 p-1 shrink-0"
                              title="Hapus rule"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const effectiveActionType =
                          autoTrigger === "when_card_added" ? autoActionType : "sort_by";
                        const effectiveVal =
                          autoTrigger === "when_card_added"
                            ? autoActionType === "mark_complete"
                              ? "1"
                              : autoActionValue
                            : autoSortKey;
                        const triggerText =
                          autoTrigger === "when_card_added"
                            ? "When card added"
                            : autoTrigger === "daily_sort"
                            ? "Every day"
                            : "Every Monday";
                        const labelDesc = `${triggerText} → ${effectiveActionType} (${effectiveVal})`;

                        void runListEndpoint(
                          `/workspace/lists/${targetList.id}/automation`,
                          {
                            mode: "add",
                            trigger: autoTrigger,
                            action_type: effectiveActionType,
                            action_value: effectiveVal,
                            label: labelDesc,
                            run_now: autoTrigger !== "when_card_added",
                          },
                          false
                        );
                      }}
                      className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-700"
                    >
                      <div className="text-[11px] font-bold uppercase text-slate-500">
                        Buat Rule Baru
                      </div>
                      <select
                        value={autoTrigger}
                        onChange={(e) =>
                          setAutoTrigger(e.target.value as typeof autoTrigger)
                        }
                        className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                      >
                        <option value="when_card_added">When a card is added to the list</option>
                        <option value="daily_sort">Every day, sort list by</option>
                        <option value="monday_sort">Every Monday, sort list by</option>
                      </select>

                      {autoTrigger === "when_card_added" ? (
                        <>
                          <select
                            value={autoActionType}
                            onChange={(e) => {
                              const next = e.target.value as typeof autoActionType;
                              setAutoActionType(next);
                              if (next === "add_label") setAutoActionValue(LABEL_CATALOG[0]?.id || "urgent");
                              if (next === "assign_member") setAutoActionValue(String(users[0]?.id || ""));
                              if (next === "sort_by") setAutoActionValue("newest");
                            }}
                            className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                          >
                            <option value="add_label">Add label</option>
                            <option value="assign_member">Assign PIC / member</option>
                            <option value="mark_complete">Mark card complete</option>
                            <option value="sort_by">Sort list</option>
                          </select>

                          {autoActionType === "add_label" && (
                            <select
                              value={autoActionValue}
                              onChange={(e) => setAutoActionValue(e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                            >
                              {LABEL_CATALOG.map((l) => (
                                <option key={l.id} value={l.id}>
                                  {l.name}
                                </option>
                              ))}
                            </select>
                          )}
                          {autoActionType === "assign_member" && (
                            <select
                              value={autoActionValue}
                              onChange={(e) => setAutoActionValue(e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                            >
                              {users.map((u) => (
                                <option key={u.id} value={u.id}>
                                  {u.full_name || u.name}
                                </option>
                              ))}
                            </select>
                          )}
                          {autoActionType === "sort_by" && (
                            <select
                              value={autoActionValue}
                              onChange={(e) => setAutoActionValue(e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                            >
                              {sortOptions.map((o) => (
                                <option key={o.key} value={o.key}>
                                  {o.label}
                                </option>
                              ))}
                            </select>
                          )}
                        </>
                      ) : (
                        <select
                          value={autoSortKey}
                          onChange={(e) => setAutoSortKey(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700"
                        >
                          {sortOptions.map((o) => (
                            <option key={o.key} value={o.key}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      )}

                      <button
                        type="submit"
                        disabled={listActionBusy}
                        className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold"
                      >
                        Simpan Rule
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>,
            document.body
          );
        })()}

      {/* ==================== MODAL ARSIP (PULIHKAN KOLOM / KARTU TERARSIP) ==================== */}
      {showArchiveModal && activeBoard && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowArchiveModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Archive className="w-5 h-5 text-amber-500" />
                Item Terarsip — {activeBoard.name}
              </h3>
              <button
                type="button"
                onClick={() => setShowArchiveModal(false)}
                className="text-slate-400 hover:text-rose-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 text-xs">
              <div className="space-y-2">
                <h4 className="font-bold uppercase text-slate-500">
                  Kolom Terarsip ({activeBoard.archivedLists?.length ?? 0})
                </h4>
                {(activeBoard.archivedLists?.length ?? 0) === 0 ? (
                  <p className="text-slate-400 italic">Tidak ada kolom terarsip.</p>
                ) : (
                  activeBoard.archivedLists!.map((al) => (
                    <div
                      key={al.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40"
                    >
                      <span className="font-bold text-sm truncate">{al.title}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={listActionBusy}
                          onClick={() =>
                            runListEndpoint(`/workspace/lists/${al.id}/restore`, {}, false)
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> Pulihkan
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteList(al.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/30"
                          title="Hapus permanen"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-2">
                <h4 className="font-bold uppercase text-slate-500">
                  Kartu Terarsip ({activeBoard.archivedCards?.length ?? 0})
                </h4>
                {(activeBoard.archivedCards?.length ?? 0) === 0 ? (
                  <p className="text-slate-400 italic">Tidak ada kartu terarsip.</p>
                ) : (
                  activeBoard.archivedCards!.map((ac) => (
                    <div
                      key={ac.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40"
                    >
                      <div className="min-w-0">
                        <div className="font-bold truncate">{ac.title}</div>
                        <div className="text-[11px] text-slate-500">
                          Kolom: {ac.list_title}
                          {ac.reference_code ? ` • ${ac.reference_code}` : ""}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={listActionBusy}
                        onClick={() =>
                          runListEndpoint(`/workspace/cards/${ac.id}/restore`, {}, false)
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1 shrink-0"
                      >
                        <RotateCcw className="w-3 h-3" /> Pulihkan
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}