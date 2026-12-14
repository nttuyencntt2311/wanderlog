"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import {
  ImagePlus,
  Sticker,
  Palette,
  MapPin,
  MapPinPlus,
  Check,
  Loader2,
  Film,
  FlipHorizontal2,
  X,
  CloudCheck,
  LayoutTemplate,
  Music2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Download,
  Printer,
  Mic,
  Square,
  HeartHandshake,
  Users,
  Sparkles,
  MousePointer2,
  Hand,
  PenTool,
  Eraser,
  StickyNote,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Trash2,
  BringToFront,
  RotateCw,
  Circle,
  Heart,
  Star,
  Cloud,
  Ticket,
  Sun,
  CloudSun,
  CloudRain,
  Moon,
  Utensils,
  Coffee,
  Newspaper,
  Disc3,
  AudioLines,
  Lock,
  Unlock,
  Copy,
} from "lucide-react";
import { BlurHashImage } from "./BlurHashImage";
import {
  WRAPBOOK_STYLES,
  WrapbookStudioView,
  createDefaultWrapbookPage,
} from "./WrapbookStudioView";
import {
  EDITORIAL_TEMPLATES,
  type EditorialTemplateId,
} from "./EditorialTemplatesView";
import {
  StickerStudioPopover,
  renderStickerNode,
  type CanvasItem,
  type NewStickerPayload,
} from "./StickerStudio";
import { FILM_OVERLAYS, type FilmOverlayId } from "@/lib/media";
import { processPhotoBeforeUpload } from "@/lib/image-processor";
import {
  OPEN_SCRAPBOOK_TEMPLATES,
  buildOpenTemplate,
  type GuestbookEntry,
  type OpenAudioItem,
  type OpenBrushStyle,
  type OpenCanvasItem,
  type OpenCanvasPayload,
  type OpenNoteItem,
  type OpenPhotoFrame,
  type OpenPhotoItem,
  type OpenStickerItem,
  type OpenStroke,
  type OpenWidgetItem,
  type PhotoMaskShape,
  type PhotoFocalPos,
  type WrapbookCoverConfig,
  type WrapbookPage,
  type WrapbookStyleId,
} from "@/lib/open-scrapbook-types";

const FRAME_LIST: { id: OpenPhotoFrame; label: string }[] = [
  { id: "POLAROID", label: "Polaroid" },
  { id: "WRAPBOOK", label: "Wrapbook" },
  { id: "PAPER", label: "Giấy xé" },
  { id: "FILM", label: "Phim 35mm" },
  { id: "AIRMAIL", label: "Bưu thiếp" },
  { id: "STAMP", label: "Tem thư" },
  { id: "ARCH", label: "Khung vòm" },
  { id: "EDITORIAL", label: "Tạp chí" },
];

const MASK_LIST: {
  id: PhotoMaskShape;
  label: string;
  Icon: typeof Square;
}[] = [
  { id: "none", label: "Vuông", Icon: Square },
  { id: "circle", label: "Tròn", Icon: Circle },
  { id: "heart", label: "Tim", Icon: Heart },
  { id: "star", label: "Sao", Icon: Star },
  { id: "cloud", label: "Mây", Icon: Cloud },
  { id: "ticket", label: "Vé xé", Icon: Ticket },
];

const WEATHER_ICONS: { key: string; label: string; Icon: typeof Sun }[] = [
  { key: "sun", label: "Nắng", Icon: Sun },
  { key: "cloudsun", label: "Nắng nhẹ", Icon: CloudSun },
  { key: "cloud", label: "Nhiều mây", Icon: Cloud },
  { key: "rain", label: "Mưa", Icon: CloudRain },
  { key: "moon", label: "Đêm", Icon: Moon },
];

const FOOD_ICONS: { key: string; label: string; Icon: typeof Utensils }[] = [
  { key: "food", label: "Món ăn", Icon: Utensils },
  { key: "coffee", label: "Cà phê", Icon: Coffee },
  { key: "star", label: "Đặc sản", Icon: Star },
];

const PAPER_COLORS = [
  { hex: "#F9F5EE", label: "Kem cổ điển" },
  { hex: "#F3ECE1", label: "Giấy nhật ký" },
  { hex: "#E8D7BE", label: "Giấy Kraft" },
  { hex: "#F6E7E2", label: "Hồng đất nhẹ" },
  { hex: "#EAF1E9", label: "Xanh lá trà" },
  { hex: "#EAEFF6", label: "Xanh mây" },
  { hex: "#262320", label: "Sổ đen Charcoal" },
  { hex: "#1A242B", label: "Xanh đêm Midnight" },
];

const PAPER_TEXTURES: {
  id: "dots" | "smooth" | "lined" | "kraft";
  label: string;
}[] = [
  { id: "dots", label: "Chấm bi" },
  { id: "lined", label: "Kẻ ngang" },
  { id: "kraft", label: "Giấy Kraft" },
  { id: "smooth", label: "Trơn mịn" },
];

const INK_COLORS = [
  "#1E1B18",
  "#9D3D26",
  "#C2593F",
  "#D97706",
  "#4C6544",
  "#0D9488",
  "#355B9F",
  "#7D4E6D",
  "#FAF8F5",
];

const NOTE_COLORS = [
  "#FFF7D4",
  "#FCEBE4",
  "#EBF5EC",
  "#EBF0FA",
  "#F4ECFA",
  "#FBF6EE",
];

const TAPE_PALETTE = [
  "rgba(194, 89, 63, 0.42)",
  "rgba(76, 101, 68, 0.38)",
  "rgba(53, 91, 159, 0.36)",
  "rgba(217, 119, 6, 0.38)",
  "rgba(125, 78, 109, 0.36)",
];

export interface OpenPhotoInput {
  id: string;
  imageUrl: string;
  mediaType?: "image" | "gif" | "video";
  blurHash?: string | null;
  blurhash?: string | null;
  caption: string | null;
  frameStyle: string;
  lat: number | null;
  lng: number | null;
  takenAt?: string | null;
  canvasX?: number;
  canvasY?: number;
  canvasRotation?: number;
  canvasWidth?: number;
  canvasZIndex?: number;
  posX?: number | null;
  posY?: number | null;
  rotation?: number;
  zIndex?: number;
}

interface OpenScrapbookBoardProps {
  boardViewMode?: "freeform" | "wrapbook";
  onSwitchViewMode?: (mode: "freeform" | "wrapbook" | "grid" | "map") => void;
  tripId: string;
  tripTitle: string;
  authorName: string;
  totalDistanceKm: number;
  isOwner: boolean;
  canGuestbook: boolean;
  photos: OpenPhotoInput[];
  initialRawCanvasItems: unknown;
  paperColor: string;
  paperTexture: "dots" | "smooth" | "lined" | "kraft";
  onChangePaperColor: (hex: string) => void;
  onChangePaperTexture: (tex: "dots" | "smooth" | "lined" | "kraft") => void;
  onPersistSnapshot: (payload: Record<string, unknown>) => Promise<void>;
  onPersistPhoto: (photoId: string, patch: Record<string, unknown>) => Promise<void>;
  onPinPhotoGps: (photoId: string) => void;
  onPhotoUploaded: () => void;
  onDeleteTripPhoto?: (photoId: string) => Promise<void>;
}

type ToolMode = "select" | "hand" | "draw" | "erase";

function isHexDark(hex: string) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}

function makeId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function hashString(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function toSpotifyEmbedUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (trimmed.includes("open.spotify.com/embed/")) return trimmed;
  const match = trimmed.match(
    /open\.spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/
  );
  if (match) {
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
  }
  return "";
}

function pointsToSvgPath(points: [number, number][]): string {
  if (points.length === 0) return "";
  if (points.length === 1) {
    const [x, y] = points[0];
    return `M ${x} ${y} L ${x + 0.5} ${y + 0.5}`;
  }
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const mx = (points[i][0] + points[i + 1][0]) / 2;
    const my = (points[i][1] + points[i + 1][1]) / 2;
    d += ` Q ${points[i][0].toFixed(1)} ${points[i][1].toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return d;
}

function buildInitialItems(
  raw: unknown,
  photos: OpenPhotoInput[],
  tripTitle: string
): {
  items: OpenCanvasItem[];
  strokes: OpenStroke[];
  coopEnabled: boolean;
  guestbook: GuestbookEntry[];
  activeTemplateId: EditorialTemplateId;
  templateTexts: Record<string, string>;
  templatePhotoMap: Record<string, string>;
  templateFocalMap: Record<string, PhotoFocalPos>;
  wrapbookMode: boolean;
  wrapbookCover: WrapbookCoverConfig;
  wrapbookPages: WrapbookPage[];
  activeWrapbookPageId: string | null;
} {
  const rawObj =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : null;

  const coopEnabled = Boolean(rawObj?.coopEnabled);
  const guestbook = Array.isArray(rawObj?.guestbook)
    ? (rawObj.guestbook as GuestbookEntry[])
    : [];
  const validTplIds = new Set(EDITORIAL_TEMPLATES.map((t) => t.id));
  const activeTemplateId: EditorialTemplateId =
    typeof rawObj?.activeTemplateId === "string" &&
    validTplIds.has(rawObj.activeTemplateId as EditorialTemplateId)
      ? (rawObj.activeTemplateId as EditorialTemplateId)
      : "kinfolk";
  const templateTexts =
    rawObj?.templateTexts &&
    typeof rawObj.templateTexts === "object" &&
    !Array.isArray(rawObj.templateTexts)
      ? (rawObj.templateTexts as Record<string, string>)
      : {};
  const templatePhotoMap =
    rawObj?.templatePhotoMap &&
    typeof rawObj.templatePhotoMap === "object" &&
    !Array.isArray(rawObj.templatePhotoMap)
      ? (rawObj.templatePhotoMap as Record<string, string>)
      : {};
  const templateFocalMap =
    rawObj?.templateFocalMap &&
    typeof rawObj.templateFocalMap === "object" &&
    !Array.isArray(rawObj.templateFocalMap)
      ? (rawObj.templateFocalMap as Record<string, PhotoFocalPos>)
      : {};
  const rawCover =
    rawObj?.wrapbookCover && typeof rawObj.wrapbookCover === "object"
      ? (rawObj.wrapbookCover as Partial<WrapbookCoverConfig>)
      : null;
  const wrapbookCover: WrapbookCoverConfig = {
    color: typeof rawCover?.color === "string" ? rawCover.color : "#8C3B28",
    subtitle:
      typeof rawCover?.subtitle === "string"
        ? rawCover.subtitle
        : "Nhật ký hành trình & kỷ niệm",
    coverPhotoId:
      typeof rawCover?.coverPhotoId === "string" ? rawCover.coverPhotoId : null,
  };
  const wrapbookMode = Boolean(rawObj?.wrapbookMode);
  const wrapbookPages = Array.isArray(rawObj?.wrapbookPages)
    ? (rawObj.wrapbookPages as WrapbookPage[])
    : [];
  const activeWrapbookPageId =
    typeof rawObj?.activeWrapbookPageId === "string"
      ? rawObj.activeWrapbookPageId
      : wrapbookPages[0]?.id ?? null;

  if (rawObj?.__openCanvas === true && Array.isArray(rawObj.items)) {
    const loadedItems = rawObj.items as OpenCanvasItem[];
    const loadedStrokes = Array.isArray(rawObj.strokes)
      ? (rawObj.strokes as OpenStroke[])
      : [];

    const existingPhotoIds = new Set(
      loadedItems
        .filter((it): it is OpenPhotoItem => it.kind === "photo")
        .map((it) => it.photoId)
    );
    let maxZ = loadedItems.reduce((m, it) => Math.max(m, it.zIndex), 10);
    const missingPhotos: OpenPhotoItem[] = photos
      .filter((p) => !existingPhotoIds.has(p.id))
      .map((p, idx) => ({
        id: `photo_${p.id}`,
        kind: "photo",
        photoId: p.id,
        imageUrl: p.imageUrl,
        mediaType: p.mediaType || "image",
        blurHash: p.blurHash || p.blurhash || "",
        caption: p.caption || "",
        frameStyle: (FRAME_LIST.some((f) => f.id === p.frameStyle)
          ? p.frameStyle
          : "POLAROID") as OpenPhotoFrame,
        maskShape: "none",
        filmOverlay: "none",
        flipX: false,
        lat: p.lat,
        lng: p.lng,
        x: 120 + (idx % 3) * 320,
        y: 160 + Math.floor(idx / 3) * 350,
        w: Math.max(220, Math.min(360, p.canvasWidth || 275)),
        h: Math.round(Math.max(220, Math.min(360, p.canvasWidth || 275)) * 1.14),
        rotation: (p.canvasRotation ?? p.rotation) || (idx % 2 === 0 ? -2 : 2),
        zIndex: ++maxZ,
      }));

    return {
      items: [...loadedItems, ...missingPhotos],
      strokes: loadedStrokes,
      coopEnabled,
      guestbook,
      activeTemplateId,
      templateTexts,
      templatePhotoMap,
      templateFocalMap,
      wrapbookMode,
      wrapbookCover,
      wrapbookPages,
      activeWrapbookPageId,
    };
  }

  const items: OpenCanvasItem[] = [];
  let z = 10;

  if (photos.length === 0) {
    items.push({
      id: makeId("note"),
      kind: "note",
      x: 240,
      y: 160,
      w: 380,
      h: 132,
      rotation: -1,
      zIndex: ++z,
      text: `${tripTitle}\nBấm "Mẫu" để thả bố cục 1 chạm hoặc "+ Thêm ảnh" để bắt đầu trang trí sổ nhé!`,
      bgColor: "#FFF7D4",
      textColor: "#2B221E",
      fontStyle: "serif",
      fontSize: 16,
    });
  } else {
    photos.forEach((p, idx) => {
      const w = Math.max(230, Math.min(340, p.canvasWidth || 275));
      const h = Math.round(w * 1.14);
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      items.push({
        id: `photo_${p.id}`,
        kind: "photo",
        photoId: p.id,
        imageUrl: p.imageUrl,
        mediaType: p.mediaType || "image",
        blurHash: p.blurHash || p.blurhash || "",
        caption: p.caption || "",
        frameStyle: (FRAME_LIST.some((f) => f.id === p.frameStyle)
          ? p.frameStyle
          : "POLAROID") as OpenPhotoFrame,
        maskShape: "none",
        filmOverlay: "none",
        flipX: false,
        lat: p.lat,
        lng: p.lng,
        x: 110 + col * 325,
        y: 120 + row * 370,
        w,
        h,
        rotation: (p.canvasRotation ?? p.rotation) || (idx % 2 === 0 ? -2 : 2),
        zIndex: ++z,
      });
    });
  }

  guestbook.forEach((gb, i) => {
    items.push({
      id: `gb_${gb.id}`,
      kind: "widget",
      widgetKind: "guestbook",
      title: gb.authorName,
      subtitle: gb.message,
      badge: "LƯU BÚT",
      emoji: gb.emoji || "❤️",
      color: gb.color || "#FFF7D4",
      authorHandle: gb.authorHandle,
      x: 120 + i * 245,
      y: 530,
      w: 230,
      h: 130,
      rotation: i % 2 === 0 ? -2 : 2,
      zIndex: ++z,
    });
  });

  return { items, strokes: [], coopEnabled, guestbook, activeTemplateId, templateTexts, templatePhotoMap, templateFocalMap, wrapbookMode, wrapbookCover, wrapbookPages, activeWrapbookPageId };
}

export default function OpenScrapbookBoard({
  boardViewMode = "freeform",
  onSwitchViewMode,
  tripId,
  tripTitle,
  authorName,
  totalDistanceKm,
  isOwner,
  canGuestbook,
  photos,
  initialRawCanvasItems,
  paperColor,
  paperTexture,
  onChangePaperColor,
  onChangePaperTexture,
  onPersistSnapshot,
  onPersistPhoto,
  onPinPhotoGps,
  onPhotoUploaded,
  onDeleteTripPhoto,
}: OpenScrapbookBoardProps) {
  const initialData = useMemo(
    () => buildInitialItems(initialRawCanvasItems, photos, tripTitle),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tripId]
  );

  const [items, setItems] = useState<OpenCanvasItem[]>(initialData.items);
  const [strokes, setStrokes] = useState<OpenStroke[]>(initialData.strokes);
  const [coopEnabled, setCoopEnabled] = useState<boolean>(initialData.coopEnabled);
  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>(
    initialData.guestbook
  );
  const [activeTemplateId, setActiveTemplateId] = useState<EditorialTemplateId>(
    initialData.activeTemplateId
  );
  const [templateTexts, setTemplateTexts] = useState<Record<string, string>>(
    initialData.templateTexts
  );
  const [wrapbookMode, setWrapbookMode] = useState<boolean>(
    boardViewMode === "wrapbook"
  );
  const [templatePhotoMap, setTemplatePhotoMap] = useState<Record<string, string>>(
    initialData.templatePhotoMap
  );
  const [templateFocalMap, setTemplateFocalMap] = useState<Record<string, PhotoFocalPos>>(
    initialData.templateFocalMap
  );
  const [wrapbookCover, setWrapbookCover] = useState<WrapbookCoverConfig>(
    initialData.wrapbookCover
  );
  const [wrapbookPages, setWrapbookPages] = useState<WrapbookPage[]>(
    initialData.wrapbookPages
  );
  const [activeWrapbookPageId, setActiveWrapbookPageId] = useState<string | null>(
    initialData.activeWrapbookPageId
  );

  const handleChangeTemplateText = useCallback((key: string, value: string) => {
    setTemplateTexts((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleCyclePhotoFilter = useCallback((photoId: string) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.kind !== "photo" || it.photoId !== photoId) return it;
        const idx = FILM_OVERLAYS.findIndex((f) => f.id === it.filmOverlay);
        const next = FILM_OVERLAYS[(idx + 1) % FILM_OVERLAYS.length];
        return { ...it, filmOverlay: next.id };
      })
    );
  }, []);

  const canEdit = isOwner || (coopEnabled && canGuestbook);

  const [camera, setCamera] = useState({ x: 40, y: 36, zoom: 0.92 });
  const [animateCamera, setAnimateCamera] = useState(false);

  const [tool, setTool] = useState<ToolMode>("select");
  const [spaceDown, setSpaceDown] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [rotatingAngle, setRotatingAngle] = useState<number | null>(null);

  const [brushStyle, setBrushStyle] = useState<OpenBrushStyle>("pen");
  const [brushSize, setBrushSize] = useState<number>(4);
  const [brushColor, setBrushColor] = useState<string>("#9D3D26");
  const [activeStroke, setActiveStroke] = useState<OpenStroke | null>(null);

  const [undoStack, setUndoStack] = useState<
    { items: OpenCanvasItem[]; strokes: OpenStroke[] }[]
  >([]);
  const [redoStack, setRedoStack] = useState<
    { items: OpenCanvasItem[]; strokes: OpenStroke[] }[]
  >([]);

  const [activePopover, setActivePopover] = useState<
    null | "templates" | "sticker" | "audio" | "widget" | "guestbook" | "paper"
  >(null);
  const [savingState, setSavingState] = useState<"idle" | "saving" | "saved">("idle");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Audio / Spotify state
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [audioTitle, setAudioTitle] = useState("Âm thanh chuyến đi");
  const [spotifyUrl, setSpotifyUrl] = useState("");
  const [vinylTitle, setVinylTitle] = useState("Bản nhạc của chuyến đi");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Widget creator state
  const [widgetTab, setWidgetTab] = useState<"weather" | "food">("weather");
  const [weatherTemp, setWeatherTemp] = useState("Nắng nhẹ · 26°C");
  const [weatherMood, setWeatherMood] = useState("Tâm trạng: Rất chill & trọn vẹn");
  const [weatherEmoji, setWeatherEmoji] = useState("cloudsun");
  const [foodName, setFoodName] = useState("Bánh căn / Cà phê phố cổ");
  const [foodNote, setFoodNote] = useState("Ngon xỉu · 10/10 nên quay lại");
  const [foodPrice, setFoodPrice] = useState("45.000đ");
  const [foodEmoji, setFoodEmoji] = useState("food");

  // Guestbook state
  const [gbMessage, setGbMessage] = useState("");
  const [gbEmoji, setGbEmoji] = useState("❤️");
  const [gbColor, setGbColor] = useState("#FFF7D4");
  const [sendingGb, setSendingGb] = useState(false);

  // Story Camera Tour state
  const [tourActive, setTourActive] = useState(false);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstRenderRef = useRef(true);

  const panRef = useRef<{
    startX: number;
    startY: number;
    origCamX: number;
    origCamY: number;
  } | null>(null);

  const itemActionRef = useRef<
    | null
    | {
        mode: "drag";
        id: string;
        startX: number;
        startY: number;
        origX: number;
        origY: number;
        moved: boolean;
      }
    | {
        mode: "resize";
        id: string;
        startX: number;
        startY: number;
        origW: number;
        origH: number;
        moved: boolean;
      }
    | {
        mode: "rotate";
        id: string;
        centerX: number;
        centerY: number;
        startAngle: number;
        origRot: number;
        moved: boolean;
      }
  >(null);

  const erasingRef = useRef(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const darkPaper = isHexDark(paperColor);

  const photoItems = useMemo(
    () => items.filter((it): it is OpenPhotoItem => it.kind === "photo"),
    [items]
  );

  useEffect(() => {
    const isWb = boardViewMode === "wrapbook";
    setWrapbookMode(isWb);
    if (isWb) {
      setWrapbookPages((prev) => {
        if (prev.length > 0) return prev;
        const first = createDefaultWrapbookPage(
          tripTitle,
          photoItems.map((p) => p.photoId),
          "kinfolk",
          1
        );
        setActiveWrapbookPageId(first.id);
        return [first];
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boardViewMode]);

  const [snapGuides, setSnapGuides] = useState<{ x?: number; y?: number }>({});
  const [multiSelectedIds, setMultiSelectedIds] = useState<string[]>([]);
  const pinchRef = useRef<{ dist: number; zoom: number } | null>(null);

  const selectedItem = useMemo(
    () => items.find((it) => it.id === selectedId) || null,
    [items, selectedId]
  );

  // Drop-and-Done: Tự động xếp ảnh mới tải lên thẳng vào Wrapbook (theo EXIF & chia trang xen kẽ)
  const knownPhotoIdsRef = useRef<Set<string>>(new Set(photos.map((p) => p.id)));
  useEffect(() => {
    const newlyUploaded = photos.filter((p) => !knownPhotoIdsRef.current.has(p.id));
    if (newlyUploaded.length === 0) return;
    newlyUploaded.forEach((p) => knownPhotoIdsRef.current.add(p.id));

    // Sắp xếp ảnh mới theo thời gian chụp EXIF (nếu có)
    const sortedNew = [...newlyUploaded].sort((a, b) => {
      const ta = a.takenAt ? new Date(a.takenAt).getTime() : 0;
      const tb = b.takenAt ? new Date(b.takenAt).getTime() : 0;
      return ta - tb;
    });
    const newIds = sortedNew.map((p) => p.id);

    setWrapbookCover((prev) =>
      prev.coverPhotoId ? prev : { ...prev, coverPhotoId: newIds[0] },
    );

    setWrapbookPages((prev) => {
      const pagesCopy = prev.map((pg) => ({ ...pg, photoIds: [...pg.photoIds] }));
      let remaining = [...newIds];
      let keepStyle: WrapbookStyleId = "kinfolk";
      let keepPaperBg: string | undefined = undefined;
      let keepDecor: WrapbookPage["decorPreset"] | undefined = undefined;

      if (pagesCopy.length > 0) {
        const curIdx = Math.max(
          0,
          pagesCopy.findIndex((pg) => pg.id === activeWrapbookPageId),
        );
        const cur = pagesCopy[curIdx];
        keepStyle = cur.style;
        keepPaperBg = cur.paperBg;
        keepDecor = cur.decorPreset;
        const room = Math.max(0, 3 - cur.photoIds.length);
        if (room > 0) {
          const take = remaining.slice(0, room);
          cur.photoIds = [...cur.photoIds, ...take];
          remaining = remaining.slice(room);
        }
      }

      let pageNo = pagesCopy.length + 1;
      while (remaining.length > 0) {
        const chunk = remaining.slice(0, 3);
        remaining = remaining.slice(3);
        const nextPg = createDefaultWrapbookPage(tripTitle, chunk, keepStyle, pageNo);
        if (keepPaperBg) nextPg.paperBg = keepPaperBg;
        if (keepDecor) nextPg.decorPreset = keepDecor;
        pagesCopy.push(nextPg);
        pageNo += 1;
      }
      return pagesCopy;
    });

    showToast(`Đã tự động xếp ${newIds.length} ảnh mới vào sổ Wrapbook!`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos]);

  useEffect(() => {
    setItems((prev) => {
      const existingPhotoIds = new Set(
        prev
          .filter((it): it is OpenPhotoItem => it.kind === "photo")
          .map((it) => it.photoId)
      );
      const added = photos.filter((p) => !existingPhotoIds.has(p.id));
      if (added.length === 0) return prev;
      let maxZ = prev.reduce((m, it) => Math.max(m, it.zIndex), 10);
      const vp = viewportRef.current?.getBoundingClientRect();
      const centerWorldX = vp
        ? (vp.width / 2 - camera.x) / camera.zoom - 135
        : 220;
      const centerWorldY = vp
        ? (vp.height / 2 - camera.y) / camera.zoom - 150
        : 180;
      const nextNew: OpenPhotoItem[] = added.map((p, idx) => ({
        id: `photo_${p.id}`,
        kind: "photo",
        photoId: p.id,
        imageUrl: p.imageUrl,
        mediaType: p.mediaType || "image",
        blurHash: p.blurHash || p.blurhash || "",
        caption: p.caption || "",
        frameStyle: (FRAME_LIST.some((f) => f.id === p.frameStyle)
          ? p.frameStyle
          : "POLAROID") as OpenPhotoFrame,
        maskShape: "none",
        filmOverlay: "none",
        flipX: false,
        lat: p.lat,
        lng: p.lng,
        x: centerWorldX + idx * 36,
        y: centerWorldY + idx * 28,
        w: 275,
        h: 315,
        rotation: idx % 2 === 0 ? -2 : 2,
        zIndex: ++maxZ,
      }));
      return [...prev, ...nextNew];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos]);

  const scheduleSave = useCallback(
    (
      nextItems: OpenCanvasItem[],
      nextStrokes: OpenStroke[],
      nextCoop: boolean,
      nextGb: GuestbookEntry[],
      nextWbMode: boolean,
      nextWbPages: WrapbookPage[],
      nextWbPageId: string | null,
      nextTplId: EditorialTemplateId,
      nextTplTexts: Record<string, string>,
      nextTplPhotoMap: Record<string, string>,
      nextTplFocalMap: Record<string, PhotoFocalPos>,
      nextWbCover: WrapbookCoverConfig
    ) => {
      if (!canEdit) return;
      setSavingState("saving");
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(async () => {
        try {
          const payload: OpenCanvasPayload = {
            __openCanvas: true,
            version: 1,
            coopEnabled: nextCoop,
            guestbook: nextGb,
            activeTemplateId: nextTplId,
            templateTexts: nextTplTexts,
            templatePhotoMap: nextTplPhotoMap,
            templateFocalMap: nextTplFocalMap,
            wrapbookMode: nextWbMode,
            wrapbookCover: nextWbCover,
            wrapbookPages: nextWbPages,
            activeWrapbookPageId: nextWbPageId,
            items: nextItems,
            strokes: nextStrokes,
          };
          await onPersistSnapshot(payload as unknown as Record<string, unknown>);
          setSavingState("saved");
          setTimeout(() => setSavingState("idle"), 1500);
        } catch {
          setSavingState("idle");
        }
      }, 650);
    },
    [canEdit, onPersistSnapshot]
  );

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    scheduleSave(
      items,
      strokes,
      coopEnabled,
      guestbookEntries,
      wrapbookMode,
      wrapbookPages,
      activeWrapbookPageId,
      activeTemplateId,
      templateTexts,
      templatePhotoMap,
      templateFocalMap,
      wrapbookCover
    );
  }, [
    items,
    strokes,
    coopEnabled,
    guestbookEntries,
    wrapbookMode,
    wrapbookPages,
    activeWrapbookPageId,
    activeTemplateId,
    templateTexts,
    templatePhotoMap,
    templateFocalMap,
    wrapbookCover,
    scheduleSave,
  ]);

  const handleSaveNow = useCallback(async () => {
    if (!canEdit) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSavingState("saving");
    try {
      const payload: OpenCanvasPayload = {
        __openCanvas: true,
        version: 1,
        coopEnabled,
        guestbook: guestbookEntries,
        activeTemplateId,
        templateTexts,
        templatePhotoMap,
        templateFocalMap,
        wrapbookMode,
        wrapbookCover,
        wrapbookPages,
        activeWrapbookPageId,
        items,
        strokes,
      };
      await onPersistSnapshot(payload as unknown as Record<string, unknown>);
      setSavingState("saved");
      showToast("Đã lưu toàn bộ nhật ký!");
      setTimeout(() => setSavingState("idle"), 2000);
    } catch {
      setSavingState("idle");
      showToast("Lưu thất bại, vui lòng thử lại.");
    }
  }, [
    canEdit,
    coopEnabled,
    guestbookEntries,
    activeTemplateId,
    templateTexts,
    templatePhotoMap,
    templateFocalMap,
    wrapbookMode,
    wrapbookCover,
    wrapbookPages,
    activeWrapbookPageId,
    items,
    strokes,
    onPersistSnapshot,
  ]);

  const handleDeleteTripPhoto = useCallback(
    async (photoId: string) => {
      if (!canEdit) return;
      try {
        if (onDeleteTripPhoto) {
          await onDeleteTripPhoto(photoId);
        } else {
          const res = await fetch(`/api/photos/${photoId}`, { method: "DELETE" });
          if (!res.ok) throw new Error("Delete failed");
        }
        setItems((prev) => prev.filter((it) => !(it.kind === "photo" && it.photoId === photoId)));
        setWrapbookPages((prev) =>
          prev.map((pg) => ({
            ...pg,
            photoIds: pg.photoIds.filter((id) => id !== photoId),
          }))
        );
        setTemplatePhotoMap((prev) => {
          const next: Record<string, string> = {};
          for (const [k, v] of Object.entries(prev)) {
            if (v !== photoId) next[k] = v;
          }
          return next;
        });
        showToast("Đã xóa hẳn ảnh khỏi thư viện chuyến đi!");
      } catch {
        showToast("Không thể xóa ảnh, vui lòng thử lại.");
      }
    },
    [canEdit, onDeleteTripPhoto]
  );

  const handleOpenWrapbookStyle = useCallback(
    (styleId: WrapbookStyleId | null) => {
      setActivePopover(null);
      if (!styleId) {
        setWrapbookMode(false);
        onSwitchViewMode?.("freeform");
        showToast("Đã chuyển về Bàn vẽ tự do");
        return;
      }
      if (wrapbookPages.length === 0) {
        const firstPage = createDefaultWrapbookPage(
          tripTitle,
          photoItems.map((p) => p.photoId),
          styleId,
          1
        );
        setWrapbookPages([firstPage]);
        setActiveWrapbookPageId(firstPage.id);
      } else {
        const targetId = activeWrapbookPageId || wrapbookPages[0].id;
        setWrapbookPages((prev) =>
          prev.map((p) => (p.id === targetId ? { ...p, style: styleId } : p))
        );
        setActiveWrapbookPageId(targetId);
      }
      setWrapbookMode(true);
      onSwitchViewMode?.("wrapbook");
      const meta = WRAPBOOK_STYLES.find((s) => s.id === styleId);
      showToast(meta ? `Wrapbook · ${meta.name}` : "Đã mở sổ Wrapbook");
    },
    [wrapbookPages, activeWrapbookPageId, tripTitle, photoItems, showToast]
  );

  const pushHistory = useCallback(() => {
    setUndoStack((prev) => [
      ...prev.slice(-29),
      {
        items: items.map((it) => ({ ...it })),
        strokes: strokes.map((s) => ({ ...s, points: [...s.points] })),
      },
    ]);
    setRedoStack([]);
  }, [items, strokes]);

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;
    const prevSnap = undoStack[undoStack.length - 1];
    setRedoStack((r) => [...r.slice(-29), { items, strokes }]);
    setUndoStack((u) => u.slice(0, -1));
    setItems(prevSnap.items);
    setStrokes(prevSnap.strokes);
    showToast("Đã hoàn tác");
  }, [undoStack, items, strokes, showToast]);

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0) return;
    const nextSnap = redoStack[redoStack.length - 1];
    setUndoStack((u) => [...u.slice(-29), { items, strokes }]);
    setRedoStack((r) => r.slice(0, -1));
    setItems(nextSnap.items);
    setStrokes(nextSnap.strokes);
    showToast("Đã làm lại");
  }, [redoStack, items, strokes, showToast]);

  const getWorldCenter = useCallback(() => {
    const vp = viewportRef.current?.getBoundingClientRect();
    if (!vp) return { x: 300, y: 240 };
    return {
      x: (vp.width / 2 - camera.x) / camera.zoom,
      y: (vp.height / 2 - camera.y) / camera.zoom,
    };
  }, [camera]);

  const screenToWorld = useCallback(
    (clientX: number, clientY: number): [number, number] => {
      const vp = viewportRef.current?.getBoundingClientRect();
      if (!vp) return [0, 0];
      return [
        (clientX - vp.left - camera.x) / camera.zoom,
        (clientY - vp.top - camera.y) / camera.zoom,
      ];
    },
    [camera]
  );

  const focusBounds = useCallback(
    (bounds: { x: number; y: number; w: number; h: number }, maxZoom = 1.25) => {
      const vp = viewportRef.current?.getBoundingClientRect();
      if (!vp) return;
      const pad = 95;
      const availW = Math.max(200, vp.width - pad * 2);
      const availH = Math.max(200, vp.height - pad * 2);
      const z = Math.max(
        0.3,
        Math.min(maxZoom, Math.min(availW / bounds.w, availH / bounds.h))
      );
      const cx = bounds.x + bounds.w / 2;
      const cy = bounds.y + bounds.h / 2;
      setAnimateCamera(true);
      setCamera({
        x: vp.width / 2 - cx * z,
        y: vp.height / 2 - cy * z,
        zoom: z,
      });
      setTimeout(() => setAnimateCamera(false), 700);
    },
    []
  );

  const fitAllToScreen = useCallback(() => {
    if (items.length === 0) {
      setAnimateCamera(true);
      setCamera({ x: 40, y: 36, zoom: 1 });
      setTimeout(() => setAnimateCamera(false), 700);
      return;
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const it of items) {
      minX = Math.min(minX, it.x);
      minY = Math.min(minY, it.y);
      maxX = Math.max(maxX, it.x + it.w);
      maxY = Math.max(maxY, it.y + it.h);
    }
    focusBounds({
      x: minX,
      y: minY,
      w: Math.max(300, maxX - minX),
      h: Math.max(300, maxY - minY),
    });
  }, [items, focusBounds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || editingNoteId) return;

      if (e.code === "Space") {
        e.preventDefault();
        setSpaceDown(true);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleSaveNow();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d" && canEdit) {
        e.preventDefault();
        duplicateSelected();
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && (selectedId || multiSelectedIds.length > 0) && canEdit) {
        e.preventDefault();
        const idsToDel = new Set(multiSelectedIds.length > 0 ? multiSelectedIds : selectedId ? [selectedId] : []);
        const unlocked = new Set(items.filter((it) => idsToDel.has(it.id) && !it.locked).map((it) => it.id));
        if (unlocked.size > 0) {
          pushHistory();
          setItems((prev) => prev.filter((it) => !unlocked.has(it.id)));
          setSelectedId(null);
          setMultiSelectedIds([]);
        }
        return;
      }
      if (e.key.toLowerCase() === "v") setTool("select");
      if (e.key.toLowerCase() === "h") setTool("hand");
      if (e.key.toLowerCase() === "d" && canEdit) setTool("draw");
      if (e.key.toLowerCase() === "e" && canEdit) setTool("erase");
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space") setSpaceDown(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [editingNoteId, handleUndo, handleRedo, selectedId, canEdit, pushHistory]);

  useEffect(() => {
    if (!tourActive || photoItems.length === 0) return;
    const current = photoItems[tourIndex % photoItems.length];
    if (current) {
      focusBounds(
        {
          x: current.x - 40,
          y: current.y - 40,
          w: current.w + 80,
          h: current.h + 80,
        },
        1.45
      );
    }
  }, [tourActive, tourIndex, photoItems, focusBounds]);

  useEffect(() => {
    if (!tourActive || !tourPlaying || photoItems.length <= 1) return;
    const timer = setInterval(() => {
      setTourIndex((i) => (i + 1) % photoItems.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [tourActive, tourPlaying, photoItems.length]);

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const vp = viewportRef.current?.getBoundingClientRect();
    if (!vp) return;
    setAnimateCamera(false);
    const factor = e.deltaY < 0 ? 1.09 : 0.92;
    const nextZoom = Math.max(0.25, Math.min(2.8, camera.zoom * factor));
    const mouseX = e.clientX - vp.left;
    const mouseY = e.clientY - vp.top;
    const worldX = (mouseX - camera.x) / camera.zoom;
    const worldY = (mouseY - camera.y) / camera.zoom;
    setCamera({
      x: mouseX - worldX * nextZoom,
      y: mouseY - worldY * nextZoom,
      zoom: nextZoom,
    });
  };

  const eraseAtWorldPoint = useCallback(
    (wx: number, wy: number) => {
      const hitRadius = 18 / camera.zoom;
      setStrokes((prev) => {
        const filtered = prev.filter(
          (st) =>
            !st.points.some(
              ([px, py]) => Math.hypot(px - wx, py - wy) <= hitRadius + st.size
            )
        );
        return filtered.length === prev.length ? prev : filtered;
      });
    },
    [camera.zoom]
  );

  const handleViewportPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button === 1 || tool === "hand" || spaceDown) {
      e.preventDefault();
      setAnimateCamera(false);
      panRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origCamX: camera.x,
        origCamY: camera.y,
      };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    if (tool === "draw" && canEdit) {
      e.preventDefault();
      const [wx, wy] = screenToWorld(e.clientX, e.clientY);
      pushHistory();
      setActiveStroke({
        id: makeId("stroke"),
        points: [[wx, wy]],
        color: brushColor,
        size: brushSize,
        style: brushStyle,
      });
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    if (tool === "erase" && canEdit) {
      e.preventDefault();
      pushHistory();
      erasingRef.current = true;
      const [wx, wy] = screenToWorld(e.clientX, e.clientY);
      eraseAtWorldPoint(wx, wy);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      return;
    }

    if (
      e.target === e.currentTarget ||
      (e.target as HTMLElement).dataset.canvasBg === "true"
    ) {
      setSelectedId(null);
      setEditingNoteId(null);
      setActivePopover(null);
    }
  };

  const handleViewportPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (panRef.current) {
      const dx = e.clientX - panRef.current.startX;
      const dy = e.clientY - panRef.current.startY;
      setCamera((c) => ({
        ...c,
        x: panRef.current!.origCamX + dx,
        y: panRef.current!.origCamY + dy,
      }));
      return;
    }

    if (activeStroke) {
      const [wx, wy] = screenToWorld(e.clientX, e.clientY);
      setActiveStroke((prev) => {
        if (!prev) return null;
        const last = prev.points[prev.points.length - 1];
        if (last && Math.hypot(last[0] - wx, last[1] - wy) < 2.2) return prev;
        return { ...prev, points: [...prev.points, [wx, wy]] };
      });
      return;
    }

    if (erasingRef.current) {
      const [wx, wy] = screenToWorld(e.clientX, e.clientY);
      eraseAtWorldPoint(wx, wy);
      return;
    }

    const act = itemActionRef.current;
    if (!act) return;

    if (act.mode === "drag") {
      const dx = (e.clientX - act.startX) / camera.zoom;
      const dy = (e.clientY - act.startY) / camera.zoom;
      if (Math.hypot(dx, dy) > 2) act.moved = true;
      let nx = Math.round(act.origX + dx);
      let ny = Math.round(act.origY + dy);

      // Smart Snap Guides (8px magnetic snap to other items' edges & centers)
      const dragged = items.find((it) => it.id === act.id);
      let guideX: number | undefined;
      let guideY: number | undefined;
      if (dragged) {
        const SNAP = 8;
        const dw = dragged.w;
        const dh = dragged.h;
        for (const other of items) {
          if (other.id === act.id) continue;
          const oxPoints = [other.x, other.x + other.w / 2, other.x + other.w];
          const myXOffsets = [0, dw / 2, dw];
          if (guideX === undefined) {
            for (const ox of oxPoints) {
              for (const off of myXOffsets) {
                if (Math.abs(nx + off - ox) <= SNAP) {
                  nx = Math.round(ox - off);
                  guideX = Math.round(ox);
                  break;
                }
              }
              if (guideX !== undefined) break;
            }
          }
          const oyPoints = [other.y, other.y + other.h / 2, other.y + other.h];
          const myYOffsets = [0, dh / 2, dh];
          if (guideY === undefined) {
            for (const oy of oyPoints) {
              for (const off of myYOffsets) {
                if (Math.abs(ny + off - oy) <= SNAP) {
                  ny = Math.round(oy - off);
                  guideY = Math.round(oy);
                  break;
                }
              }
              if (guideY !== undefined) break;
            }
          }
          if (guideX !== undefined && guideY !== undefined) break;
        }
      }
      setSnapGuides({ x: guideX, y: guideY });

      setItems((prev) =>
        prev.map((it) => (it.id === act.id ? { ...it, x: nx, y: ny } : it))
      );
    } else if (act.mode === "resize") {
      const dx = (e.clientX - act.startX) / camera.zoom;
      const dy = (e.clientY - act.startY) / camera.zoom;
      act.moved = true;
      setItems((prev) =>
        prev.map((it) =>
          it.id === act.id
            ? {
                ...it,
                w: Math.max(96, Math.round(act.origW + dx)),
                h: Math.max(64, Math.round(act.origH + dy)),
              }
            : it
        )
      );
    } else if (act.mode === "rotate") {
      const angle =
        (Math.atan2(e.clientY - act.centerY, e.clientX - act.centerX) * 180) /
        Math.PI;
      act.moved = true;
      const nextRot = Math.round(act.origRot + (angle - act.startAngle));
      setRotatingAngle(nextRot);
      setItems((prev) =>
        prev.map((it) => (it.id === act.id ? { ...it, rotation: nextRot } : it))
      );
    }
  };

  const handleViewportPointerUp = () => {
    panRef.current = null;
    erasingRef.current = false;
    setRotatingAngle(null);
    setSnapGuides({});
    if (activeStroke) {
      if (activeStroke.points.length >= 2) {
        setStrokes((prev) => [...prev, activeStroke]);
      }
      setActiveStroke(null);
    }
    if (itemActionRef.current) {
      itemActionRef.current = null;
    }
  };

  const startItemDrag = (e: ReactPointerEvent, item: OpenCanvasItem) => {
    if (tool !== "select" || spaceDown || editingNoteId === item.id) return;
    e.stopPropagation();
    if (e.shiftKey) {
      setMultiSelectedIds((prev) => {
        const base = prev.length > 0 ? prev : selectedId ? [selectedId] : [];
        return base.includes(item.id) ? base.filter((id) => id !== item.id) : [...base, item.id];
      });
      setSelectedId(item.id);
      return;
    }
    if (!multiSelectedIds.includes(item.id)) {
      setMultiSelectedIds([]);
    }
    setSelectedId(item.id);
    setActivePopover(null);
    if (!canEdit || item.locked) return;
    pushHistory();
    itemActionRef.current = {
      mode: "drag",
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      moved: false,
    };
  };

  const startItemResize = (e: ReactPointerEvent, item: OpenCanvasItem) => {
    e.stopPropagation();
    if (!canEdit || item.locked) return;
    pushHistory();
    itemActionRef.current = {
      mode: "resize",
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origW: item.w,
      origH: item.h,
      moved: false,
    };
  };

  const startItemRotate = (e: ReactPointerEvent, item: OpenCanvasItem) => {
    e.stopPropagation();
    if (!canEdit || item.locked) return;
    const vp = viewportRef.current?.getBoundingClientRect();
    if (!vp) return;
    pushHistory();
    const centerX = vp.left + camera.x + (item.x + item.w / 2) * camera.zoom;
    const centerY = vp.top + camera.y + (item.y + item.h / 2) * camera.zoom;
    const startAngle =
      (Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180) / Math.PI;
    itemActionRef.current = {
      mode: "rotate",
      id: item.id,
      centerX,
      centerY,
      startAngle,
      origRot: item.rotation,
      moved: false,
    };
  };

  const updateItem = (id: string, patch: Partial<OpenCanvasItem>) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? ({ ...it, ...patch } as OpenCanvasItem) : it))
    );
  };

  const bringSelectedToFront = () => {
    if (!selectedId) return;
    const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
    updateItem(selectedId, { zIndex: maxZ + 1 });
  };

  const duplicateSelected = useCallback(() => {
    if (!canEdit) return;
    const targets = multiSelectedIds.length > 0
      ? items.filter((it) => multiSelectedIds.includes(it.id))
      : selectedId
      ? items.filter((it) => it.id === selectedId)
      : [];
    if (targets.length === 0) return;
    pushHistory();
    let maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
    const clones = targets.map((t) => ({
      ...t,
      id: makeId(t.kind),
      x: Math.round(t.x + 28),
      y: Math.round(t.y + 28),
      zIndex: ++maxZ,
      locked: false,
    })) as OpenCanvasItem[];
    setItems((prev) => [...prev, ...clones]);
    setSelectedId(clones[clones.length - 1].id);
    setMultiSelectedIds(clones.length > 1 ? clones.map((c) => c.id) : []);
    showToast(clones.length > 1 ? `Đã nhân bản ${clones.length} vật thể!` : "Đã nhân bản vật thể!");
  }, [canEdit, items, multiSelectedIds, selectedId, pushHistory]);

  const toggleLockSelected = () => {
    if (!selectedId || !canEdit) return;
    const target = items.find((it) => it.id === selectedId);
    if (!target) return;
    pushHistory();
    updateItem(selectedId, { locked: !target.locked });
    showToast(target.locked ? "Đã mở khóa vật thể" : "Đã khóa vị trí vật thể");
  };

  const deleteSelected = () => {
    if (!canEdit) return;
    const idsToDel = new Set(
      multiSelectedIds.length > 0 ? multiSelectedIds : selectedId ? [selectedId] : []
    );
    if (idsToDel.size === 0) return;
    const unlockedIds = new Set(
      items.filter((it) => idsToDel.has(it.id) && !it.locked).map((it) => it.id)
    );
    if (unlockedIds.size === 0) {
      showToast("Vật thể đang bị khóa — hãy mở khóa trước khi xóa.");
      return;
    }
    pushHistory();
    setItems((prev) => prev.filter((it) => !unlockedIds.has(it.id)));
    setSelectedId(null);
    setMultiSelectedIds([]);
  };

  const addStickyNote = () => {
    if (!canEdit) return;
    pushHistory();
    const center = getWorldCenter();
    const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
    const id = makeId("note");
    const note: OpenNoteItem = {
      id,
      kind: "note",
      x: Math.round(center.x - 118),
      y: Math.round(center.y - 72),
      w: 236,
      h: 148,
      rotation: Math.random() > 0.5 ? -2 : 2,
      zIndex: maxZ + 1,
      text: "Ghi chú kỷ niệm...\n(Nhấp đúp để viết)",
      bgColor: NOTE_COLORS[items.length % NOTE_COLORS.length],
      textColor: "#2B221E",
      fontStyle: "serif",
      fontSize: 15,
    };
    setItems((prev) => [...prev, note]);
    setSelectedId(id);
    setTool("select");
  };

  const handleAddSticker = (
    payload: NewStickerPayload,
    toastLabel?: string,
    dropPos?: { x: number; y: number }
  ) => {
    if (!canEdit) return;
    pushHistory();
    const center = dropPos || getWorldCenter();
    const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
    const isWashi = payload.variant === "washi" || payload.variant === "dymo";
    const isWide = payload.variant === "ticket" || payload.variant === "receipt";
    const id = makeId("sticker");
    const w = isWashi ? 150 : isWide ? 180 : 110;
    const h = isWashi ? 40 : isWide ? 115 : 110;
    const st: OpenStickerItem = {
      id,
      kind: "sticker",
      stickerKind: isWashi
        ? "washi"
        : payload.imageUrl
        ? "image"
        : payload.artId
        ? "svg"
        : "emoji",
      label: payload.title || toastLabel || "Sticker",
      value: payload.icon || payload.title || payload.imageUrl || "✨",
      color: payload.color || "#C2593F",
      stickerPayload: payload as unknown as Record<string, unknown>,
      x: Math.round(center.x - w / 2),
      y: Math.round(center.y - h / 2),
      w,
      h,
      rotation: isWashi ? -4 : 0,
      zIndex: maxZ + 1,
    };
    setItems((prev) => [...prev, st]);
    setSelectedId(id);
    setActivePopover(null);
    setTool("select");
    if (toastLabel) showToast(`Đã dán ${toastLabel}!`);
  };

  const handleApplyTemplate = (templateId: string) => {
    if (!canEdit) return;
    pushHistory();
    const center = getWorldCenter();
    const { updatedItems, focusBounds: bounds } = buildOpenTemplate(
      templateId,
      tripTitle,
      items,
      Math.round(center.x - 420),
      Math.round(center.y - 240)
    );
    setItems(updatedItems);
    setActivePopover(null);
    focusBounds(bounds, 1.05);
    showToast("Đã thả bố cục mẫu 1 chạm!");
  };

  const handleQuickUpload = async (files: FileList | null) => {
    if (!files || files.length === 0 || !canEdit) return;
    setUploadingPhoto(true);
    try {
      const center = getWorldCenter();
      let maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
      const uploadedItems: OpenPhotoItem[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const processed = await processPhotoBeforeUpload(file);
        const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
        if (!signRes.ok) throw new Error("Không thể ký tải ảnh lên Cloudinary.");
        const { signature, timestamp, folder, cloudName, apiKey } =
          await signRes.json();

        const resourceType =
          processed.resourceType === "video" ? "video" : "image";
        const ext =
          processed.mediaKind === "video"
            ? file.name.split(".").pop() || "mp4"
            : processed.mediaKind === "gif"
            ? "gif"
            : "webp";
        const formData = new FormData();
        formData.append("file", processed.uploadFile, `media_${i}.${ext}`);
        formData.append("api_key", apiKey);
        formData.append("timestamp", String(timestamp));
        formData.append("signature", signature);
        formData.append("folder", folder);

        const upRes = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
          { method: "POST", body: formData }
        );
        const upJson = await upRes.json().catch(() => ({}));
        if (!upRes.ok || !upJson.secure_url) {
          throw new Error(
            upJson?.error?.message || "Tải tệp lên Cloudinary thất bại."
          );
        }

        const saveRes = await fetch(`/api/trips/${tripId}/photos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            photos: [
              {
                imageUrl: upJson.secure_url,
                publicId: upJson.public_id,
                blurhash: processed.blurhash,
                caption: "",
                frameStyle: "POLAROID",
                lat: processed.lat,
                lng: processed.lng,
                takenAt: processed.takenAt,
              },
            ],
          }),
        });
        const saved = await saveRes.json().catch(() => ({}));
        if (!saveRes.ok) {
          throw new Error(saved?.error || "Không thể lưu ảnh vào chuyến đi.");
        }
        const savedPhoto =
          (Array.isArray(saved.createdPhotos) && saved.createdPhotos[0]) ||
          saved.photo ||
          { id: upJson.public_id || makeId("photo") };

        uploadedItems.push({
          id: `photo_${savedPhoto.id}`,
          kind: "photo",
          photoId: savedPhoto.id,
          imageUrl: upJson.secure_url,
          mediaType: processed.mediaKind,
          blurHash: processed.blurhash || "",
          caption: "",
          frameStyle: "POLAROID",
          maskShape: "none",
          filmOverlay: "none",
          flipX: false,
          lat: processed.lat,
          lng: processed.lng,
          x: Math.round(center.x - 135 + i * 36),
          y: Math.round(center.y - 155 + i * 28),
          w: 275,
          h: 315,
          rotation: i % 2 === 0 ? -2 : 2,
          zIndex: ++maxZ,
        });
      }

      pushHistory();
      setItems((prev) => [...prev, ...uploadedItems]);
      if (uploadedItems[0]) setSelectedId(uploadedItems[0].id);
      onPhotoUploaded();
      showToast(`Đã dán ${uploadedItems.length} kỷ niệm lên trang sổ!`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Lỗi tải tệp lên.");
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recordTimerRef.current) clearInterval(recordTimerRef.current);
        setRecording(false);
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        if (blob.size < 500) return;

        setUploadingAudio(true);
        try {
          const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
          const { signature, timestamp, folder, cloudName, apiKey } =
            await signRes.json();
          const fd = new FormData();
          fd.append("file", blob, `voice_${Date.now()}.webm`);
          fd.append("api_key", apiKey);
          fd.append("timestamp", String(timestamp));
          fd.append("signature", signature);
          fd.append("folder", folder);

          const upRes = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
            { method: "POST", body: fd }
          );
          if (!upRes.ok) throw new Error("Tải băng ghi âm thất bại.");
          const upJson = await upRes.json();

          pushHistory();
          const center = getWorldCenter();
          const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
          const id = makeId("audio");
          const card: OpenAudioItem = {
            id,
            kind: "audio",
            audioKind: "cassette",
            title: audioTitle.trim() || "Băng ghi âm kỷ niệm",
            subtitle: `SIDE A · ${recordSeconds}s LIVE`,
            audioUrl: upJson.secure_url,
            spotifyEmbedUrl: "",
            color: "#9D3D26",
            x: Math.round(center.x - 145),
            y: Math.round(center.y - 88),
            w: 295,
            h: 176,
            rotation: -1,
            zIndex: maxZ + 1,
          };
          setItems((prev) => [...prev, card]);
          setSelectedId(id);
          setActivePopover(null);
          showToast("Đã dán băng cát-xét ghi âm!");
        } catch (err) {
          showToast(err instanceof Error ? err.message : "Lỗi lưu ghi âm.");
        } finally {
          setUploadingAudio(false);
          setRecordSeconds(0);
        }
      };

      mediaRecorderRef.current = mr;
      mr.start();
      setRecording(true);
      setRecordSeconds(0);
      recordTimerRef.current = setInterval(() => {
        setRecordSeconds((s) => {
          if (s >= 29) {
            mr.stop();
            return 30;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      showToast("Không thể mở micro. Hãy cấp quyền ghi âm trên trình duyệt.");
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
    }
  };

  const addVinylSpotifyCard = () => {
    if (!canEdit) return;
    pushHistory();
    const center = getWorldCenter();
    const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
    const embed = toSpotifyEmbedUrl(spotifyUrl);
    const id = makeId("audio");
    const card: OpenAudioItem = {
      id,
      kind: "audio",
      audioKind: "vinyl",
      title: vinylTitle.trim() || "Nhạc nền chuyến đi",
      subtitle: embed ? "Spotify Mini Player" : "Đĩa than kỷ niệm",
      audioUrl: "",
      spotifyEmbedUrl: embed,
      color: "#22201E",
      x: Math.round(center.x - 155),
      y: Math.round(center.y - 90),
      w: embed ? 320 : 280,
      h: embed ? 186 : 152,
      rotation: 1,
      zIndex: maxZ + 1,
    };
    setItems((prev) => [...prev, card]);
    setSelectedId(id);
    setActivePopover(null);
    setSpotifyUrl("");
    showToast("Đã dán Đĩa than nhạc nền!");
  };

  const addJournalWidget = () => {
    if (!canEdit) return;
    pushHistory();
    const center = getWorldCenter();
    const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
    const id = makeId("widget");
    const wItem: OpenWidgetItem =
      widgetTab === "weather"
        ? {
            id,
            kind: "widget",
            widgetKind: "weather",
            title: weatherTemp.trim() || "Nắng nhẹ · 26°C",
            subtitle: weatherMood.trim() || "Tâm trạng: Rất chill",
            badge: "THỜI TIẾT",
            emoji: weatherEmoji,
            color: "#FFF8EB",
            x: Math.round(center.x - 125),
            y: Math.round(center.y - 62),
            w: 256,
            h: 126,
            rotation: -1,
            zIndex: maxZ + 1,
          }
        : {
            id,
            kind: "widget",
            widgetKind: "food",
            title: foodName.trim() || "Món ngon phải thử",
            subtitle: foodNote.trim() || "10/10 điểm",
            badge: foodPrice.trim() || "50.000đ",
            emoji: foodEmoji,
            color: "#FFFDF8",
            x: Math.round(center.x - 130),
            y: Math.round(center.y - 68),
            w: 262,
            h: 138,
            rotation: 1,
            zIndex: maxZ + 1,
          };
    setItems((prev) => [...prev, wItem]);
    setSelectedId(id);
    setActivePopover(null);
    showToast("Đã dán thẻ nhật ký lên trang sổ!");
  };

  const submitGuestbook = async () => {
    if (!gbMessage.trim() && !gbEmoji) return;
    setSendingGb(true);
    try {
      const res = await fetch(`/api/trips/${tripId}/guestbook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: gbMessage.trim() || "Cuốn sổ đẹp xỉu luôn á!",
          emoji: gbEmoji,
          color: gbColor,
        }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Không thể gửi lưu bút.");
      }
      const { entry } = (await res.json()) as { entry: GuestbookEntry };
      const center = getWorldCenter();
      const maxZ = items.reduce((m, it) => Math.max(m, it.zIndex), 10);
      const gbItem: OpenWidgetItem = {
        id: `gb_${entry.id}`,
        kind: "widget",
        widgetKind: "guestbook",
        title: entry.authorName,
        subtitle: entry.message,
        badge: "LƯU BÚT",
        emoji: entry.emoji,
        color: entry.color,
        authorHandle: entry.authorHandle,
        x: Math.round(center.x - 118),
        y: Math.round(center.y - 68),
        w: 240,
        h: 136,
        rotation: -2,
        zIndex: maxZ + 1,
      };
      setGuestbookEntries((prev) => [...prev, entry]);
      setItems((prev) => [...prev, gbItem]);
      setSelectedId(gbItem.id);
      setGbMessage("");
      setActivePopover(null);
      showToast("Đã ký lưu bút lên trang sổ!");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Lỗi gửi lưu bút.");
    } finally {
      setSendingGb(false);
    }
  };

  const handleExportPng = async () => {
    setExportingPng(true);
    try {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const it of items) {
        minX = Math.min(minX, it.x);
        minY = Math.min(minY, it.y);
        maxX = Math.max(maxX, it.x + it.w);
        maxY = Math.max(maxY, it.y + it.h);
      }
      for (const st of strokes) {
        for (const [px, py] of st.points) {
          minX = Math.min(minX, px);
          minY = Math.min(minY, py);
          maxX = Math.max(maxX, px);
          maxY = Math.max(maxY, py);
        }
      }
      if (!Number.isFinite(minX)) {
        minX = 0;
        minY = 0;
        maxX = 1200;
        maxY = 800;
      }

      const pad = 70;
      const worldW = Math.max(600, maxX - minX + pad * 2);
      const worldH = Math.max(500, maxY - minY + pad * 2);
      const scale = Math.min(2, 2600 / Math.max(worldW, worldH));

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(worldW * scale);
      canvas.height = Math.round(worldH * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Không khởi tạo được canvas.");

      ctx.scale(scale, scale);
      ctx.fillStyle = paperColor;
      ctx.fillRect(0, 0, worldW, worldH);

      if (paperTexture === "dots") {
        ctx.fillStyle = darkPaper
          ? "rgba(255,255,255,0.12)"
          : "rgba(90,70,60,0.16)";
        for (let gx = 20; gx < worldW; gx += 26) {
          for (let gy = 20; gy < worldH; gy += 26) {
            ctx.beginPath();
            ctx.arc(gx, gy, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      const offsetX = -minX + pad;
      const offsetY = -minY + pad;
      const sortedItems = [...items].sort((a, b) => a.zIndex - b.zIndex);

      const loadImage = (url: string): Promise<HTMLImageElement | null> =>
        new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = url;
        });

      for (const it of sortedItems) {
        ctx.save();
        const cx = it.x + offsetX + it.w / 2;
        const cy = it.y + offsetY + it.h / 2;
        ctx.translate(cx, cy);
        ctx.rotate((it.rotation * Math.PI) / 180);
        ctx.translate(-it.w / 2, -it.h / 2);

        if (it.kind === "photo") {
          ctx.shadowColor = "rgba(35,24,18,0.2)";
          ctx.shadowBlur = 18;
          ctx.shadowOffsetY = 8;
          ctx.fillStyle = it.frameStyle === "FILM" ? "#1A1817" : "#FFFDF9";
          ctx.fillRect(0, 0, it.w, it.h);
          ctx.shadowColor = "transparent";

          const img =
            it.mediaType !== "video" ? await loadImage(it.imageUrl) : null;
          const inset = 12;
          const imgW = it.w - inset * 2;
          const imgH = it.h - 54;
          if (img) {
            const ratio = Math.max(imgW / img.width, imgH / img.height);
            const drawW = img.width * ratio;
            const drawH = img.height * ratio;
            ctx.save();
            ctx.beginPath();
            ctx.rect(inset, inset, imgW, imgH);
            ctx.clip();
            ctx.drawImage(
              img,
              inset - (drawW - imgW) / 2,
              inset - (drawH - imgH) / 2,
              drawW,
              drawH
            );
            ctx.restore();
          } else {
            ctx.fillStyle = "#EAE4DC";
            ctx.fillRect(inset, inset, imgW, imgH);
          }

          if (it.caption) {
            ctx.fillStyle = it.frameStyle === "FILM" ? "#F5D08A" : "#3A2F2C";
            ctx.font = "italic 14px Georgia, serif";
            ctx.textAlign = "center";
            ctx.fillText(it.caption.slice(0, 38), it.w / 2, it.h - 18);
          }
        } else if (it.kind === "note") {
          ctx.shadowColor = "rgba(35,24,18,0.14)";
          ctx.shadowBlur = 14;
          ctx.shadowOffsetY = 6;
          ctx.fillStyle = it.bgColor;
          ctx.fillRect(0, 0, it.w, it.h);
          ctx.shadowColor = "transparent";
          ctx.fillStyle = it.textColor;
          ctx.font = `${it.fontSize}px Georgia, serif`;
          const lines = it.text.split("\n");
          lines.forEach((line, li) => {
            ctx.fillText(line.slice(0, 44), 16, 30 + li * (it.fontSize + 7));
          });
        } else if (it.kind === "widget" || it.kind === "audio") {
          ctx.shadowColor = "rgba(35,24,18,0.16)";
          ctx.shadowBlur = 14;
          ctx.shadowOffsetY = 6;
          ctx.fillStyle = it.kind === "audio" ? "#24211F" : it.color;
          ctx.fillRect(0, 0, it.w, it.h);
          ctx.shadowColor = "transparent";
          ctx.fillStyle = it.kind === "audio" ? "#FAF8F5" : "#1B1C1A";
          ctx.font = "bold 15px sans-serif";
          ctx.fillText(
            `${it.kind === "widget" ? it.emoji + " " : "🎵 "}${it.title}`.slice(
              0,
              30
            ),
            16,
            36
          );
          ctx.font = "12px sans-serif";
          ctx.fillStyle = it.kind === "audio" ? "#D6CFC8" : "#56423D";
          ctx.fillText(it.subtitle.slice(0, 36), 16, 60);
        } else if (it.kind === "sticker") {
          ctx.font = `${Math.round(Math.min(it.w, it.h) * 0.65)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          if (it.stickerKind === "washi") {
            ctx.fillStyle = `${it.color}88`;
            ctx.fillRect(0, 0, it.w, it.h);
          } else {
            ctx.fillText(it.value.slice(0, 10), it.w / 2, it.h / 2);
          }
        }
        ctx.restore();
      }

      for (const st of strokes) {
        if (st.points.length < 2) continue;
        ctx.save();
        ctx.strokeStyle = st.color;
        ctx.lineWidth = st.style === "highlighter" ? st.size * 3.2 : st.size;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.globalAlpha = st.style === "highlighter" ? 0.35 : 1;
        ctx.beginPath();
        ctx.moveTo(st.points[0][0] + offsetX, st.points[0][1] + offsetY);
        for (let i = 1; i < st.points.length; i++) {
          ctx.lineTo(st.points[i][0] + offsetX, st.points[i][1] + offsetY);
        }
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = darkPaper
        ? "rgba(255,255,255,0.45)"
        : "rgba(90,70,60,0.52)";
      ctx.font = "italic 13px Georgia, serif";
      ctx.textAlign = "right";
      ctx.fillText(
        `WanderLog · ${tripTitle} · ${authorName}`,
        worldW - 24,
        worldH - 20
      );

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `wanderlog-${tripTitle.toLowerCase().replace(/\s+/g, "-")}.png`;
      a.click();
      showToast("Đã xuất Poster PNG sắc nét!");
    } catch {
      showToast("Hãy dùng nút In PDF ngay bên cạnh để lưu trang sổ!");
    } finally {
      setExportingPng(false);
    }
  };

  // Rich tactile desk background synced to camera
  const bgStyle = useMemo(() => {
    const step = Math.max(12, 26 * camera.zoom);
    const pos = `${camera.x}px ${camera.y}px`;
    if (paperTexture === "dots") {
      const dotColor = darkPaper
        ? "rgba(255,255,255,0.14)"
        : "rgba(118,92,78,0.22)";
      return {
        backgroundColor: paperColor,
        backgroundImage: `radial-gradient(${dotColor} 1.25px, transparent 1.25px)`,
        backgroundSize: `${step}px ${step}px`,
        backgroundPosition: pos,
      };
    }
    if (paperTexture === "lined") {
      const lineColor = darkPaper
        ? "rgba(255,255,255,0.09)"
        : "rgba(145,116,100,0.19)";
      return {
        backgroundColor: paperColor,
        backgroundImage: `linear-gradient(to bottom, transparent ${step - 1}px, ${lineColor} ${step}px)`,
        backgroundSize: `100% ${step}px`,
        backgroundPosition: pos,
      };
    }
    if (paperTexture === "kraft") {
      return {
        backgroundColor: paperColor,
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(120,85,50,0.035) 0px, rgba(120,85,50,0.035) 2px, transparent 2px, transparent 8px), radial-gradient(rgba(110,78,48,0.09) 1px, transparent 1px)",
        backgroundSize: `auto, ${step}px ${step}px`,
        backgroundPosition: `0 0, ${pos}`,
      };
    }
    return { backgroundColor: paperColor };
  }, [paperColor, paperTexture, darkPaper, camera]);

  const currentTourPhoto =
    tourActive && photoItems.length > 0
      ? photoItems[tourIndex % photoItems.length]
      : null;

  const cursorStyle =
    tool === "hand" || spaceDown
      ? "grab"
      : tool === "draw"
      ? "crosshair"
      : tool === "erase"
      ? "cell"
      : "default";

  const glassPillStyle: React.CSSProperties = {
    backgroundColor: "rgba(253, 250, 245, 0.88)",
    border: "1px solid rgba(208, 184, 172, 0.72)",
    boxShadow:
      "0 12px 34px rgba(45, 31, 24, 0.11), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    backdropFilter: "blur(16px)",
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        userSelect: "none",
        ...bgStyle,
      }}
    >
      {/* Subtle warm sunlit paper vignette */}
      <div
        className="pointer-events-none print:hidden"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 5,
          background: darkPaper
            ? "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.38) 100%)"
            : "radial-gradient(ellipse at center, transparent 62%, rgba(128,96,76,0.11) 100%)",
        }}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/mp4,video/webm,video/quicktime"
        multiple
        className="hidden"
        onChange={(e) => handleQuickUpload(e.target.files)}
      />

      {/* ======================================================= */}
      {/* 1. INFINITE 60FPS INTERACTIVE VIEWPORT                  */}
      {/* ======================================================= */}
      <div
        ref={viewportRef}
        data-canvas-bg="true"
        onWheel={handleWheel}
        onTouchStart={(e) => {
          if (e.touches.length === 2) {
            const d = Math.hypot(
              e.touches[0].clientX - e.touches[1].clientX,
              e.touches[0].clientY - e.touches[1].clientY
            );
            pinchRef.current = { dist: d, zoom: camera.zoom };
          }
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 2 && pinchRef.current) {
            const d = Math.hypot(
              e.touches[0].clientX - e.touches[1].clientX,
              e.touches[0].clientY - e.touches[1].clientY
            );
            const ratio = d / Math.max(1, pinchRef.current.dist);
            const nextZoom = Math.max(0.25, Math.min(2.8, pinchRef.current.zoom * ratio));
            setAnimateCamera(false);
            setCamera((prev) => ({ ...prev, zoom: nextZoom }));
          }
        }}
        onTouchEnd={() => {
          pinchRef.current = null;
        }}
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes("application/x-wanderlog-sticker")) {
            e.preventDefault();
          }
        }}
        onDrop={(e) => {
          const raw = e.dataTransfer.getData("application/x-wanderlog-sticker");
          if (!raw) return;
          e.preventDefault();
          try {
            const parsed = JSON.parse(raw);
            const rect = e.currentTarget.getBoundingClientRect();
            const worldX = (e.clientX - rect.left - camera.x) / camera.zoom;
            const worldY = (e.clientY - rect.top - camera.y) / camera.zoom;
            if (parsed?.payload) {
              handleAddSticker(parsed.payload, parsed.label, { x: worldX, y: worldY });
            }
          } catch {
            // ignore malformed drag payload
          }
        }}
        onPointerDown={handleViewportPointerDown}
        onPointerMove={handleViewportPointerMove}
        onPointerUp={handleViewportPointerUp}
        onPointerCancel={handleViewportPointerUp}
        style={{
          position: "absolute",
          inset: 0,
          cursor: cursorStyle,
          touchAction: "none",
          zIndex: 10,
        }}
      >
        <div
          data-canvas-bg="true"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
            transformOrigin: "0 0",
            transition: animateCamera
              ? "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
            willChange: "transform",
          }}
        >
          {/* SMART SNAP ALIGNMENT GUIDES */}
          {snapGuides.x !== undefined && (
            <div
              className="pointer-events-none"
              style={{
                position: "absolute",
                left: snapGuides.x,
                top: -4000,
                width: 1.5,
                height: 8000,
                backgroundColor: "#9D3D26",
                opacity: 0.72,
                zIndex: 9999,
              }}
            />
          )}
          {snapGuides.y !== undefined && (
            <div
              className="pointer-events-none"
              style={{
                position: "absolute",
                top: snapGuides.y,
                left: -4000,
                height: 1.5,
                width: 8000,
                backgroundColor: "#9D3D26",
                opacity: 0.72,
                zIndex: 9999,
              }}
            />
          )}

          {items.map((item) => {
            const isSelected = selectedId === item.id || multiSelectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onPointerDown={(e) => startItemDrag(e, item)}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  if (item.kind === "note" && canEdit) {
                    setEditingNoteId(item.id);
                    setSelectedId(item.id);
                  }
                }}
                style={{
                  position: "absolute",
                  left: item.x,
                  top: item.y,
                  width: item.w,
                  height: item.h,
                  transform: `rotate(${item.rotation}deg)`,
                  zIndex: item.zIndex,
                  cursor: tool === "select" && canEdit ? "move" : "default",
                }}
              >
                {/* PHOTO ITEM */}
                {item.kind === "photo" && (
                  <PhotoCardView
                    item={item}
                    canEdit={canEdit}
                    onUpdateCaption={(val) => {
                      updateItem(item.id, { caption: val });
                      onPersistPhoto(item.photoId, { caption: val });
                    }}
                  />
                )}

                {/* TACTILE STICKY NOTE WITH WASHI TAPE */}
                {item.kind === "note" && (
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      backgroundColor: item.bgColor,
                      color: item.textColor,
                      borderRadius: "4px 4px 12px 4px",
                      padding: "18px 16px 14px",
                      boxShadow:
                        "0 14px 28px -8px rgba(45,31,24,0.18), 0 2px 6px rgba(45,31,24,0.06)",
                      border: "1px solid rgba(157,61,38,0.14)",
                      fontFamily:
                        item.fontStyle === "serif"
                          ? "Georgia, serif"
                          : item.fontStyle === "mono"
                          ? "monospace"
                          : "inherit",
                      fontSize: `${item.fontSize}px`,
                      lineHeight: 1.5,
                      backgroundImage:
                        "repeating-linear-gradient(to bottom, transparent 0px, transparent 25px, rgba(157,61,38,0.07) 26px)",
                    }}
                  >
                    {/* Translucent Washi Tape Strip */}
                    <div
                      style={{
                        position: "absolute",
                        top: -10,
                        left: "50%",
                        transform: "translateX(-50%) rotate(-2deg)",
                        width: 72,
                        height: 20,
                        backgroundColor:
                          TAPE_PALETTE[hashString(item.id) % TAPE_PALETTE.length],
                        borderLeft: "2px dotted rgba(255,255,255,0.65)",
                        borderRight: "2px dotted rgba(255,255,255,0.65)",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
                        pointerEvents: "none",
                      }}
                    />
                    {editingNoteId === item.id ? (
                      <textarea
                        autoFocus
                        value={item.text}
                        onPointerDown={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          updateItem(item.id, { text: e.target.value })
                        }
                        onBlur={() => setEditingNoteId(null)}
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "transparent",
                          border: "none",
                          outline: "none",
                          resize: "none",
                          color: "inherit",
                          font: "inherit",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word",
                        }}
                      >
                        {item.text}
                      </div>
                    )}
                  </div>
                )}

                {/* STICKER ITEM */}
                {item.kind === "sticker" && (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      filter: "drop-shadow(0 6px 10px rgba(45,31,24,0.14))",
                    }}
                  >
                    {renderStickerNode({
                      id: item.id,
                      type: "sticker",
                      x: 0,
                      y: 0,
                      rotation: 0,
                      zIndex: item.zIndex,
                      variant:
                        item.stickerKind === "washi"
                          ? "washi"
                          : item.stickerKind === "stamp"
                          ? "stamp"
                          : "emoji",
                      title: item.label,
                      icon: item.value,
                      color: item.color,
                      ...(item.stickerPayload as Partial<CanvasItem> | undefined),
                      scale: Math.max(0.7, Math.min(2.2, item.w / 110)),
                    } as CanvasItem, isSelected)}
                  </div>
                )}

                {/* AUDIO CASSETTE & VINYL PLAYER */}
                {item.kind === "audio" && <AudioCardView item={item} />}

                {/* WEATHER / FOOD RECEIPT / GUESTBOOK WIDGET */}
                {item.kind === "widget" && <WidgetCardView item={item} />}

                {/* REFINED SELECTION FRAME + HANDLES */}
                {isSelected && canEdit && tool === "select" && (
                  <div
                    style={{
                      position: "absolute",
                      inset: -6,
                      border: "1.5px solid #9D3D26",
                      borderRadius: 8,
                      pointerEvents: "none",
                      zIndex: 45,
                    }}
                  >
                    {/* Subtle corner anchor dots */}
                    {[
                      { top: -4, left: -4 },
                      { top: -4, right: -4 },
                      { bottom: -4, left: -4 },
                    ].map((pos, idx) => (
                      <div
                        key={idx}
                        style={{
                          position: "absolute",
                          width: 7,
                          height: 7,
                          borderRadius: "999px",
                          backgroundColor: "#FFFFFF",
                          border: "1.5px solid #9D3D26",
                          ...pos,
                        }}
                      />
                    ))}

                    {/* Top Rotate Handle + Stem */}
                    <div
                      style={{
                        position: "absolute",
                        top: -22,
                        left: "50%",
                        width: 1.5,
                        height: 22,
                        backgroundColor: "#9D3D26",
                        transform: "translateX(-50%)",
                      }}
                    />
                    <button
                      type="button"
                      title="Xoay tự do"
                      onPointerDown={(e) => startItemRotate(e, item)}
                      style={{
                        position: "absolute",
                        top: -38,
                        left: "50%",
                        transform: "translateX(-50%)",
                        height: 24,
                        minWidth: 24,
                        padding: rotatingAngle !== null ? "0 8px" : "0",
                        borderRadius: "999px",
                        backgroundColor: "#9D3D26",
                        color: "#FFFFFF",
                        border: "2px solid #FFFFFF",
                        boxShadow: "0 4px 12px rgba(157,61,38,0.35)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 3,
                        fontSize: 10,
                        fontWeight: 700,
                        cursor: "grab",
                        pointerEvents: "auto",
                      }}
                    >
                      <RotateCw className="h-3 w-3" />
                      {rotatingAngle !== null && <span>{rotatingAngle}°</span>}
                    </button>

                    {/* Bottom-Right Resize Handle */}
                    <div
                      title="Kéo đổi kích thước"
                      onPointerDown={(e) => startItemResize(e, item)}
                      style={{
                        position: "absolute",
                        right: -7,
                        bottom: -7,
                        width: 16,
                        height: 16,
                        borderRadius: "5px",
                        backgroundColor: "#FFFFFF",
                        border: "2px solid #9D3D26",
                        boxShadow: "0 3px 8px rgba(45,31,24,0.22)",
                        cursor: "nwse-resize",
                        pointerEvents: "auto",
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}

          {/* Infinite Freehand SVG Strokes Layer */}
          <svg
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 1,
              height: 1,
              overflow: "visible",
              pointerEvents: "none",
              zIndex: 9999,
            }}
          >
            {strokes.map((st) => (
              <path
                key={st.id}
                d={pointsToSvgPath(st.points)}
                fill="none"
                stroke={st.color}
                strokeWidth={st.style === "highlighter" ? st.size * 3.2 : st.size}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity={st.style === "highlighter" ? 0.34 : 0.96}
              />
            ))}
            {activeStroke && (
              <path
                d={pointsToSvgPath(activeStroke.points)}
                fill="none"
                stroke={activeStroke.color}
                strokeWidth={
                  activeStroke.style === "highlighter"
                    ? activeStroke.size * 3.2
                    : activeStroke.size
                }
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity={activeStroke.style === "highlighter" ? 0.34 : 0.96}
              />
            )}
          </svg>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 2. TOP EDITORIAL HEADER CHROME (3 Clean Zones)          */}
      {/* ======================================================= */}

      {/* Zone Left: Notebook Title & Live Save Indicator */}
      <div
        className="print:hidden hidden xl:inline-flex"
        style={{
          position: "absolute",
          top: 14,
          left: 16,
          zIndex: 480,
          alignItems: "center",
          gap: 9,
          padding: "7px 14px",
          borderRadius: "999px",
          ...glassPillStyle,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "999px",
            backgroundColor:
              savingState === "saving"
                ? "#D97706"
                : savingState === "saved"
                ? "#4C6544"
                : "#9D3D26",
            boxShadow: "0 0 0 3px rgba(157,61,38,0.14)",
          }}
        />
        <span className="font-headline text-[14px] font-bold italic text-[#1E1B18]">
          {tripTitle}
        </span>
        <span className="text-[#C8B2A6]">·</span>
        <span className="font-mono-meta text-[11px] font-medium text-[#6B544A]">
          {totalDistanceKm} km
        </span>
        {savingState === "saving" && (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#9D3D26]" />
        )}
        {savingState === "saved" && (
          <CloudCheck className="h-3.5 w-3.5 text-[#4C6544]" />
        )}
      </div>

      {/* Zone Center: Main Creative Studio Bar */}
      <div
        className="print:hidden"
        style={{
          position: "absolute",
          top: 12,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 500,
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "5px 8px",
          borderRadius: "999px",
          maxWidth: "94vw",
          overflowX: "auto",
          ...glassPillStyle,
        }}
      >
        {canEdit && (
          <>
            <button
              type="button"
              disabled={uploadingPhoto}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-b from-[#B34B31] to-[#943620] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:brightness-110 cursor-pointer"
            >
              {uploadingPhoto ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ImagePlus className="h-3.5 w-3.5" />
              )}
              <span>Thêm ảnh</span>
            </button>

            <ToolbarBtn
              active={activePopover === "templates"}
              onClick={() =>
                setActivePopover((p) => (p === "templates" ? null : "templates"))
              }
              icon={<LayoutTemplate className="h-3.5 w-3.5 text-[#9D3D26]" />}
              label="Mẫu"
            />
            <ToolbarBtn
              active={activePopover === "sticker"}
              onClick={() =>
                setActivePopover((p) => (p === "sticker" ? null : "sticker"))
              }
              icon={<Sticker className="h-3.5 w-3.5 text-[#C2593F]" />}
              label="Sticker"
            />
            <ToolbarBtn
              active={activePopover === "audio"}
              onClick={() =>
                setActivePopover((p) => (p === "audio" ? null : "audio"))
              }
              icon={<Music2 className="h-3.5 w-3.5 text-[#355B9F]" />}
              label="Nhạc"
            />
            <ToolbarBtn
              active={activePopover === "widget"}
              onClick={() =>
                setActivePopover((p) => (p === "widget" ? null : "widget"))
              }
              icon={<Sparkles className="h-3.5 w-3.5 text-[#D97706]" />}
              label="Thẻ"
            />
            {isOwner && (
              <ToolbarBtn
                active={activePopover === "paper"}
                onClick={() =>
                  setActivePopover((p) => (p === "paper" ? null : "paper"))
                }
                icon={<Palette className="h-3.5 w-3.5 text-[#7D4E6D]" />}
                label="Giấy"
              />
            )}
          </>
        )}

        <div className="mx-1 h-4 w-[1px] bg-[#D8C2B6]" />

        <button
          type="button"
          onClick={() => {
            if (photoItems.length === 0) {
              showToast("Hãy thêm ít nhất 1 tấm ảnh để phát hành trình!");
              return;
            }
            setTourActive(true);
            setTourPlaying(true);
            setTourIndex(0);
            setActivePopover(null);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-b from-[#54714B] to-[#3F5738] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:brightness-110 cursor-pointer"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>Phát</span>
        </button>
      </div>

      {/* Zone Right: Social Co-op & Poster Export Pill */}
      <div
        className="print:hidden hidden md:flex"
        style={{
          position: "absolute",
          top: 12,
          right: 16,
          zIndex: 490,
          alignItems: "center",
          gap: 4,
          padding: "5px 8px",
          borderRadius: "999px",
          ...glassPillStyle,
        }}
      >
        {canGuestbook && (
          <ToolbarBtn
            active={activePopover === "guestbook"}
            onClick={() =>
              setActivePopover((p) => (p === "guestbook" ? null : "guestbook"))
            }
            icon={<HeartHandshake className="h-3.5 w-3.5 text-[#9D3D26]" />}
            label="Lưu bút"
          />
        )}

        {isOwner && (
          <button
            type="button"
            onClick={() => {
              const next = !coopEnabled;
              setCoopEnabled(next);
              showToast(
                next
                  ? "Đã bật Co-op: Bạn bè có thể cùng trang trí sổ!"
                  : "Đã tắt chế độ trang trí chung."
              );
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-medium transition cursor-pointer ${
              coopEnabled
                ? "bg-[#E6F4EA] text-[#2A6F3E] border border-[#A8DAB5]"
                : "text-[#56423D] hover:bg-[#EFE7DF]"
            }`}
            title="Cho phép bạn bè đã kết bạn cùng trang trí sổ"
          >
            <Users className="h-3.5 w-3.5" />
            <span>{coopEnabled ? "Co-op" : "Co-op"}</span>
          </button>
        )}

        <div className="mx-0.5 h-4 w-[1px] bg-[#D8C2B6]" />

        <button
          type="button"
          disabled={exportingPng}
          onClick={handleExportPng}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-medium text-[#1E1B18] transition hover:bg-[#EFE7DF] cursor-pointer"
          title="Xuất Poster PNG sắc nét"
        >
          {exportingPng ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="h-3.5 w-3.5 text-[#355B9F]" />
          )}
          <span>PNG</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-medium text-[#1E1B18] transition hover:bg-[#EFE7DF] cursor-pointer"
          title="In sổ hoặc Lưu PDF"
        >
          <Printer className="h-3.5 w-3.5 text-[#56423D]" />
          <span>In</span>
        </button>
      </div>

      {/* SUB-MODE SWITCHER WHEN IN FREEFORM INSIDE "SỔ TAY" TAB */}
      {boardViewMode === "freeform" && !tourActive && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 420,
          }}
        >
          <div className="inline-flex items-center gap-1 rounded-full border border-[#DDC0BA]/80 bg-white/92 p-1 text-[12px] shadow-sm backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                handleOpenWrapbookStyle("kinfolk");
              }}
              className="rounded-full px-3 py-1 font-medium text-[#56423D] transition hover:bg-[#F5F1EB] hover:text-[#1B1C1A] cursor-pointer"
            >
              Sổ mở đôi
            </button>
            <span className="rounded-full bg-[#9D3D26] px-3 py-1 font-medium text-white shadow-xs">
              Bàn vẽ tự do
            </span>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* 2.5. WRAPBOOK MULTI-PAGE HARDCOVER BOOK STUDIO          */}
      {/* ======================================================= */}
      {boardViewMode === "wrapbook" && !tourActive && wrapbookPages.length > 0 && (
        <div
          className="wb-print-unlock" 
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 560,
            overflowY: "auto",
            backgroundColor: "#F3EFE9",
          }}
        >
          <WrapbookStudioView
            tripId={tripId}
            tripTitle={tripTitle}
            authorName={authorName}
            totalDistanceKm={totalDistanceKm}
            photos={photoItems}
            canEdit={canEdit}
            canGuestbook={canGuestbook}
            uploadingPhoto={uploadingPhoto}
            savingState={savingState}
            onSaveNow={handleSaveNow}
            onDeleteTripPhoto={handleDeleteTripPhoto}
            cover={wrapbookCover}
            onChangeCover={setWrapbookCover}
            pages={wrapbookPages}
            activePageId={activeWrapbookPageId || wrapbookPages[0].id}
            onChangePages={(nextPages) => setWrapbookPages(nextPages)}
            onCyclePhotoFilter={handleCyclePhotoFilter}
            onSelectPage={(pageId) => setActiveWrapbookPageId(pageId)}
            onUpdatePhotoCaption={(photoId, caption) => {
              setItems((prev) =>
                prev.map((it) =>
                  it.kind === "photo" && it.photoId === photoId
                    ? { ...it, caption }
                    : it
                )
              );
              onPersistPhoto(photoId, { caption }).catch(() => {});
            }}
            onExitToFreeform={() => handleOpenWrapbookStyle(null)}
            onTriggerUpload={() => fileInputRef.current?.click()}
            onStartTour={() => {
              if (photoItems.length === 0) {
                showToast("Hãy tải ít nhất 1 ảnh để phát hành trình!");
                return;
              }
              setWrapbookMode(false);
              setActivePopover(null);
              setTourIndex(0);
              setTourActive(true);
              setTourPlaying(true);
            }}
            onOpenGuestbook={() =>
              setActivePopover(activePopover === "guestbook" ? null : "guestbook")
            }
          />
        </div>
      )}

      {/* ======================================================= */}
      {/* 3. POPOVERS                                             */}
      {/* ======================================================= */}
      {activePopover === "templates" && (
        <PopoverShell
          title="Bố cục mẫu 1 chạm (Bàn vẽ tự do)"
          onClose={() => setActivePopover(null)}
          width={410}
        >
          <div className="flex flex-col gap-2">
            {OPEN_SCRAPBOOK_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleApplyTemplate(tpl.id)}
                className="group flex items-center gap-3.5 rounded-2xl border border-[#ECE1D8] bg-[#FAF7F2] p-3 text-left transition hover:border-[#9D3D26] hover:bg-white hover:shadow-sm cursor-pointer"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${tpl.accent}14`, color: tpl.accent }}
                >
                  {tpl.iconKey === "magazine" && <Newspaper className="h-4 w-4" />}
                  {tpl.iconKey === "diary" && <Sun className="h-4 w-4" />}
                  {tpl.iconKey === "food" && <Utensils className="h-4 w-4" />}
                  {tpl.iconKey === "film" && <Film className="h-4 w-4" />}
                  {tpl.iconKey === "ticket" && <Ticket className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#1E1B18] group-hover:text-[#9D3D26]">
                    {tpl.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#6B544A]">
                    {tpl.subtitle}
                  </div>
                </div>
              </button>
            ))}

            <button
              type="button"
              onClick={() => handleOpenWrapbookStyle("kinfolk")}
              className="mt-1 flex items-center justify-between rounded-2xl border border-[#9D3D26]/30 bg-[#9D3D26]/6 px-3.5 py-2.5 text-left transition hover:border-[#9D3D26] hover:bg-[#9D3D26]/10 cursor-pointer"
            >
              <div>
                <div className="text-[12.5px] font-bold text-[#9D3D26]">
                  Mở chế độ Sổ Wrapbook nhiều trang
                </div>
                <div className="text-[11px] text-[#6B544A]">
                  10 phong cách trang đôi (Kinfolk, Hobonichi, Darkroom...)
                </div>
              </div>
              <LayoutTemplate className="h-4 w-4 shrink-0 text-[#9D3D26]" />
            </button>
          </div>
        </PopoverShell>
      )}

      {activePopover === "sticker" && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            top: 68,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 600,
          }}
        >
          <StickerStudioPopover
            onAddSticker={handleAddSticker}
            onClose={() => setActivePopover(null)}
          />
        </div>
      )}

      {activePopover === "audio" && (
        <PopoverShell title="Ghi âm & Đĩa than nhạc nền" onClose={() => setActivePopover(null)} width={370}>
          <div className="mb-3.5 rounded-2xl border border-[#ECE1D8] bg-[#FAF7F2] p-3.5">
            <div className="mb-2 text-[12px] font-bold text-[#9D3D26]">
              <span className="inline-flex items-center gap-1.5"><AudioLines className="h-3.5 w-3.5" /> Băng cát-xét ghi âm (tối đa 30s)</span>
            </div>
            <input
              type="text"
              value={audioTitle}
              onChange={(e) => setAudioTitle(e.target.value)}
              placeholder="VD: Tiếng sóng biển Phú Quốc"
              className="mb-2.5 w-full rounded-xl border border-[#DDC0BA] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#9D3D26]"
            />
            {!recording ? (
              <button
                type="button"
                disabled={uploadingAudio}
                onClick={startVoiceRecording}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#9D3D26] px-3 py-2 text-[12px] font-semibold text-white transition hover:bg-[#BD553B] cursor-pointer"
              >
                {uploadingAudio ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Mic className="h-3.5 w-3.5" />
                )}
                <span>
                  {uploadingAudio ? "Đang lưu băng ghi âm..." : "Bắt đầu thu âm"}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopVoiceRecording}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-2 text-[12px] font-semibold text-white animate-pulse cursor-pointer"
              >
                <Square className="h-3 w-3 fill-current" />
                <span>Dừng thu ({recordSeconds}s / 30s)</span>
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-[#ECE1D8] bg-[#FAF7F2] p-3.5">
            <div className="mb-2 text-[12px] font-bold text-[#355B9F]">
              <span className="inline-flex items-center gap-1.5"><Disc3 className="h-3.5 w-3.5" /> Đĩa than / Spotify Mini</span>
            </div>
            <input
              type="text"
              value={vinylTitle}
              onChange={(e) => setVinylTitle(e.target.value)}
              placeholder="Tên bài hát đại diện chuyến đi"
              className="mb-2 w-full rounded-xl border border-[#DDC0BA] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#355B9F]"
            />
            <input
              type="text"
              value={spotifyUrl}
              onChange={(e) => setSpotifyUrl(e.target.value)}
              placeholder="Dán link Spotify (không bắt buộc)"
              className="mb-2.5 w-full rounded-xl border border-[#DDC0BA] bg-white px-3 py-2 text-[12px] outline-none focus:border-[#355B9F]"
            />
            <button
              type="button"
              onClick={addVinylSpotifyCard}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#24211E] px-3 py-2 text-[12px] font-semibold text-white transition hover:bg-[#111] cursor-pointer"
            >
              <Music2 className="h-3.5 w-3.5" />
              <span>Dán Đĩa than lên sổ</span>
            </button>
          </div>
        </PopoverShell>
      )}

      {activePopover === "widget" && (
        <PopoverShell title="Thẻ Thời tiết & Món ngon" onClose={() => setActivePopover(null)} width={350}>
          <div className="mb-3 flex gap-1.5 rounded-full bg-[#F3ECE4] p-1">
            <button
              type="button"
              onClick={() => setWidgetTab("weather")}
              className={`flex-1 rounded-full py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                widgetTab === "weather"
                  ? "bg-white text-[#1E1B18] shadow-sm"
                  : "text-[#6B544A]"
              }`}
            >
              Thời tiết
            </button>
            <button
              type="button"
              onClick={() => setWidgetTab("food")}
              className={`flex-1 rounded-full py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                widgetTab === "food"
                  ? "bg-white text-[#1E1B18] shadow-sm"
                  : "text-[#6B544A]"
              }`}
            >
              Món ngon & Giá
            </button>
          </div>

          {widgetTab === "weather" ? (
            <div className="flex flex-col gap-2">
              <div className="flex gap-1.5">
                {WEATHER_ICONS.map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    title={label}
                    onClick={() => setWeatherEmoji(key)}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition cursor-pointer ${
                      weatherEmoji === key
                        ? "bg-[#262320] text-white"
                        : "bg-[#FAF7F2] text-[#56423D] border border-[#EAE0D7] hover:bg-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={weatherTemp}
                onChange={(e) => setWeatherTemp(e.target.value)}
                className="rounded-xl border border-[#DDC0BA] px-3 py-2 text-[12px]"
                placeholder="VD: Nắng nhẹ · 26°C"
              />
              <input
                type="text"
                value={weatherMood}
                onChange={(e) => setWeatherMood(e.target.value)}
                className="rounded-xl border border-[#DDC0BA] px-3 py-2 text-[12px]"
                placeholder="VD: Tâm trạng: Rất chill"
              />
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex gap-1.5">
                {FOOD_ICONS.map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFoodEmoji(key)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                      foodEmoji === key
                        ? "bg-[#262320] text-white"
                        : "bg-[#FAF7F2] text-[#56423D] border border-[#EAE0D7] hover:bg-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                className="rounded-xl border border-[#DDC0BA] px-3 py-2 text-[12px]"
                placeholder="Tên món / quán"
              />
              <input
                type="text"
                value={foodNote}
                onChange={(e) => setFoodNote(e.target.value)}
                className="rounded-xl border border-[#DDC0BA] px-3 py-2 text-[12px]"
                placeholder="Đánh giá ngắn"
              />
              <input
                type="text"
                value={foodPrice}
                onChange={(e) => setFoodPrice(e.target.value)}
                className="rounded-xl border border-[#DDC0BA] px-3 py-2 text-[12px]"
                placeholder="Giá tiền (VD: 45.000đ)"
              />
            </div>
          )}

          <button
            type="button"
            onClick={addJournalWidget}
            className="mt-3.5 w-full rounded-full bg-[#9D3D26] py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#BD553B] cursor-pointer"
          >
            Dán thẻ lên trang sổ
          </button>
        </PopoverShell>
      )}

      {activePopover === "guestbook" && (
        <PopoverShell title="Ký lưu bút & Thả cảm xúc" onClose={() => setActivePopover(null)} width={345}>
          <div className="mb-2.5 flex gap-1.5">
            {["❤️", "🔥", "😍", "✨", "🎉", "🥹"].map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setGbEmoji(em)}
                className={`rounded-xl px-2.5 py-1.5 text-[17px] cursor-pointer ${
                  gbEmoji === em
                    ? "bg-[#FDEEE8] ring-1 ring-[#9D3D26]"
                    : "bg-[#FAF7F2]"
                }`}
              >
                {em}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={gbMessage}
            onChange={(e) => setGbMessage(e.target.value)}
            placeholder="Viết vài dòng lưu bút gửi chủ sổ..."
            className="mb-2.5 w-full rounded-xl border border-[#DDC0BA] p-3 text-[12px] outline-none focus:border-[#9D3D26]"
          />

          <div className="mb-3.5 flex items-center gap-2">
            {["#FFF7D4", "#FCEBE4", "#EBF5EC", "#EBF0FA", "#F4ECFA"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setGbColor(c)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "999px",
                  backgroundColor: c,
                  border:
                    gbColor === c ? "2px solid #9D3D26" : "1px solid #DDC0BA",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={sendingGb}
            onClick={submitGuestbook}
            className="w-full rounded-full bg-[#9D3D26] py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#BD553B] cursor-pointer"
          >
            {sendingGb ? "Đang dán lưu bút..." : "Dán lưu bút lên sổ"}
          </button>
        </PopoverShell>
      )}

      {activePopover === "paper" && (
        <PopoverShell title="Màu giấy & Chất liệu sổ" onClose={() => setActivePopover(null)} width={325}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8,
              marginBottom: 14,
            }}
          >
            {PAPER_COLORS.map((p) => (
              <button
                key={p.hex}
                type="button"
                title={p.label}
                onClick={() => onChangePaperColor(p.hex)}
                style={{
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: p.hex,
                  border:
                    paperColor === p.hex
                      ? "2.5px solid #9D3D26"
                      : "1px solid #DDC0BA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                {paperColor === p.hex && (
                  <Check
                    className="h-4 w-4"
                    style={{ color: isHexDark(p.hex) ? "#FFF" : "#9D3D26" }}
                  />
                )}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 6,
            }}
          >
            {PAPER_TEXTURES.map((tex) => (
              <button
                key={tex.id}
                type="button"
                onClick={() => onChangePaperTexture(tex.id)}
                className={`rounded-xl py-2 text-[12px] font-semibold transition cursor-pointer ${
                  paperTexture === tex.id
                    ? "bg-[#262320] text-white shadow-sm"
                    : "bg-[#FAF7F2] text-[#56423D] border border-[#ECE1D8] hover:bg-white"
                }`}
              >
                {tex.label}
              </button>
            ))}
          </div>
        </PopoverShell>
      )}

      {/* ======================================================= */}
      {/* 4. BOUTIQUE FLOATING INSPECTOR (Right Side)             */}
      {/* ======================================================= */}
      {selectedItem && canEdit && !tourActive && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            right: 16,
            top: 72,
            zIndex: 550,
            width: 262,
            borderRadius: 20,
            padding: 14,
            ...glassPillStyle,
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-meta text-[10px] font-bold uppercase tracking-widest text-[#9D3D26]">
              {selectedItem.kind === "photo"
                ? "Trang trí khung ảnh"
                : selectedItem.kind === "note"
                ? "Tùy chỉnh giấy nhớ"
                : "Tùy chỉnh thẻ"}
            </span>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="rounded-full p-1 text-[#6B544A] hover:bg-[#EFE7DF] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {selectedItem.kind === "photo" && (
            <>
              <div className="mb-3">
                <div className="mb-1.5 text-[11px] font-semibold text-[#56423D]">
                  Kiểu khung giấy
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: 5,
                  }}
                >
                  {FRAME_LIST.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        pushHistory();
                        updateItem(selectedItem.id, { frameStyle: f.id });
                        onPersistPhoto(selectedItem.photoId, { frameStyle: f.id });
                      }}
                      className={`flex items-center justify-center rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                        selectedItem.frameStyle === f.id
                          ? "bg-[#9D3D26] text-white shadow-sm"
                          : "bg-white/85 text-[#2B221E] border border-[#EAE0D7] hover:border-[#9D3D26]/50"
                      }`}
                    >
                      <span>{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="mb-1.5 text-[11px] font-semibold text-[#56423D]">
                  Cắt dáng ảnh
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 5,
                  }}
                >
                  {MASK_LIST.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        pushHistory();
                        updateItem(selectedItem.id, { maskShape: id });
                      }}
                      className={`flex flex-col items-center justify-center rounded-xl py-2 text-[10px] font-semibold transition cursor-pointer ${
                        selectedItem.maskShape === id
                          ? "bg-[#262320] text-white shadow-sm"
                          : "bg-white/85 text-[#2B221E] border border-[#EAE0D7] hover:border-[#262320]/40"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 stroke-[1.75]" />
                      <span className="mt-1">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <div className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#56423D]">
                  <Film className="h-3 w-3" /> Bộ lọc màu phim
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {FILM_OVERLAYS.map((ov) => {
                    const active = (selectedItem.filmOverlay || "none") === ov.id;
                    return (
                      <button
                        key={ov.id}
                        type="button"
                        onClick={() => {
                          pushHistory();
                          updateItem(selectedItem.id, {
                            filmOverlay: ov.id as FilmOverlayId,
                          });
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer ${
                          active
                            ? "bg-[#262320] text-white"
                            : "bg-white/85 text-[#3B2E28] border border-[#E5D8CE] hover:bg-white"
                        }`}
                      >
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "999px",
                            background: ov.swatch,
                            border: "1px solid rgba(0,0,0,0.15)",
                          }}
                        />
                        <span>{ov.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mb-2.5 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    pushHistory();
                    updateItem(selectedItem.id, { flipX: !selectedItem.flipX });
                  }}
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-[#E5D8CE] bg-white py-1.5 text-[11px] font-semibold text-[#2B221E] hover:bg-[#FAF7F2] cursor-pointer"
                >
                  <FlipHorizontal2 className="h-3.5 w-3.5" />
                  Lật ảnh
                </button>
                <button
                  type="button"
                  onClick={() => onPinPhotoGps(selectedItem.photoId)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-[#E5D8CE] bg-white py-1.5 text-[11px] font-semibold text-[#355B9F] hover:bg-[#FAF7F2] cursor-pointer"
                >
                  <MapPinPlus className="h-3.5 w-3.5" />
                  Ghim GPS
                </button>
              </div>
            </>
          )}

          {selectedItem.kind === "note" && (
            <div className="mb-3 flex items-center gap-2">
              {NOTE_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateItem(selectedItem.id, { bgColor: c })}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "999px",
                    backgroundColor: c,
                    border:
                      selectedItem.bgColor === c
                        ? "2.5px solid #9D3D26"
                        : "1px solid #DDC0BA",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-1.5 border-t border-[#EAE0D7] pt-2.5">
            <button
              type="button"
              onClick={bringSelectedToFront}
              className="flex items-center justify-center gap-1 rounded-xl bg-white py-1.5 text-[11px] font-semibold text-[#2B221E] border border-[#E5D8CE] hover:bg-[#FAF7F2] cursor-pointer"
            >
              <BringToFront className="h-3.5 w-3.5" />
              Lên trên
            </button>
            <button
              type="button"
              onClick={duplicateSelected}
              title="Nhân bản nhanh (Ctrl+D)"
              className="flex items-center justify-center gap-1 rounded-xl bg-white py-1.5 text-[11px] font-semibold text-[#2B221E] border border-[#E5D8CE] hover:bg-[#FAF7F2] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              Nhân bản
            </button>
            <button
              type="button"
              onClick={toggleLockSelected}
              className={`flex items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold border cursor-pointer ${
                selectedItem.locked
                  ? "border-[#9D3D26]/40 bg-[#FFF5EE] text-[#9D3D26]"
                  : "border-[#E5D8CE] bg-white text-[#2B221E] hover:bg-[#FAF7F2]"
              }`}
            >
              {selectedItem.locked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              {selectedItem.locked ? "Mở khóa" : "Khóa"}
            </button>
            <button
              type="button"
              onClick={deleteSelected}
              className="flex items-center justify-center gap-1 rounded-xl bg-[#FEF2F2] py-1.5 text-[11px] font-semibold text-[#DC2626] hover:bg-[#FEE2E2] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa
            </button>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* 5. FREEHAND BRUSH BAR                                   */}
      {/* ======================================================= */}
      {tool === "draw" && canEdit && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            bottom: 76,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 550,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "7px 14px",
            borderRadius: "999px",
            ...glassPillStyle,
          }}
        >
          {(
            [
              { id: "pen", label: "Bút mực" },
              { id: "marker", label: "Bút lông" },
              { id: "highlighter", label: "Dạ quang" },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBrushStyle(b.id)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                brushStyle === b.id
                  ? "bg-[#262320] text-white"
                  : "text-[#56423D] hover:bg-[#EFE7DF]"
              }`}
            >
              {b.label}
            </button>
          ))}
          <div className="h-4 w-[1px] bg-[#D8C2B6]" />
          {[3, 6, 11].map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setBrushSize(sz)}
              className={`flex h-6 w-6 items-center justify-center rounded-full cursor-pointer ${
                brushSize === sz ? "bg-[#FDEEE8] ring-1 ring-[#9D3D26]" : ""
              }`}
            >
              <span
                style={{
                  width: sz + 3,
                  height: sz + 3,
                  borderRadius: "999px",
                  backgroundColor: "#262320",
                }}
              />
            </button>
          ))}
          <div className="h-4 w-[1px] bg-[#D8C2B6]" />
          <div className="flex items-center gap-1.5">
            {INK_COLORS.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setBrushColor(hex)}
                style={{
                  width: 19,
                  height: 19,
                  borderRadius: "999px",
                  backgroundColor: hex,
                  border:
                    brushColor === hex
                      ? "2.5px solid #9D3D26"
                      : "1px solid #CFC3BC",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* 6. BOTTOM GOODNOTES-STYLE FLOATING TOOL DOCK            */}
      {/* ======================================================= */}
      {!tourActive && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            bottom: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 500,
            display: "flex",
            alignItems: "center",
            gap: 5,
            padding: "6px 10px",
            borderRadius: "999px",
            ...glassPillStyle,
          }}
        >
          <DockBtn
            active={tool === "select"}
            onClick={() => setTool("select")}
            title="Chọn & Di chuyển (V)"
          >
            <MousePointer2 className="h-4 w-4" />
          </DockBtn>
          <DockBtn
            active={tool === "hand"}
            onClick={() => setTool("hand")}
            title="Kéo trang sổ (H hoặc giữ Space)"
          >
            <Hand className="h-4 w-4" />
          </DockBtn>
          {canEdit && (
            <>
              <DockBtn
                active={tool === "draw"}
                onClick={() => {
                  setTool("draw");
                  setSelectedId(null);
                }}
                title="Vẽ tay tự do (D)"
              >
                <PenTool className="h-4 w-4" />
              </DockBtn>
              <DockBtn
                active={tool === "erase"}
                onClick={() => {
                  setTool("erase");
                  setSelectedId(null);
                }}
                title="Tẩy nét vẽ (E)"
              >
                <Eraser className="h-4 w-4" />
              </DockBtn>
              <DockBtn
                active={false}
                onClick={addStickyNote}
                title="Dán giấy ghi chú"
              >
                <StickyNote className="h-4 w-4" />
              </DockBtn>
              <div className="mx-1 h-4 w-[1px] bg-[#D8C2B6]" />
              <DockBtn
                active={false}
                disabled={undoStack.length === 0}
                onClick={handleUndo}
                title="Hoàn tác (Ctrl+Z)"
              >
                <Undo2 className="h-4 w-4" />
              </DockBtn>
              <DockBtn
                active={false}
                disabled={redoStack.length === 0}
                onClick={handleRedo}
                title="Làm lại (Ctrl+Y)"
              >
                <Redo2 className="h-4 w-4" />
              </DockBtn>
            </>
          )}
        </div>
      )}

      {/* Bottom-Left Zoom Controls */}
      {!tourActive && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            zIndex: 500,
            display: "flex",
            alignItems: "center",
            gap: 2,
            padding: "5px 7px",
            borderRadius: "999px",
            ...glassPillStyle,
          }}
        >
          <button
            type="button"
            onClick={() =>
              setCamera((c) => ({ ...c, zoom: Math.max(0.25, c.zoom * 0.85) }))
            }
            className="rounded-full p-1.5 text-[#56423D] hover:bg-[#EFE7DF] cursor-pointer"
            title="Thu nhỏ"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[44px] text-center font-mono-meta text-[11px] font-bold text-[#1E1B18]">
            {Math.round(camera.zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setCamera((c) => ({ ...c, zoom: Math.min(2.8, c.zoom * 1.15) }))
            }
            className="rounded-full p-1.5 text-[#56423D] hover:bg-[#EFE7DF] cursor-pointer"
            title="Phóng to"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={fitAllToScreen}
            className="rounded-full p-1.5 text-[#56423D] hover:bg-[#EFE7DF] cursor-pointer"
            title="Vừa màn hình"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* ======================================================= */}
      {/* 7. CINEMATIC STORY CAMERA TOUR BAR                      */}
      {/* ======================================================= */}
      {tourActive && currentTourPhoto && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            bottom: 22,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 700,
            overflow: "hidden",
            borderRadius: 24,
            backgroundColor: "rgba(24, 21, 19, 0.88)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255,255,255,0.14)",
            color: "#FAF8F5",
            boxShadow: "0 20px 48px rgba(0,0,0,0.42)",
            minWidth: 340,
            maxWidth: "92vw",
          }}
        >
          {/* Progress bar */}
          <div style={{ height: 3, width: "100%", backgroundColor: "rgba(255,255,255,0.12)" }}>
            <div
              style={{
                height: "100%",
                width: `${(((tourIndex % photoItems.length) + 1) / photoItems.length) * 100}%`,
                backgroundColor: "#E07A5F",
                transition: "width 400ms ease",
              }}
            />
          </div>
          <div className="flex flex-col items-center gap-2 px-5 py-3.5">
            <div className="flex items-center gap-2 text-[11px] text-[#E5C9B6]">
              <span className="font-mono-meta font-semibold">
                {(tourIndex % photoItems.length) + 1} / {photoItems.length}
              </span>
              {currentTourPhoto.lat !== null && currentTourPhoto.lng !== null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-mono-meta text-[10px]">
                  <MapPin className="h-3 w-3 text-[#E07A5F]" />
                  {currentTourPhoto.lat.toFixed(3)}°N,{" "}
                  {currentTourPhoto.lng.toFixed(3)}°E
                </span>
              )}
            </div>
            {currentTourPhoto.caption && (
              <p className="text-center font-headline text-[16px] italic text-white">
                “{currentTourPhoto.caption}”
              </p>
            )}
            <div className="mt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setTourIndex(
                    (i) => (i - 1 + photoItems.length) % photoItems.length
                  )
                }
                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 cursor-pointer"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setTourPlaying((p) => !p)}
                className="rounded-full bg-[#C2593F] px-5 py-2 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#A6462F] cursor-pointer"
              >
                {tourPlaying ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Pause className="h-3.5 w-3.5" /> Tạm dừng
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Tiếp tục
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setTourIndex((i) => (i + 1) % photoItems.length)}
                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 cursor-pointer"
              >
                <SkipForward className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourActive(false);
                  setTourPlaying(false);
                  fitAllToScreen();
                }}
                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 cursor-pointer"
                title="Thoát"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="print:hidden"
          style={{
            position: "absolute",
            bottom: 82,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 800,
            padding: "9px 16px",
            borderRadius: "999px",
            backgroundColor: "rgba(38, 35, 32, 0.94)",
            color: "#FAF8F5",
            fontSize: "12px",
            fontWeight: 500,
            boxShadow: "0 10px 28px rgba(0,0,0,0.22)",
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function ToolbarBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
        active
          ? "bg-[#262320] text-white shadow-sm"
          : "text-[#2B221E] hover:bg-[#EFE7DF]"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function PopoverShell({
  title,
  onClose,
  width,
  children,
}: {
  title: string;
  onClose: () => void;
  width: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="print:hidden"
      style={{
        position: "absolute",
        top: 68,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 600,
        width,
        maxWidth: "94vw",
        borderRadius: 22,
        backgroundColor: "rgba(255, 253, 249, 0.97)",
        backdropFilter: "blur(18px)",
        border: "1px solid rgba(208, 184, 172, 0.8)",
        boxShadow: "0 20px 50px rgba(45, 31, 24, 0.18)",
        padding: 18,
      }}
    >
      <div className="mb-3.5 flex items-center justify-between">
        <h3 className="font-headline text-[17px] font-bold italic text-[#1E1B18]">
          {title}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-[#6B544A] hover:bg-[#EFE7DF] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      {children}
    </div>
  );
}

function DockBtn({
  active,
  disabled,
  onClick,
  title,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      title={title}
      className={`flex h-9 w-9 items-center justify-center rounded-full transition cursor-pointer ${
        active
          ? "bg-gradient-to-b from-[#B34B31] to-[#943620] text-white shadow-sm"
          : disabled
          ? "text-[#C0ADA4] opacity-50 cursor-not-allowed"
          : "text-[#2B221E] hover:bg-[#EFE7DF]"
      }`}
    >
      {children}
    </button>
  );
}

/* ========================================================================= */
/* CRAFTED PHOTO CARD VIEW (8 Boutique Scrapbook Frames + Washi Tape)        */
/* ========================================================================= */
function PhotoCardView({
  item,
  canEdit,
  onUpdateCaption,
}: {
  item: OpenPhotoItem;
  canEdit: boolean;
  onUpdateCaption: (val: string) => void;
}) {
  const [editingCap, setEditingCap] = useState(false);
  const [capDraft, setCapDraft] = useState(item.caption);

  const maskClass =
    item.maskShape === "circle"
      ? "mask-circle"
      : item.maskShape === "heart"
      ? "mask-heart"
      : item.maskShape === "star"
      ? "mask-star"
      : item.maskShape === "cloud"
      ? "mask-cloud"
      : item.maskShape === "ticket"
      ? "mask-ticket"
      : "";

  const tapeColor = TAPE_PALETTE[hashString(item.id) % TAPE_PALETTE.length];

  const isFilm = item.frameStyle === "FILM";
  const isPolaroid = item.frameStyle === "POLAROID";
  const isWrapbook = item.frameStyle === "WRAPBOOK";
  const isPaper = item.frameStyle === "PAPER";
  const isAirmail = item.frameStyle === "AIRMAIL";
  const isStamp = item.frameStyle === "STAMP";
  const isArch = item.frameStyle === "ARCH";
  const isEditorial = item.frameStyle === "EDITORIAL";

  const frameStyleObj: React.CSSProperties = isFilm
    ? {
        backgroundColor: "#171615",
        padding: "16px 24px 26px",
        borderRadius: 4,
        boxShadow: "0 18px 36px -8px rgba(0,0,0,0.42)",
      }
    : isWrapbook
    ? {
        backgroundColor: "#FBF7F0",
        padding: "12px 12px 34px",
        borderRadius: 14,
        border: "1.5px solid #E2CFC0",
        boxShadow:
          "0 16px 32px -8px rgba(45,31,24,0.18), inset 0 0 0 4px #F2E7DA",
      }
    : isPaper
    ? {
        backgroundColor: "#FBF5E9",
        padding: "12px 12px 32px",
        borderRadius: 2,
        border: "1px dashed #CBB49B",
        boxShadow: "0 12px 26px -6px rgba(45,31,24,0.16)",
      }
    : isAirmail
    ? {
        backgroundColor: "#FFFDF9",
        padding: "14px 14px 32px",
        borderRadius: 4,
        border: "5px solid transparent",
        borderImage:
          "repeating-linear-gradient(135deg, #C2593F 0 9px, #FFFDF9 9px 17px, #355B9F 17px 26px, #FFFDF9 26px 34px) 1",
        boxShadow: "0 14px 30px -6px rgba(45,31,24,0.18)",
      }
    : isStamp
    ? {
        backgroundColor: "#FFFDF8",
        padding: "14px 14px 30px",
        borderRadius: 3,
        border: "4px dotted #C6B1A4",
        boxShadow: "0 14px 28px -6px rgba(45,31,24,0.16)",
      }
    : isArch
    ? {
        backgroundColor: "#FFFDF9",
        padding: "13px 13px 34px",
        borderRadius: "180px 180px 10px 10px",
        border: "1px solid rgba(196,164,124,0.45)",
        boxShadow: "0 18px 36px -10px rgba(45,31,24,0.22)",
      }
    : isEditorial
    ? {
        backgroundColor: "#FFFFFF",
        padding: "10px 10px 38px",
        borderRadius: 2,
        boxShadow: "0 20px 42px -10px rgba(27,28,26,0.24)",
      }
    : {
        backgroundColor: "#FFFDF9",
        padding: "12px 12px 40px",
        borderRadius: 3,
        border: "1px solid rgba(215,198,186,0.55)",
        boxShadow:
          "0 18px 36px -10px rgba(45,31,24,0.22), 0 2px 6px rgba(45,31,24,0.06)",
      };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        ...frameStyleObj,
      }}
    >
      {/* Decorative translucent Washi Tape on Polaroid & Paper frames */}
      {(isPolaroid || isPaper) && (
        <div
          style={{
            position: "absolute",
            top: -11,
            left: "50%",
            transform: "translateX(-50%) rotate(-3deg)",
            width: 78,
            height: 22,
            backgroundColor: tapeColor,
            borderLeft: "2px dotted rgba(255,255,255,0.7)",
            borderRight: "2px dotted rgba(255,255,255,0.7)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
      )}

      {/* Brass Pushpin on Wrapbook */}
      {isWrapbook && (
        <div
          style={{
            position: "absolute",
            top: -7,
            left: "50%",
            transform: "translateX(-50%)",
            width: 14,
            height: 14,
            borderRadius: "999px",
            background: "radial-gradient(circle at 35% 35%, #F6D38C, #A6722E)",
            boxShadow: "0 3px 6px rgba(0,0,0,0.28)",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
      )}

      {/* 35mm Film Sprocket Holes on Left & Right */}
      {isFilm && (
        <>
          <div
            style={{
              position: "absolute",
              left: 6,
              top: 14,
              bottom: 24,
              width: 10,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pointerEvents: "none",
            }}
          >
            {Array.from({ length: 7 }).map((_, i) => (
              <span
                key={i}
                style={{
                  width: 9,
                  height: 12,
                  borderRadius: 2,
                  backgroundColor: "#FAF8F5",
                  opacity: 0.85,
                }}
              />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              right: 6,
              top: 14,
              bottom: 24,
              width: 10,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pointerEvents: "none",
            }}
          >
            {Array.from({ length: 7 }).map((_, i) => (
              <span
                key={i}
                style={{
                  width: 9,
                  height: 12,
                  borderRadius: 2,
                  backgroundColor: "#FAF8F5",
                  opacity: 0.85,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Editorial Issue Header */}
      {isEditorial && (
        <div className="mb-1.5 flex items-center justify-between px-0.5 font-mono-meta text-[9px] font-bold tracking-widest text-[#9D3D26]">
          <span>WANDERLOG ARCHIVE</span>
          <span>NO. 01</span>
        </div>
      )}

      {/* Photo Viewport */}
      <div
        className={maskClass}
        style={{
          position: "relative",
          flex: 1,
          overflow: "hidden",
          borderRadius: isArch ? "165px 165px 4px 4px" : 2,
          backgroundColor: "#ECE6DD",
          boxShadow: "inset 0 1px 4px rgba(0,0,0,0.12)",
        }}
      >
        <BlurHashImage
          src={item.imageUrl}
          alt={item.caption || "Ảnh chuyến đi"}
          blurhash={item.blurHash}
          filmOverlay={item.filmOverlay}
          flipX={item.flipX}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Caption & Micro-Metadata */}
      <div
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (!canEdit) return;
          setCapDraft(item.caption);
          setEditingCap(true);
        }}
        style={{
          marginTop: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
          padding: "0 2px",
          fontFamily: isFilm ? "monospace" : "Georgia, serif",
          fontStyle: isFilm ? "normal" : "italic",
          fontSize: isFilm ? 10 : 12.5,
          color: isFilm ? "#F4C97A" : "#3E302B",
          minHeight: 18,
        }}
      >
        {editingCap ? (
          <input
            autoFocus
            value={capDraft}
            onPointerDown={(e) => e.stopPropagation()}
            onChange={(e) => setCapDraft(e.target.value)}
            onBlur={() => {
              setEditingCap(false);
              onUpdateCaption(capDraft);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setEditingCap(false);
                onUpdateCaption(capDraft);
              }
            }}
            style={{
              width: "100%",
              textAlign: "center",
              background: "transparent",
              border: "none",
              outline: "none",
              color: "inherit",
              font: "inherit",
            }}
          />
        ) : (
          <span className="w-full truncate text-center">
            {item.caption ||
              (isFilm
                ? "24A · KODAK PORTRA 400"
                : canEdit
                ? "Nhấp đúp viết chú thích..."
                : "")}
          </span>
        )}
      </div>

      {item.lat !== null && item.lng !== null && !isFilm && (
        <div
          style={{
            position: "absolute",
            bottom: 6,
            right: 10,
            fontSize: 9,
            fontFamily: "monospace",
            color: "#9D3D26",
            opacity: 0.72,
            pointerEvents: "none",
          }}
        >
          <span className="inline-flex items-center gap-0.5"><MapPin className="h-2.5 w-2.5" />{item.lat.toFixed(2)}°N</span>
        </div>
      )}
    </div>
  );
}

/* ========================================================================= */
/* RETRO CASSETTE & VINYL RECORD SLEEVE CARD                                 */
/* ========================================================================= */
function AudioCardView({ item }: { item: OpenAudioItem }) {
  if (item.audioKind === "cassette") {
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 16,
          background: "linear-gradient(155deg, #332B27 0%, #1F1B19 100%)",
          color: "#FAF8F5",
          padding: "12px 14px",
          boxShadow: "0 18px 36px -8px rgba(0,0,0,0.38)",
          border: "1.5px solid rgba(255,255,255,0.12)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        {/* Cream Retro Cassette Paper Label */}
        <div
          style={{
            backgroundColor: "#F9F3E6",
            color: "#26201D",
            borderRadius: 8,
            padding: "7px 10px",
            borderTop: "4px solid #C2593F",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="truncate font-headline text-[13px] font-bold italic">
              {item.title}
            </span>
            <span className="font-mono-meta text-[9px] font-bold text-[#9D3D26]">
              C-60
            </span>
          </div>
          <div className="mt-0.5 flex items-center justify-between">
            <span className="truncate font-mono-meta text-[9px] text-[#6B544A]">
              {item.subtitle}
            </span>
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-[#332B27] animate-vinyl-spin" />
              <span className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-[#332B27] animate-vinyl-spin" />
            </div>
          </div>
        </div>

        {item.audioUrl ? (
          <audio
            controls
            src={item.audioUrl}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ width: "100%", height: 34, marginTop: 8 }}
          />
        ) : (
          <div className="mt-2 text-center font-mono-meta text-[10px] text-[#B8ABA2]">
            Băng ghi âm kỷ niệm
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 16,
        background: "linear-gradient(145deg, #272320 0%, #161413 100%)",
        color: "#FAF8F5",
        padding: "12px 14px",
        boxShadow: "0 18px 36px -8px rgba(0,0,0,0.4)",
        border: "1px solid rgba(255,255,255,0.12)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="animate-vinyl-spin"
          style={{
            width: 46,
            height: 46,
            borderRadius: "999px",
            background:
              "radial-gradient(circle, #FAF8F5 9%, #C2593F 11%, #C2593F 30%, #111 32%, #2B2B2B 46%, #111 48%, #2B2B2B 68%, #111 100%)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.45)",
            flexShrink: 0,
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="font-mono-meta text-[9px] uppercase tracking-widest text-[#E07A5F]">
            NOW SPINNING
          </div>
          <div className="truncate font-headline text-[14px] font-bold italic text-white">
            {item.title}
          </div>
          <div className="truncate text-[11px] text-[#CFC4BC]">{item.subtitle}</div>
        </div>
      </div>

      {item.spotifyEmbedUrl && (
        <iframe
          src={item.spotifyEmbedUrl}
          width="100%"
          height="80"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          onPointerDown={(e) => e.stopPropagation()}
          style={{ borderRadius: 10, border: 0, marginTop: 8 }}
        />
      )}
    </div>
  );
}

/* ========================================================================= */
/* CRAFTED WEATHER / FOOD RECEIPT / GUESTBOOK WIDGET CARDS                   */
/* ========================================================================= */
function WidgetCardView({ item }: { item: OpenWidgetItem }) {
  // Food Tour Thermal Receipt Card
  if (item.widgetKind === "food") {
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundColor: "#FFFDF8",
          border: "1px solid #E5D8CE",
          borderTop: "4px dashed #9D3D26",
          borderBottom: "4px dashed #9D3D26",
          borderRadius: 6,
          boxShadow: "0 14px 28px -8px rgba(45,31,24,0.16)",
          padding: "10px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div className="flex items-center justify-between border-b border-dashed border-[#DDC0BA] pb-1.5">
          <span className="font-mono-meta text-[9px] font-bold uppercase tracking-widest text-[#9D3D26]">
            ★ FOOD TOUR RECEIPT
          </span>
          <span className="text-[#9D3D26]">
            {item.emoji === "coffee" ? (
              <Coffee className="h-4 w-4" />
            ) : item.emoji === "star" ? (
              <Star className="h-4 w-4" />
            ) : (
              <Utensils className="h-4 w-4" />
            )}
          </span>
        </div>
        <div className="my-1">
          <div className="truncate font-headline text-[15px] font-bold text-[#1E1B18]">
            {item.title}
          </div>
          <div className="mt-0.5 line-clamp-2 text-[11px] text-[#6B544A]">
            {item.subtitle}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-dashed border-[#DDC0BA] pt-1.5">
          <span className="font-mono-meta text-[9px] text-[#8A726C]">TỔNG CỘNG</span>
          <span className="rounded-md bg-[#9D3D26] px-2 py-0.5 font-mono-meta text-[11px] font-bold text-white">
            {item.badge}
          </span>
        </div>
      </div>
    );
  }

  // Friend Guestbook Signed Post-it
  if (item.widgetKind === "guestbook") {
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: "6px 6px 16px 6px",
          backgroundColor: item.color || "#FFF7D4",
          border: "1px solid rgba(157,61,38,0.18)",
          boxShadow: "0 14px 28px -8px rgba(45,31,24,0.16)",
          padding: "16px 14px 12px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -10,
            right: 14,
            width: 32,
            height: 32,
            borderRadius: "999px",
            backgroundColor: "#FFFFFF",
            boxShadow: "0 4px 10px rgba(0,0,0,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
          }}
        >
          {item.emoji}
        </div>
        <div className="font-mono-meta text-[9px] font-bold uppercase tracking-widest text-[#9D3D26]">
          LƯU BÚT BẠN BÈ
        </div>
        <p className="my-1 line-clamp-3 font-headline text-[13px] italic leading-snug text-[#26201D]">
          “{item.subtitle}”
        </p>
        <div className="flex items-center justify-between border-t border-[#9D3D26]/15 pt-1.5">
          <span className="truncate text-[11px] font-bold text-[#1E1B18]">
            {item.title}
          </span>
          {item.authorHandle && (
            <span className="font-mono-meta text-[10px] text-[#9D3D26]">
              {item.authorHandle}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Weather & Mood Editorial Card
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 16,
        background:
          "linear-gradient(135deg, #FFFDF8 0%, #FFF4E2 100%)",
        border: "1px solid rgba(217,119,6,0.28)",
        boxShadow: "0 14px 28px -8px rgba(45,31,24,0.15)",
        padding: "12px 14px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#D97706]/15 px-2.5 py-0.5 font-mono-meta text-[9px] font-bold tracking-widest text-[#B45309]">
          {item.badge}
        </span>
        <span className="text-[#B45309]">
          {item.emoji === "sun" ? (
            <Sun className="h-5 w-5" />
          ) : item.emoji === "rain" ? (
            <CloudRain className="h-5 w-5" />
          ) : item.emoji === "cloud" ? (
            <Cloud className="h-5 w-5" />
          ) : item.emoji === "moon" ? (
            <Moon className="h-5 w-5" />
          ) : (
            <CloudSun className="h-5 w-5" />
          )}
        </span>
      </div>
      <div>
        <div className="truncate font-headline text-[16px] font-bold text-[#1E1B18]">
          {item.title}
        </div>
        <div className="mt-0.5 line-clamp-2 text-[11px] italic text-[#6B544A]">
          {item.subtitle}
        </div>
      </div>
    </div>
  );
}
