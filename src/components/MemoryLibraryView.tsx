"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  PawPrint,
  Heart,
  Users,
  Compass,
  Sun,
  Coffee,
  User as UserIcon,
  Sparkles,
  Leaf,
  Palette,
  Box,
  BookOpen,
  Plus,
  Calendar,
  MapPin,
  FolderHeart,
  Grid,
  LayoutGrid,
  Star,
  Trash2,
  X,
  Hash,
  Lock,
  Globe,
  Check,
  Loader2,
  ExternalLink,
  ImagePlus,
  BookMarked,
  SlidersHorizontal,
  Images,
  ArrowUpRight,
  CheckSquare,
  UploadCloud,
  FolderPlus,
  Tag,
} from "lucide-react";
import {
  CATEGORY_COLOR_SWATCHES,
  CATEGORY_ICON_OPTIONS,
  HERO_MOOD_COLLAGE,
  getCategoryEditorialMeta,
  normalizeTagName,
} from "@/lib/memory-categories";
import {
  MemoryUploaderModal,
  type UploaderTripOption,
} from "./MemoryUploaderModal";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  coverUrl: string | null;
  sortOrder: number;
  isFavorite: boolean;
  isSystem: boolean;
  photoCount: number;
  recentPhotos: { id: string; imageUrl: string; caption: string | null }[];
  subcategories: {
    id: string;
    categoryId: string;
    name: string;
    slug: string;
    sortOrder: number;
    photoCount: number;
  }[];
}

interface MemoryPhoto {
  id: string;
  imageUrl: string;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
  createdAt: string;
  provinceName: string | null;
  caption: string | null;
  visibility: "PRIVATE" | "FRIENDS" | "PUBLIC";
  isFavorite: boolean;
  peopleTags: string[];
  primaryCategoryId: string | null;
  trip: { id: string; title: string; slug: string } | null;
  categories: {
    id: string;
    name: string;
    slug: string;
    icon: string;
    color: string;
    isPrimary: boolean;
  }[];
  subcategories: { id: string; categoryId: string; name: string; slug: string }[];
  tags: { id: string; name: string; color: string | null }[];
  collections: { id: string; name: string }[];
}

interface TagSummary {
  id: string;
  name: string;
  color: string | null;
  photoCount: number;
}

interface CollectionSummary {
  id: string;
  name: string;
  description: string | null;
  coverUrl: string | null;
  photoCount: number;
}

type DisplayMode =
  | "masonry"
  | "grid"
  | "timeline"
  | "categories"
  | "collections"
  | "places";

type LibraryScope = "all" | "favorites" | "people";

function renderCategoryIcon(iconKey: string, className = "h-4 w-4") {
  switch (iconKey) {
    case "paw":
      return <PawPrint className={className} />;
    case "heart":
      return <Heart className={className} />;
    case "users":
      return <Users className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "sun":
      return <Sun className={className} />;
    case "coffee":
      return <Coffee className={className} />;
    case "user":
      return <UserIcon className={className} />;
    case "leaf":
      return <Leaf className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "box":
      return <Box className={className} />;
    case "book":
      return <BookOpen className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

function formatMonthBucket(iso: string) {
  const d = new Date(iso);
  return `Tháng ${String(d.getMonth() + 1).padStart(2, "0")}, ${d.getFullYear()}`;
}

function formatShortViDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function MemoryLibraryView({
  trips,
  externalUploadOpen,
  onExternalUploadHandled,
  externalSearch = "",
  onClearExternalSearch,
  onOpenTripsSection,
  onOpenMemoriesSection,
  isTripsView = false,
  tripsContent,
  currentUser,
}: {
  trips: UploaderTripOption[];
  externalUploadOpen?: boolean;
  onExternalUploadHandled?: () => void;
  externalSearch?: string;
  onClearExternalSearch?: () => void;
  onOpenTripsSection?: () => void;
  onOpenMemoriesSection?: () => void;
  isTripsView?: boolean;
  tripsContent?: React.ReactNode;
  currentUser?: {
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
}) {
  const router = useRouter();
  const [displayMode, setDisplayMode] = useState<DisplayMode>("masonry");

  // Multi-select (Bulk Actions) & Drag-and-Drop upload state
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkPopover, setBulkPopover] = useState<"category" | "collection" | null>(null);
  const [bulkNewColName, setBulkNewColName] = useState("");
  const [bulkWrapbookOpen, setBulkWrapbookOpen] = useState(false);
  const [bulkWrapbookTitle, setBulkWrapbookTitle] = useState("");
  const [bulkWrapbookDesc, setBulkWrapbookDesc] = useState("");
  const [bulkWrapbookVisibility, setBulkWrapbookVisibility] = useState<
    "PRIVATE" | "FRIENDS" | "PUBLIC"
  >("PRIVATE");
  const [bulkDeleteConfirm, setBulkDeleteConfirm] = useState(false);
  const [bulkFeedback, setBulkFeedback] = useState<string | null>(null);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [droppedFiles, setDroppedFiles] = useState<File[]>([]);
  const dragDepthRef = useRef(0);
  const [libraryScope, setLibraryScope] = useState<LibraryScope>("all");
  const [density, setDensity] = useState<"spacious" | "compact">("spacious");
  const [masonryCols, setMasonryCols] = useState(4);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (density === "compact") {
        if (w < 640) setMasonryCols(2);
        else if (w < 1024) setMasonryCols(4);
        else setMasonryCols(5);
      } else {
        if (w < 640) setMasonryCols(2);
        else if (w < 1024) setMasonryCols(3);
        else setMasonryCols(4);
      }
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, [density]);

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [memories, setMemories] = useState<MemoryPhoto[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [allTags, setAllTags] = useState<TagSummary[]>([]);
  const [allPeople, setAllPeople] = useState<{ name: string; count: number }[]>([]);
  const [collections, setCollections] = useState<CollectionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [brokenCovers, setBrokenCovers] = useState<Record<string, boolean>>({});

  // Filters
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState<string | null>(null);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [activePerson, setActivePerson] = useState<string | null>(null);
  const [activePlace, setActivePlace] = useState<string | null>(null);
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);

  // Modals & Drawers
  const [uploaderOpen, setUploaderOpen] = useState(false);
  const [uploaderInitialCategoryId, setUploaderInitialCategoryId] = useState<string | null>(
    null
  );
  const [selectedMemory, setSelectedMemory] = useState<MemoryPhoto | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("sparkles");
  const [newCatColor, setNewCatColor] = useState(CATEGORY_COLOR_SWATCHES[0]);
  const [newSubInputs, setNewSubInputs] = useState<Record<string, string>>({});
  const [newColName, setNewColName] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // Detail modal edit states
  const [editCaption, setEditCaption] = useState("");
  const [editPlace, setEditPlace] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editVis, setEditVis] = useState<"PRIVATE" | "FRIENDS" | "PUBLIC">("PRIVATE");
  const [editFav, setEditFav] = useState(false);
  const [editCatIds, setEditCatIds] = useState<string[]>([]);
  const [editPrimaryCatId, setEditPrimaryCatId] = useState<string | null>(null);
  const [editSubIds, setEditSubIds] = useState<string[]>([]);
  const [editTags, setEditTags] = useState<string[]>([]);
  const [editTagDraft, setEditTagDraft] = useState("");
  const [editPeople, setEditPeople] = useState<string[]>([]);
  const [editPersonDraft, setEditPersonDraft] = useState("");
  const [editColIds, setEditColIds] = useState<string[]>([]);

  useEffect(() => {
    if (externalUploadOpen) {
      setUploaderInitialCategoryId(activeCategoryId);
      setUploaderOpen(true);
      onExternalUploadHandled?.();
    }
  }, [externalUploadOpen, onExternalUploadHandled, activeCategoryId]);

  const openUploader = (preselectCategoryId?: string | null) => {
    setUploaderInitialCategoryId(preselectCategoryId ?? activeCategoryId ?? null);
    setUploaderOpen(true);
  };

  const fetchArchive = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeCategoryId) params.set("categoryId", activeCategoryId);
      if (activeSubcategoryId) params.set("subcategoryId", activeSubcategoryId);
      if (activeTags.length > 0) params.set("tags", activeTags.join(","));
      if (activePerson) params.set("person", activePerson);
      if (activePlace) params.set("place", activePlace);
      if (activeCollectionId) params.set("collectionId", activeCollectionId);
      if (libraryScope === "favorites") params.set("favorite", "true");
      if (displayMode === "timeline") params.set("sort", "taken");
      if (externalSearch.trim()) params.set("q", externalSearch.trim());

      const [catRes, memRes] = await Promise.all([
        fetch("/api/categories"),
        fetch(`/api/memories?${params.toString()}`),
      ]);
      if (catRes.ok) {
        const cData = await catRes.json();
        setCategories(cData.categories || []);
      }
      if (memRes.ok) {
        const mData = await memRes.json();
        setMemories(mData.memories || []);
        setTotalCount(
          typeof mData.totalCount === "number"
            ? mData.totalCount
            : (mData.memories || []).length
        );
        setFavoriteCount(
          typeof mData.favoriteCount === "number" ? mData.favoriteCount : 0
        );
        setAllTags(mData.allTags || []);
        setAllPeople(mData.allPeople || []);
        setCollections(mData.collections || []);
      }
    } finally {
      setLoading(false);
    }
  }, [
    activeCategoryId,
    activeSubcategoryId,
    activeTags,
    activePerson,
    activePlace,
    activeCollectionId,
    libraryScope,
    displayMode,
    externalSearch,
  ]);

  useEffect(() => {
    fetchArchive();
  }, [fetchArchive]);

  const openMemoryDetail = (m: MemoryPhoto) => {
    setSelectedMemory(m);
    setEditCaption(m.caption || "");
    setEditPlace(m.provinceName || "");
    setEditDate(m.takenAt ? m.takenAt.slice(0, 10) : "");
    setEditVis(m.visibility);
    setEditFav(m.isFavorite);
    setEditCatIds(m.categories.map((c) => c.id));
    setEditPrimaryCatId(m.primaryCategoryId || m.categories[0]?.id || null);
    setEditSubIds(m.subcategories.map((s) => s.id));
    setEditTags(m.tags.map((t) => t.name));
    setEditPeople(m.peopleTags || []);
    setEditColIds(m.collections.map((c) => c.id));
    setEditTagDraft("");
    setEditPersonDraft("");
  };

  const handleSaveMemoryEdit = async () => {
    if (!selectedMemory) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/photos/${selectedMemory.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caption: editCaption,
          provinceName: editPlace,
          takenAt: editDate ? new Date(editDate).toISOString() : null,
          visibility: editVis,
          isFavorite: editFav,
          categoryIds: editCatIds,
          primaryCategoryId: editPrimaryCatId,
          subcategoryIds: editSubIds,
          tags: editTags,
          peopleTags: editPeople,
          collectionIds: editColIds,
        }),
      });
      if (res.ok) {
        setSelectedMemory(null);
        await fetchArchive();
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteMemory = async (photoId: string) => {
    const res = await fetch(`/api/photos/${photoId}`, { method: "DELETE" });
    if (res.ok) {
      if (selectedMemory?.id === photoId) setSelectedMemory(null);
      await fetchArchive();
    }
  };

  const handleQuickToggleFav = async (m: MemoryPhoto, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextFav = !m.isFavorite;
    setMemories((prev) =>
      prev.map((item) => (item.id === m.id ? { ...item, isFavorite: nextFav } : item))
    );
    setFavoriteCount((c) => Math.max(0, c + (nextFav ? 1 : -1)));
    await fetch(`/api/photos/${m.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFavorite: nextFav }),
    });
  };

  const handleCreateCategory = async () => {
    if (!newCatName.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newCatName.trim(),
        icon: newCatIcon,
        color: newCatColor,
      }),
    });
    if (res.ok) {
      setNewCatName("");
      await fetchArchive();
    }
  };

  const handleToggleFavCategory = async (cat: CategoryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setCategories((prev) =>
      prev.map((c) => (c.id === cat.id ? { ...c, isFavorite: !c.isFavorite } : c))
    );
    await fetch(`/api/categories/${cat.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFavorite: !cat.isFavorite }),
    });
    await fetchArchive();
  };

  const handleDeleteCategory = async (catId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await fetch(`/api/categories/${catId}`, { method: "DELETE" });
    if (activeCategoryId === catId) {
      setActiveCategoryId(null);
      setActiveSubcategoryId(null);
    }
    await fetchArchive();
  };

  const handleAddSubcategory = async (categoryId: string) => {
    const name = (newSubInputs[categoryId] || "").trim();
    if (!name) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryId, subcategoryName: name }),
    });
    if (res.ok) {
      setNewSubInputs((prev) => ({ ...prev, [categoryId]: "" }));
      await fetchArchive();
    }
  };

  const handleCreateCollection = async () => {
    if (!newColName.trim()) return;
    const res = await fetch("/api/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newColName.trim() }),
    });
    if (res.ok) {
      setNewColName("");
      await fetchArchive();
    }
  };

  const handleDeleteCollection = async (colId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await fetch(`/api/collections?id=${encodeURIComponent(colId)}`, { method: "DELETE" });
    if (activeCollectionId === colId) setActiveCollectionId(null);
    await fetchArchive();
  };

  const selectCategory = (catId: string | null) => {
    onOpenMemoriesSection?.();
    setActiveCategoryId(catId);
    setActiveSubcategoryId(null);
    setActiveCollectionId(null);
    setActivePerson(null);
    setActivePlace(null);
    setLibraryScope("all");
    if (displayMode === "categories" || displayMode === "collections" || displayMode === "places") {
      setDisplayMode("masonry");
    }
  };

  const selectCollection = (colId: string) => {
    onOpenMemoriesSection?.();
    setActiveCollectionId(colId);
    setActiveCategoryId(null);
    setActiveSubcategoryId(null);
    setActivePerson(null);
    setActivePlace(null);
    setLibraryScope("all");
    setDisplayMode("masonry");
  };

  const clearAllFilters = () => {
    setActiveCategoryId(null);
    setActiveSubcategoryId(null);
    setActiveTags([]);
    setActivePerson(null);
    setActivePlace(null);
    setActiveCollectionId(null);
    setLibraryScope("all");
    onClearExternalSearch?.();
  };

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCategoryId) || null,
    [categories, activeCategoryId]
  );

  const activeCollection = useMemo(
    () => collections.find((c) => c.id === activeCollectionId) || null,
    [collections, activeCollectionId]
  );

  const orderedCategories = useMemo(() => {
    return [...categories].sort((a, b) => {
      if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
      return a.sortOrder - b.sortOrder;
    });
  }, [categories]);

  const masonryBuckets = useMemo(() => {
    const cols = Math.max(1, masonryCols);
    const buckets: MemoryPhoto[][] = Array.from({ length: cols }, () => []);
    memories.forEach((m, idx) => {
      buckets[idx % cols].push(m);
    });
    return buckets;
  }, [memories, masonryCols]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, MemoryPhoto[]>();
    for (const m of memories) {
      const label = formatMonthBucket(m.takenAt || m.createdAt);
      const list = map.get(label) || [];
      list.push(m);
      map.set(label, list);
    }
    return Array.from(map.entries());
  }, [memories]);

  const placeCards = useMemo(() => {
    const map = new Map<
      string,
      { name: string; count: number; coverUrl: string; lat: number | null; lng: number | null }
    >();
    for (const m of memories) {
      if (!m.provinceName) continue;
      const existing = map.get(m.provinceName);
      if (existing) {
        existing.count += 1;
        if (existing.lat === null && m.lat !== null) {
          existing.lat = m.lat;
          existing.lng = m.lng;
        }
      } else {
        map.set(m.provinceName, {
          name: m.provinceName,
          count: 1,
          coverUrl: m.imageUrl,
          lat: m.lat,
          lng: m.lng,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [memories]);

  const latestMemoryDate = useMemo(() => {
    if (memories.length === 0) return null;
    return formatShortViDate(memories[0].takenAt || memories[0].createdAt);
  }, [memories]);

  const hasActiveFilter = Boolean(
    activeCategoryId ||
      activeSubcategoryId ||
      activeTags.length > 0 ||
      activePerson ||
      activePlace ||
      activeCollectionId ||
      libraryScope !== "all" ||
      externalSearch.trim()
  );

  const editAvailableSubcategories = categories
    .filter((c) => editCatIds.includes(c.id))
    .flatMap((c) => c.subcategories);

  const activeCategoryMeta = activeCategory
    ? getCategoryEditorialMeta(activeCategory.slug)
    : null;

  const showBulkToast = useCallback((msg: string) => {
    setBulkFeedback(msg);
    setTimeout(() => {
      setBulkFeedback((prev) => (prev === msg ? null : prev));
    }, 3600);
  }, []);

  const exitSelectMode = useCallback(() => {
    setSelectMode(false);
    setSelectedIds(new Set());
    setBulkPopover(null);
    setBulkDeleteConfirm(false);
  }, []);

  const toggleSelectPhoto = useCallback((photoId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectMode(true);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(photoId)) {
        next.delete(photoId);
      } else {
        next.add(photoId);
      }
      return next;
    });
  }, []);

  const handleCardClick = useCallback(
    (m: MemoryPhoto) => {
      if (selectMode) {
        toggleSelectPhoto(m.id);
      } else {
        openMemoryDetail(m);
      }
    },
    [selectMode, toggleSelectPhoto]
  );

  const selectedMemoriesList = useMemo(
    () => memories.filter((m) => selectedIds.has(m.id)),
    [memories, selectedIds]
  );

  const handleSelectAllVisible = () => {
    if (selectedIds.size === memories.length && memories.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectMode(true);
      setSelectedIds(new Set(memories.map((m) => m.id)));
    }
  };

  const handleBulkAssignCategory = async (categoryId: string, categoryName: string) => {
    if (selectedIds.size === 0 || bulkBusy) return;
    setBulkBusy(true);
    try {
      const res = await fetch("/api/memories/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "set_category",
          photoIds: Array.from(selectedIds),
          categoryId,
        }),
      });
      if (res.ok) {
        setBulkPopover(null);
        showBulkToast(`Đã gán ${selectedIds.size} ảnh vào chủ đề "${categoryName}"`);
        exitSelectMode();
        await fetchArchive();
      }
    } finally {
      setBulkBusy(false);
    }
  };

  const handleBulkAddToCollection = async (collectionId?: string, newCollectionName?: string) => {
    if (selectedIds.size === 0 || bulkBusy) return;
    const trimmedNew = newCollectionName?.trim();
    if (!collectionId && !trimmedNew) return;
    setBulkBusy(true);
    try {
      const res = await fetch("/api/memories/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_to_collection",
          photoIds: Array.from(selectedIds),
          collectionId,
          newCollectionName: trimmedNew || undefined,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setBulkPopover(null);
        setBulkNewColName("");
        showBulkToast(
          `Đã gom ${selectedIds.size} ảnh vào bộ sưu tập "${data.collection?.name || ""}"`
        );
        exitSelectMode();
        await fetchArchive();
      }
    } finally {
      setBulkBusy(false);
    }
  };

  const handleBulkCreateWrapbook = async () => {
    const title = bulkWrapbookTitle.trim();
    if (!title || selectedIds.size === 0 || bulkBusy) return;
    setBulkBusy(true);
    try {
      const res = await fetch("/api/memories/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_wrapbook",
          photoIds: Array.from(selectedIds),
          title,
          description: bulkWrapbookDesc.trim() || undefined,
          visibility: bulkWrapbookVisibility,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setBulkWrapbookOpen(false);
        setBulkWrapbookTitle("");
        setBulkWrapbookDesc("");
        exitSelectMode();
        if (data.trip?.slug) {
          router.push(`/trips/${data.trip.slug}?edit=1`);
          router.refresh();
        } else {
          await fetchArchive();
        }
      }
    } finally {
      setBulkBusy(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0 || bulkBusy) return;
    setBulkBusy(true);
    try {
      const res = await fetch("/api/memories/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete",
          photoIds: Array.from(selectedIds),
        }),
      });
      if (res.ok) {
        const count = selectedIds.size;
        exitSelectMode();
        showBulkToast(`Đã xóa ${count} ký ức`);
        await fetchArchive();
      }
    } finally {
      setBulkBusy(false);
    }
  };

  const handleGalleryDragEnter = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    dragDepthRef.current += 1;
    setIsDraggingFiles(true);
  };

  const handleGalleryDragOver = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleGalleryDragLeave = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDraggingFiles(false);
    }
  };

  const handleGalleryDrop = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return;
    e.preventDefault();
    dragDepthRef.current = 0;
    setIsDraggingFiles(false);
    const files = Array.from(e.dataTransfer.files || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length > 0) {
      setDroppedFiles(files);
      openUploader(activeCategoryId || null);
    }
  };

  const pageTitle = activeCategory
    ? activeCategory.name
    : activeCollection
    ? activeCollection.name
    : activePerson
    ? `Ký ức cùng ${activePerson}`
    : activePlace
    ? activePlace
    : libraryScope === "favorites"
    ? "Ký ức yêu thích"
    : libraryScope === "people"
    ? "Người thân & Bạn bè"
    : displayMode === "categories"
    ? "Không gian chủ đề"
    : displayMode === "collections"
    ? "Bộ sưu tập cá nhân"
    : displayMode === "places"
    ? "Ký ức theo địa điểm"
    : "Kho ký ức của bạn.";

  const pageSubtitle = activeCategoryMeta
    ? activeCategoryMeta.shortDesc
    : "Tất cả những khoảnh khắc bạn muốn giữ lại — từ chuyến đi, người thương, thú cưng đến những ngày bình thường.";

  return (
    <div
      className="relative flex w-full flex-1"
      onDragEnter={handleGalleryDragEnter}
      onDragOver={handleGalleryDragOver}
      onDragLeave={handleGalleryDragLeave}
      onDrop={handleGalleryDrop}
    >
      {/* FULL-GALLERY DRAG & DROP UPLOAD OVERLAY */}
      {isDraggingFiles && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#FAF8F5]/85 backdrop-blur-sm p-6">
          <div className="flex max-w-md flex-col items-center rounded-[28px] border-2 border-dashed border-[#A9472F] bg-white/95 px-10 py-10 text-center shadow-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6EAE4] text-[#A9472F]">
              <UploadCloud className="h-7 w-7" />
            </div>
            <p className="font-headline mt-4 text-[22px] font-semibold text-[#1B1C1A]">
              Thả ảnh vào Kho ký ức
            </p>
            <p className="mt-1.5 text-[13px] text-[#65463B]">
              {activeCategory
                ? `Ảnh sẽ tự động gắn sẵn chủ đề "${activeCategory.name}" để bạn xác nhận.`
                : "Ảnh sẽ được mở sẵn trong khung tải lên để bạn gắn chủ đề, địa điểm hoặc sổ."}
            </p>
          </div>
        </div>
      )}
      {/* ================================================================= */}
      {/* 1. PINNED NARROW LEFT SIDEBAR (DESKTOP — NEVER SCROLLS AWAY)      */}
      {/* ================================================================= */}
      <aside
        aria-label="Thư mục & Chủ đề"
        className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 flex-col overflow-hidden border-r border-[#EAE2D9] bg-white/90 backdrop-blur-xs lg:flex"
      >
        <div className="flex-1 space-y-6 overflow-y-auto px-3.5 py-5 no-scrollbar">
          {/* Library Shortcuts */}
          <div className="space-y-0.5">
            <p className="px-2.5 pb-1 font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#94877F]">
              Thư viện
            </p>
            <button
              type="button"
              onClick={() => {
                onOpenMemoriesSection?.();
                clearAllFilters();
                setDisplayMode("masonry");
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                !isTripsView &&
                !activeCategoryId &&
                !activeCollectionId &&
                libraryScope === "all" &&
                displayMode !== "categories" &&
                displayMode !== "collections" &&
                displayMode !== "places"
                  ? "bg-[#F6EAE4] text-[#A9472F]"
                  : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Images className="h-4 w-4" />
                <span>Tất cả ký ức</span>
              </span>
              <span className="font-mono-meta text-[11px] opacity-75">{totalCount}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenMemoriesSection?.();
                setActiveCategoryId(null);
                setActiveCollectionId(null);
                setLibraryScope("favorites");
                setDisplayMode("masonry");
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                !isTripsView && libraryScope === "favorites"
                  ? "bg-[#F7EAEF] text-[#B04B5E]"
                  : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span>Yêu thích</span>
              </span>
              <span className="font-mono-meta text-[11px] opacity-75">{favoriteCount}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenMemoriesSection?.();
                setActiveCategoryId(null);
                setActiveCollectionId(null);
                setLibraryScope("people");
                setDisplayMode("masonry");
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                !isTripsView && libraryScope === "people"
                  ? "bg-[#F6EAE4] text-[#A9472F]"
                  : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>Người thân</span>
              </span>
              <span className="font-mono-meta text-[11px] opacity-75">{allPeople.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenMemoriesSection?.();
                setActiveCategoryId(null);
                setActiveCollectionId(null);
                setLibraryScope("all");
                setDisplayMode("places");
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                !isTripsView && displayMode === "places"
                  ? "bg-[#F6EAE4] text-[#A9472F]"
                  : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Địa điểm</span>
              </span>
              <span className="font-mono-meta text-[11px] opacity-75">{placeCards.length}</span>
            </button>

            {onOpenTripsSection && (
              <button
                type="button"
                onClick={onOpenTripsSection}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                  isTripsView
                    ? "bg-[#F6EAE4] text-[#A9472F]"
                    : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <BookMarked className="h-4 w-4 text-[#A9472F]" />
                  <span>Tủ sổ Wrapbook</span>
                </span>
                <span className="font-mono-meta text-[11px] opacity-75">{trips.length}</span>
              </button>
            )}
          </div>

          {/* Customizable Categories */}
          <div className="space-y-0.5">
            <div className="flex items-center justify-between px-2.5 pb-1">
              <button
                type="button"
                onClick={() => {
                  setActiveCategoryId(null);
                  setActiveCollectionId(null);
                  setLibraryScope("all");
                  onOpenMemoriesSection?.();
                  setDisplayMode("categories");
                }}
                title="Xem toàn bộ không gian chủ đề"
                className={`font-mono-meta text-[10px] uppercase tracking-[0.18em] transition cursor-pointer ${
                  !isTripsView && displayMode === "categories"
                    ? "font-semibold text-[#A9472F]"
                    : "text-[#94877F] hover:text-[#A9472F]"
                }`}
              >
                Chủ đề
              </button>
              <button
                type="button"
                onClick={() => setCustomizerOpen(true)}
                className="text-[11px] font-medium text-[#A9472F] hover:underline cursor-pointer"
              >
                Tùy chỉnh
              </button>
            </div>
            <nav aria-label="Danh sách chủ đề" className="space-y-0.5">
              {orderedCategories.map((cat) => {
                const active = !isTripsView && activeCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#F6EAE4] text-[#A9472F]"
                        : "text-[#1B1C1A]/85 hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
                    }`}
                  >
                    <span className="inline-flex min-w-0 items-center gap-2">
                      <span
                        className="shrink-0"
                        style={{ color: active ? "#A9472F" : cat.color }}
                      >
                        {renderCategoryIcon(cat.icon, "h-3.5 w-3.5")}
                      </span>
                      <span className="truncate">{cat.name}</span>
                    </span>
                    <span className="shrink-0 font-mono-meta text-[10.5px] text-[#94877F]">
                      {String(cat.photoCount).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User-Created Collections */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-2.5 pb-0.5">
              <button
                type="button"
                onClick={() => {
                  setActiveCategoryId(null);
                  setActiveCollectionId(null);
                  setLibraryScope("all");
                  onOpenMemoriesSection?.();
                  setDisplayMode("collections");
                }}
                title="Xem & quản lý bộ sưu tập"
                className={`font-mono-meta text-[10px] uppercase tracking-[0.18em] transition cursor-pointer ${
                  !isTripsView && displayMode === "collections"
                    ? "font-semibold text-[#A9472F]"
                    : "text-[#94877F] hover:text-[#A9472F]"
                }`}
              >
                Bộ sưu tập
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCategoryId(null);
                  setActiveCollectionId(null);
                  setLibraryScope("all");
                  onOpenMemoriesSection?.();
                  setDisplayMode("collections");
                }}
                className="text-[11px] font-medium text-[#A9472F] hover:underline cursor-pointer"
              >
                + Mới
              </button>
            </div>
            {collections.length === 0 ? (
              <p className="px-2.5 text-[11.5px] text-[#94877F]">
                Chưa có bộ sưu tập nào
              </p>
            ) : (
              <div className="space-y-0.5">
                {collections.map((col) => {
                  const active = !isTripsView && activeCollectionId === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => selectCollection(col.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium transition cursor-pointer ${
                        active
                          ? "bg-[#F6EAE4] text-[#A9472F]"
                          : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
                      }`}
                    >
                      <span className="truncate">{col.name}</span>
                      <span className="shrink-0 font-mono-meta text-[10.5px] text-[#94877F]">
                        {col.photoCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Fixed Pinned Profile Footer (ALWAYS visible at bottom-left, never scrolled away) */}
        {currentUser && (
          <div className="shrink-0 border-t border-[#EAE2D9] bg-white/95 px-3 py-2.5">
            <Link
              href="/profile"
              className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition hover:bg-[#FAF8F5]"
            >
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName || currentUser.username}
                  className="h-8 w-8 shrink-0 rounded-full border border-[#EAE2D9] object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A9472F] text-[12px] font-bold text-white">
                  {(currentUser.displayName || currentUser.username).slice(0, 1).toUpperCase()}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-semibold text-[#1B1C1A] group-hover:text-[#A9472F]">
                  {currentUser.displayName || currentUser.username}
                </p>
                <p className="truncate font-mono-meta text-[10px] text-[#94877F]">
                  Trang cá nhân · @{currentUser.username}
                </p>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#94877F] transition group-hover:text-[#A9472F]" />
            </Link>
          </div>
        )}
      </aside>

      {/* ================================================================= */}
      {/* 2. FLEXIBLE MAIN WORKSPACE (MEMORIES OR WRAPBOOK LIBRARY)         */}
      {/* ================================================================= */}
      {isTripsView && tripsContent ? (
        <div className="min-w-0 flex-1 px-4 py-6 pb-28 lg:px-8 lg:pb-16">
          {tripsContent}
        </div>
      ) : (
      <div className="min-w-0 flex-1 px-4 py-5 pb-28 lg:px-7 lg:pb-14">
        {/* COMPACT PAGE HEADER (ABOVE THE FOLD — NO BLOATED HERO) */}
        <section className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAE2D9] pb-4">
          <div className="space-y-0.5">
            <h1 className="font-headline text-[26px] font-semibold tracking-tight text-[#1B1C1A] sm:text-[30px]">
              {pageTitle}
            </h1>
            <p className="max-w-[580px] text-[13px] text-[#65463B]">{pageSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[11px] text-[#94877F]">
            <span>
              <strong className="font-semibold text-[#1B1C1A]">{totalCount}</strong> ký ức
            </span>
            <span>·</span>
            <span>
              <strong className="font-semibold text-[#1B1C1A]">{collections.length}</strong> bộ sưu tập
            </span>
            {latestMemoryDate && (
              <>
                <span>·</span>
                <span>
                  Mới nhất <strong className="font-semibold text-[#1B1C1A]">{latestMemoryDate}</strong>
                </span>
              </>
            )}
          </div>
        </section>

        {/* =============================================================== */}
        {/* STICKY PINNED PHOTO LAYOUT BAR (ONLY FOR PHOTO GALLERY MODES)   */}
        {/* =============================================================== */}
        {(displayMode === "masonry" || displayMode === "grid" || displayMode === "timeline") && (
        <div className="sticky top-14 z-30 -mx-4 border-b border-[#EAE2D9]/75 bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur-md lg:-mx-7 lg:px-7 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* 3 Pure Photo Layout Modes (Navigation lives in Left Sidebar) */}
            <div
              role="tablist"
              aria-label="Bố cục hiển thị ảnh"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-[#EAE2D9] bg-white p-1 no-scrollbar"
            >
              {(
                [
                  { id: "masonry", label: "Masonry", Icon: LayoutGrid },
                  { id: "grid", label: "Lưới", Icon: Grid },
                  { id: "timeline", label: "Thời gian", Icon: Calendar },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = displayMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDisplayMode(id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#1B1C1A] text-white shadow-2xs"
                        : "text-[#65463B] hover:bg-[#FAF8F5] hover:text-[#1B1C1A]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Density Toggle + Mobile Categories Drawer + Clear Filter */}
            <div className="flex items-center gap-2">
              {(displayMode === "masonry" || displayMode === "grid") && (
                <div className="inline-flex items-center gap-0.5 rounded-xl border border-[#EAE2D9] bg-white p-1 text-[11.5px] font-medium">
                  <button
                    type="button"
                    onClick={() => setDensity("spacious")}
                    className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                      density === "spacious"
                        ? "bg-[#F6EAE4] text-[#A9472F]"
                        : "text-[#65463B] hover:text-[#1B1C1A]"
                    }`}
                  >
                    Thoáng
                  </button>
                  <button
                    type="button"
                    onClick={() => setDensity("compact")}
                    className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                      density === "compact"
                        ? "bg-[#F6EAE4] text-[#A9472F]"
                        : "text-[#65463B] hover:text-[#1B1C1A]"
                    }`}
                  >
                    Gọn
                  </button>
                </div>
              )}

              {memories.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (selectMode) {
                      exitSelectMode();
                    } else {
                      setSelectMode(true);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12px] font-medium transition cursor-pointer ${
                    selectMode
                      ? "border-[#A9472F] bg-[#F6EAE4] text-[#A9472F]"
                      : "border-[#EAE2D9] bg-white text-[#65463B] hover:border-[#A9472F]/50 hover:text-[#1B1C1A]"
                  }`}
                >
                  <CheckSquare className="h-3.5 w-3.5" />
                  <span>{selectMode ? `Đang chọn (${selectedIds.size})` : "Chọn nhiều"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setCustomizerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1B1C1A] transition hover:border-[#A9472F]/50 lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#A9472F]" />
                <span>Chủ đề</span>
              </button>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#F6EAE4] px-3 py-1.5 text-[11.5px] font-medium text-[#A9472F] transition hover:bg-[#EEDAD0] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Xóa lọc</span>
                </button>
              )}
            </div>
          </div>

          {/* Subcategory Strip (when a category is active) */}
          {activeCategory && (
            <div className="flex items-center gap-1.5 overflow-x-auto pt-0.5 no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveSubcategoryId(null)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11.5px] font-medium transition cursor-pointer ${
                  !activeSubcategoryId
                    ? "bg-[#A9472F] text-white"
                    : "border border-[#EAE2D9] bg-white text-[#65463B] hover:border-[#A9472F]/40"
                }`}
              >
                Tất cả ({activeCategory.photoCount})
              </button>
              {activeCategory.subcategories.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() =>
                    setActiveSubcategoryId(activeSubcategoryId === sub.id ? null : sub.id)
                  }
                  className={`shrink-0 rounded-full px-3 py-1 text-[11.5px] font-medium transition cursor-pointer ${
                    activeSubcategoryId === sub.id
                      ? "bg-[#1B1C1A] text-white"
                      : "border border-[#EAE2D9] bg-white text-[#65463B] hover:border-[#A9472F]/40"
                  }`}
                >
                  {sub.name} ({sub.photoCount})
                </button>
              ))}
              <div className="inline-flex shrink-0 items-center gap-1 pl-1">
                <input
                  type="text"
                  value={newSubInputs[activeCategory.id] || ""}
                  onChange={(e) =>
                    setNewSubInputs((prev) => ({
                      ...prev,
                      [activeCategory.id]: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddSubcategory(activeCategory.id);
                  }}
                  placeholder="+ Mục con..."
                  className="w-28 rounded-full border border-[#EAE2D9] bg-white px-2.5 py-1 text-[11px] focus:border-[#A9472F] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleAddSubcategory(activeCategory.id)}
                  className="rounded-full bg-[#1B1C1A] px-2.5 py-1 text-[10.5px] font-medium text-white cursor-pointer"
                >
                  Thêm
                </button>
              </div>
            </div>
          )}

          {/* People Quick Filter Strip (when People scope is active) */}
          {libraryScope === "people" && allPeople.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pt-0.5 no-scrollbar">
              {allPeople.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setActivePerson(activePerson === p.name ? null : p.name)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium transition cursor-pointer ${
                    activePerson === p.name
                      ? "border-[#A9472F] bg-[#A9472F] text-white"
                      : "border-[#EAE2D9] bg-white text-[#1B1C1A]"
                  }`}
                >
                  <Users className="h-3 w-3" />
                  <span>{p.name}</span>
                  <span className="opacity-70">({p.count})</span>
                </button>
              ))}
            </div>
          )}

          {/* Multi-Tag Quick Filter Bar */}
          {allTags.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="shrink-0 font-mono-meta text-[10px] uppercase tracking-wider text-[#94877F]">
                #Tags:
              </span>
              {allTags.slice(0, 14).map((t) => {
                const active = activeTags.includes(t.name);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setActiveTags((prev) =>
                        prev.includes(t.name)
                          ? prev.filter((x) => x !== t.name)
                          : [...prev, t.name]
                      )
                    }
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#A9472F] text-white"
                        : "bg-[#EEE6DD]/75 text-[#65463B] hover:bg-[#EEE6DD]"
                    }`}
                  >
                    #{t.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        )}

        {/* =============================================================== */}
        {/* MAIN VIEWPORT PANELS                                            */}
        {/* =============================================================== */}
        <div className="pt-5">
          {/* VIEW: VISUAL EDITORIAL CATEGORIES */}
          {displayMode === "categories" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {orderedCategories.map((cat) => {
                  const editorial = getCategoryEditorialMeta(cat.slug);
                  const coverSrc =
                    cat.coverUrl ||
                    cat.recentPhotos[0]?.imageUrl ||
                    editorial.defaultCoverUrl;
                  const coverBroken = brokenCovers[cat.id];
                  return (
                    <article
                      key={cat.id}
                      onClick={() => selectCategory(cat.id)}
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D9] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                    >
                      <div
                        className="relative aspect-[4/3] w-full overflow-hidden"
                        style={{ backgroundColor: editorial.pastelBg }}
                      >
                        {!coverBroken ? (
                          <img
                            src={coverSrc}
                            alt={cat.name}
                            loading="lazy"
                            onError={() =>
                              setBrokenCovers((prev) => ({ ...prev, [cat.id]: true }))
                            }
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <span
                              className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                              style={{ backgroundColor: cat.color }}
                            >
                              {renderCategoryIcon(cat.icon, "h-6 w-6")}
                            </span>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute right-3 top-3 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => handleToggleFavCategory(cat, e)}
                            title={cat.isFavorite ? "Bỏ ghim" : "Ghim chủ đề"}
                            className={`flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition active:scale-125 cursor-pointer ${
                              cat.isFavorite
                                ? "bg-white/95 text-[#C07B28]"
                                : "bg-black/25 text-white hover:bg-white/90 hover:text-[#C07B28]"
                            }`}
                          >
                            <Star className={`h-3.5 w-3.5 ${cat.isFavorite ? "fill-current" : ""}`} />
                          </button>
                        </div>
                        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-medium text-[#1B1C1A] backdrop-blur-xs">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: cat.color }}
                          />
                          {cat.photoCount > 0 ? `${cat.photoCount} ký ức` : "Sẵn sàng lưu"}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-headline text-[17.5px] font-semibold text-[#1B1C1A] group-hover:text-[#A9472F]">
                              {cat.name}
                            </h3>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#94877F] group-hover:text-[#A9472F]" />
                          </div>
                          <p className="mt-1 line-clamp-2 text-[12px] text-[#65463B]">
                            {editorial.shortDesc}
                          </p>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {cat.subcategories.slice(0, 3).map((sub) => (
                            <span
                              key={sub.id}
                              className="rounded-full border border-[#EAE2D9] bg-[#FAF8F5] px-2 py-0.5 text-[10.5px] text-[#65463B]"
                            >
                              {sub.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW: COLLECTIONS */}
          {displayMode === "collections" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCreateCollection();
                  }}
                  placeholder="Tên bộ sưu tập mới (vd: My cats, Coffee moments, 2026 memories...)"
                  className="min-w-[240px] flex-1 rounded-xl border border-[#EAE2D9] bg-white px-4 py-2 text-[13px] focus:border-[#A9472F] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCreateCollection}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#A9472F] px-4 py-2 text-[12.5px] font-medium text-white transition hover:bg-[#8E3924] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tạo bộ sưu tập</span>
                </button>
              </div>

              {collections.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#EAE2D9] bg-white px-6 py-12 text-center">
                  <p className="font-headline text-[20px] font-semibold italic text-[#1B1C1A]">
                    Tạo bộ sưu tập đầu tiên của riêng bạn
                  </p>
                  <p className="mt-1 text-[13px] text-[#65463B]">
                    Nhóm các khoảnh khắc theo cách bạn thích: &ldquo;My cats&rdquo;, &ldquo;Us&rdquo;, &ldquo;Coffee moments&rdquo;...
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                  {collections.map((col) => (
                    <div
                      key={col.id}
                      onClick={() => selectCollection(col.id)}
                      className="group space-y-2 cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#EAE2D9] bg-[#EEE6DD]">
                        {col.coverUrl ? (
                          <img
                            src={col.coverUrl}
                            alt={col.name}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#A9472F]/60">
                            <FolderHeart className="h-8 w-8" />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={(e) => handleDeleteCollection(col.id, e)}
                          title="Xóa bộ sưu tập"
                          className="absolute right-2 top-2 rounded-full bg-black/35 p-1.5 text-white opacity-0 backdrop-blur-xs transition group-hover:opacity-100 hover:bg-[#BA1A1A] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="px-0.5">
                        <p className="truncate text-[14px] font-semibold text-[#1B1C1A] group-hover:text-[#A9472F]">
                          {col.name}
                        </p>
                        <p className="font-mono-meta text-[11px] text-[#94877F]">
                          {col.photoCount} ký ức
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VIEW: PLACES / MAP MEMORIES */}
          {displayMode === "places" && (
            <div className="space-y-4">
              {placeCards.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#EAE2D9] bg-white px-6 py-12 text-center">
                  <p className="font-headline text-[20px] font-semibold italic text-[#1B1C1A]">
                    Chưa có địa điểm nào được ghi dấu
                  </p>
                  <p className="mt-1 text-[13px] text-[#65463B]">
                    Tải lên ảnh có GPS hoặc nhập tên thành phố, quán quen khi lưu khoảnh khắc.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {placeCards.map((pl) => (
                    <div
                      key={pl.name}
                      onClick={() => {
                        setActivePlace(pl.name);
                        setDisplayMode("masonry");
                      }}
                      className="group flex items-center gap-4 rounded-xl border border-[#EAE2D9] bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-[#A9472F]/40 hover:shadow-sm cursor-pointer"
                    >
                      <img
                        src={pl.coverUrl}
                        alt={pl.name}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold text-[#1B1C1A] group-hover:text-[#A9472F]">
                          {pl.name}
                        </p>
                        <p className="mt-0.5 font-mono-meta text-[11px] text-[#94877F]">
                          {pl.lat !== null && pl.lng !== null
                            ? `${pl.lat.toFixed(4)}° N · ${pl.lng.toFixed(4)}° E · `
                            : ""}
                          {pl.count} ký ức
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PHOTO VIEWS: MASONRY | GRID | TIMELINE */}
          {(displayMode === "masonry" ||
            displayMode === "grid" ||
            displayMode === "timeline") && (
            <>
              {loading ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {[220, 170, 240, 190, 210, 180, 230, 200].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}px` }}
                      className="animate-pulse rounded-xl bg-[#EEE6DD]"
                    />
                  ))}
                </div>
              ) : memories.length === 0 ? (
                <div className="mx-auto max-w-[640px] rounded-[24px] border border-[#EAE2D9] bg-white p-7 text-center shadow-2xs sm:p-10">
                  <div className="mx-auto mb-5 w-44 overflow-hidden rounded-2xl border-[5px] border-[#FAF8F5] bg-[#EEE6DD] shadow-sm">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={
                          activeCategoryMeta?.defaultCoverUrl ||
                          HERO_MOOD_COLLAGE[0].url
                        }
                        alt={activeCategory?.name || "Kho ký ức"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#A9472F]">
                    {activeCategory ? activeCategory.name : "WANDERLOG MEMORY SPACE"}
                  </p>
                  <h3 className="font-headline mt-2 text-[23px] font-semibold italic leading-snug text-[#1B1C1A]">
                    {activeCategoryMeta
                      ? activeCategoryMeta.emptyPrompt
                      : libraryScope === "favorites"
                      ? "Những khoảnh khắc bạn thả tim sẽ được giữ ở đây."
                      : "Trang đầu tiên của ký ức bắt đầu từ một khoảnh khắc nhỏ."}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[420px] text-[13px] leading-relaxed text-[#65463B]">
                    Tải lên ảnh thú cưng, ly cà phê sáng, buổi hẹn hò hay bất kỳ khoảnh khắc nào bạn muốn lưu giữ.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openUploader(activeCategory?.id || null)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#A9472F] px-5 py-2.5 text-[13px] font-medium text-white shadow-xs transition hover:bg-[#8E3924] cursor-pointer"
                    >
                      <ImagePlus className="h-4 w-4" />
                      <span>
                        {activeCategory
                          ? `Thêm ảnh vào ${activeCategory.name}`
                          : "Lưu khoảnh khắc đầu tiên"}
                      </span>
                    </button>
                    {!activeCategory && (
                      <button
                        type="button"
                        onClick={() => setDisplayMode("categories")}
                        className="rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] px-4 py-2.5 text-[12.5px] font-medium text-[#65463B] hover:border-[#A9472F]/50 cursor-pointer"
                      >
                        Khám phá 12 chủ đề
                      </button>
                    )}
                  </div>
                </div>
              ) : displayMode === "masonry" ? (
                /* VIEW 1: SAFARI-SAFE FLEX-COLUMN MASONRY (NATURAL PROPORTIONS, ZERO CLIPPING) */
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${masonryCols}, minmax(0, 1fr))`,
                    gap: density === "compact" ? "10px" : "16px",
                    alignItems: "start",
                  }}
                >
                  {masonryBuckets.map((colItems, colIdx) => (
                    <div
                      key={colIdx}
                      className={density === "compact" ? "flex flex-col gap-2.5" : "flex flex-col gap-4"}
                    >
                      {colItems.map((m) => {
                        const isSelected = selectedIds.has(m.id);
                        return (
                        <figure
                          key={m.id}
                          onClick={() => handleCardClick(m)}
                          className={`group relative overflow-hidden rounded-xl border bg-white shadow-[0_1px_4px_rgba(27,28,26,0.04)] transition-all duration-200 hover:shadow-md cursor-pointer ${
                            isSelected
                              ? "border-[#A9472F] ring-2 ring-[#A9472F]/80"
                              : "border-[#EAE2D9]/90"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={(e) => toggleSelectPhoto(m.id, e)}
                            aria-label={isSelected ? "Bỏ chọn ảnh" : "Chọn ảnh"}
                            className={`absolute left-2.5 top-2.5 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition cursor-pointer ${
                              isSelected
                                ? "border-[#A9472F] bg-[#A9472F] text-white opacity-100 shadow-xs"
                                : selectMode
                                ? "border-white/90 bg-black/35 text-transparent opacity-100 backdrop-blur-xs hover:bg-black/55"
                                : "border-white/90 bg-black/30 text-transparent opacity-0 backdrop-blur-xs group-hover:opacity-100 hover:bg-black/50"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </button>
                          <img
                            src={m.imageUrl}
                            alt={m.caption || m.provinceName || "Ký ức"}
                            loading="lazy"
                            className="block w-full max-h-[460px] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                            <figcaption className="truncate text-[11.5px] font-medium text-white">
                              {m.caption || m.provinceName || "Khoảnh khắc"} ·{" "}
                              {formatShortViDate(m.takenAt || m.createdAt)}
                            </figcaption>
                            <button
                              type="button"
                              onClick={(e) => handleQuickToggleFav(m, e)}
                              aria-label="Yêu thích"
                              className="pointer-events-auto shrink-0 rounded-full p-1 text-white transition active:scale-125 cursor-pointer"
                            >
                              <Heart
                                className={`h-4 w-4 ${
                                  m.isFavorite ? "fill-[#FF7A90] text-[#FF7A90]" : ""
                                }`}
                              />
                            </button>
                          </div>
                          {m.isFavorite && (
                            <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/35 text-[#FF7A90] backdrop-blur-xs group-hover:opacity-0">
                              <Heart className="h-3 w-3 fill-current" />
                            </span>
                          )}
                        </figure>
                        );
                      })}
                    </div>
                  ))}
                </div>
              ) : displayMode === "grid" ? (
                /* VIEW 2: UNIFORM SQUARE GRID */
                <div
                  className={
                    density === "compact"
                      ? "grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5"
                      : "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
                  }
                >
                  {memories.map((m) => {
                    const isSelected = selectedIds.has(m.id);
                    return (
                    <figure
                      key={m.id}
                      onClick={() => handleCardClick(m)}
                      className={`group relative aspect-square overflow-hidden rounded-xl border bg-white transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#A9472F] ring-2 ring-[#A9472F]/80"
                          : "border-[#EAE2D9]/90"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => toggleSelectPhoto(m.id, e)}
                        aria-label={isSelected ? "Bỏ chọn ảnh" : "Chọn ảnh"}
                        className={`absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition cursor-pointer ${
                          isSelected
                            ? "border-[#A9472F] bg-[#A9472F] text-white opacity-100 shadow-xs"
                            : selectMode
                            ? "border-white/90 bg-black/35 text-transparent opacity-100 backdrop-blur-xs hover:bg-black/55"
                            : "border-white/90 bg-black/30 text-transparent opacity-0 backdrop-blur-xs group-hover:opacity-100 hover:bg-black/50"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </button>
                      <img
                        src={m.imageUrl}
                        alt={m.caption || "Ký ức"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/65 to-transparent p-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <figcaption className="truncate text-[11px] font-medium text-white">
                          {m.caption || m.provinceName || formatShortViDate(m.takenAt || m.createdAt)}
                        </figcaption>
                        <button
                          type="button"
                          onClick={(e) => handleQuickToggleFav(m, e)}
                          className="pointer-events-auto shrink-0 text-white cursor-pointer"
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${
                              m.isFavorite ? "fill-[#FF7A90] text-[#FF7A90]" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </figure>
                    );
                  })}
                </div>
              ) : (
                /* VIEW 3: CHRONOLOGICAL TIMELINE */
                <div className="space-y-8">
                  {groupedByDate.map(([monthLabel, list]) => (
                    <section key={monthLabel} className="space-y-3">
                      <div className="flex items-center gap-3">
                        <h2 className="text-[15px] font-semibold text-[#1B1C1A]">
                          {monthLabel}
                        </h2>
                        <span className="h-px flex-1 bg-[#EAE2D9]" />
                        <span className="font-mono-meta text-[11px] text-[#94877F]">
                          {list.length} ký ức
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                        {list.map((m) => {
                          const isSelected = selectedIds.has(m.id);
                          return (
                          <div
                            key={m.id}
                            onClick={() => handleCardClick(m)}
                            className="group space-y-1.5 cursor-pointer"
                          >
                            <div
                              className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EEE6DD] transition-all ${
                                isSelected ? "ring-2 ring-[#A9472F]" : ""
                              }`}
                            >
                              <button
                                type="button"
                                onClick={(e) => toggleSelectPhoto(m.id, e)}
                                aria-label={isSelected ? "Bỏ chọn ảnh" : "Chọn ảnh"}
                                className={`absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border transition cursor-pointer ${
                                  isSelected
                                    ? "border-[#A9472F] bg-[#A9472F] text-white opacity-100 shadow-xs"
                                    : selectMode
                                    ? "border-white/90 bg-black/35 text-transparent opacity-100 backdrop-blur-xs"
                                    : "border-white/90 bg-black/30 text-transparent opacity-0 backdrop-blur-xs group-hover:opacity-100"
                                }`}
                              >
                                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                              </button>
                              <img
                                src={m.imageUrl}
                                alt={m.caption || "Ký ức"}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                              />
                            </div>
                            <p className="truncate font-mono-meta text-[11px] text-[#65463B]">
                              {formatShortViDate(m.takenAt || m.createdAt)} ·{" "}
                              {m.caption || m.provinceName || "Khoảnh khắc"}
                            </p>
                          </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      )}

      {/* ================================================================= */}
      {/* 3. FIXED MOBILE BOTTOM NAVIGATION (NO SCROLLING BACK UP!)         */}
      {/* ================================================================= */}
      <nav
        aria-label="Điều hướng di động"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[#EAE2D9] bg-white/95 px-3 py-2 backdrop-blur-md lg:hidden"
      >
        <button
          type="button"
          onClick={() => {
            onOpenMemoriesSection?.();
            setDisplayMode("masonry");
          }}
          className={`inline-flex flex-col items-center gap-0.5 text-[10.5px] font-medium cursor-pointer ${
            !isTripsView && displayMode !== "categories" ? "text-[#A9472F]" : "text-[#65463B]"
          }`}
        >
          <Images className="h-4 w-4" />
          <span>Ký ức</span>
        </button>
        <button
          type="button"
          onClick={() => {
            onOpenMemoriesSection?.();
            setDisplayMode("categories");
          }}
          className={`inline-flex flex-col items-center gap-0.5 text-[10.5px] font-medium cursor-pointer ${
            !isTripsView && displayMode === "categories" ? "text-[#A9472F]" : "text-[#65463B]"
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>Chủ đề</span>
        </button>
        <button
          type="button"
          onClick={() => openUploader(activeCategoryId)}
          className="inline-flex items-center gap-1 rounded-full bg-[#A9472F] px-4 py-1.5 text-[11.5px] font-medium text-white shadow-xs cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Lưu mới</span>
        </button>
        {onOpenTripsSection && (
          <button
            type="button"
            onClick={onOpenTripsSection}
            className={`inline-flex flex-col items-center gap-0.5 text-[10.5px] font-medium cursor-pointer ${
              isTripsView ? "text-[#A9472F]" : "text-[#65463B]"
            }`}
          >
            <BookMarked className="h-4 w-4" />
            <span>Tủ sổ</span>
          </button>
        )}
        <Link
          href="/profile"
          className="inline-flex flex-col items-center gap-0.5 text-[10.5px] font-medium text-[#65463B]"
        >
          <UserIcon className="h-4 w-4" />
          <span>Hồ sơ</span>
        </Link>
      </nav>

      {/* ================================================================= */}
      {/* 4. CATEGORY CUSTOMIZER MODAL (DESKTOP + MOBILE DRAWER)            */}
      {/* ================================================================= */}
      {customizerOpen && (
        <div
          className="fixed inset-0 z-[650] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => setCustomizerOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#EAE2D9] bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAE2D9] px-5 py-3.5">
              <h2 className="font-headline text-[17px] font-semibold text-[#1B1C1A]">
                Chủ đề ký ức
              </h2>
              <button
                type="button"
                onClick={() => setCustomizerOpen(false)}
                className="rounded-full p-1 text-[#65463B] hover:bg-[#FAF8F5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-5">
              {/* Create new category */}
              <div className="space-y-2.5 rounded-xl border border-[#EAE2D9] bg-[#FAF8F5] p-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCreateCategory();
                    }}
                    placeholder="Tên chủ đề mới..."
                    className="flex-1 rounded-lg border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12.5px] focus:border-[#A9472F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCreateCategory}
                    className="rounded-lg bg-[#A9472F] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#8E3924] cursor-pointer"
                  >
                    Thêm
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {CATEGORY_COLOR_SWATCHES.slice(0, 8).map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setNewCatColor(hex)}
                      className={`h-5 w-5 rounded-full border-2 cursor-pointer ${
                        newCatColor === hex ? "border-[#1B1C1A] scale-110" : "border-white"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <select
                    value={newCatIcon}
                    onChange={(e) => setNewCatIcon(e.target.value)}
                    className="ml-auto rounded-lg border border-[#EAE2D9] bg-white px-2 py-1 text-[11px] text-[#65463B]"
                  >
                    {CATEGORY_ICON_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category List */}
              <ul className="divide-y divide-[#EAE2D9]/70">
                {orderedCategories.map((cat) => (
                  <li
                    key={cat.id}
                    className="flex items-center justify-between gap-2 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        selectCategory(cat.id);
                        setCustomizerOpen(false);
                      }}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left hover:text-[#A9472F] cursor-pointer"
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                        style={{ backgroundColor: cat.color }}
                      >
                        {renderCategoryIcon(cat.icon, "h-3.5 w-3.5")}
                      </span>
                      <span className="truncate text-[13px] font-medium text-[#1B1C1A]">
                        {cat.name}
                      </span>
                      <span className="font-mono-meta text-[11px] text-[#94877F]">
                        ({cat.photoCount})
                      </span>
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => handleToggleFavCategory(cat, e)}
                        title="Ghim lên đầu"
                        className={`rounded-full p-1.5 cursor-pointer ${
                          cat.isFavorite ? "text-[#C07B28]" : "text-[#94877F] hover:text-[#C07B28]"
                        }`}
                      >
                        <Star className={`h-3.5 w-3.5 ${cat.isFavorite ? "fill-current" : ""}`} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteCategory(cat.id, e)}
                        title="Xóa chủ đề"
                        className="rounded-full p-1.5 text-[#94877F] hover:text-[#BA1A1A] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 5. MEMORY DETAIL & 3-LAYER CLASSIFICATION EDITOR MODAL            */}
      {/* ================================================================= */}
      {selectedMemory && (
        <div
          className="fixed inset-0 z-[680] flex items-center justify-center bg-black/65 p-3 backdrop-blur-xs sm:p-5"
          onClick={() => setSelectedMemory(null)}
        >
          <div
            className="grid max-h-[92vh] w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-3xl border border-[#EAE2D9] bg-[#FAF8F5] shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center bg-[#181716] p-4 md:col-span-6">
              <img
                src={selectedMemory.imageUrl}
                alt={selectedMemory.caption || "Ký ức"}
                className="max-h-[45vh] w-auto rounded-xl object-contain md:max-h-[82vh]"
              />
              {selectedMemory.trip && (
                <Link
                  href={`/trips/${selectedMemory.trip.slug}`}
                  className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-[#1B1C1A] shadow-sm hover:bg-white"
                >
                  <ExternalLink className="h-3 w-3 text-[#A9472F]" />
                  <span>Sổ: {selectedMemory.trip.title}</span>
                </Link>
              )}
            </div>

            <div className="flex max-h-[50vh] flex-col md:col-span-6 md:max-h-[92vh]">
              <div className="flex items-center justify-between border-b border-[#EAE2D9] bg-white px-5 py-3.5">
                <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A9472F]">
                  CHI TIẾT &amp; PHÂN LOẠI KÝ ỨC
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleDeleteMemory(selectedMemory.id)}
                    title="Xóa ảnh ngay"
                    className="rounded-full p-1.5 text-[#BA1A1A] hover:bg-[#FFDAD6]/50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMemory(null)}
                    className="rounded-full p-1.5 text-[#65463B] hover:bg-black/5 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <textarea
                  rows={2}
                  value={editCaption}
                  onChange={(e) => setEditCaption(e.target.value)}
                  placeholder="Viết cảm xúc hoặc câu chuyện cho bức ảnh này..."
                  className="w-full rounded-xl border border-[#EAE2D9] bg-white px-3 py-2 text-[13px] text-[#1B1C1A] focus:border-[#A9472F] focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="date"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="rounded-xl border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12px]"
                  />
                  <input
                    type="text"
                    value={editPlace}
                    onChange={(e) => setEditPlace(e.target.value)}
                    placeholder="Địa điểm..."
                    className="rounded-xl border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12px]"
                  />
                </div>

                {/* Categories */}
                <div className="space-y-1.5">
                  <span className="block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#94877F]">
                    Chủ đề (chọn nhiều · nhấp đúp chọn chủ đề chính)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.map((cat) => {
                      const active = editCatIds.includes(cat.id);
                      const isPrimary = editPrimaryCatId === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setEditCatIds((prev) => {
                              if (prev.includes(cat.id)) {
                                const rem = prev.filter((id) => id !== cat.id);
                                if (editPrimaryCatId === cat.id)
                                  setEditPrimaryCatId(rem[0] || null);
                                return rem;
                              }
                              if (!editPrimaryCatId) setEditPrimaryCatId(cat.id);
                              return [...prev, cat.id];
                            });
                          }}
                          onDoubleClick={() => {
                            if (active) setEditPrimaryCatId(cat.id);
                          }}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                            active
                              ? "border-transparent text-white"
                              : "border-[#EAE2D9] bg-white text-[#65463B]"
                          }`}
                          style={active ? { backgroundColor: cat.color } : undefined}
                        >
                          {active && <Check className="h-3 w-3" />}
                          <span>{cat.name}</span>
                          {isPrimary && <Sparkles className="h-3 w-3" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Subcategories */}
                {editAvailableSubcategories.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#94877F]">
                      Danh mục con
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {editAvailableSubcategories.map((sub) => {
                        const active = editSubIds.includes(sub.id);
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() =>
                              setEditSubIds((prev) =>
                                prev.includes(sub.id)
                                  ? prev.filter((id) => id !== sub.id)
                                  : [...prev, sub.id]
                              )
                            }
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] cursor-pointer ${
                              active
                                ? "border-[#1B1C1A] bg-[#1B1C1A] text-white"
                                : "border-[#EAE2D9] bg-white text-[#65463B]"
                            }`}
                          >
                            {sub.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#94877F]">
                    <Hash className="h-3 w-3" /> Thẻ #tag
                  </span>
                  <input
                    type="text"
                    value={editTagDraft}
                    onChange={(e) => setEditTagDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const clean = normalizeTagName(editTagDraft);
                        if (clean && !editTags.includes(clean)) {
                          setEditTags((prev) => [...prev, clean]);
                        }
                        setEditTagDraft("");
                      }
                    }}
                    placeholder="Thêm #tag rồi bấm Enter..."
                    className="w-full rounded-xl border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12px]"
                  />
                  <div className="flex flex-wrap gap-1">
                    {editTags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 rounded-full bg-[#EEE6DD] px-2.5 py-0.5 text-[11px] text-[#65463B]"
                      >
                        #{t}
                        <button
                          type="button"
                          onClick={() => setEditTags((prev) => prev.filter((x) => x !== t))}
                          className="hover:text-[#BA1A1A] cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* People */}
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1 font-mono-meta text-[9.5px] uppercase tracking-wider text-[#94877F]">
                    <Users className="h-3 w-3" /> Người thân / Thú cưng
                  </span>
                  <input
                    type="text"
                    value={editPersonDraft}
                    onChange={(e) => setEditPersonDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const clean = editPersonDraft.trim();
                        if (clean && !editPeople.includes(clean)) {
                          setEditPeople((prev) => [...prev, clean]);
                        }
                        setEditPersonDraft("");
                      }
                    }}
                    placeholder="Gõ tên rồi bấm Enter..."
                    className="w-full rounded-xl border border-[#EAE2D9] bg-white px-3 py-1.5 text-[12px]"
                  />
                  <div className="flex flex-wrap gap-1">
                    {editPeople.map((p) => (
                      <span
                        key={p}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F6EAE4] px-2.5 py-0.5 text-[11px] text-[#A9472F]"
                      >
                        {p}
                        <button
                          type="button"
                          onClick={() => setEditPeople((prev) => prev.filter((x) => x !== p))}
                          className="hover:text-[#BA1A1A] cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collections */}
                {collections.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="block font-mono-meta text-[9.5px] uppercase tracking-wider text-[#94877F]">
                      Bộ sưu tập
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {collections.map((col) => {
                        const active = editColIds.includes(col.id);
                        return (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() =>
                              setEditColIds((prev) =>
                                prev.includes(col.id)
                                  ? prev.filter((id) => id !== col.id)
                                  : [...prev, col.id]
                              )
                            }
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] cursor-pointer ${
                              active
                                ? "border-[#A9472F] bg-[#A9472F] text-white"
                                : "border-[#EAE2D9] bg-white text-[#65463B]"
                            }`}
                          >
                            {col.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Privacy + Favorite */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="inline-flex items-center gap-1">
                    {(
                      [
                        { id: "PRIVATE", label: "Riêng tư", Icon: Lock },
                        { id: "FRIENDS", label: "Bạn bè", Icon: Users },
                        { id: "PUBLIC", label: "Công khai", Icon: Globe },
                      ] as const
                    ).map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setEditVis(id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-medium cursor-pointer ${
                          editVis === id
                            ? "bg-[#1B1C1A] text-white"
                            : "border border-[#EAE2D9] bg-white text-[#65463B]"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditFav((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium cursor-pointer ${
                      editFav
                        ? "border-[#B04B5E] bg-[#FDF2F4] text-[#B04B5E]"
                        : "border-[#EAE2D9] bg-white text-[#65463B]"
                    }`}
                  >
                    <Heart className={`h-3 w-3 ${editFav ? "fill-current" : ""}`} />
                    <span>Yêu thích</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#EAE2D9] bg-white px-5 py-3">
                <button
                  type="button"
                  onClick={() => setSelectedMemory(null)}
                  className="rounded-full border border-[#EAE2D9] px-4 py-1.5 text-[12px] font-medium text-[#65463B] cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleSaveMemoryEdit}
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#A9472F] px-5 py-1.5 text-[12px] font-medium text-white disabled:opacity-50 cursor-pointer"
                >
                  {savingEdit && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BULK ACTION TOAST */}
      {bulkFeedback && (
        <div className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-xl border border-[#EAE2D9] bg-[#1B1C1A] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-lg">
          <Check className="h-4 w-4 text-[#7BD389]" />
          <span>{bulkFeedback}</span>
        </div>
      )}

      {/* FLOATING BULK ACTION BAR (WHEN PHOTOS ARE SELECTED) */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-16 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 lg:bottom-6">
          <div className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EAE2D9] bg-[#1B1C1A]/95 px-3.5 py-2.5 text-white shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#A9472F] px-2 font-mono-meta text-[11.5px] font-semibold text-white">
                {selectedIds.size}
              </span>
              <span className="text-[12.5px] font-medium">đã chọn</span>
              <button
                type="button"
                onClick={handleSelectAllVisible}
                className="rounded-lg px-2 py-1 text-[11.5px] text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {selectedIds.size === memories.length ? "Bỏ chọn hết" : "Chọn tất cả"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* Assign Category Popover */}
              <div className="relative">
                <button
                  type="button"
                  disabled={bulkBusy}
                  onClick={() =>
                    setBulkPopover(bulkPopover === "category" ? null : "category")
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white transition hover:bg-white/20 disabled:opacity-50 cursor-pointer"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>Gán chủ đề</span>
                </button>
                {bulkPopover === "category" && (
                  <div className="absolute bottom-full right-0 mb-2 w-60 max-h-72 overflow-y-auto rounded-2xl border border-[#EAE2D9] bg-white p-2 text-[#1B1C1A] shadow-xl">
                    <p className="px-2.5 py-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#94877F]">
                      Chọn chủ đề để gán
                    </p>
                    <div className="mt-1 space-y-0.5">
                      {orderedCategories.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleBulkAssignCategory(cat.id, cat.name)}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium text-[#1B1C1A] hover:bg-[#FAF8F5] cursor-pointer"
                        >
                          <span style={{ color: cat.color }}>
                            {renderCategoryIcon(cat.icon, "h-3.5 w-3.5")}
                          </span>
                          <span className="truncate">{cat.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Add to Collection Popover */}
              <div className="relative">
                <button
                  type="button"
                  disabled={bulkBusy}
                  onClick={() =>
                    setBulkPopover(bulkPopover === "collection" ? null : "collection")
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white transition hover:bg-white/20 disabled:opacity-50 cursor-pointer"
                >
                  <FolderPlus className="h-3.5 w-3.5" />
                  <span>Bộ sưu tập</span>
                </button>
                {bulkPopover === "collection" && (
                  <div className="absolute bottom-full right-0 mb-2 w-64 rounded-2xl border border-[#EAE2D9] bg-white p-2.5 text-[#1B1C1A] shadow-xl">
                    <p className="px-1.5 pb-1 font-mono-meta text-[10px] uppercase tracking-wider text-[#94877F]">
                      Gom vào bộ sưu tập
                    </p>
                    {collections.length > 0 && (
                      <div className="mb-2 max-h-40 space-y-0.5 overflow-y-auto">
                        {collections.map((col) => (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() => handleBulkAddToCollection(col.id)}
                            className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[12.5px] font-medium text-[#1B1C1A] hover:bg-[#FAF8F5] cursor-pointer"
                          >
                            <span className="truncate">{col.name}</span>
                            <span className="font-mono-meta text-[10.5px] text-[#94877F]">
                              {col.photoCount}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 border-t border-[#EAE2D9] pt-2">
                      <input
                        type="text"
                        value={bulkNewColName}
                        onChange={(e) => setBulkNewColName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            void handleBulkAddToCollection(undefined, bulkNewColName);
                          }
                        }}
                        placeholder="Hoặc tạo bộ mới..."
                        className="min-w-0 flex-1 rounded-lg border border-[#EAE2D9] px-2.5 py-1 text-[12px] focus:border-[#A9472F] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={!bulkNewColName.trim() || bulkBusy}
                        onClick={() => handleBulkAddToCollection(undefined, bulkNewColName)}
                        className="shrink-0 rounded-lg bg-[#A9472F] px-2.5 py-1 text-[11.5px] font-medium text-white disabled:opacity-40 cursor-pointer"
                      >
                        Tạo
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Create Wrapbook from Selected Photos */}
              <button
                type="button"
                disabled={bulkBusy}
                onClick={() => {
                  setBulkPopover(null);
                  setBulkWrapbookTitle(
                    activeCategory ? `Ký ức ${activeCategory.name}` : "Cuốn sổ ký ức mới"
                  );
                  setBulkWrapbookOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#A9472F] px-3.5 py-1.5 text-[12px] font-medium text-white shadow-xs transition hover:bg-[#8E3924] disabled:opacity-50 cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" />
                <span>Tạo Wrapbook</span>
              </button>

              {/* Bulk Delete */}
              {!bulkDeleteConfirm ? (
                <button
                  type="button"
                  disabled={bulkBusy}
                  onClick={() => {
                    setBulkPopover(null);
                    setBulkDeleteConfirm(true);
                  }}
                  aria-label="Xóa các ảnh đã chọn"
                  className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-[12px] font-medium text-[#FFB4AB] transition hover:bg-[#BA1A1A] hover:text-white disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={bulkBusy}
                  onClick={handleBulkDelete}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#BA1A1A] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#93000A] cursor-pointer"
                >
                  {bulkBusy && <Loader2 className="h-3 w-3 animate-spin" />}
                  <span>Xác nhận xóa ({selectedIds.size})</span>
                </button>
              )}

              <button
                type="button"
                onClick={exitSelectMode}
                aria-label="Thoát chế độ chọn"
                className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE WRAPBOOK FROM SELECTED PHOTOS MODAL */}
      {bulkWrapbookOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => !bulkBusy && setBulkWrapbookOpen(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-[24px] border border-[#EAE2D9] bg-[#FAF8F5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EAE2D9] bg-white px-5 py-4">
              <div>
                <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#A9472F]">
                  NỐI KHO KÝ ỨC → WRAPBOOK
                </p>
                <h3 className="font-headline text-[20px] font-semibold text-[#1B1C1A]">
                  Tạo Wrapbook từ {selectedIds.size} ảnh
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBulkWrapbookOpen(false)}
                className="rounded-full p-1.5 text-[#65463B] hover:bg-[#FAF8F5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {/* Mini preview strip of selected photos */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {selectedMemoriesList.slice(0, 8).map((m) => (
                  <img
                    key={m.id}
                    src={m.imageUrl}
                    alt={m.caption || "Ảnh đã chọn"}
                    className="h-12 w-12 shrink-0 rounded-lg border border-[#EAE2D9] object-cover"
                  />
                ))}
                {selectedIds.size > 8 && (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#EEE6DD] font-mono-meta text-[11px] font-semibold text-[#65463B]">
                    +{selectedIds.size - 8}
                  </span>
                )}
              </div>

              <p className="text-[12px] text-[#65463B]">
                Ảnh sẽ được liên kết trực tiếp từ Kho ký ức sang cuốn Wrapbook mới (không cần tải lên lại).
              </p>

              <div className="space-y-1">
                <label className="font-mono-meta text-[10.5px] uppercase tracking-wider text-[#65463B]">
                  Tên cuốn Wrapbook
                </label>
                <input
                  type="text"
                  value={bulkWrapbookTitle}
                  onChange={(e) => setBulkWrapbookTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void handleBulkCreateWrapbook();
                  }}
                  placeholder="VD: Mùa thu Đà Lạt, Ký ức cùng Miu..."
                  className="w-full rounded-xl border border-[#EAE2D9] bg-white px-3.5 py-2.5 text-[13.5px] text-[#1B1C1A] focus:border-[#A9472F] focus:outline-none"
                  autoFocus
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono-meta text-[10.5px] uppercase tracking-wider text-[#65463B]">
                  Lời mở đầu ngắn (tùy chọn)
                </label>
                <textarea
                  rows={2}
                  value={bulkWrapbookDesc}
                  onChange={(e) => setBulkWrapbookDesc(e.target.value)}
                  placeholder="Vài dòng ghi nhớ cho cuốn sổ này..."
                  className="w-full rounded-xl border border-[#EAE2D9] bg-white px-3.5 py-2 text-[13px] text-[#1B1C1A] focus:border-[#A9472F] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: "PRIVATE", label: "Riêng tư", Icon: Lock },
                    { id: "FRIENDS", label: "Bạn bè", Icon: Users },
                    { id: "PUBLIC", label: "Công khai", Icon: Globe },
                  ] as const
                ).map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setBulkWrapbookVisibility(id)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2 text-[12px] font-medium transition cursor-pointer ${
                      bulkWrapbookVisibility === id
                        ? "border-[#A9472F] bg-[#F6EAE4] text-[#A9472F]"
                        : "border-[#EAE2D9] bg-white text-[#65463B]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-[#EAE2D9] bg-white px-5 py-3.5">
              <button
                type="button"
                disabled={bulkBusy}
                onClick={() => setBulkWrapbookOpen(false)}
                className="rounded-xl border border-[#EAE2D9] px-4 py-2 text-[12.5px] font-medium text-[#65463B] cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={bulkBusy || !bulkWrapbookTitle.trim()}
                onClick={handleBulkCreateWrapbook}
                className="inline-flex items-center gap-2 rounded-xl bg-[#A9472F] px-5 py-2 text-[12.5px] font-medium text-white shadow-xs hover:bg-[#8E3924] disabled:opacity-50 cursor-pointer"
              >
                {bulkBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Tạo & mở Wrapbook</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STANDALONE MEMORY UPLOADER MODAL */}
      <MemoryUploaderModal
        open={uploaderOpen}
        onClose={() => {
          setUploaderOpen(false);
          setDroppedFiles([]);
        }}
        onUploaded={fetchArchive}
        initialCategoryId={uploaderInitialCategoryId}
        initialFiles={droppedFiles}
        onConsumedInitialFiles={() => setDroppedFiles([])}
        categories={categories.map((c) => ({
          id: c.id,
          name: c.name,
          color: c.color,
          subcategories: c.subcategories.map((s) => ({ id: s.id, name: s.name })),
        }))}
        collections={collections.map((c) => ({ id: c.id, name: c.name }))}
        trips={trips}
      />
    </div>
  );
}
