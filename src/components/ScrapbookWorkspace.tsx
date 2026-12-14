"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Compass,
  Sparkles,
  BookOpen,
  LayoutTemplate,
  LayoutGrid,
  Map as MapIcon,
  Users,
  Globe,
  Lock,
  UserPlus,
  Share2,
  Mail,
  MapPin,
  ImagePlus,
  StickyNote,
  Sticker,
  Palette,
  MapPinPlus,
  X,
  Frame,
  Layers,
  Trash2,
  RotateCcw,
  RotateCw,
  ArrowUpDown,
  Route,
  Plus,
  Minus,
  Crosshair,
  Check,
  Loader2,
  Search,
  Navigation,
  PenTool,
  Highlighter,
  Undo2,
  FlipHorizontal2,
  Brush,
  MoreHorizontal,
  Wand2,
  Maximize2,
  Unlock,
  Copy,
  ArrowUp,
  ArrowDown,
  Film,
  Grid3X3,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  MousePointer2,
  Hand,
  Eraser,
  Type,
  PanelRight,
  Magnet,
  ChevronDown,
  Play,
  Pause,
  Newspaper,
} from "lucide-react";
import { BlurHashImage } from "./BlurHashImage";
import { FriendsDrawer } from "./FriendsDrawer";
import { TripWrappedModal } from "./TripWrappedModal";
import { SignatureExperiencesView } from "./SignatureExperiencesView";
import { SealedEnvelopeOverlay, EnvelopeShareModal } from "./SealedEnvelopeOverlay";
import { MagazineCoverModal } from "./MagazineCoverModal";
import {
  StickerStudioPopover,
  renderStickerNode,
  type CanvasItem,
  type NewStickerPayload,
} from "./StickerStudio";
import { processPhotoBeforeUpload } from "@/lib/image-processor";
import { FILM_OVERLAYS, type FilmOverlayId } from "@/lib/media";
import { StudioRightPanel } from "./StudioRightPanel";

const OpenScrapbookBoard = dynamic(() => import("./OpenScrapbookBoard"), {
  ssr: false,
  loading: () => (
    <div className="paper-dots flex h-[calc(100vh-56px)] w-full items-center justify-center bg-[#FAF8F5] text-sm text-[#56423D]">
      Đang khởi động bàn vẽ 60fps...
    </div>
  ),
});

export type ViewMode = "freeform" | "wrapbook" | "grid" | "map";
export type StudioTool = "select" | "hand" | "draw" | "erase" | "text";
export type PhotoFrame =
  | "POLAROID"
  | "WRAPBOOK"
  | "PAPER"
  | "FILM"
  | "AIRMAIL"
  | "STAMP"
  | "ARCH"
  | "EDITORIAL";
export type PaperTexture = "dots" | "smooth" | "lined" | "kraft";
export type BrushStyle = "pen" | "marker" | "highlighter" | "dashed" | "glow";
export type PhotoAspect = "auto" | "square" | "portrait" | "landscape";

const PHOTO_FRAME_LIST: { id: PhotoFrame; label: string }[] = [
  { id: "POLAROID", label: "Polaroid" },
  { id: "WRAPBOOK", label: "Wrapbook" },
  { id: "PAPER", label: "Giấy xé" },
  { id: "FILM", label: "Phim 35mm" },
  { id: "AIRMAIL", label: "Bưu thiếp" },
  { id: "STAMP", label: "Tem thư" },
  { id: "ARCH", label: "Khung vòm" },
  { id: "EDITORIAL", label: "Tạp chí" },
];

const PHOTO_ASPECT_LIST: { id: PhotoAspect; label: string; cls: string }[] = [
  { id: "auto", label: "Tự nhiên", cls: "aspect-[4/3]" },
  { id: "square", label: "Vuông", cls: "aspect-square" },
  { id: "portrait", label: "Dọc", cls: "aspect-[3/4]" },
  { id: "landscape", label: "Ngang", cls: "aspect-[16/10]" },
];

const PHOTO_SIZE_PRESETS: { label: string; width: number }[] = [
  { label: "Nhỏ", width: 220 },
  { label: "Vừa", width: 300 },
  { label: "Lớn", width: 390 },
  { label: "Rất lớn", width: 490 },
];

const NOTE_PAPER_STYLES: {
  id: "lined" | "butter" | "kraft" | "blush" | "sage" | "sky";
  label: string;
  swatch: string;
  cls: string;
}[] = [
  { id: "lined", label: "Sổ kẻ", swatch: "#FFFFFF", cls: "notebook-scrap p-5 pl-11" },
  { id: "butter", label: "Vàng bơ", swatch: "#FFF6D6", cls: "bg-[#FFF6D6] p-4" },
  { id: "kraft", label: "Kraft", swatch: "#EADBC8", cls: "bg-[#EADBC8] p-4" },
  { id: "blush", label: "Hồng phấn", swatch: "#FDE7EC", cls: "bg-[#FDE7EC] p-4" },
  { id: "sage", label: "Xanh lá", swatch: "#E8F2E4", cls: "bg-[#E8F2E4] p-4" },
  { id: "sky", label: "Xanh trời", swatch: "#E5F1FA", cls: "bg-[#E5F1FA] p-4" },
];

export interface PhotoRecord {
  id: string;
  imageUrl: string;
  blurhash: string | null;
  lat: number | null;
  lng: number | null;
  takenAt: string | null;
  provinceName: string | null;
  caption: string | null;
  frameStyle: string;
  sortOrder: number;
  posX: number | null;
  posY: number | null;
  rotation: number;
  zIndex: number;
  washiColor: string | null;
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

interface ScrapbookWorkspaceProps {
  trip: {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    visibility: string;
    totalDistanceKm: number;
    startDate: string | null;
    endDate: string | null;
    authorName: string;
    paperColor: string;
    paperTexture: string;
    inkColor: string;
    canvasItems: CanvasItem[];
    rawCanvasItems?: unknown;
  };
  initialPhotos: PhotoRecord[];
  isOwner: boolean;
  currentUser: {
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  } | null;
  initialPendingFriends: number;
}

const PAPER_SWATCHES = [
  { hex: "#FAF8F5", name: "Kem giấy", dark: false },
  { hex: "#FDF2F4", name: "Hồng phấn", dark: false },
  { hex: "#F2F5F0", name: "Xanh rêu nhạt", dark: false },
  { hex: "#F0F6FA", name: "Xanh bầu trời", dark: false },
  { hex: "#1C1B1A", name: "Phim tối", dark: true },
];

const INK_SWATCHES = [
  { hex: "#9D3D26", name: "Terracotta" },
  { hex: "#5B7553", name: "Sage" },
  { hex: "#32589C", name: "Cobalt" },
  { hex: "#7D4E6D", name: "Plum" },
  { hex: "#2A2725", name: "Charcoal" },
];

const DOODLE_COLORS = [
  { hex: "#9D3D26", name: "Đỏ gạch" },
  { hex: "#1B1C1A", name: "Đen than" },
  { hex: "#4C6544", name: "Xanh rêu" },
  { hex: "#355B9F", name: "Xanh Cobalt" },
  { hex: "#EAB308", name: "Vàng nắng" },
  { hex: "#EC4899", name: "Hồng đào" },
  { hex: "#EA580C", name: "Cam đất" },
  { hex: "#0D9488", name: "Xanh ngọc" },
  { hex: "#7C3AED", name: "Tím lavender" },
  { hex: "#78350F", name: "Nâu cà phê" },
  { hex: "#FFFFFF", name: "Trắng phấn" },
];

const WASHI_PALETTE = [
  "rgba(194, 89, 63, 0.55)",
  "rgba(91, 117, 83, 0.48)",
  "rgba(50, 88, 156, 0.42)",
  "rgba(125, 78, 109, 0.45)",
];

function isHexDark(hex: string) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}

function normalizePhotoFrame(style?: string | null): PhotoFrame {
  switch (style) {
    case "WRAPBOOK":
      return "WRAPBOOK";
    case "PAPER":
    case "TORN":
      return "PAPER";
    case "FILM":
      return "FILM";
    case "AIRMAIL":
    case "POSTCARD":
      return "AIRMAIL";
    case "STAMP":
      return "STAMP";
    case "ARCH":
      return "ARCH";
    case "EDITORIAL":
      return "EDITORIAL";
    default:
      return "POLAROID";
  }
}

function getDefaultPhotoPos(index: number): { x: number; y: number; rotation: number } {
  const col = index % 3;
  const row = Math.floor(index / 3);
  const xOffsets = [24, 380, 740];
  const yOffsets = [16, 48, 8];
  const tilts = [-3.2, 2.4, 3.6, -2.1, 2.8, -3.5];
  return {
    x: xOffsets[col] + (row % 2 === 1 ? 28 : 0),
    y: row * 410 + yOffsets[col],
    rotation: tilts[index % tilts.length],
  };
}

function formatDateRangeShort(start: string | null, end: string | null) {
  if (!start) return "Nhật ký";
  const s = new Date(start);
  const sDay = `${String(s.getDate()).padStart(2, "0")}/${String(s.getMonth() + 1).padStart(2, "0")}`;
  if (!end) return sDay;
  const e = new Date(end);
  const eDay = `${String(e.getDate()).padStart(2, "0")}/${String(e.getMonth() + 1).padStart(2, "0")}`;
  return sDay === eDay ? sDay : `${String(s.getDate()).padStart(2, "0")}–${eDay}`;
}

function buildSmoothPath(points?: [number, number][]) {
  if (!points || points.length === 0) return "";
  if (points.length === 1) {
    const [x, y] = points[0];
    return `M ${x} ${y} L ${x + 0.1} ${y + 0.1}`;
  }
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i][0] + points[i + 1][0]) / 2;
    const midY = (points[i][1] + points[i + 1][1]) / 2;
    d += ` Q ${points[i][0]} ${points[i][1]}, ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last[0]} ${last[1]}`;
  return d;
}

function getStrokeConfig(brush: BrushStyle, sizeLevel: "sm" | "md" | "lg") {
  const mult = sizeLevel === "sm" ? 0.65 : sizeLevel === "lg" ? 1.55 : 1;
  switch (brush) {
    case "marker":
      return { width: Math.round(8 * mult * 10) / 10, opacity: 0.92 };
    case "highlighter":
      return { width: Math.round(20 * mult * 10) / 10, opacity: 0.34 };
    case "dashed":
      return { width: Math.round(4 * mult * 10) / 10, opacity: 0.95 };
    case "glow":
      return { width: Math.round(6 * mult * 10) / 10, opacity: 0.9 };
    case "pen":
    default:
      return { width: Math.round(3 * mult * 10) / 10, opacity: 0.96 };
  }
}

export function ScrapbookWorkspace({
  trip,
  initialPhotos,
  isOwner,
  currentUser,
  initialPendingFriends,
}: ScrapbookWorkspaceProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("wrapbook");
  const [isEditingBook, setIsEditingBook] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("edit") === "1" && isOwner) {
      setIsEditingBook(true);
    }
  }, [isOwner]);
  const [photos, setPhotos] = useState<PhotoRecord[]>(() =>
    initialPhotos.map((p, idx) => {
      const def = getDefaultPhotoPos(idx);
      return {
        ...p,
        posX: p.posX ?? def.x,
        posY: p.posY ?? def.y,
        rotation: p.rotation || def.rotation,
        zIndex: p.zIndex || idx + 1,
        washiColor: p.washiColor || WASHI_PALETTE[idx % WASHI_PALETTE.length],
      };
    })
  );
  const [canvasItems, setCanvasItems] = useState<CanvasItem[]>(trip.canvasItems || []);
  const [visibility, setVisibility] = useState<string>(trip.visibility);
  const [totalDistanceKm, setTotalDistanceKm] = useState<number>(trip.totalDistanceKm);

  // Theme & Paper state
  const [paperColor, setPaperColor] = useState<string>(trip.paperColor || "#FAF8F5");
  const [paperTexture, setPaperTexture] = useState<PaperTexture>(
    (["dots", "smooth", "lined", "kraft"].includes(trip.paperTexture)
      ? trip.paperTexture
      : "dots") as PaperTexture
  );
  const [inkColor, setInkColor] = useState<string>(trip.inkColor || "#9D3D26");

  // Selection, popovers & drawers
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [openPopover, setOpenPopover] = useState<"theme" | "sticker" | null>(null);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [pendingFriends, setPendingFriends] = useState(initialPendingFriends);
  const [wrappedOpen, setWrappedOpen] = useState(false);
  const [coverMakerOpen, setCoverMakerOpen] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement | null>(null);
  const [autoFlyMap, setAutoFlyMap] = useState(false);
  const [envelopeShareOpen, setEnvelopeShareOpen] = useState(false);
  const [envelopeOverlayOpen, setEnvelopeOverlayOpen] = useState(false);
  const [envelopeSecretNote, setEnvelopeSecretNote] = useState("");

  useEffect(() => {
    if (!shareMenuOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(e.target as Node)) {
        setShareMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [shareMenuOpen]);

  // Tự mở Phong bì Niêm phong Sáp nếu link có ?envelope=1
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("envelope") === "1") {
      const note = sp.get("note") || "";
      setEnvelopeSecretNote(note);
      setEnvelopeOverlayOpen(true);
    }
  }, []);
  const [postcardOpen, setPostcardOpen] = useState(false);
  const [postcardMsg, setPostcardMsg] = useState("Gửi bạn một tấm bưu thiếp nhỏ từ chuyến đi đáng nhớ này!");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Freehand Doodle Studio state (5 brushes + 3 sizes + 11 colors + custom Hex)
  const [drawMode, setDrawMode] = useState(false);
  const [brushStyle, setBrushStyle] = useState<BrushStyle>("pen");
  const [brushSize, setBrushSize] = useState<"sm" | "md" | "lg">("md");
  const [brushColor, setBrushColor] = useState("#9D3D26");
  const [activeStroke, setActiveStroke] = useState<[number, number][] | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Inline editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftText, setDraftText] = useState("");

  // Grid sort & filter
  const [gridSort, setGridSort] = useState<"time-asc" | "time-desc" | "location">("time-asc");
  const [gridDayFilter, setGridDayFilter] = useState<string>("all");

  // Map & Interactive GPS Pinning state
  const [activePhotoId, setActivePhotoId] = useState<string | null>(initialPhotos[0]?.id ?? null);
  const [pinningPhotoId, setPinningPhotoId] = useState<string | null>(null);
  const pinningPhotoIdRef = useRef<string | null>(null);
  const [placeQuery, setPlaceQuery] = useState("");
  const [placeResults, setPlaceResults] = useState<NominatimResult[]>([]);
  const [searchingPlace, setSearchingPlace] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, HTMLElement>>(new Map());
  const pendingFlyRef = useRef<[number, number] | null>(null);
  const quickFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    pinningPhotoIdRef.current = pinningPhotoId;
    if (mapRef.current) {
      mapRef.current.getCanvas().style.cursor = pinningPhotoId ? "crosshair" : "";
    }
  }, [pinningPhotoId]);

  // Pointer drag ref (move)
  const dragRef = useRef<{
    kind: "photo" | "item";
    id: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    moved: boolean;
    groupOrigins?: { kind: "photo" | "item"; id: string; origX: number; origY: number }[];
  } | null>(null);

  // Unified GoodNotes + Photoshop Studio controls
  const [activeTool, setActiveTool] = useState<StudioTool>("select");
  const [spacePressed, setSpacePressed] = useState<boolean>(false);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showRightPanel, setShowRightPanel] = useState<boolean>(true);
  const [doodlesHidden, setDoodlesHidden] = useState<boolean>(false);
  const [smartGuides, setSmartGuides] = useState<boolean>(true);
  const [guideLines, setGuideLines] = useState<{ x?: number; y?: number }>({});
  const [multiSelectedKeys, setMultiSelectedKeys] = useState<string[]>([]);
  const [marqueeRect, setMarqueeRect] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);
  const [canvasZoom, setCanvasZoom] = useState<number>(1);
  const [snapToGrid, setSnapToGrid] = useState<boolean>(false);
  const [stylePanelPhotoId, setStylePanelPhotoId] = useState<string | null>(null);

  const panRef = useRef<{
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const marqueeRef = useRef<{
    startX: number;
    startY: number;
  } | null>(null);

  const erasingRef = useRef<boolean>(false);

  const selectStudioTool = (tool: StudioTool) => {
    setActiveTool(tool);
    setDrawMode(tool === "draw");
    if (tool !== "select") {
      setMultiSelectedKeys([]);
    }
    if (tool === "draw" || tool === "erase") {
      setSelectedKey(null);
      setStylePanelPhotoId(null);
      setOpenPopover(null);
    }
  };
  const [undoStack, setUndoStack] = useState<
    { photos: PhotoRecord[]; canvasItems: CanvasItem[] }[]
  >([]);

  const pushUndoSnapshot = () => {
    setUndoStack((prev) => [
      ...prev.slice(-19),
      { photos: photos.map((p) => ({ ...p })), canvasItems: canvasItems.map((c) => ({ ...c })) },
    ]);
  };

  const handleUndoCanvas = () => {
    if (undoStack.length === 0) return;
    const last = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setPhotos(last.photos);
    setCanvasItems(last.canvasItems);
    persistTrip({ canvasItems: last.canvasItems });
    showToast("Đã hoàn tác thao tác vừa rồi");
  };

  // Pointer resize ref (drag bottom-right corner handle for photos, notes, AND stickers!)
  const resizeRef = useRef<{
    kind: "photo" | "note" | "sticker";
    id: string;
    isImage: boolean;
    startClientX: number;
    origWidth: number;
    origScale: number;
    moved: boolean;
  } | null>(null);

  // Pointer rotate ref (drag bottom rotate handle for live 360° free rotation!)
  const rotateRef = useRef<{
    kind: "photo" | "item";
    id: string;
    centerX: number;
    centerY: number;
    startAngle: number;
    origRotation: number;
    moved: boolean;
  } | null>(null);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2600);
  };

  const darkCanvas = isHexDark(paperColor);
  const dateShort = useMemo(
    () => formatDateRangeShort(trip.startDate, trip.endDate),
    [trip.startDate, trip.endDate]
  );

  const gpsPhotos = useMemo(
    () => photos.filter((p) => p.lat !== null && p.lng !== null),
    [photos]
  );

  const doodleStrokes = useMemo(
    () => canvasItems.filter((c) => c.type === "doodle"),
    [canvasItems]
  );

  const nonDoodleItems = useMemo(
    () => canvasItems.filter((c) => c.type !== "doodle" && c.type !== "photo-meta"),
    [canvasItems]
  );

  const photoMetaMap = useMemo(() => {
    const map = new Map<string, CanvasItem>();
    for (const item of canvasItems) {
      if (item.type === "photo-meta" && item.photoId) {
        map.set(item.photoId, item);
      }
    }
    return map;
  }, [canvasItems]);

  const getPhotoMeta = (photoId: string) => photoMetaMap.get(photoId);

  const upsertPhotoMeta = (
    photoId: string,
    patch: Partial<CanvasItem>,
    persist = true
  ) => {
    setCanvasItems((prev) => {
      const idx = prev.findIndex(
        (c) => c.type === "photo-meta" && c.photoId === photoId
      );
      let next: CanvasItem[];
      if (idx >= 0) {
        next = prev.map((c, i) => (i === idx ? { ...c, ...patch } : c));
      } else {
        next = [
          ...prev,
          {
            id: `pmeta_${photoId}`,
            type: "photo-meta",
            photoId,
            x: 0,
            y: 0,
            rotation: 0,
            zIndex: 0,
            width: 300,
            filmOverlay: "none",
            aspectRatio: "auto",
            ...patch,
          },
        ];
      }
      if (persist) persistTrip({ canvasItems: next });
      return next;
    });
  };

  const pinningPhoto = useMemo(
    () => photos.find((p) => p.id === pinningPhotoId) || null,
    [photos, pinningPhotoId]
  );

  const maxZ = useMemo(() => {
    const pz = photos.reduce((m, p) => Math.max(m, p.zIndex || 1), 1);
    const cz = nonDoodleItems.reduce((m, c) => Math.max(m, c.zIndex || 1), 1);
    return Math.max(pz, cz);
  }, [photos, nonDoodleItems]);

  const stageHeight = useMemo(() => {
    const maxPhotoY = photos.reduce((m, p) => Math.max(m, (p.posY || 0) + 420), 860);
    const maxItemY = nonDoodleItems.reduce((m, c) => Math.max(m, c.y + 260), 860);
    return Math.max(880, maxPhotoY, maxItemY);
  }, [photos, nonDoodleItems]);

  // Persist trip settings/items (supports owner metadata + Co-op canvasItems, surfaces HTTP errors when throwOnError=true)
  const persistTrip = async (patch: Record<string, unknown>, throwOnError = false) => {
    const isCanvasOnly =
      Object.keys(patch).length === 1 && Object.prototype.hasOwnProperty.call(patch, "canvasItems");
    if (!isOwner && !isCanvasOnly) return;
    try {
      const res = await fetch(`/api/trips/${trip.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok && throwOnError) {
        throw new Error(`Persist trip failed (${res.status})`);
      }
    } catch (err) {
      if (throwOnError) throw err;
    }
  };

  const persistPhoto = async (photoId: string, patch: Record<string, unknown>) => {
    if (!isOwner) return null;
    try {
      const res = await fetch(`/api/photos/${photoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (res.ok) return await res.json();
    } catch {
      // ignore
    }
    return null;
  };

  // Pin or update GPS coordinates of a photo
  const pinPhotoCoordinates = async (
    photoId: string,
    lat: number,
    lng: number,
    provinceName?: string
  ) => {
    const roundedLat = Math.round(lat * 100000) / 100000;
    const roundedLng = Math.round(lng * 100000) / 100000;

    setPhotos((prev) =>
      prev.map((p) =>
        p.id === photoId
          ? {
              ...p,
              lat: roundedLat,
              lng: roundedLng,
              provinceName: provinceName || p.provinceName,
            }
          : p
      )
    );
    setActivePhotoId(photoId);
    setPinningPhotoId(null);

    const payload: Record<string, unknown> = { lat: roundedLat, lng: roundedLng };
    if (provinceName) payload.provinceName = provinceName;

    const data = await persistPhoto(photoId, payload);
    if (data && typeof data.totalDistanceKm === "number") {
      setTotalDistanceKm(data.totalDistanceKm);
    }
    showToast(
      `Đã ghim GPS (${roundedLat.toFixed(4)}°N, ${roundedLng.toFixed(4)}°E)`
    );
  };

  const pinPhotoCoordinatesRef = useRef(pinPhotoCoordinates);
  pinPhotoCoordinatesRef.current = pinPhotoCoordinates;

  // Search places via OpenStreetMap Nominatim
  const handleSearchPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!placeQuery.trim()) return;
    setSearchingPlace(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=4&accept-language=vi&q=${encodeURIComponent(
          placeQuery.trim()
        )}`
      );
      if (res.ok) {
        const data: NominatimResult[] = await res.json();
        setPlaceResults(data);
        if (data.length === 0) showToast("Không tìm thấy địa điểm này");
      }
    } catch {
      showToast("Không thể tìm địa điểm lúc này");
    } finally {
      setSearchingPlace(false);
    }
  };

  // Studio Keyboard Shortcuts: V (Select), H (Hand), B (Brush), E (Eraser), T (Text), Space (Pan), Ctrl+Z (Undo)
  useEffect(() => {
    if (!isOwner || viewMode !== "freeform") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
        if (undoStack.length > 0) {
          e.preventDefault();
          handleUndoCanvas();
        }
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        setSpacePressed(true);
        return;
      }

      if (!e.metaKey && !e.ctrlKey && !e.altKey) {
        const k = e.key.toLowerCase();
        if (k === "v") selectStudioTool("select");
        else if (k === "h") selectStudioTool("hand");
        else if (k === "b") selectStudioTool("draw");
        else if (k === "e") selectStudioTool("erase");
        else if (k === "t") selectStudioTool("text");
        else if (k === "escape") {
          setSelectedKey(null);
          setMultiSelectedKeys([]);
          setStylePanelPhotoId(null);
          selectStudioTool("select");
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") setSpacePressed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [isOwner, viewMode, undoStack]);

  // Global pointer listeners for freeform drag-and-drop, corner resize, AND live 360° rotate
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      // 1. Check live free rotation first
      const rot = rotateRef.current;
      if (rot) {
        const currentAngle =
          (Math.atan2(e.clientY - rot.centerY, e.clientX - rot.centerX) * 180) /
          Math.PI;
        let nextDeg = Math.round(rot.origRotation + (currentAngle - rot.startAngle));
        // Gentle snap near 0° so straightening is effortless
        if (Math.abs(nextDeg) <= 3) nextDeg = 0;
        rot.moved = true;
        if (rot.kind === "photo") {
          setPhotos((prev) =>
            prev.map((p) => (p.id === rot.id ? { ...p, rotation: nextDeg } : p))
          );
        } else {
          setCanvasItems((prev) =>
            prev.map((item) =>
              item.id === rot.id ? { ...item, rotation: nextDeg } : item
            )
          );
        }
        return;
      }

      // 2. Check corner resize (Photo / Note / Sticker)
      const r = resizeRef.current;
      if (r) {
        const dx = (e.clientX - r.startClientX) / canvasZoom;
        if (Math.abs(dx) > 2) r.moved = true;
        if (r.kind === "photo") {
          const nextW = Math.max(170, Math.min(580, Math.round(r.origWidth + dx)));
          upsertPhotoMeta(r.id, { width: nextW }, false);
        } else if (r.kind === "note") {
          const nextW = Math.max(180, Math.min(460, Math.round(r.origWidth + dx)));
          setCanvasItems((prev) =>
            prev.map((item) => (item.id === r.id ? { ...item, width: nextW } : item))
          );
        } else if (r.isImage) {
          const nextW = Math.max(56, Math.min(480, Math.round(r.origWidth + dx)));
          setCanvasItems((prev) =>
            prev.map((item) => (item.id === r.id ? { ...item, width: nextW } : item))
          );
        } else {
          const nextScale = Math.max(
            0.55,
            Math.min(2.4, Math.round((r.origScale + dx / 110) * 100) / 100)
          );
          setCanvasItems((prev) =>
            prev.map((item) =>
              item.id === r.id ? { ...item, scale: nextScale } : item
            )
          );
        }
        return;
      }

      // 2.5 Check Infinite Canvas Pan
      const pan = panRef.current;
      if (pan) {
        setPanOffset({
          x: Math.round(pan.origX + (e.clientX - pan.startClientX)),
          y: Math.round(pan.origY + (e.clientY - pan.startClientY)),
        });
        return;
      }

      // 2.6 Check Marquee Multi-Select box
      const mq = marqueeRef.current;
      if (mq && stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        const curX = (e.clientX - rect.left) / canvasZoom;
        const curY = (e.clientY - rect.top) / canvasZoom;
        setMarqueeRect({
          x: Math.min(mq.startX, curX),
          y: Math.min(mq.startY, curY),
          w: Math.abs(curX - mq.startX),
          h: Math.abs(curY - mq.startY),
        });
        return;
      }

      // 3. Otherwise check drag-move (single or multi-select group + Smart Alignment Guides)
      const d = dragRef.current;
      if (!d) return;
      const dx = (e.clientX - d.startClientX) / canvasZoom;
      const dy = (e.clientY - d.startClientY) / canvasZoom;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) d.moved = true;

      if (d.groupOrigins && d.groupOrigins.length > 1) {
        const photoMap = new Map<string, { x: number; y: number }>();
        const itemMap = new Map<string, { x: number; y: number }>();
        for (const g of d.groupOrigins) {
          const gx = Math.max(0, Math.round(g.origX + dx));
          const gy = Math.max(0, Math.round(g.origY + dy));
          if (g.kind === "photo") photoMap.set(g.id, { x: gx, y: gy });
          else itemMap.set(g.id, { x: gx, y: gy });
        }
        if (photoMap.size > 0) {
          setPhotos((prev) =>
            prev.map((p) => {
              const pos = photoMap.get(p.id);
              return pos ? { ...p, posX: pos.x, posY: pos.y } : p;
            })
          );
        }
        if (itemMap.size > 0) {
          setCanvasItems((prev) =>
            prev.map((item) => {
              const pos = itemMap.get(item.id);
              return pos ? { ...item, x: pos.x, y: pos.y } : item;
            })
          );
        }
        return;
      }

      let nextX = Math.max(0, Math.round(d.origX + dx));
      let nextY = Math.max(0, Math.round(d.origY + dy));
      if (snapToGrid) {
        nextX = Math.round(nextX / 20) * 20;
        nextY = Math.round(nextY / 20) * 20;
      }

      // Smart Alignment Guides (snap within 6px to sibling X or Y edges)
      if (smartGuides && !snapToGrid) {
        let snapX: number | undefined;
        let snapY: number | undefined;
        const targets: { x: number; y: number }[] = [];
        photos.forEach((p) => {
          if (!(d.kind === "photo" && p.id === d.id)) {
            targets.push({ x: p.posX ?? 20, y: p.posY ?? 20 });
          }
        });
        nonDoodleItems.forEach((c) => {
          if (!(d.kind === "item" && c.id === d.id)) {
            targets.push({ x: c.x, y: c.y });
          }
        });
        for (const t of targets) {
          if (snapX === undefined && Math.abs(nextX - t.x) <= 6) {
            nextX = t.x;
            snapX = t.x;
          }
          if (snapY === undefined && Math.abs(nextY - t.y) <= 6) {
            nextY = t.y;
            snapY = t.y;
          }
        }
        setGuideLines({ x: snapX, y: snapY });
      }

      if (d.kind === "photo") {
        setPhotos((prev) =>
          prev.map((p) => (p.id === d.id ? { ...p, posX: nextX, posY: nextY } : p))
        );
      } else {
        setCanvasItems((prev) =>
          prev.map((item) =>
            item.id === d.id ? { ...item, x: nextX, y: nextY } : item
          )
        );
      }
    };

    const onPointerUp = () => {
      const rot = rotateRef.current;
      if (rot) {
        rotateRef.current = null;
        if (rot.moved) {
          if (rot.kind === "photo") {
            setPhotos((current) => {
              const target = current.find((p) => p.id === rot.id);
              if (target) persistPhoto(target.id, { rotation: target.rotation });
              return current;
            });
          } else {
            setCanvasItems((current) => {
              persistTrip({ canvasItems: current });
              return current;
            });
          }
        }
        return;
      }

      const r = resizeRef.current;
      if (r) {
        resizeRef.current = null;
        if (r.moved) {
          setCanvasItems((current) => {
            persistTrip({ canvasItems: current });
            return current;
          });
        }
        return;
      }

      if (panRef.current) {
        panRef.current = null;
        return;
      }

      if (marqueeRef.current) {
        marqueeRef.current = null;
        setMarqueeRect((rect) => {
          if (rect && (rect.w > 12 || rect.h > 12)) {
            const hits: string[] = [];
            photos.forEach((p) => {
              const px = p.posX ?? 20;
              const py = p.posY ?? 20;
              const pw = getPhotoMeta(p.id)?.width || 300;
              const ph = 300;
              if (px < rect.x + rect.w && px + pw > rect.x && py < rect.y + rect.h && py + ph > rect.y) {
                hits.push(`photo:${p.id}`);
              }
            });
            nonDoodleItems.forEach((c) => {
              const cw = c.width || 160;
              const ch = 120;
              if (c.x < rect.x + rect.w && c.x + cw > rect.x && c.y < rect.y + rect.h && c.y + ch > rect.y) {
                hits.push(`item:${c.id}`);
              }
            });
            if (hits.length === 1) {
              setSelectedKey(hits[0]);
              setMultiSelectedKeys([]);
            } else if (hits.length > 1) {
              setSelectedKey(null);
              setMultiSelectedKeys(hits);
            }
          }
          return null;
        });
        return;
      }

      setGuideLines({});
      const d = dragRef.current;
      if (!d) return;
      dragRef.current = null;
      if (!d.moved) return;

      if (d.groupOrigins && d.groupOrigins.length > 1) {
        setPhotos((current) => {
          for (const g of d.groupOrigins || []) {
            if (g.kind === "photo") {
              const target = current.find((p) => p.id === g.id);
              if (target) persistPhoto(target.id, { posX: target.posX, posY: target.posY });
            }
          }
          return current;
        });
        setCanvasItems((current) => {
          persistTrip({ canvasItems: current });
          return current;
        });
        return;
      }

      if (d.kind === "photo") {
        setPhotos((current) => {
          const target = current.find((p) => p.id === d.id);
          if (target) {
            persistPhoto(target.id, { posX: target.posX, posY: target.posY });
          }
          return current;
        });
      } else {
        setCanvasItems((current) => {
          persistTrip({ canvasItems: current });
          return current;
        });
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isOwner, trip.id, canvasZoom, snapToGrid, smartGuides, photos, nonDoodleItems]);

  // GoodNotes Eraser helper: delete any doodle stroke touched within 20px
  const eraseDoodlesAt = (x: number, y: number) => {
    setCanvasItems((prev) => {
      const filtered = prev.filter((item) => {
        if (item.type !== "doodle" || !item.points) return true;
        return !item.points.some(([px, py]) => Math.hypot(px - x, py - y) <= 20);
      });
      return filtered.length === prev.length ? prev : filtered;
    });
  };

  // Freehand Doodle & GoodNotes Eraser handlers (Zoom-aware!)
  const handleDrawPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((!drawMode && activeTool !== "erase") || !isOwner || !stageRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / canvasZoom);
    const y = Math.round((e.clientY - rect.top) / canvasZoom);
    if (activeTool === "erase") {
      pushUndoSnapshot();
      erasingRef.current = true;
      eraseDoodlesAt(x, y);
      return;
    }
    setActiveStroke([[x, y]]);
  };

  const handleDrawPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / canvasZoom);
    const y = Math.round((e.clientY - rect.top) / canvasZoom);
    if (activeTool === "erase" && erasingRef.current) {
      eraseDoodlesAt(x, y);
      return;
    }
    if (!activeStroke) return;
    const last = activeStroke[activeStroke.length - 1];
    if (Math.hypot(x - last[0], y - last[1]) >= 4) {
      setActiveStroke((prev) => (prev ? [...prev, [x, y]] : [[x, y]]));
    }
  };

  const handleDrawPointerUp = () => {
    if (erasingRef.current) {
      erasingRef.current = false;
      setCanvasItems((current) => {
        persistTrip({ canvasItems: current });
        return current;
      });
      return;
    }
    if (!activeStroke || activeStroke.length < 2) {
      setActiveStroke(null);
      return;
    }
    const cfg = getStrokeConfig(brushStyle, brushSize);
    const newStroke: CanvasItem = {
      id: `doodle-${Date.now()}`,
      type: "doodle",
      x: 0,
      y: 0,
      rotation: 0,
      zIndex: maxZ + 1,
      points: activeStroke,
      color: brushColor,
      strokeWidth: cfg.width,
      strokeOpacity: cfg.opacity,
      brushStyle,
    };
    const next = [...canvasItems, newStroke];
    setCanvasItems(next);
    setActiveStroke(null);
    persistTrip({ canvasItems: next });
  };

  const undoLastDoodle = () => {
    const lastIdx = [...canvasItems]
      .reverse()
      .findIndex((c) => c.type === "doodle");
    if (lastIdx === -1) return;
    const realIdx = canvasItems.length - 1 - lastIdx;
    const next = canvasItems.filter((_, i) => i !== realIdx);
    setCanvasItems(next);
    persistTrip({ canvasItems: next });
    showToast("Đã hoàn tác nét vẽ vừa rồi");
  };

  const clearAllDoodles = () => {
    const next = canvasItems.filter((c) => c.type !== "doodle");
    setCanvasItems(next);
    persistTrip({ canvasItems: next });
    showToast("Đã xóa toàn bộ nét vẽ doodle");
  };

  // Initialize MapLibre GL map when viewMode === "map"
  useEffect(() => {
    if (viewMode !== "map" || !mapContainerRef.current) return;

    const initialCenter: [number, number] =
      pendingFlyRef.current ||
      (gpsPhotos.length > 0
        ? [gpsPhotos[0].lng!, gpsPhotos[0].lat!]
        : [108.45, 11.94]);

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: initialCenter,
      zoom: pendingFlyRef.current ? 14 : gpsPhotos.length > 0 ? 11.5 : 5.5,
    });

    map.on("load", () => {
      if (pinningPhotoIdRef.current) {
        map.getCanvas().style.cursor = "crosshair";
      }

      if (gpsPhotos.length > 1) {
        map.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates: gpsPhotos.map((p) => [p.lng!, p.lat!]),
            },
          },
        });

        map.addLayer({
          id: "route-line",
          type: "line",
          source: "route",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": "#C2593F",
            "line-width": 3,
            "line-dasharray": [2.2, 2],
          },
        });
      }

      markersRef.current.clear();
      gpsPhotos.forEach((photo, idx) => {
        const el = document.createElement("button");
        el.type = "button";
        el.title = isOwner
          ? `${photo.caption || `Ảnh #${idx + 1}`} (Kéo để đổi vị trí)`
          : photo.caption || `Ảnh #${idx + 1}`;
        el.className =
          "flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-[#9D3D26] font-mono text-xs font-bold text-white shadow-lg transition-transform hover:scale-110 cursor-pointer";
        el.textContent = String(idx + 1);
        el.onclick = (e) => {
          e.stopPropagation();
          setActivePhotoId(photo.id);
          map.flyTo({
            center: [photo.lng!, photo.lat!],
            zoom: 14,
            speed: 1.2,
            essential: true,
          });
        };

        markersRef.current.set(photo.id, el);
        const marker = new maplibregl.Marker({
          element: el,
          draggable: isOwner,
        })
          .setLngLat([photo.lng!, photo.lat!])
          .addTo(map);

        if (isOwner) {
          marker.on("dragend", () => {
            const lngLat = marker.getLngLat();
            pinPhotoCoordinatesRef.current(photo.id, lngLat.lat, lngLat.lng);
          });
        }
      });

      if (pendingFlyRef.current) {
        map.flyTo({
          center: pendingFlyRef.current,
          zoom: 14,
          speed: 1.25,
          essential: true,
        });
        pendingFlyRef.current = null;
      }
    });

    map.on("click", (e) => {
      const targetId = pinningPhotoIdRef.current;
      if (!targetId || !isOwner) return;
      pinPhotoCoordinatesRef.current(targetId, e.lngLat.lat, e.lngLat.lng);
    });

    mapRef.current = map;
    const t = setTimeout(() => map.resize(), 220);

    return () => {
      clearTimeout(t);
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, [viewMode, gpsPhotos, isOwner]);

  // Highlight active marker
  useEffect(() => {
    markersRef.current.forEach((el, id) => {
      if (id === activePhotoId) {
        el.style.transform = "scale(1.22)";
        el.style.backgroundColor = "#9D3D26";
        el.style.zIndex = "20";
      } else {
        el.style.transform = "scale(1)";
        el.style.backgroundColor = "#4C6544";
        el.style.zIndex = "5";
      }
    });
  }, [activePhotoId]);

  // Actions
  const focusPhotoOnMap = (photo: PhotoRecord) => {
    setActivePhotoId(photo.id);
    if (photo.lat !== null && photo.lng !== null) {
      setPinningPhotoId(null);
      if (viewMode === "map" && mapRef.current) {
        mapRef.current.flyTo({
          center: [photo.lng, photo.lat],
          zoom: 14.5,
          speed: 1.25,
          essential: true,
        });
      } else {
        pendingFlyRef.current = [photo.lng, photo.lat];
        setViewMode("map");
      }
      showToast(`Đã định vị: ${photo.provinceName || photo.caption || "Điểm ảnh"}`);
    } else {
      setViewMode("map");
      if (isOwner) {
        setPinningPhotoId(photo.id);
        showToast("Ảnh chưa có GPS — bấm lên bản đồ để đặt ghim vị trí!");
      } else {
        showToast("Ảnh này chưa có tọa độ GPS");
      }
    }
  };

  const startPinningPhoto = (photo: PhotoRecord) => {
    if (!isOwner) return;
    setActivePhotoId(photo.id);
    setPinningPhotoId(photo.id);
    if (viewMode !== "map") {
      if (photo.lat !== null && photo.lng !== null) {
        pendingFlyRef.current = [photo.lng, photo.lat];
      }
      setViewMode("map");
    }
    showToast("Bấm vào bất kỳ vị trí nào trên bản đồ để ghim ảnh này");
  };

  const updateVisibility = (next: "PRIVATE" | "FRIENDS" | "PUBLIC") => {
    if (!isOwner || visibility === next) return;
    setVisibility(next);
    persistTrip({ visibility: next });
    const labels: Record<string, string> = {
      FRIENDS: "Bạn bè",
      PUBLIC: "Công khai",
      PRIVATE: "Riêng tư",
    };
    showToast(`Quyền riêng tư: ${labels[next]}`);
  };

  useEffect(() => {
    if (viewMode !== "map" || !autoFlyMap || gpsPhotos.length < 2) return;
    let idx = Math.max(0, gpsPhotos.findIndex((p) => p.id === activePhotoId));
    const flyToStop = (i: number) => {
      const stop = gpsPhotos[i];
      if (!stop || stop.lat === null || stop.lng === null) return;
      setActivePhotoId(stop.id);
      mapRef.current?.flyTo({
        center: [stop.lng, stop.lat],
        zoom: 13.8,
        pitch: 44,
        bearing: i % 2 === 0 ? -12 : 12,
        speed: 0.85,
        essential: true,
      });
    };
    flyToStop(idx);
    const timer = window.setInterval(() => {
      idx = (idx + 1) % gpsPhotos.length;
      flyToStop(idx);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [viewMode, autoFlyMap, gpsPhotos]);

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(`Đã sao chép liên kết "${trip.title}"!`);
    } catch {
      showToast("Sao chép đường dẫn trên thanh địa chỉ để chia sẻ!");
    }
  };

  const handleThemeChange = (patch: {
    paperColor?: string;
    paperTexture?: PaperTexture;
    inkColor?: string;
  }) => {
    if (patch.paperColor) setPaperColor(patch.paperColor);
    if (patch.paperTexture) setPaperTexture(patch.paperTexture);
    if (patch.inkColor) setInkColor(patch.inkColor);
    persistTrip(patch);
  };

  // Photo actions
  const setPhotoFrame = (photo: PhotoRecord, nextFrame: PhotoFrame) => {
    pushUndoSnapshot();
    setPhotos((prev) =>
      prev.map((p) => (p.id === photo.id ? { ...p, frameStyle: nextFrame } : p))
    );
    persistPhoto(photo.id, { frameStyle: nextFrame });
    const label = PHOTO_FRAME_LIST.find((f) => f.id === nextFrame)?.label || nextFrame;
    showToast(`Đã đổi sang khung ${label}`);
  };

  const cyclePhotoFrame = (photo: PhotoRecord) => {
    const curr = normalizePhotoFrame(photo.frameStyle);
    const idx = PHOTO_FRAME_LIST.findIndex((f) => f.id === curr);
    const next = PHOTO_FRAME_LIST[(idx + 1) % PHOTO_FRAME_LIST.length].id;
    setPhotoFrame(photo, next);
  };

  const rotatePhoto = (photo: PhotoRecord, delta: number) => {
    pushUndoSnapshot();
    const next = Math.round((photo.rotation + delta) * 10) / 10;
    setPhotos((prev) =>
      prev.map((p) => (p.id === photo.id ? { ...p, rotation: next } : p))
    );
    persistPhoto(photo.id, { rotation: next });
  };

  const bringPhotoToFront = (photo: PhotoRecord) => {
    const nextZ = maxZ + 1;
    setPhotos((prev) =>
      prev.map((p) => (p.id === photo.id ? { ...p, zIndex: nextZ } : p))
    );
    persistPhoto(photo.id, { zIndex: nextZ });
    showToast("Đã đưa lên lớp trên cùng");
  };

  const sendPhotoBackward = (photo: PhotoRecord) => {
    const nextZ = Math.max(1, (photo.zIndex || 2) - 2);
    setPhotos((prev) =>
      prev.map((p) => (p.id === photo.id ? { ...p, zIndex: nextZ } : p))
    );
    persistPhoto(photo.id, { zIndex: nextZ });
    showToast("Đã đẩy xuống lớp sau");
  };

  const duplicateCanvasItem = (item: CanvasItem) => {
    pushUndoSnapshot();
    const copy: CanvasItem = {
      ...item,
      id: `${item.type}-${Date.now()}`,
      x: item.x + 28,
      y: item.y + 28,
      zIndex: maxZ + 1,
      locked: false,
    };
    const next = [...canvasItems, copy];
    setCanvasItems(next);
    setSelectedKey(`item:${copy.id}`);
    persistTrip({ canvasItems: next });
    showToast("Đã nhân bản thẻ");
  };

  const deletePhoto = async (photo: PhotoRecord) => {
    setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
    setSelectedKey(null);
    if (!isOwner) return;
    try {
      const res = await fetch(`/api/photos/${photo.id}`, { method: "DELETE" });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.totalDistanceKm === "number") {
          setTotalDistanceKm(data.totalDistanceKm);
        }
      }
      showToast("Đã xóa ảnh khỏi sổ");
    } catch {
      // ignore
    }
  };

  // CanvasItem (Note / Sticker / Pin) actions
  const addDiaryNote = () => {
    const styles: ("lined" | "butter" | "kraft")[] = ["lined", "butter", "kraft"];
    const newItem: CanvasItem = {
      id: `note-${Date.now()}`,
      type: "note",
      x: 120 + ((nonDoodleItems.length * 45) % 420),
      y: 120 + ((nonDoodleItems.length * 55) % 360),
      rotation: nonDoodleItems.length % 2 === 0 ? 2 : -2.5,
      zIndex: maxZ + 1,
      title: `Nhật ký · #${nonDoodleItems.filter((c) => c.type === "note").length + 1}`,
      content: "“Ghi lại một khoảnh khắc thật đáng nhớ trên hành trình này…”",
      noteStyle: styles[nonDoodleItems.length % styles.length],
    };
    const next = [...canvasItems, newItem];
    setCanvasItems(next);
    setSelectedKey(`item:${newItem.id}`);
    setDrawMode(false);
    setViewMode("freeform");
    persistTrip({ canvasItems: next });
    showToast("Đã dán mảnh nhật ký mới lên bảng giấy");
  };

  const addFreeTextAt = (x: number, y: number) => {
    pushUndoSnapshot();
    const newItem: CanvasItem = {
      id: `text-${Date.now()}`,
      type: "text",
      x: Math.max(16, Math.round(x)),
      y: Math.max(16, Math.round(y)),
      rotation: 0,
      zIndex: maxZ + 1,
      content: "Gõ dòng chữ của bạn...",
      color: darkCanvas ? "#FAF8F5" : inkColor,
      fontFamily: "serif",
      fontSize: "lg",
      textAlign: "left",
      textBg: "none",
      width: 260,
      opacity: 1,
    };
    const next = [...canvasItems, newItem];
    setCanvasItems(next);
    setSelectedKey(`item:${newItem.id}`);
    setEditingId(newItem.id);
    setDraftText("");
    selectStudioTool("select");
    persistTrip({ canvasItems: next });
  };

  const deleteMultiSelected = () => {
    if (multiSelectedKeys.length === 0) return;
    pushUndoSnapshot();
    const itemIds = new Set(
      multiSelectedKeys.filter((k) => k.startsWith("item:")).map((k) => k.slice(5))
    );
    const photoIds = multiSelectedKeys
      .filter((k) => k.startsWith("photo:"))
      .map((k) => k.slice(6));
    if (itemIds.size > 0) {
      const next = canvasItems.filter((c) => !itemIds.has(c.id));
      setCanvasItems(next);
      persistTrip({ canvasItems: next });
    }
    for (const pid of photoIds) {
      const target = photos.find((p) => p.id === pid);
      if (target) deletePhoto(target);
    }
    setMultiSelectedKeys([]);
    showToast("Đã xóa các đối tượng đã chọn");
  };

  const addStickerFromStudio = (payload: NewStickerPayload, toastLabel: string) => {
    const newItem: CanvasItem = {
      ...payload,
      id: `sticker-${Date.now()}`,
      x: 240 + ((nonDoodleItems.length * 48) % 460),
      y: 140 + ((nonDoodleItems.length * 42) % 340),
      rotation: nonDoodleItems.length % 2 === 0 ? -5 : 6,
      zIndex: maxZ + 1,
    };
    const next = [...canvasItems, newItem];
    setCanvasItems(next);
    setSelectedKey(`item:${newItem.id}`);
    setOpenPopover(null);
    setDrawMode(false);
    setViewMode("freeform");
    persistTrip({ canvasItems: next });
    showToast(`Đã dán: ${toastLabel}`);
  };

  const addLocationPin = () => {
    const newItem: CanvasItem = {
      id: `pin-${Date.now()}`,
      type: "pin",
      x: 160 + ((nonDoodleItems.length * 40) % 420),
      y: 180 + ((nonDoodleItems.length * 45) % 320),
      rotation: 1.5,
      zIndex: maxZ + 1,
      title: "Điểm dừng chân mới",
      coordsLabel:
        gpsPhotos[0]?.lat && gpsPhotos[0]?.lng
          ? `${gpsPhotos[0].lat.toFixed(4)}°N · ${gpsPhotos[0].lng.toFixed(4)}°E`
          : "Bấm đúp để sửa địa điểm",
    };
    const next = [...canvasItems, newItem];
    setCanvasItems(next);
    setSelectedKey(`item:${newItem.id}`);
    setDrawMode(false);
    setViewMode("freeform");
    persistTrip({ canvasItems: next });
    showToast("Đã ghim thẻ địa điểm mới");
  };

  const updateCanvasItem = (id: string, patch: Partial<CanvasItem>) => {
    const next = canvasItems.map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    setCanvasItems(next);
    persistTrip({ canvasItems: next });
  };

  const deleteCanvasItem = (id: string) => {
    const next = canvasItems.filter((item) => item.id !== id);
    setCanvasItems(next);
    setSelectedKey(null);
    persistTrip({ canvasItems: next });
    showToast("Đã gỡ thẻ khỏi bảng giấy");
  };

  // Quick upload additional Photos, Animated GIFs, and Short Videos directly onto the trip canvas
  const handleQuickAddPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0 || !isOwner) return;
    setUploadingPhoto(true);
    showToast(`Đang chuẩn bị tải ${files.length} tệp (ảnh / GIF / video)...`);
    try {
      const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
      if (!signRes.ok) throw new Error("Sign failed");
      const sign = await signRes.json();

      const uploaded = [];
      for (let i = 0; i < files.length; i++) {
        const rawFile = files[i];
        const processed = await processPhotoBeforeUpload(rawFile);
        const ext =
          processed.mediaKind === "video"
            ? rawFile.name.split(".").pop() || "mp4"
            : processed.mediaKind === "gif"
              ? "gif"
              : "webp";
        const formData = new FormData();
        formData.append("file", processed.uploadFile, `media_${Date.now()}_${i}.${ext}`);
        formData.append("api_key", sign.apiKey);
        formData.append("timestamp", String(sign.timestamp));
        formData.append("folder", sign.folder);
        formData.append("signature", sign.signature);

        const endpoint = processed.resourceType === "video" ? "video" : "image";
        const cloudRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sign.cloudName}/${endpoint}/upload`,
          { method: "POST", body: formData }
        );
        if (!cloudRes.ok) throw new Error("Cloudinary upload failed");
        const cloudData = await cloudRes.json();
        uploaded.push({
          imageUrl: cloudData.secure_url,
          publicId: cloudData.public_id,
          blurhash: processed.blurhash,
          lat: processed.lat,
          lng: processed.lng,
          takenAt: processed.takenAt,
          frameStyle: processed.mediaKind === "video" ? "FILM" : "POLAROID",
        });
      }

      const saveRes = await fetch(`/api/trips/${trip.id}/photos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photos: uploaded }),
      });
      if (saveRes.ok) {
        showToast("Đã dán ảnh/video mới lên sổ!");
        window.location.reload();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Không thể tải tệp lên. Vui lòng thử lại.";
      showToast(msg);
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Grid days & sorted photos
  const availableDays = useMemo(() => {
    const set = new Set<string>();
    photos.forEach((p) => {
      if (p.takenAt) {
        const d = new Date(p.takenAt);
        set.add(
          `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`
        );
      }
    });
    return Array.from(set);
  }, [photos]);

  const sortedGridPhotos = useMemo(() => {
    const filtered = photos.filter((p) => {
      if (gridDayFilter === "all") return true;
      if (!p.takenAt) return false;
      const d = new Date(p.takenAt);
      const label = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
      return label === gridDayFilter;
    });

    return [...filtered].sort((a, b) => {
      if (gridSort === "time-asc") {
        return (a.takenAt || "").localeCompare(b.takenAt || "");
      }
      if (gridSort === "time-desc") {
        return (b.takenAt || "").localeCompare(a.takenAt || "");
      }
      return (a.provinceName || a.caption || "").localeCompare(
        b.provinceName || b.caption || "",
        "vi"
      );
    });
  }, [photos, gridSort, gridDayFilter]);

  const activeMapPhoto =
    photos.find((p) => p.id === activePhotoId) || gpsPhotos[0] || photos[0] || null;

  const visInfo =
    visibility === "PUBLIC"
      ? { label: "Công khai", icon: Globe, color: "text-[#355B9F]" }
      : visibility === "FRIENDS"
        ? { label: "Bạn bè", icon: Users, color: "text-[#4C6544]" }
        : { label: "Riêng tư", icon: Lock, color: "text-[#56423D]" };
  const VisIcon = visInfo.icon;

  const activeBrushCfg = getStrokeConfig(brushStyle, brushSize);

  return (
    <div className={viewMode === "freeform" || viewMode === "wrapbook" ? "flex h-screen flex-col overflow-hidden" : "flex min-h-screen flex-col"}>
      {/* ========================================================= */}
      {/* 1. STICKY TOP NAVIGATION BAR                              */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-[650] w-full border-b border-[#DDC0BA]/60 bg-white/90 backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between gap-2 px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Link href="/" className="group inline-flex shrink-0 items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#A9472F] text-white shadow-sm">
                <Compass className="h-4 w-4" />
              </span>
              <span className="hidden font-headline text-[18px] font-bold tracking-tight text-[#1B1C1A] sm:inline">
                WanderLog
              </span>
            </Link>
            <span className="hidden text-[#EAE2D9] sm:inline">/</span>
            <Link
              href="/?view=wrapbooks"
              className="hidden shrink-0 rounded-lg px-2 py-1 text-[12.5px] font-medium text-[#65463B] transition hover:bg-[#FAF8F5] hover:text-[#A9472F] sm:inline-flex"
            >
              Tủ sổ
            </Link>
            <span className="hidden text-[#EAE2D9] md:inline">/</span>
            <div className="hidden min-w-0 items-center gap-1.5 md:flex">
              <span className="truncate font-headline text-[15px] font-semibold italic text-[#1B1C1A]">
                {trip.title}
              </span>
              <span className="hidden items-center rounded-full bg-[#FAF8F5] border border-[#EAE2D9] px-2 py-0.5 font-mono-meta text-[11px] text-[#65463B] lg:inline-flex">
                {dateShort}
              </span>
            </div>
          </div>

          {/* 3 CLEAR PRIMARY TABS: HÀNH TRÌNH · SỔ TAY · BẢN ĐỒ */}
          <div
            role="tablist"
            aria-label="Chế độ xem nhật ký"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DDC0BA]/70 bg-[#EFEEEB] p-1"
          >
            {(
              [
                { id: "wrapbook", label: "Sổ tay", icon: BookOpen },
                { id: "map", label: "Bản đồ", icon: MapIcon },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active =
                tab.id === "wrapbook"
                  ? viewMode === "wrapbook" || viewMode === "freeform"
                  : viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setAutoFlyMap(false);
                    setViewMode(tab.id);
                    setOpenPopover(null);
                    setDrawMode(false);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium transition-colors sm:px-3.5 cursor-pointer ${
                    active
                      ? "bg-white text-[#9D3D26] shadow-sm"
                      : "text-[#56423D] hover:text-[#1B1C1A]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* UNIFIED RIGHT ACTIONS: CHỈNH SỬA SỔ + CHIA SẺ & XUẤT + PROFILE */}
          <div className="flex shrink-0 items-center gap-2">
            {isOwner && (viewMode === "wrapbook" || viewMode === "freeform") && (
              <button
                type="button"
                onClick={() => setIsEditingBook((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition sm:px-3.5 cursor-pointer ${
                  isEditingBook
                    ? "bg-[#1B1C1A] text-white shadow-sm hover:bg-[#30312F]"
                    : "border border-[#EAE2D9] bg-white text-[#1B1C1A] hover:border-[#A9472F] hover:text-[#A9472F]"
                }`}
              >
                {isEditingBook ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Xong · Xem sổ</span>
                  </>
                ) : (
                  <>
                    <PenTool className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Mở Studio chỉnh sửa</span>
                  </>
                )}
              </button>
            )}
            <div ref={shareMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setShareMenuOpen((v) => !v)}
                aria-expanded={shareMenuOpen}
                className="relative inline-flex items-center justify-center gap-1.5 rounded-full bg-[#9D3D26] px-3 py-1.5 text-[12px] font-medium text-white shadow-sm transition hover:bg-[#BD553B] sm:px-3.5 cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Chia sẻ &amp; Xuất</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${shareMenuOpen ? "rotate-180" : ""}`} />
                {pendingFriends > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#EAB308] ring-2 ring-white" />
                )}
              </button>

              {shareMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-[#DDC0BA]/80 bg-white/98 p-2 shadow-[0_20px_50px_-12px_rgba(24,18,14,0.22)] backdrop-blur-xl z-[660]">
                  {/* Quyền riêng tư */}
                  <div className="rounded-xl bg-[#FAF7F2] px-3 py-2.5">
                    <div className="mb-1.5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider text-[#8A726C]">
                      <span>Quyền riêng tư</span>
                      <span className={`inline-flex items-center gap-1 ${visInfo.color}`}>
                        <VisIcon className="h-3 w-3" />
                        {visInfo.label}
                      </span>
                    </div>
                    {isOwner && (
                      <div className="grid grid-cols-3 gap-1">
                        {(
                          [
                            { id: "PRIVATE", label: "Riêng tư", icon: Lock },
                            { id: "FRIENDS", label: "Bạn bè", icon: Users },
                            { id: "PUBLIC", label: "Công khai", icon: Globe },
                          ] as const
                        ).map((opt) => {
                          const OptIcon = opt.icon;
                          const isCur = visibility === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => updateVisibility(opt.id)}
                              className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition cursor-pointer ${
                                isCur
                                  ? "bg-[#1B1C1A] text-white shadow-xs"
                                  : "bg-white text-[#56423D] hover:bg-[#EFEEEB]"
                              }`}
                            >
                              <OptIcon className="h-3 w-3" />
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Chia sẻ */}
                  <div className="mt-1.5 space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShareMenuOpen(false);
                        handleShareLink();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] transition hover:bg-[#FAF7F2] cursor-pointer"
                    >
                      <Copy className="h-4 w-4 text-[#56423D]" />
                      <span>Sao chép liên kết chuyến đi</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShareMenuOpen(false);
                        setEnvelopeShareOpen(true);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] transition hover:bg-[#FAF7F2] cursor-pointer"
                    >
                      <Mail className="h-4 w-4 text-[#9D3D26]" />
                      <div>
                        <div>Gửi Phong bì Niêm phong Sáp</div>
                        <div className="text-[10.5px] font-normal text-[#8A726C]">
                          Kèm lời nhắn bí mật mở dấu sáp đỏ
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Xuất & Sáng tạo */}
                  <div className="my-1.5 h-px bg-[#EFE6DC]" />
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setShareMenuOpen(false);
                        setWrappedOpen(true);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] transition hover:bg-[#FAF7F2] cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-[#9D3D26]" />
                      <div>
                        <div>Phim hành trình &amp; Story 9:16</div>
                        <div className="text-[10.5px] font-normal text-[#8A726C]">
                          Trip Wrapped có nhạc nền &amp; xuất PNG
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShareMenuOpen(false);
                        setCoverMakerOpen(true);
                      }}
                      disabled={photos.length === 0}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] transition hover:bg-[#FAF7F2] disabled:opacity-45 cursor-pointer"
                    >
                      <Newspaper className="h-4 w-4 text-[#355B9F]" />
                      <div>
                        <div>Tạo Bìa Tạp chí / Poster Phim</div>
                        <div className="text-[10.5px] font-normal text-[#8A726C]">
                          Kinfolk, Vogue, Nat Geo, A24 nét cao
                        </div>
                      </div>
                    </button>

                    {currentUser && (
                      <button
                        type="button"
                        onClick={() => {
                          setShareMenuOpen(false);
                          setFriendsOpen(true);
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#1B1C1A] transition hover:bg-[#FAF7F2] cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <UserPlus className="h-4 w-4 text-[#4C6544]" />
                          <span>Danh sách bạn bè</span>
                        </span>
                        {pendingFriends > 0 && (
                          <span className="rounded-full bg-[#9D3D26] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {pendingFriends}
                          </span>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {currentUser && (
              <Link
                href="/profile"
                title="Mở trang cá nhân"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDC0BA]/70 bg-[#F5F3F0] py-1 pl-1 pr-1 transition hover:border-[#9D3D26] hover:bg-[#EFEEEB] xl:pr-2.5"
              >
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={`@${currentUser.username}`}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1B1C1A] text-[10px] font-bold text-white">
                    {currentUser.username.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="hidden font-mono-meta text-[11px] text-[#1B1C1A] xl:inline">
                  @{currentUser.username}
                </span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 2. VIEW A: FREEFORM SCRAPBOOK + DOODLE LAYER              */}
      {/* ========================================================= */}
      {(viewMode === "wrapbook" || viewMode === "freeform") && (
        <main className="relative flex-1 min-h-0 w-full overflow-hidden">
          <OpenScrapbookBoard
            boardViewMode={viewMode === "wrapbook" ? "wrapbook" : "freeform"}
            onSwitchViewMode={(mode) => setViewMode(mode)}
            tripId={trip.id}
            tripTitle={trip.title}
            authorName={trip.authorName}
            totalDistanceKm={totalDistanceKm}
            isOwner={isOwner && isEditingBook}
            canGuestbook={Boolean(currentUser)}
            photos={photos}
            initialRawCanvasItems={trip.rawCanvasItems ?? trip.canvasItems}
            paperColor={paperColor}
            paperTexture={paperTexture}
            onChangePaperColor={(hex) => {
              setPaperColor(hex);
              persistTrip({ paperColor: hex });
            }}
            onChangePaperTexture={(tex) => {
              setPaperTexture(tex);
              persistTrip({ paperTexture: tex });
            }}
            onPersistSnapshot={async (payload) => {
              await persistTrip({ canvasItems: payload }, true);
            }}
            onPersistPhoto={async (photoId, patch) => {
              await persistPhoto(photoId, patch);
            }}
            onPinPhotoGps={(photoId) => {
              const target = photos.find((p) => p.id === photoId);
              if (target) startPinningPhoto(target);
            }}
            onPhotoUploaded={() => {
              showToast("Đã thêm ảnh/video lên bàn vẽ 60fps!");
            }}
            onDeleteTripPhoto={async (photoId) => {
              const res = await fetch(`/api/photos/${photoId}`, { method: "DELETE" });
              if (!res.ok) throw new Error("Delete failed");
              const data = await res.json().catch(() => ({}));
              setPhotos((prev) => prev.filter((p) => p.id !== photoId));
              if (typeof data.totalDistanceKm === "number") {
                setTotalDistanceKm(data.totalDistanceKm);
              }
            }}
          />
        </main>
      )}

      {/* ========================================================= */}
      {/* VIEW B: 4 SIGNATURE EXPERIENCES (COSMOS, CEREAL, RETRO, POLARSTEPS) */}
      {/* ========================================================= */}
      {viewMode === "grid" && (
        <div className="flex-1">
          <SignatureExperiencesView
            tripTitle={trip.title}
            tripDescription={trip.description}
            authorName={trip.authorName}
            dateRangeLabel={dateShort}
            totalDistanceKm={trip.totalDistanceKm}
            photos={photos}
            isOwner={isOwner}
            onTriggerUpload={() => quickFileInputRef.current?.click()}
            onUpdateCaption={(photoId, caption) => {
              setPhotos((prev) =>
                prev.map((ph) => (ph.id === photoId ? { ...ph, caption } : ph)),
              );
              persistPhoto(photoId, { caption });
            }}
          />
        </div>
      )}

      {/* ========================================================= */}
      {/* VIEW C: SPLIT-SCREEN INTERACTIVE MAPLIBRE GPS MAP         */}
      {/* ========================================================= */}
      {viewMode === "map" && (
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
          <main className="paper-dots border-b border-[#DDC0BA]/70 bg-[#FAF8F5] px-4 pb-28 pt-6 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-6">
            <div className="mb-6">
              <div className="mb-1 inline-flex items-center gap-2">
                <span className="font-mono-meta text-[11px] uppercase tracking-widest text-[#9D3D26]">
                  Hành trình GPS · {gpsPhotos.length}/{photos.length} ảnh đã ghim
                </span>
                <span className="h-px w-6 bg-[#DDC0BA]" />
                <span className="font-mono-meta text-[11px] text-[#56423D]">
                  {totalDistanceKm} km
                </span>
              </div>
              <h1 className="font-headline text-[28px] font-bold leading-tight text-[#1B1C1A]">
                {trip.title}
              </h1>
              <p className="mt-1 text-[13px] text-[#56423D]">
                {isOwner
                  ? "Bấm “Ghim vị trí” rồi chọn điểm trên bản đồ, hoặc kéo trực tiếp các ghim số để chỉnh tọa độ."
                  : "Nhấn vào thẻ ảnh hoặc ghim tọa độ để bay tới đúng vị trí trên bản đồ."}
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              {photos.map((photo, idx) => {
                const active = activePhotoId === photo.id;
                const isPinning = pinningPhotoId === photo.id;
                const hasGps = photo.lat !== null && photo.lng !== null;

                return (
                  <article
                    key={photo.id}
                    onClick={() => { setAutoFlyMap(false); focusPhotoOnMap(photo); }}
                    className={`scrap-shadow flex cursor-pointer items-center gap-3.5 rounded-[14px] bg-white p-3 transition-colors ${
                      isPinning
                        ? "border-2 border-[#9D3D26] bg-[#FADCD5]/25 ring-2 ring-[#9D3D26]/20"
                        : active
                          ? "border-2 border-[#9D3D26]"
                          : "border border-[#DDC0BA]/70 hover:border-[#9D3D26]"
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={photo.imageUrl}
                        alt={photo.caption || `Ảnh ${idx + 1}`}
                        className="h-20 w-20 rounded-[6px] object-cover"
                      />
                      <span
                        className={`absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full font-mono-meta text-[11px] font-bold text-white shadow-sm ring-2 ring-white ${
                          hasGps ? "bg-[#9D3D26]" : "bg-[#8A726C]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="truncate font-headline text-[17px] font-semibold italic text-[#1B1C1A]">
                          {photo.caption || photo.provinceName || `Chặng ${idx + 1}`}
                        </h2>
                        {photo.takenAt && (
                          <span className="shrink-0 font-mono-meta text-[11px] text-[#56423D]">
                            {new Date(photo.takenAt).toLocaleDateString("vi-VN", {
                              day: "2-digit",
                              month: "2-digit",
                            })}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#DDC0BA] bg-[#F5F3F0] px-2.5 py-0.5 font-mono-meta text-[11px] text-[#1B1C1A]">
                          <MapPin className="h-3 w-3 text-[#9D3D26]" />
                          {hasGps
                            ? `${photo.lat!.toFixed(4)}°N · ${photo.lng!.toFixed(4)}°E`
                            : "Chưa có GPS"}
                        </span>

                        {isOwner && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isPinning) setPinningPhotoId(null);
                              else startPinningPhoto(photo);
                            }}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                              isPinning
                                ? "bg-[#9D3D26] text-white shadow-sm"
                                : "border border-[#9D3D26]/40 bg-[#FADCD5]/40 text-[#9D3D26] hover:bg-[#9D3D26] hover:text-white"
                            }`}
                          >
                            <MapPinPlus className="h-3 w-3" />
                            {isPinning
                              ? "Đang chọn trên map..."
                              : hasGps
                                ? "Đổi vị trí"
                                : "Ghim vị trí"}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </main>

          <section className="flex flex-col bg-[#F5F3F0] p-4 lg:col-span-7 lg:p-6">
            <div className="scrap-shadow-lg sticky top-20 relative h-[540px] flex-1 overflow-hidden rounded-[20px] border border-[#DDC0BA] bg-[#F2F5F0] lg:h-[calc(100vh-110px)]">
              <div ref={mapContainerRef} className="h-full w-full" />

              {gpsPhotos.length >= 2 && (
                <button
                  type="button"
                  onClick={() => setAutoFlyMap((v) => !v)}
                  className={`absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold shadow-lg transition cursor-pointer ${
                    autoFlyMap
                      ? "bg-[#9D3D26] text-white"
                      : "border border-[#DDC0BA] bg-white/95 text-[#1B1C1A] backdrop-blur-md hover:bg-white"
                  }`}
                >
                  {autoFlyMap ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" />
                  )}
                  <span>{autoFlyMap ? "Dừng bay hành trình" : "Bay theo hành trình"}</span>
                </button>
              )}

              <div className="absolute left-4 top-4 z-10 flex w-[calc(100%-80px)] max-w-sm flex-col gap-2">
                {isOwner && (
                  <div className="relative">
                    <form
                      onSubmit={handleSearchPlace}
                      className="flex items-center gap-1.5 rounded-full border border-[#DDC0BA] bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm"
                    >
                      <Search className="h-3.5 w-3.5 shrink-0 text-[#56423D]" />
                      <input
                        type="text"
                        value={placeQuery}
                        onChange={(e) => setPlaceQuery(e.target.value)}
                        placeholder="Tìm địa danh để bay tới & ghim..."
                        className="w-full bg-transparent text-[12px] text-[#1B1C1A] placeholder:text-[#56423D] outline-none"
                      />
                      <button
                        type="submit"
                        disabled={searchingPlace}
                        className="rounded-full bg-[#9D3D26] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#BD553B] disabled:opacity-60 cursor-pointer"
                      >
                        {searchingPlace ? "..." : "Tìm"}
                      </button>
                    </form>

                    {placeResults.length > 0 && (
                      <div className="scrap-shadow-lg mt-1.5 overflow-hidden rounded-[14px] border border-[#DDC0BA] bg-white/95 backdrop-blur-md">
                        {placeResults.map((r) => {
                          const shortName = r.display_name.split(",")[0];
                          return (
                            <div
                              key={r.place_id}
                              className="flex items-center justify-between gap-2 border-b border-[#DDC0BA]/40 px-3 py-2 last:border-b-0 hover:bg-[#FAF8F5]"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  const lat = parseFloat(r.lat);
                                  const lng = parseFloat(r.lon);
                                  mapRef.current?.flyTo({
                                    center: [lng, lat],
                                    zoom: 14.5,
                                    speed: 1.3,
                                  });
                                  setPlaceResults([]);
                                }}
                                className="min-w-0 flex-1 text-left cursor-pointer"
                              >
                                <p className="truncate text-[12px] font-semibold text-[#1B1C1A]">
                                  {shortName}
                                </p>
                                <p className="truncate text-[10px] text-[#56423D]">
                                  {r.display_name}
                                </p>
                              </button>
                              {pinningPhotoId && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const lat = parseFloat(r.lat);
                                    const lng = parseFloat(r.lon);
                                    mapRef.current?.flyTo({
                                      center: [lng, lat],
                                      zoom: 14.5,
                                    });
                                    pinPhotoCoordinates(
                                      pinningPhotoId,
                                      lat,
                                      lng,
                                      shortName
                                    );
                                    setPlaceResults([]);
                                  }}
                                  className="shrink-0 rounded-full bg-[#9D3D26] px-2.5 py-1 text-[10px] font-medium text-white hover:bg-[#BD553B] cursor-pointer"
                                >
                                  Ghim tại đây
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                <div className="pointer-events-none inline-flex self-start items-center gap-2 rounded-full border border-[#DDC0BA] bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm">
                  <Route className="h-3.5 w-3.5 text-[#9D3D26]" />
                  <span className="text-[11px] font-medium text-[#1B1C1A]">
                    Tuyến đường: {gpsPhotos.length} điểm · {totalDistanceKm} km
                  </span>
                </div>
              </div>

              {pinningPhoto && isOwner && (
                <div className="scrap-shadow-lg absolute bottom-24 left-1/2 z-20 flex w-[92%] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-full bg-[#9D3D26] px-4 py-2.5 text-white">
                  <div className="flex min-w-0 items-center gap-2">
                    <Navigation className="h-4 w-4 shrink-0 animate-pulse" />
                    <span className="truncate text-[12px] font-medium">
                      Bấm lên bản đồ để ghim:{" "}
                      <strong>{pinningPhoto.caption || "Ảnh đang chọn"}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPinningPhotoId(null)}
                    className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium hover:bg-white/30 cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              )}

              <div className="absolute right-4 top-4 z-10 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomIn()}
                  aria-label="Phóng to"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDC0BA] bg-white/95 text-[#1B1C1A] shadow-sm hover:bg-[#EFEEEB] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomOut()}
                  aria-label="Thu nhỏ"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDC0BA] bg-white/95 text-[#1B1C1A] shadow-sm hover:bg-[#EFEEEB] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (gpsPhotos.length > 0 && mapRef.current) {
                      mapRef.current.flyTo({
                        center: [gpsPhotos[0].lng!, gpsPhotos[0].lat!],
                        zoom: 11.5,
                      });
                    }
                  }}
                  aria-label="Căn giữa bản đồ"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDC0BA] bg-white/95 text-[#9D3D26] shadow-sm hover:bg-[#EFEEEB] cursor-pointer"
                >
                  <Crosshair className="h-4 w-4" />
                </button>
              </div>

              {activeMapPhoto && (
                <div className="scrap-shadow-lg absolute bottom-4 left-4 right-4 z-10 flex items-center gap-3.5 rounded-[16px] border border-[#DDC0BA] bg-white/95 p-3.5 backdrop-blur-md sm:left-auto sm:w-[350px]">
                  <img
                    src={activeMapPhoto.imageUrl}
                    alt={activeMapPhoto.caption || ""}
                    className="h-14 w-14 shrink-0 rounded-[10px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-headline text-[16px] font-semibold italic text-[#1B1C1A]">
                      {activeMapPhoto.caption ||
                        activeMapPhoto.provinceName ||
                        "Điểm dừng chân"}
                    </p>
                    <p className="mt-0.5 font-mono-meta text-[11px] text-[#9D3D26]">
                      {activeMapPhoto.lat !== null && activeMapPhoto.lng !== null
                        ? `${activeMapPhoto.lat.toFixed(4)}°N · ${activeMapPhoto.lng.toFixed(4)}°E`
                        : "Chưa có tọa độ GPS"}
                    </p>
                  </div>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => startPinningPhoto(activeMapPhoto)}
                      title="Ghim lại vị trí trên bản đồ"
                      className="shrink-0 rounded-full bg-[#FADCD5]/60 p-2 text-[#9D3D26] hover:bg-[#9D3D26] hover:text-white cursor-pointer"
                    >
                      <MapPinPlus className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. FLOATING SCRAPBOOK STUDIO DOCK + POPOVERS (OWNER)      */}
      {/* ========================================================= */}
      {false && isOwner && viewMode === "grid" && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-5 left-1/2 z-50 flex max-w-[95vw] -translate-x-1/2 flex-col items-center gap-3"
        >
          {/* UPGRADED DOODLE PEN STUDIO (5 BRUSHES + 3 SIZES + 11 COLORS + HEX) */}
          {drawMode && (
            <div
              style={{ width: "min(560px, 94vw)" }}
              className="scrap-shadow-lg flex flex-col gap-2.5 rounded-[20px] border border-[#DDC0BA] bg-white/95 p-3 backdrop-blur-md"
            >
              {/* Row 1: 5 Brush Types + Stroke Size */}
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: "pen", label: "Bút bi", icon: PenTool },
                      { id: "marker", label: "Bút lông", icon: Brush },
                      { id: "highlighter", label: "Highlight", icon: Highlighter },
                      { id: "dashed", label: "Nét đứt", icon: MoreHorizontal },
                      { id: "glow", label: "Phấn Neon", icon: Wand2 },
                    ] as const
                  ).map((b) => {
                    const Icon = b.icon;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBrushStyle(b.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                          brushStyle === b.id
                            ? "bg-[#30312F] text-white"
                            : "bg-[#F5F3F0] text-[#56423D] hover:text-[#1B1C1A]"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{b.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Stroke size selector */}
                <div className="flex items-center gap-1 rounded-full bg-[#F5F3F0] p-0.5">
                  {(
                    [
                      { id: "sm", label: "Mảnh" },
                      { id: "md", label: "Vừa" },
                      { id: "lg", label: "Đậm" },
                    ] as const
                  ).map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => setBrushSize(sz.id)}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium cursor-pointer ${
                        brushSize === sz.id
                          ? "bg-white text-[#9D3D26] shadow-xs"
                          : "text-[#56423D]"
                      }`}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 2: 11 Ink Colors + Custom Hex Picker + Undo/Clear/Done */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDC0BA]/40 pt-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {DOODLE_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      title={c.name}
                      onClick={() => setBrushColor(c.hex)}
                      style={{ backgroundColor: c.hex }}
                      className={`h-5 w-5 rounded-full border border-[#DDC0BA] cursor-pointer ${
                        brushColor.toLowerCase() === c.hex.toLowerCase()
                          ? "ring-2 ring-[#9D3D26] ring-offset-2"
                          : ""
                      }`}
                    />
                  ))}
                  <label
                    title="Chọn màu tùy thích"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DDC0BA] bg-[#FAF8F5] px-2 py-0.5"
                  >
                    <input
                      type="color"
                      value={brushColor}
                      onChange={(e) => setBrushColor(e.target.value)}
                      className="h-4 w-4 cursor-pointer rounded-full border-0 bg-transparent p-0"
                    />
                    <span className="font-mono-meta text-[10px] text-[#56423D]">
                      Hex
                    </span>
                  </label>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={undoLastDoodle}
                    title="Hoàn tác nét vừa vẽ"
                    className="rounded-full p-1.5 text-[#56423D] hover:bg-[#F5F3F0] cursor-pointer"
                  >
                    <Undo2 className="h-3.5 w-3.5" />
                  </button>
                  {doodleStrokes.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAllDoodles}
                      title="Xóa hết nét vẽ"
                      className="rounded-full p-1.5 text-[#BA1A1A] hover:bg-[#FFDAD6] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDrawMode(false)}
                    className="rounded-full bg-[#9D3D26] px-3 py-1 text-[11px] font-medium text-white hover:bg-[#BD553B] cursor-pointer"
                  >
                    Xong
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Popover A: Theme & Paper Studio ("Màu & Giấy") */}
          {openPopover === "theme" && (
            <div
              role="dialog"
              aria-label="Tùy chỉnh Màu và Giấy"
              style={{ width: "min(390px, 92vw)" }}
              className="scrap-shadow-lg rounded-[20px] border border-[#DDC0BA] bg-white p-4 text-[#1B1C1A]"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-[#9D3D26]" />
                  <h3 className="text-[15px] font-semibold">Màu &amp; Giấy</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenPopover(null)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#56423D] hover:bg-[#F5F3F0] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-4">
                <p className="mb-2 text-[11px] font-medium text-[#56423D]">
                  Màu nền giấy
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {PAPER_SWATCHES.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      title={sw.name}
                      onClick={() => handleThemeChange({ paperColor: sw.hex })}
                      style={{ backgroundColor: sw.hex }}
                      className={`h-8 w-8 rounded-full shadow-sm cursor-pointer ${
                        paperColor.toLowerCase() === sw.hex.toLowerCase()
                          ? "border-2 border-[#9D3D26] ring-2 ring-[#9D3D26]/30"
                          : "border border-[#DDC0BA]"
                      }`}
                    />
                  ))}
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DDC0BA] bg-[#F5F3F0] py-1 pl-1.5 pr-2.5 hover:bg-[#EFEEEB]">
                    <input
                      type="color"
                      value={paperColor}
                      onChange={(e) =>
                        handleThemeChange({ paperColor: e.target.value })
                      }
                      className="h-5 w-5 cursor-pointer rounded-full border-0 bg-transparent p-0"
                    />
                    <span className="font-mono-meta text-[11px]">Hex</span>
                  </label>
                </div>
              </div>

              <div className="mb-4">
                <p className="mb-2 text-[11px] font-medium text-[#56423D]">
                  Chất liệu giấy
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px" }}>
                  {(
                    [
                      { id: "dots", label: "Chấm bi" },
                      { id: "smooth", label: "Giấy trơn" },
                      { id: "lined", label: "Kẻ ngang" },
                      { id: "kraft", label: "Giấy Kraft" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleThemeChange({ paperTexture: t.id })}
                      className={`rounded-[6px] px-2 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                        paperTexture === t.id
                          ? "bg-[#9D3D26] text-white"
                          : "border border-[#DDC0BA] bg-[#F5F3F0] text-[#1B1C1A]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-medium text-[#56423D]">
                  Màu mực &amp; Điểm nhấn
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {INK_SWATCHES.map((ink) => (
                    <button
                      key={ink.hex}
                      type="button"
                      title={ink.name}
                      onClick={() => handleThemeChange({ inkColor: ink.hex })}
                      style={{ backgroundColor: ink.hex }}
                      className={`h-7 w-7 rounded-full cursor-pointer ${
                        inkColor.toLowerCase() === ink.hex.toLowerCase()
                          ? "ring-2 ring-[#9D3D26] ring-offset-2"
                          : ""
                      }`}
                    />
                  ))}
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DDC0BA] bg-[#F5F3F0] px-2 py-0.5">
                    <input
                      type="color"
                      value={inkColor}
                      onChange={(e) =>
                        handleThemeChange({ inkColor: e.target.value })
                      }
                      className="h-4 w-4 cursor-pointer rounded-full border-0 bg-transparent p-0"
                    />
                    <span className="font-mono-meta text-[11px]">Mực</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Popover B: Upgraded 5-Tab Sticker Studio */}
          {openPopover === "sticker" && (
            <StickerStudioPopover
              onAddSticker={addStickerFromStudio}
              onClose={() => setOpenPopover(null)}
            />
          )}

          {/* Floating Pill Studio Dock */}
          <nav
            aria-label="Thanh công cụ sáng tạo"
            className="scrap-shadow-lg inline-flex items-center gap-1 rounded-full border border-[#DDC0BA] bg-white/95 p-1.5 backdrop-blur-md sm:gap-1.5"
          >
            <input
              ref={quickFileInputRef}
              type="file"
              multiple
              accept="image/*,video/mp4,video/webm,video/quicktime"
              onChange={(e) => {
                handleQuickAddPhotos(e.target.files);
                e.target.value = "";
              }}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingPhoto}
              onClick={() => quickFileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#9D3D26] px-3 py-2 text-[13px] font-medium text-white shadow-sm transition hover:bg-[#BD553B] disabled:opacity-60 sm:px-3.5 cursor-pointer"
            >
              {uploadingPhoto ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImagePlus className="h-4 w-4" />
              )}
              <span>+ Ảnh / Video</span>
            </button>

            <button
              type="button"
              onClick={addDiaryNote}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium text-[#1B1C1A] transition hover:bg-[#F5F3F0] cursor-pointer"
            >
              <StickyNote className="h-4 w-4 text-[#9D3D26]" />
              <span className="hidden sm:inline">Nhật ký</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDrawMode(false);
                setOpenPopover(openPopover === "sticker" ? null : "sticker");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                openPopover === "sticker"
                  ? "bg-[#EFEEEB] text-[#9D3D26]"
                  : "text-[#1B1C1A] hover:bg-[#F5F3F0]"
              }`}
            >
              <Sticker className="h-4 w-4 text-[#4C6544]" />
              <span>Sticker</span>
            </button>

            {viewMode === "freeform" && (
              <button
                type="button"
                onClick={() => {
                  setOpenPopover(null);
                  setSelectedKey(null);
                  setDrawMode((d) => !d);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                  drawMode
                    ? "bg-[#30312F] text-white"
                    : "text-[#1B1C1A] hover:bg-[#F5F3F0]"
                }`}
              >
                <PenTool className="h-4 w-4 text-[#9D3D26]" />
                <span className="hidden sm:inline">Vẽ nét</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setDrawMode(false);
                setOpenPopover(openPopover === "theme" ? null : "theme");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium transition cursor-pointer ${
                openPopover === "theme"
                  ? "bg-[#EFEEEB] text-[#9D3D26]"
                  : "text-[#1B1C1A] hover:bg-[#F5F3F0]"
              }`}
            >
              <Palette className="h-4 w-4 text-[#355B9F]" />
              <span className="hidden md:inline">Màu &amp; Giấy</span>
            </button>

            <button
              type="button"
              onClick={addLocationPin}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-medium text-[#1B1C1A] transition hover:bg-[#F5F3F0] cursor-pointer"
            >
              <MapPinPlus className="h-4 w-4 text-[#9D3D26]" />
              <span className="hidden lg:inline">Ghim</span>
            </button>
          </nav>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed left-1/2 top-16 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#30312F] px-4 py-2 text-[11px] font-medium text-[#F2F0ED] shadow-lg"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FFB4A2]" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Drawers & Modals */}
      {currentUser && (
        <FriendsDrawer
          open={friendsOpen}
          onClose={() => setFriendsOpen(false)}
          currentUsername={currentUser.username}
          onPendingChange={setPendingFriends}
        />
      )}

      {postcardOpen && (
        <div
          className="fixed inset-0 z-[700] flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => setPostcardOpen(false)}
        >
          <div
            className="w-full max-w-[640px] overflow-hidden rounded-3xl border border-[#DFCBB5] bg-[#FAF5EB] text-[#1C1B1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="h-2.5 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #9D3D26 0 14px, transparent 14px 22px, #355B9F 22px 36px, transparent 36px 44px)",
              }}
            />
            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
              <div className="sm:col-span-6 space-y-2">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border-4 border-white bg-[#EAE2D9] shadow-md">
                  {photos[0] ? (
                    <img
                      src={photos[0].imageUrl}
                      alt={trip.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[12px] text-[#8A726C]">
                      {trip.title}
                    </div>
                  )}
                </div>
                <div className="font-mono-meta text-[10px] uppercase tracking-wider text-[#8A726C]">
                  {trip.title} · {totalDistanceKm} km · {photos.length} ảnh
                </div>
              </div>
              <div className="sm:col-span-6 flex flex-col justify-between border-t border-dashed border-[#D7C4B8] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-mono-meta text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#9D3D26]">
                        AIRMAIL POSTCARD
                      </div>
                      <h3 className="font-headline text-[20px] font-bold italic">
                        {trip.title}
                      </h3>
                    </div>
                    <div className="flex h-12 w-12 rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#9D3D26]/65 text-[#9D3D26]">
                      <span className="font-mono-meta text-[6.5px] font-bold">VIETNAM</span>
                      <span className="font-headline text-[10px] font-bold italic">Post</span>
                    </div>
                  </div>
                  <textarea
                    rows={4}
                    value={postcardMsg}
                    onChange={(e) => setPostcardMsg(e.target.value)}
                    className="w-full resize-none rounded-xl border border-[#E5DBD0] bg-white/80 p-2.5 font-headline text-[13px] italic leading-relaxed outline-none focus:border-[#9D3D26]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-mono-meta text-[10.5px] text-[#7A665C]">
                    Từ: {trip.authorName}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const url = `${window.location.origin}/trips/${trip.slug}`;
                      navigator.clipboard?.writeText(`${postcardMsg}\n${url}`);
                      showToast("Đã sao chép lời nhắn & link Bưu thiếp!");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#9D3D26] px-3.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#BD553B] cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Gửi link Bưu thiếp</span>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="h-2.5 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #9D3D26 0 14px, transparent 14px 22px, #355B9F 22px 36px, transparent 36px 44px)",
              }}
            />
          </div>
        </div>
      )}

      <SealedEnvelopeOverlay
        open={envelopeOverlayOpen}
        tripTitle={trip.title}
        authorName={trip.authorName}
        dateLabel={dateShort}
        heroPhotoUrl={photos[0]?.imageUrl || null}
        secretNote={envelopeSecretNote}
        onEnterTrip={() => setEnvelopeOverlayOpen(false)}
      />

      <EnvelopeShareModal
        open={envelopeShareOpen}
        onClose={() => setEnvelopeShareOpen(false)}
        tripSlug={trip.slug}
        tripTitle={trip.title}
        authorName={trip.authorName}
        onPreviewEnvelope={(note) => {
          setEnvelopeSecretNote(note);
          setEnvelopeOverlayOpen(true);
        }}
      />

      <TripWrappedModal
        open={wrappedOpen}
        onClose={() => setWrappedOpen(false)}
        trip={{
          title: trip.title,
          totalDistanceKm,
          authorName: trip.authorName,
          dateRangeLabel: dateShort,
        }}
        photos={photos}
      />

      <MagazineCoverModal
        open={coverMakerOpen}
        onClose={() => setCoverMakerOpen(false)}
        tripTitle={trip.title}
        authorName={trip.authorName}
        dateLabel={dateShort}
        photos={photos}
      />
    </div>
  );
}
